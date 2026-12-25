'use strict';
/*
 * Nordlicht IFE – lokaler Server (HTTP + WebSocket, keine npm-Abhängigkeiten)
 * Start: node server.js  ->  http://localhost:8080
 */
const http = require('http');
const https = require('https');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const zlib = require('zlib');
const os = require('os');
const vm = require('vm');
const { spawn } = require('child_process');

const ROOT = __dirname;
const APP_DIR = path.join(ROOT, 'app');
const CONFIG_FILE = path.join(ROOT, 'config.json');
const BACKUP_DIR = path.join(ROOT, 'backups');
const PORT = Number(process.env.PORT) || 8080;
const HOST = process.env.HOST || '127.0.0.1';
const UPDATE_TOKEN = crypto.randomBytes(24).toString('hex');
const MAX_BODY = 60 * 1024 * 1024;

let config = {};
try { config = JSON.parse(fs.readFileSync(CONFIG_FILE, 'utf8')); } catch (e) { config = {}; }
let serverVersion = config.appVersion || '1.0.0';

/* ------------------------------------------------------------------ */
/* Hilfsfunktionen                                                     */
/* ------------------------------------------------------------------ */
function log(...a) {
  const t = new Date().toISOString().slice(11, 19);
  console.log(`[${t}]`, ...a);
}
function sendJson(res, code, obj) {
  const data = Buffer.from(JSON.stringify(obj));
  res.writeHead(code, { 'Content-Type': 'application/json; charset=utf-8', 'Content-Length': data.length, 'Cache-Control': 'no-store' });
  res.end(data);
}
function readBody(req, limit = MAX_BODY) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let size = 0;
    req.on('data', c => {
      size += c.length;
      if (size > limit) { reject(Object.assign(new Error('Body zu groß'), { code: 413 })); req.destroy(); return; }
      chunks.push(c);
    });
    req.on('end', () => resolve(Buffer.concat(chunks)));
    req.on('error', reject);
  });
}
function httpGet(urlStr, redirects = 0) {
  return new Promise((resolve, reject) => {
    if (redirects > 5) return reject(new Error('Zu viele Weiterleitungen'));
    let u;
    try { u = new URL(urlStr); } catch (e) { return reject(new Error('Ungültige URL')); }
    const mod = u.protocol === 'http:' ? http : https;
    const req = mod.get(u, { headers: { 'User-Agent': 'NordlichtIFE/1.0', Accept: 'application/json,application/json+fpl,text/plain,*/*' }, timeout: 20000 }, res => {
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        res.resume();
        const next = new URL(res.headers.location, u).toString();
        return httpGet(next, redirects + 1).then(resolve, reject);
      }
      const chunks = [];
      res.on('data', c => chunks.push(c));
      res.on('end', () => {
        const body = Buffer.concat(chunks);
        if (res.statusCode < 200 || res.statusCode >= 300) {
          const err = new Error(`HTTP ${res.statusCode}`);
          err.status = res.statusCode;
          err.body = body.toString('utf8');
          return reject(err);
        }
        resolve(body);
      });
      res.on('error', reject);
    });
    req.on('timeout', () => { req.destroy(new Error('Zeitüberschreitung')); });
    req.on('error', reject);
  });
}

/* ------------------------------------------------------------------ */
/* WebSocket: gemeinsame Rahmen-Hilfen                                 */
/* ------------------------------------------------------------------ */
function wsFrame(opcode, payload) {
  const len = payload.length;
  let head;
  if (len < 126) { head = Buffer.alloc(2); head[1] = len; }
  else if (len < 65536) { head = Buffer.alloc(4); head[1] = 126; head.writeUInt16BE(len, 2); }
  else { head = Buffer.alloc(10); head[1] = 127; head.writeBigUInt64BE(BigInt(len), 2); }
  head[0] = 0x80 | opcode;
  return Buffer.concat([head, payload]);
}
function parseFrames(state, chunk, onFrame) {
  state.buf = state.buf && state.buf.length ? Buffer.concat([state.buf, chunk]) : chunk;
  while (state.buf.length >= 2) {
    const b0 = state.buf[0], b1 = state.buf[1];
    const opcode = b0 & 0x0f;
    const masked = !!(b1 & 0x80);
    let len = b1 & 0x7f;
    let off = 2;
    if (len === 126) {
      if (state.buf.length < 4) return;
      len = state.buf.readUInt16BE(2); off = 4;
    } else if (len === 127) {
      if (state.buf.length < 10) return;
      const big = state.buf.readBigUInt64BE(2);
      if (big > BigInt(MAX_BODY)) { state.buf = Buffer.alloc(0); return; }
      len = Number(big); off = 10;
    }
    let mask = null;
    if (masked) {
      if (state.buf.length < off + 4) return;
      mask = state.buf.subarray(off, off + 4); off += 4;
    }
    if (state.buf.length < off + len) return;
    let payload = Buffer.from(state.buf.subarray(off, off + len));
    if (mask) for (let i = 0; i < payload.length; i++) payload[i] ^= mask[i & 3];
    state.buf = state.buf.subarray(off + len);
    onFrame(opcode, payload);
  }
}

