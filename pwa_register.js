/* Harmain Import & exports — Service Worker Registration & Install Prompt */
(function () {
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('/sw.js').catch(function (err) {
        console.warn('PWA service worker registration skipped:', err);
      });
    });
  }

  let deferredPrompt = null;
  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault();
    deferredPrompt = e;

    if (sessionStorage.getItem('harmain_pwa_dismissed') === '1') return;
    if (document.getElementById('harmain-install-pill')) return;

    const pill = document.createElement('div');
    pill.id = 'harmain-install-pill';
    pill.setAttribute('role', 'dialog');
    pill.setAttribute('aria-label', 'Install Harmain app');
    pill.style.cssText = [
      'position:fixed',
      'left:16px',
      'right:16px',
      'bottom:16px',
      'max-width:360px',
      'margin:0 auto',
      'z-index:9999',
      'display:flex',
      'align-items:center',
      'gap:10px',
      'background:#0a2037',
      'color:#F8FAFC',
      'border:1px solid rgba(201,162,75,0.55)',
      'border-radius:14px',
      'padding:10px 12px',
      'box-shadow:0 12px 32px rgba(0,0,0,0.35)',
      'font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif',
      'font-size:13px'
    ].join(';');

    pill.innerHTML =
      '<img src="/favicon-192x192.png" alt="" style="width:36px;height:36px;border-radius:8px;flex-shrink:0;" />' +
      '<div style="flex:1;line-height:1.3;"><strong style="display:block;font-size:13px;">Install Harmain App</strong><span style="color:#CBD5E1;font-size:11px;">Quick access from your home screen</span></div>' +
      '<button id="harmain-install-btn" type="button" style="background:#C9A24B;color:#09182D;border:none;border-radius:9px;padding:7px 12px;font-weight:700;font-size:12px;cursor:pointer;">Install</button>' +
      '<button id="harmain-install-close" type="button" aria-label="Dismiss" style="background:transparent;color:#CBD5E1;border:none;font-size:18px;line-height:1;padding:2px 4px;cursor:pointer;">&times;</button>';

    document.body.appendChild(pill);

    document.getElementById('harmain-install-btn').addEventListener('click', function () {
      if (!deferredPrompt) return;
      deferredPrompt.prompt();
      deferredPrompt.userChoice.finally(function () {
        deferredPrompt = null;
        pill.remove();
      });
    });

    document.getElementById('harmain-install-close').addEventListener('click', function () {
      sessionStorage.setItem('harmain_pwa_dismissed', '1');
      pill.remove();
    });
  });

  window.addEventListener('appinstalled', function () {
    const existing = document.getElementById('harmain-install-pill');
    if (existing) existing.remove();
  });
})();