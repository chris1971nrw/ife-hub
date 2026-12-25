#!/usr/bin/env node
'use strict';
/*
 * Erstellt update.zip ohne externe Abhängigkeiten (nur Node.js oder Bun).
 * Aufruf:  node tools/make-update.js [--include-server] [--out update.zip]
 * Dateien: app/index.html -> index.html, app/assets/** -> assets/**, optional server.js
 * Manifest: { version, notes, files:[{path, sha256}] }
 */
const fs = require('fs');
const path = require('path');
const zlib = require('zlib');
const crypto = require('crypto');

const ROOT = path.resolve(__dirname, '..');
const args = process.argv.slice(2);
let outFile = path.join(ROOT, 'update.zip');
let includeServer = false;
for (let i = 0; i < args.length; i++) {
  if (args[i] === '--include-server' || args[i] === '-s') includeServer = true;
  else if (args[i] === '--out' || args[i] === '-o') { outFile = path.resolve(args[++i] || outFile); }
  else if (!args[i].startsWith('-')) outFile = path.resolve(args[i]);
}

let version = '1.0.0';
try {
  const cfg = JSON.parse(fs.readFileSync(path.join(ROOT, 'config.json'), 'utf8'));
  if (cfg.appVersion) version = String(cfg.appVersion);
} catch (e) { /* Standardversion */ }

const entries = [];
function addFile(rel, data) {
  entries.push({ name: rel.replace(/\\/g, '/'), data: Buffer.isBuffer(data) ? data : Buffer.from(data) });
}
function addTree(dir, prefix) {
  if (!fs.existsSync(dir)) return;
  for (const ent of fs.readdirSync(dir, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) {
    const full = path.join(dir, ent.name);
    const rel = prefix + '/' + ent.name;
    if (ent.isDirectory()) addTree(full, rel);
    else if (ent.isFile()) addFile(rel, fs.readFileSync(full));
  }
}

const indexFile = path.join(ROOT, 'app', 'index.html');
if (!fs.existsSync(indexFile)) { console.error('app/index.html fehlt'); process.exit(1); }
addFile('index.html', fs.readFileSync(indexFile));
addTree(path.join(ROOT, 'app', 'assets'), 'assets');
if (includeServer) {
  const srv = path.join(ROOT, 'server.js');
  if (!fs.existsSync(srv)) { console.error('server.js fehlt'); process.exit(1); }
  addFile('server.js', fs.readFileSync(srv));
}

const manifest = {
  version,
  notes: 'Update auf Version ' + version,
  files: entries.map(e => ({ path: e.name, sha256: crypto.createHash('sha256').update(e.data).digest('hex') }))
};
addFile('manifest.json', JSON.stringify(manifest, null, 2));

/* ---------- ZIP-Erzeugung (deflate, UTF-8, keine externen Tools) ---------- */
const CRC_TABLE = (() => {
  const t = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1);
    t[n] = c >>> 0;
  }
  return t;
})();
function crc32(buf) {
  let c = 0xFFFFFFFF;
  for (let i = 0; i < buf.length; i++) c = CRC_TABLE[(c ^ buf[i]) & 0xFF] ^ (c >>> 8);
  return (c ^ 0xFFFFFFFF) >>> 0;
}
function dosDateTime(d) {
  const time = ((d.getHours() & 0x1F) << 11) | ((d.getMinutes() & 0x3F) << 5) | ((d.getSeconds() >> 1) & 0x1F);
  const date = (((d.getFullYear() - 1980) & 0x7F) << 9) | (((d.getMonth() + 1) & 0x0F) << 5) | (d.getDate() & 0x1F);
  return { time, date };
}
const now = new Date();
const dt = dosDateTime(now);
const localParts = [], centralParts = [];
let offset = 0;
for (const e of entries) {
  const nameBuf = Buffer.from(e.name, 'utf8');
  const raw = e.data;
  const comp = zlib.deflateRawSync(raw, { level: 9 });
  const useDeflate = comp.length < raw.length;
  const body = useDeflate ? comp : raw;
  const method = useDeflate ? 8 : 0;
  const crc = crc32(raw);

  const local = Buffer.alloc(30);
  local.writeUInt32LE(0x04034b50, 0);
  local.writeUInt16LE(20, 4);
  local.writeUInt16LE(0x0800, 6); // UTF-8
  local.writeUInt16LE(method, 8);
  local.writeUInt16LE(dt.time, 10);
  local.writeUInt16LE(dt.date, 12);
  local.writeUInt32LE(crc, 14);
  local.writeUInt32LE(body.length, 18);
  local.writeUInt32LE(raw.length, 22);
  local.writeUInt16LE(nameBuf.length, 26);
  local.writeUInt16LE(0, 28);
  localParts.push(local, nameBuf, body);

  const central = Buffer.alloc(46);
  central.writeUInt32LE(0x02014b50, 0);
  central.writeUInt16LE(0x031E, 4); // Unix, Version 3.0
  central.writeUInt16LE(20, 6);
  central.writeUInt16LE(0x0800, 8);
  central.writeUInt16LE(method, 10);
  central.writeUInt16LE(dt.time, 12);
  central.writeUInt16LE(dt.date, 14);
  central.writeUInt32LE(crc, 16);
  central.writeUInt32LE(body.length, 20);
  central.writeUInt32LE(raw.length, 24);
  central.writeUInt16LE(nameBuf.length, 28);
  central.writeUInt16LE(0, 30); // extra
  central.writeUInt16LE(0, 32); // comment
  central.writeUInt16LE(0, 34); // disc
  central.writeUInt16LE(0, 36); // internal attrs
  central.writeUInt32LE((0o100644 << 16) >>> 0, 38); // external attrs: reguläre Datei
  central.writeUInt32LE(offset, 42);
  centralParts.push(central, nameBuf);

  offset += 30 + nameBuf.length + body.length;
}
const centralBuf = Buffer.concat(centralParts);
const eocd = Buffer.alloc(22);
eocd.writeUInt32LE(0x06054b50, 0);
eocd.writeUInt16LE(0, 4);
eocd.writeUInt16LE(0, 6);
eocd.writeUInt16LE(entries.length, 8);
eocd.writeUInt16LE(entries.length, 10);
eocd.writeUInt32LE(centralBuf.length, 12);
eocd.writeUInt32LE(offset, 16);
eocd.writeUInt16LE(0, 20);
if (offset + centralBuf.length > 0xFFFFFFFF) { console.error('Update ist zu groß für ZIP ohne ZIP64'); process.exit(1); }
fs.writeFileSync(outFile, Buffer.concat([...localParts, centralBuf, eocd]));
console.log(`Update-Paket erstellt: ${path.relative(process.cwd(), outFile) || outFile} (Version ${version}, ${entries.length} Dateien${includeServer ? ', inkl. server.js' : ''})`);