/* ------------------------------------------------------------------ */
/* App-Clients (WebSocket-Server)                                      */
/* ------------------------------------------------------------------ */
const clients = new Set();
function broadcast(obj) {
  const frame = wsFrame(1, Buffer.from(JSON.stringify(obj)));
  for (const c of clients) {
    try { if (c.socket.writable) c.socket.write(frame); } catch (e) { /* ignore */ }
  }
}
function wsAccept(req, socket) {
  const key = req.headers['sec-websocket-key'];
  if (!key) { socket.destroy(); return; }
  const accept = crypto.createHash('sha1').update(key + '258EAFA5-E914-47DA-95CA-C5AB0DC85B11').digest('base64');
  socket.write('HTTP/1.1 101 Switching Protocols\r\nUpgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Accept: ' + accept + '\r\n\r\n');
  const client = { socket, state: { buf: Buffer.alloc(0) } };
  clients.add(client);
  socket.on('data', chunk => parseFrames(client.state, chunk, (op, payload) => {
    if (op === 1) {
      let msg;
      try { msg = JSON.parse(payload.toString('utf8')); } catch (e) { return; }
      handleClientMessage(client, msg);
    } else if (op === 8) {
      try { socket.write(wsFrame(8, Buffer.alloc(0))); } catch (e) {}
      socket.end();
    } else if (op === 9) {
      try { socket.write(wsFrame(10, payload)); } catch (e) {}
    }
  }));
  const drop = () => { clients.delete(client); };
  socket.on('close', drop);
  socket.on('error', drop);
  client.send = obj => { try { socket.write(wsFrame(1, Buffer.from(JSON.stringify(obj)))); } catch (e) {} };
  client.send({
    type: 'hello',
    serverVersion,
    telemetry: latestTelemetry,
    gsx: compactGsx()
  });
}
function handleClientMessage(client, msg) {
  if (!msg || typeof msg !== 'object') return;
  if (msg.type === 'gsx-command') {
    const id = msg.id != null ? String(msg.id) : crypto.randomBytes(6).toString('hex');
    if (!gsxConnected || !gsxClient) {
      client.send({ type: 'gsx-result', id, ok: false, error: { code: 'gsx_not_running', message: 'GSX Remote API nicht erreichbar' } });
      return;
    }
    pendingGsx.set(id, client);
    gsxClient.send({ type: 'command', id, verb: msg.verb, args: msg.args || {} });
    setTimeout(() => { if (pendingGsx.delete(id)) client.send({ type: 'gsx-result', id, ok: false, error: { code: 'timeout', message: 'Keine Antwort von GSX' } }); }, 12000);
  } else if (msg.type === 'ping') {
    client.send({ type: 'pong', ts: Date.now() });
  }
}

