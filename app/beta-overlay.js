/**
 * IFE Hub – Beta Status Overlay
 * Zeigt prominent an, dass die App noch im Entwicklungsbefind ist.
 */

(function() {
  'use strict';

  const BETA_OVERLAY = document.createElement('div');
  BETA_OVERLOAD.classList.add('beta-overlay');
  BETA_OVERLAY.innerHTML = `
    <div class="beta-badge">
      ⚠️ BETA STATUS
      <span class="beta-desc">Diese App befindet sich noch im Entwicklungsstadion. Fehler können auftreten.</span>
      <button class="beta-close" aria-label="Beta-Badde schließen">✕</button>
    </div>
    <div class="beta-links">
      <a href="https://github.com/DEIN_USERNAME/ife-hub/issues/new?template=.bug-report.yml" target="_blank">Bug melden</a> | 
      <a href="./BETA_DISCLAIMER.md" target="_blank">Beta-Dokumentation</a>
    </div>
  `;

  // Hinzufügen zum Statusbar nach Logo
  const statusbar = document.getElementById('statusbar');
  if (statusbar && !document.querySelector('.beta-badge')) {
    const logo = document.getElementById('brandLogo');
    const brandName = document.getElementById('brandName');
    
    // Nach dem Branding-Name einfügen
    if (brandName) {
      const parent = brandName.parentElement;
      parent.insertBefore(BETA_OVERLAY, null);
    } else {
      statusbar.appendChild(BETA_OVERLAY);
    }

    // Overlay nach 5 Sekunden automatisch anzeigen wenn nicht geschlossen
    setTimeout(() => {
      if (!BETA_OVERLAY.classList.contains('dismissed')) {
        BETA_OVERLOAD.style.animation = 'fade-in 0.3s ease';
      }
    }, 5000);

    // Close Button Event Handler
    const closeBtn = BETA_OVERLAY.querySelector('.beta-close');
    if (closeBtn) {
      closeBtn.addEventListener('click', function() {
        BETA_OVERLAY.classList.add('dismissed');
        localStorage.setItem('ife-hub-beta-dismissed', 'true');
        this.parentElement.style.display = 'none';
      });

      // Lokal gespeicherte Präferenz prüfen
      if (localStorage.getItem('ife-hub-beta-dismissed') === 'true') {
        BETA_OVERLAY.classList.add('dismissed');
        const parent = BETA_OVERLAY.parentElement;
        parent.querySelector('.beta-badge')?.remove();
      }
    }

    // Animation Styles
    const style = document.createElement('style');
    style.textContent = `
      @keyframes fade-in {
        from { opacity: 0; transform: translateY(-10px); }
        to { opacity: 1; transform: translateY(0); }
      }

      .beta-badge {
        display: flex; align-items: center; gap: 8px; padding: 6px 12px;
        border-radius: 6px; background: rgba(95, 214, 230, 0.15); border: 1px solid var(--line);
        font-size: 11px; color: var(--cyan2); animation: fade-in 0.3s ease;
      }

      .beta-desc { font-size: 9px; color: var(--muted); max-width: 250px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }

      .beta-close { 
        background: none; border: none; cursor: pointer; font-size: 14px; padding: 0; line-height: 1;
        color: var(--muted); transition: color 0.2s; margin-left: 6px;
      }
      .beta-close:hover { color: var(--cyan2); }

      .beta-links { display: flex; gap: 4px; font-size: 9px; opacity: 0; pointer-events: none; transition: opacity 0.3s ease; }
      .beta-links a { color: var(--cyan2); text-decoration: underline; }
      
      @media (max-width: 600px) {
        .beta-badge { padding: 5px 8px; font-size: 10px; }
        .beta-desc { display: none; }
        .beta-links { opacity: 1; pointer-events: auto; }
      }
    `;
    document.head.appendChild(style);
  }

})();