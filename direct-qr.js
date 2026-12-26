/* QuorumVault direct-QR alternative (26 Dec 2026)
   Free, no Reown / WalletConnect project ID and no relay account.
   The QR encodes a wallet deep link that opens this dApp inside the
   phone wallet's own browser, where the injected EIP-1193 provider
   connects (see ?connect=1 handling in index.html). This is not the
   WalletConnect relay protocol, which cannot run without a project ID. */
(function () {
  'use strict';
  var target = location.origin + '/?connect=1#/analyze';
  var hostPath = location.host + '/?connect=1#/analyze';
  var LINKS = {
    MetaMask: 'https://metamask.app.link/dapp/' + hostPath,
    Trust: 'https://link.trustwallet.com/open_url?coin_id=60&url=' + encodeURIComponent(target),
    Coinbase: 'https://go.cb-w.com/dapp?cb_url=' + encodeURIComponent(target)
  };
  function qrSvg(text) {
    var q = window.qrcode(0, 'M');
    q.addData(text);
    q.make();
    return q.createSvgTag({ cellSize: 5, margin: 16, scalable: true });
  }
  function enhance() {
    var existing=document.getElementById('qv-direct-qr'); if(existing){var d=existing.closest('[role="dialog"]'); if(d)Array.prototype.forEach.call(d.querySelectorAll('canvas'),function(c){c.style.display='none';}); return;} if(typeof window.qrcode!=='function')return;
    var anchor = Array.prototype.find.call(document.querySelectorAll('a'), function (a) {
      return /MetaMask app/i.test(a.textContent || '');
    });
    if (!anchor) return;
    var box = document.createElement('div');
    box.id = 'qv-direct-qr';
    box.setAttribute('data-qv-direct-qr', 'no-project-id');
    box.style.cssText = 'margin:12px auto;text-align:center;max-width:300px';
    var tabs = document.createElement('div');
    tabs.style.cssText = 'display:flex;gap:6px;justify-content:center;margin-bottom:10px;flex-wrap:wrap';
    var qr = document.createElement('div');
    qr.id = 'qv-direct-qr-code';
    qr.style.cssText = 'background:#fff;padding:8px;border-radius:12px;line-height:0';
    var label = document.createElement('p');
    label.id = 'qv-direct-qr-label';
    label.style.cssText = 'font-size:12px;opacity:.85;margin:8px 0';
    var copy = document.createElement('button');
    copy.type = 'button';
    copy.textContent = 'Copy direct link';
    copy.style.cssText = 'cursor:pointer;padding:6px 12px;border-radius:8px';
    var current = LINKS.MetaMask;
    function show(name) {
      current = LINKS[name];
      qr.innerHTML = qrSvg(current);
      var svg = qr.querySelector('svg');
      if (svg) { svg.style.width = '220px'; svg.style.height = '220px'; }
      label.textContent = 'Scan with your phone camera to open QuorumVault in ' + name +
        ', then approve the connection there. No Reown/WalletConnect project ID needed.';
      Array.prototype.forEach.call(tabs.children, function (b) {
        b.setAttribute('aria-pressed', String(b.textContent === name));
        b.style.fontWeight = b.textContent === name ? '700' : '400';
      });
    }
    Object.keys(LINKS).forEach(function (name) {
      var b = document.createElement('button');
      b.type = 'button';
      b.textContent = name;
      b.style.cssText = 'cursor:pointer;padding:6px 12px;border-radius:999px';
      b.addEventListener('click', function () { show(name); });
      tabs.appendChild(b);
    });
    copy.addEventListener('click', function () {
      if (navigator.clipboard) navigator.clipboard.writeText(current);
      copy.textContent = 'Copied';
      setTimeout(function () { copy.textContent = 'Copy direct link'; }, 1500);
    });
    box.appendChild(tabs);
    box.appendChild(qr);
    box.appendChild(label);
    box.appendChild(copy);
    var section = anchor.closest('[role="dialog"]') || anchor.parentElement;
    anchor.parentElement.insertBefore(box, anchor);
    show('MetaMask');
    /* Hide the older static single-wallet canvas so only one QR shows. */
    Array.prototype.forEach.call(section.querySelectorAll('canvas'), function (c) {
      c.style.display = 'none';
    });
  }
  new MutationObserver(function () { enhance(); }).observe(document.documentElement, { childList: true, subtree: true });
  document.addEventListener('DOMContentLoaded', enhance);
  enhance();
})();