/* ------------------------------------------------------------------ */
/* Telemetrie (von optionaler MSFS-Bridge per HTTP POST)               */
/* ------------------------------------------------------------------ */
let latestTelemetry = null;
function handleTelemetry(body) {
  if (!body || typeof body !== 'object') return null;
  const num = v => (typeof v === 'number' && isFinite(v) ? v : undefined);
  const t = {};
  for (const k of ['latitude', 'longitude', 'heading', 'altitude_ft', 'groundspeed_kts', 'mach', 'outside_temp_c', 'distance_remaining_nm', 'eta_minutes']) {
    const v = num(body[k]);
    if (v !== undefined) t[k] = v;
  }
  for (const k of ['origin', 'destination', 'callsign', 'flight_phase', 'flight_number', 'aircraft', 'registration', 'origin_name', 'destination_name']) {
    if (typeof body[k] === 'string') t[k] = body[k];
  }
  for (const k of ['seatbelt_sign', 'no_smoking_sign', 'on_ground', 'beacon_on']) {
    if (typeof body[k] === 'boolean') t[k] = body[k];
  }
  if (t.flight_phase && !['Boarding', 'Pushback', 'Taxi', 'Climb', 'Cruise', 'Descent', 'Landed'].includes(t.flight_phase)) {
    delete t.flight_phase;
  }
  t.receivedAt = Date.now();
  latestTelemetry = Object.assign({}, latestTelemetry || {}, t);
  broadcast({ type: 'telemetry', data: latestTelemetry });
  return latestTelemetry;
}

/* ------------------------------------------------------------------ */
/* GSX Pro – Couatl Remote API v2 (ws://127.0.0.1:<port>)             */
/* ------------------------------------------------------------------ */
let gsxConnected = false;
let gsxRunning = false;
let gsxRestarting = false;
let gsxState = null;
let gsxSocket = null;
let gsxConnectTimer = null;
let gsxBroadcastTimer = null;
let gsxClient = null;
const pendingGsx = new Map();

function readGsxPort() {
  const candidates = [];
  if (process.env.APPDATA) candidates.push(path.join(process.env.APPDATA, 'Virtuali', 'CouatlAddons.ini'));
  if (process.env.HOME) candidates.push(path.join(process.env.HOME, '.config', 'Virtuali', 'CouatlAddons.ini'));
  for (const f of candidates) {
    try {
      const txt = fs.readFileSync(f, 'utf8');
      const sec = txt.match(/\[gsx\]([\s\S]*?)(\n\[|$)/i);
      if (sec) {
        const m = sec[1].match(/remote_server_port\s*=\s*(\d+)/i);
        if (m) return Number(m[1]);
      }
    } catch (e) { /* ignore */ }
  }
  return 8744;
}

function compactGsx() {
  if (!gsxConnected && !gsxState) {
    return { available: false, running: false, restarting: gsxRestarting };
  }
  const s = gsxState || {};
  const hd = s.handlerData || {};
  let parkings = null;
  if (hd.airport && Array.isArray(hd.airport.parkings)) {
    parkings = hd.airport.parkings.slice(0, 400).map(p => ({
      uiName: p.uiName, uiGateName: p.uiGateName, bglName: p.bglName,
      gate: p.gate, number: p.number, name: p.name
    }));
  }
  return {
    available: gsxConnected,
    running: gsxRunning,
    restarting: gsxRestarting,
    state: s.state,
    stateText: s.stateText,
    airport: s.airport,
    parking: s.parking,
    aircraft: s.aircraft,
    airline: s.airline,
    simBrief: s.simBrief,
    simbrief: s.simbrief,
    services: (s.services || []).map(sv => ({
      id: sv.id, displayName: sv.displayName, state: sv.state, stateRaw: sv.stateRaw,
      stateText: sv.stateText, icon: sv.icon, canTrigger: sv.canTrigger, operator: sv.operator,
      waiting: sv.waiting, statusText: sv.statusText, progress: sv.progress,
      progressText: sv.progressText, detail: sv.detail
    })),
    menuShown: !!s.menuShown,
    menu: s.menu ? {
      title: s.menu.title, header: s.menu.header, subtitle: s.menu.subtitle,
      layout: s.menu.layout, entries: s.menu.entries || [], disabled: s.menu.disabled || [],
      iconWide: s.menu.iconWide || [], iconsSvg: s.menu.iconsSvg || s.menu.icons || []
    } : null,
    message: s.message,
    receipt: s.receipt ? { operator: s.receipt.operator, logo: s.receipt.logo, hasHtml: !!s.receipt.html } : null,
    prompt: s.prompt,
    search: s.search,
    startup: s.startup,
    handlerData: {
      aircraft: hd.aircraft ? { icaoType: hd.aircraft.icaoType, title: hd.aircraft.title, liveryName: hd.aircraft.liveryName } : null,
      airport: hd.airport ? { icao: hd.airport.icao, name: hd.airport.name } : null,
      gate: hd.gate ? { uiName: hd.gate.uiName, gate: hd.gate.gate } : null,
      simbrief: hd.simbrief ? {
        callsign: hd.simbrief.callsign, passengers: hd.simbrief.passengers,
        route: hd.simbrief.route, origin: hd.simbrief.origin, destination: hd.simbrief.destination,
        plan_ramp: hd.simbrief.plan_ramp, airline: hd.simbrief.airline,
        flight_number: hd.simbrief.flight_number, aircraft_type: hd.simbrief.aircraft_type
      } : null,
      parkings
    }
  };
}
function scheduleGsxBroadcast() {
  if (gsxBroadcastTimer) return;
  gsxBroadcastTimer = setTimeout(() => {
    gsxBroadcastTimer = null;
    broadcast({ type: 'gsx', data: compactGsx() });
  }, 60);
}

class GsxWsClient {
  constructor() {
    this.socket = null;
    this.state = { buf: Buffer.alloc(0) };
    this.closed = false;
  }
  connect(port) {
    this.cleanup();
    this.closed = false;
    this.state = { buf: Buffer.alloc(0) };
    const key = crypto.randomBytes(16).toString('base64');
    const req = http.request({
      host: '127.0.0.1', port, path: '/', method: 'GET',
      headers: {
        Connection: 'Upgrade', Upgrade: 'websocket',
        'Sec-WebSocket-Key': key, 'Sec-WebSocket-Version': '13'
      }
    });
    req.setTimeout(4000);
    req.on('upgrade', (res, socket, head) => {
      req.setTimeout(0);
      this.socket = socket;
      gsxConnected = true;
      gsxRestarting = false;
      log(`GSX Remote API verbunden (Port ${port})`);
      socket.on('data', chunk => parseFrames(this.state, chunk, (op, payload) => {
        if (op === 1) {
          let msg; try { msg = JSON.parse(payload.toString('utf8')); } catch (e) { return; }
          this.onMessage(msg);
        } else if (op === 8) {
          socket.end();
        } else if (op === 9) {
          try { socket.write(wsFrame(10, payload)); } catch (e) {}
        }
      }));
      socket.on('close', () => this.onClose());
      socket.on('error', () => this.onClose());
      if (head && head.length) parseFrames(this.state, head, () => {});
      this.send({ type: 'subscribe', channels: ['state', 'prompts', 'toasts'] });
      scheduleGsxBroadcast();
    });
    req.on('response', res => { res.resume(); this.onClose(); });
    req.on('error', () => this.onClose());
    req.on('timeout', () => { req.destroy(); this.onClose(); });
    req.end();
  }
  onClose() {
    if (this.closed) return;
    this.closed = true;
    if (gsxConnected) log('GSX Remote API getrennt – neuer Versuch in 2 s');
    gsxConnected = false;
    if (gsxClient === this) gsxClient = null;
    scheduleGsxBroadcast();
    clearTimeout(gsxConnectTimer);
    gsxConnectTimer = setTimeout(startGsxClient, 2000);
  }
  cleanup() {
    if (this.socket) { try { this.socket.destroy(); } catch (e) {} this.socket = null; }
  }
  send(obj) {
    if (!this.socket || !this.socket.writable) return false;
    try {
      const payload = Buffer.from(JSON.stringify(obj));
      const mask = crypto.randomBytes(4);
      let head;
      if (payload.length < 126) { head = Buffer.alloc(2); head[1] = 0x80 | payload.length; }
      else if (payload.length < 65536) { head = Buffer.alloc(4); head[1] = 0x80 | 126; head.writeUInt16BE(payload.length, 2); }
      else { head = Buffer.alloc(10); head[1] = 0x80 | 127; head.writeBigUInt64BE(BigInt(payload.length), 2); }
      head[0] = 0x81;
      const masked = Buffer.from(payload);
      for (let i = 0; i < masked.length; i++) masked[i] ^= mask[i & 3];
      this.socket.write(Buffer.concat([head, mask, masked]));
      return true;
    } catch (e) { return false; }
  }
  onMessage(msg) {
    if (!msg || typeof msg !== 'object') return;
    if (msg.type === 'hello') {
      gsxRunning = !!msg.gsxRunning;
      scheduleGsxBroadcast();
    } else if (msg.type === 'snapshot') {
      gsxState = Object.assign({}, msg);
      if (typeof msg.state === 'number' || typeof msg.state === 'string') gsxRunning = gsxRunning || true;
      scheduleGsxBroadcast();
    } else if (msg.type === 'patch') {
      if (typeof msg.path === 'string' && msg.path.startsWith('/')) {
        if (!gsxState) gsxState = {};
        const key = msg.path.slice(1);
        if (msg.value === null) delete gsxState[key]; else gsxState[key] = msg.value;
        scheduleGsxBroadcast();
      }
    } else if (msg.type === 'event') {
      if (msg.topic === 'engine') {
        gsxRunning = !!msg.gsxRunning;
        if (msg.restarting) gsxRestarting = true;
        if (msg.gsxRunning) gsxRestarting = false;
        scheduleGsxBroadcast();
      } else if (msg.topic === 'startup' && msg.model) {
        if (!gsxState) gsxState = {};
        gsxState.startup = msg.model;
        scheduleGsxBroadcast();
      }
    } else if (msg.type === 'result') {
      const id = msg.id != null ? String(msg.id) : null;
      if (id && pendingGsx.has(id)) {
        const client = pendingGsx.get(id);
        pendingGsx.delete(id);
        client.send({ type: 'gsx-result', id, ok: !!msg.ok, payload: msg.payload, error: msg.error });
      }
    }
  }
}
function startGsxClient() {
  const port = readGsxPort();
  if (gsxClient) { gsxClient.closed = true; gsxClient.cleanup(); }
  gsxClient = new GsxWsClient();
  gsxClient.connect(port);
}

/* ------------------------------------------------------------------ */
/* Update-Funktion (ZIP)                                               */
/* ------------------------------------------------------------------ */
function parseZip(buf) {
  let eocd = -1;
  const min = Math.max(0, buf.length - 65557);
  for (let i = buf.length - 22; i >= min; i--) {
    if (buf.readUInt32LE(i) === 0x06054b50) { eocd = i; break; }
  }
  if (eocd < 0) throw new Error('Kein gültiges ZIP-Archiv');
  const count = buf.readUInt16LE(eocd + 10);
  const cdOffset = buf.readUInt32LE(eocd + 16);
  if (count === 0xffff || cdOffset === 0xffffffff) throw new Error('ZIP64 wird nicht unterstützt');
  let p = cdOffset;
  const entries = [];
  for (let n = 0; n < count; n++) {
    if (p + 46 > buf.length || buf.readUInt32LE(p) !== 0x02014b50) throw new Error('ZIP-Zentralverzeichnis beschädigt');
    const method = buf.readUInt16LE(p + 10);
    const compSize = buf.readUInt32LE(p + 20);
    const uncompSize = buf.readUInt32LE(p + 24);
    const nameLen = buf.readUInt16LE(p + 28);
    const extraLen = buf.readUInt16LE(p + 30);
    const commentLen = buf.readUInt16LE(p + 32);
    const localOffset = buf.readUInt32LE(p + 42);
    const attr = buf.readUInt32LE(p + 38);
    const name = buf.toString('utf8', p + 46, p + 46 + nameLen).replace(/\\/g, '/');
    p += 46 + nameLen + extraLen + commentLen;
    if (compSize === 0xffffffff || uncompSize === 0xffffffff || localOffset === 0xffffffff) throw new Error('ZIP64 wird nicht unterstützt');
    if (name.endsWith('/')) continue;
    if (((attr >>> 16) & 0o170000) === 0o120000) throw new Error('Symlinks im ZIP sind nicht erlaubt');
    if (name.startsWith('/') || name.includes('../') || name.includes('\0')) throw new Error('Ungültiger Pfad im ZIP: ' + name);
    if (uncompSize > 30 * 1024 * 1024) throw new Error('Datei im ZIP zu groß: ' + name);
    if (localOffset + 30 > buf.length || buf.readUInt32LE(localOffset) !== 0x04034b50) throw new Error('ZIP-Lokalkopf beschädigt');
    const lNameLen = buf.readUInt16LE(localOffset + 26);
    const lExtraLen = buf.readUInt16LE(localOffset + 28);
    const dataStart = localOffset + 30 + lNameLen + lExtraLen;
    if (dataStart + compSize > buf.length) throw new Error('ZIP-Daten beschädigt');
    const comp = buf.subarray(dataStart, dataStart + compSize);
    let data;
    if (method === 0) data = Buffer.from(comp);
    else if (method === 8) data = zlib.inflateRawSync(comp, { maxOutputLength: 30 * 1024 * 1024 });
    else throw new Error('Nicht unterstützte ZIP-Kompression: ' + method);
    entries.push({ name, data });
  }
  return entries;
}
function copyDir(src, dst) {
  fs.mkdirSync(dst, { recursive: true });
  for (const ent of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, ent.name), d = path.join(dst, ent.name);
    if (ent.isDirectory()) copyDir(s, d);
    else fs.copyFileSync(s, d);
  }
}
function allowedAppFile(name) {
  if (!name || name.endsWith('/')) return false;
  if (name === 'manifest.json' || name === 'server.js' || name === 'config.json') return false;
  if (name.includes('..') || name.startsWith('/')) return false;
  return name === 'index.html' || name.startsWith('assets/') || name === 'favicon.ico' || name === 'README.txt';
}
function compareVersions(a, b) {
  const pa = String(a || '').split('.').map(x => parseInt(x.replace(/[^0-9].*$/, ''), 10) || 0);
  const pb = String(b || '').split('.').map(x => parseInt(x.replace(/[^0-9].*$/, ''), 10) || 0);
  for (let i = 0; i < Math.max(pa.length, pb.length); i++) {
    const d = (pa[i] || 0) - (pb[i] || 0);
    if (d) return d > 0 ? 1 : -1;
  }
  return 0;
}
function handleUpdateZip(buf) {
  const entries = parseZip(buf);
  const map = new Map(entries.map(e => [e.name, e.data]));
  if (!map.has('manifest.json')) throw new Error('manifest.json fehlt im Update-ZIP');
  let manifest;
  try { manifest = JSON.parse(map.get('manifest.json').toString('utf8')); } catch (e) { throw new Error('manifest.json ist kein gültiges JSON'); }
  if (!manifest.version || typeof manifest.version !== 'string') throw new Error('manifest.json: version fehlt');
  if (!/^[0-9A-Za-z][0-9A-Za-z._-]{0,31}$/.test(manifest.version)) throw new Error('manifest.json: ungültige Versionsangabe');
  if (manifest.minServerVersion && compareVersions(String(manifest.minServerVersion), serverVersion) > 0) {
    throw new Error(`Update benötigt Server-Version ${manifest.minServerVersion}`);
  }
  const files = entries.filter(e => allowedAppFile(e.name));
  if (!map.has('index.html')) throw new Error('index.html fehlt im Update-ZIP');
  const declared = Array.isArray(manifest.files) ? manifest.files : [];
  if (declared.length) {
    for (const f of declared) {
      if (!map.has(f.path)) throw new Error('Im Manifest deklarierte Datei fehlt: ' + f.path);
      if (f.sha256) {
        const h = crypto.createHash('sha256').update(map.get(f.path)).digest('hex');
        if (h !== String(f.sha256).toLowerCase()) throw new Error('Prüfsumme stimmt nicht: ' + f.path);
      }
    }
  }
  if (map.has('server.js')) {
    try { new vm.Script(map.get('server.js').toString('utf8'), { filename: 'server.js' }); }
    catch (e) { throw new Error('server.js im Update enthält Syntaxfehler: ' + e.message); }
  }
  const stamp = new Date().toISOString().replace(/[:.]/g, '-');
  const staging = path.join(ROOT, '.staging-' + stamp);
  const backup = path.join(BACKUP_DIR, `${serverVersion}-${stamp}`);
  try {
    fs.mkdirSync(staging, { recursive: true });
    for (const f of files) {
      const dest = path.join(staging, f.name);
      const resolved = path.resolve(dest);
      if (!resolved.startsWith(path.resolve(staging) + path.sep)) throw new Error('Ungültiger Pfad: ' + f.name);
      fs.mkdirSync(path.dirname(dest), { recursive: true });
      fs.writeFileSync(dest, f.data);
    }
    if (fs.existsSync(APP_DIR)) {
      fs.mkdirSync(BACKUP_DIR, { recursive: true });
      copyDir(APP_DIR, backup);
      fs.rmSync(APP_DIR, { recursive: true, force: true });
    }
    fs.renameSync(staging, APP_DIR);
  } catch (e) {
    try { fs.rmSync(staging, { recursive: true, force: true }); } catch (_) {}
    if (!fs.existsSync(APP_DIR) && fs.existsSync(backup)) {
      try { copyDir(backup, APP_DIR); } catch (_) {}
    }
    throw e;
  }
  let restart = false;
  if (map.has('server.js')) {
    fs.writeFileSync(path.join(ROOT, 'server.js.next'), map.get('server.js'));
    restart = true;
  }
  serverVersion = manifest.version;
  try {
    const cfg = JSON.parse(fs.readFileSync(CONFIG_FILE, 'utf8'));
    cfg.appVersion = manifest.version;
    fs.writeFileSync(CONFIG_FILE, JSON.stringify(cfg, null, 2));
    config = cfg;
  } catch (e) { /* ignore */ }
  const result = { ok: true, version: manifest.version, notes: manifest.notes || '', files: files.length, restart };
  if (restart) {
    setTimeout(() => {
      try {
        fs.copyFileSync(path.join(ROOT, 'server.js.next'), path.join(ROOT, 'server.js'));
        fs.rmSync(path.join(ROOT, 'server.js.next'), { force: true });
        log('Server-Update installiert – Neustart...');
        const child = spawn(process.execPath, [__filename], { cwd: ROOT, detached: true, stdio: 'ignore', env: process.env });
        child.unref();
        setTimeout(() => process.exit(0), 250);
      } catch (e) { log('Neustart fehlgeschlagen:', e.message); }
    }, 1200);
  }
  return result;
}

/* ------------------------------------------------------------------ */
/* HTTP-Router                                                         */
/* ------------------------------------------------------------------ */
const MIME = {
  '.html': 'text/html; charset=utf-8', '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.ico': 'image/x-icon',
  '.woff2': 'font/woff2', '.txt': 'text/plain; charset=utf-8'
};
function serveStatic(req, res, urlPath) {
  let rel = decodeURIComponent(urlPath.split('?')[0]);
  if (rel === '/' || rel === '') rel = '/index.html';
  if (rel === '/config.json') return serveFile(res, CONFIG_FILE, '.json');
  if (rel === '/health') return sendJson(res, 200, { ok: true, version: serverVersion, gsx: gsxConnected, telemetry: !!latestTelemetry });
  const safeRel = path.normalize(rel).replace(/^([/\\])+/, '');
  if (safeRel.includes('..')) { res.writeHead(403); return res.end('Forbidden'); }
  let file = path.join(APP_DIR, safeRel);
  if (!path.resolve(file).startsWith(path.resolve(APP_DIR))) { res.writeHead(403); return res.end('Forbidden'); }
  if (!fs.existsSync(file) || fs.statSync(file).isDirectory()) {
    if (!path.extname(safeRel) && safeRel !== 'assets' && !safeRel.startsWith('assets/')) file = path.join(APP_DIR, 'index.html');
    else { res.writeHead(404); return res.end('Not found'); }
  }
  serveFile(res, file, path.extname(file));
}
function serveFile(res, file, ext) {
  fs.readFile(file, (err, data) => {
    if (err) { res.writeHead(404); return res.end('Not found'); }
    res.writeHead(200, {
      'Content-Type': MIME[ext] || 'application/octet-stream',
      'Content-Length': data.length,
      'Cache-Control': ext === '.html' ? 'no-store' : 'no-cache'
    });
    res.end(data);
  });
}

const server = http.createServer(async (req, res) => {
  try {
    const u = new URL(req.url, 'http://localhost');
    if (req.method === 'GET' && u.pathname === '/api/session') {
      return sendJson(res, 200, { token: UPDATE_TOKEN, version: serverVersion, host: HOST, port: PORT });
    }
    if (req.method === 'GET' && u.pathname === '/api/simbrief') {
      // Unterstützt sowohl die numerische Pilot-ID (userid) als auch den SimBrief-Benutzernamen (username).
      let userid = (u.searchParams.get('userid') || '').trim();
      let username = (u.searchParams.get('username') || '').trim();
      const user = (u.searchParams.get('user') || '').trim();
      if (!userid && !username && user) {
        if (/^\d{1,12}$/.test(user)) userid = user; else username = user;
      }
      if (!userid && username && /^\d{1,12}$/.test(username)) { userid = username; username = ''; }
      if (userid && !/^\d{1,12}$/.test(userid)) return sendJson(res, 400, { ok: false, error: 'Ungültige SimBrief-Pilot-ID (nur Ziffern)' });
      if (username && !/^[A-Za-z0-9_.@-]{1,64}$/.test(username)) return sendJson(res, 400, { ok: false, error: 'Ungültiger SimBrief-Benutzername' });
      if (!userid && !username) return sendJson(res, 400, { ok: false, error: 'Bitte SimBrief-Benutzername oder Pilot-ID angeben' });
      const query = (userid ? 'userid=' + encodeURIComponent(userid) : 'username=' + encodeURIComponent(username)) + '&json=1&client=NordlichtIFE';
      try {
        const raw = await httpGet('https://www.simbrief.com/api/xml.fetcher.php?' + query);
        const text = raw.toString('utf8').trim();
        let json;
        try { json = JSON.parse(text); }
        catch (e) { return sendJson(res, 502, { ok: false, error: 'SimBrief lieferte kein JSON (evtl. falsche ID oder kein Flugplan)' }); }
        if (json && json.fetch && json.fetch.status && !/success/i.test(json.fetch.status)) {
          return sendJson(res, 404, { ok: false, error: 'SimBrief: ' + json.fetch.status });
        }
        return sendJson(res, 200, { ok: true, ofp: json });
      } catch (e) {
        let detail = e.message;
        if (e.body) {
          try {
            const j = JSON.parse(e.body);
            if (j && j.fetch && j.fetch.status) detail = j.fetch.status;
          } catch (_) {}
        }
        if (e.status === 400) return sendJson(res, 404, { ok: false, error: 'SimBrief: ' + (detail === 'HTTP 400' ? 'Benutzer unbekannt oder kein Flugplan vorhanden' : detail) });
        if (e.status === 429) return sendJson(res, 429, { ok: false, error: 'SimBrief: zu viele Anfragen – bitte kurz warten' });
        return sendJson(res, 502, { ok: false, error: 'SimBrief nicht erreichbar: ' + detail });
      }
    }
    if (req.method === 'POST' && u.pathname === '/api/telemetry') {
      const body = await readBody(req, 1024 * 1024);
      let obj; try { obj = JSON.parse(body.toString('utf8')); } catch (e) { return sendJson(res, 400, { ok: false, error: 'Ungültiges JSON' }); }
      const t = handleTelemetry(obj);
      return sendJson(res, 200, { ok: true, telemetry: t });
    }
    if (req.method === 'POST' && u.pathname === '/api/update') {
      if (req.headers['x-update-token'] !== UPDATE_TOKEN) return sendJson(res, 403, { ok: false, error: 'Ungültiges Update-Token' });
      const body = await readBody(req);
      try {
        const result = handleUpdateZip(body);
        broadcast({ type: 'update-installed', version: result.version, restart: result.restart });
        return sendJson(res, 200, result);
      } catch (e) {
        return sendJson(res, 400, { ok: false, error: e.message });
      }
    }
    if (req.method === 'GET' || req.method === 'HEAD') return serveStatic(req, res, u.pathname);
    res.writeHead(405); res.end('Method not allowed');
  } catch (e) {
    log('HTTP-Fehler:', e.message);
    try { sendJson(res, e.code === 413 ? 413 : 500, { ok: false, error: e.message }); } catch (_) {}
  }
});

server.on('upgrade', (req, socket) => {
  const u = new URL(req.url, 'http://localhost');
  if (u.pathname === '/ws' || u.pathname === '/' || u.pathname === '') return wsAccept(req, socket);
  socket.destroy();
});
server.on('error', err => {
  if (err.code === 'EADDRINUSE') {
    log(`Port ${PORT} belegt – warte auf Freiwerden (Neustart nach Update)...`);
    setTimeout(() => { try { server.listen(PORT, HOST); } catch (e) {} }, 400);
  } else {
    log('Serverfehler:', err.message);
  }
});
server.listen(PORT, HOST, () => {
  log(`Nordlicht IFE ${serverVersion} läuft auf http://localhost:${PORT} (Bind: ${HOST})`);
  log('Update-Funktion in der Pilotenhilfe unter Einstellungen -> Update.');
  startGsxClient();
});
process.on('SIGINT', () => { log('Beende Server.'); process.exit(0); });
process.on('SIGTERM', () => process.exit(0));
