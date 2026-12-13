/* IT Junkys cookie consent.
   Google Analytics is only loaded after the visitor clicks "Accept analytics".
   Until then (and after "Reject"), no analytics script is requested and no cookies are set.
   Banner: Reject all / Accept all (equal weight) / Cookie settings (per-category switch).
   Full details: /cookies (cookies.html). */
(function () {
  var GA_ID = 'G-PYFXFZZL59';
  var KEY = 'itj-cookie-consent';      // 'granted' | 'denied', kept in local storage on this device
  var OLD_KEY = 'itj-privacy-notice-seen';

  function get() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function set(v) { try { localStorage.setItem(KEY, v); localStorage.removeItem(OLD_KEY); } catch (e) {} }

  var loaded = false;
  function loadGA() {
    if (!GA_ID || loaded) return;
    loaded = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { dataLayer.push(arguments); };
    gtag('consent', 'default', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'granted' });
    gtag('js', new Date());
    gtag('config', GA_ID, { anonymize_ip: true, allow_google_signals: false, allow_ad_personalization_signals: false });
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(GA_ID);
    document.head.appendChild(s);
  }
  function clearGA() {
    if (window.gtag) gtag('consent', 'update', { analytics_storage: 'denied' });
    document.cookie.split(';').forEach(function (c) {
      var n = c.split('=')[0].trim();
      if (/^_ga/.test(n)) {
        var host = location.hostname.replace(/^www\./, '');
        ['', '; domain=.' + host, '; domain=' + host].forEach(function (d) {
          document.cookie = n + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/' + d;
        });
      }
    });
  }

  var css = '.ckb{position:fixed;left:16px;right:16px;bottom:16px;z-index:90;max-width:600px;margin-right:auto;background:#0B0F19;color:#CBD5E1;border:1px solid rgba(255,255,255,.12);border-radius:24px;padding:20px 22px;box-shadow:0 24px 48px -16px rgba(0,0,0,.55);font:15px/1.55 "Nunito Sans",system-ui,sans-serif}' +
    '.ckb[hidden]{display:none}.ckb h2{margin:0 0 6px;font:800 18px/1.3 Nunito,"Nunito Sans",system-ui,sans-serif;color:#fff}.ckb p{margin:0 0 14px}.ckb a{color:#A9B8FF}' +
    '.ckb .ckr{display:flex;flex-wrap:wrap;gap:10px}' +
    '.ckb button{flex:1 1 140px;min-height:46px;border-radius:999px;padding:0 18px;font:700 15px/1 "Nunito Sans",system-ui,sans-serif;cursor:pointer;border:1px solid #3B5DFF;background:#3B5DFF;color:#fff}' +
    '.ckb button.ckl{flex:1 1 100%;min-height:40px;background:transparent;border-color:rgba(255,255,255,.28);color:#fff}' +
    '.ckb button:hover{filter:brightness(1.08)}.ckb button:focus-visible,.ckb input:focus-visible+.cks{outline:3px solid #A9B8FF;outline-offset:2px}' +
    '.ckb .ckset{margin:0 0 14px;display:grid;gap:10px}.ckb .ckset[hidden]{display:none}' +
    '.ckb .ckrow{display:flex;gap:14px;align-items:flex-start;justify-content:space-between;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.1);border-radius:16px;padding:12px 14px}' +
    '.ckb .ckrow b{display:block;color:#fff}.ckb .ckrow small{display:block;font-size:13.5px;color:#94A3B8}' +
    '.ckb .cksw{position:relative;flex:none;margin-top:2px}.ckb .cksw input{position:absolute;inset:0;z-index:1;opacity:0;width:100%;height:100%;margin:0;cursor:pointer}' +
    '.ckb .cks{display:block;width:46px;height:26px;border-radius:999px;background:#475569;position:relative;transition:background .2s}' +
    '.ckb .cks:after{content:"";position:absolute;top:3px;left:3px;width:20px;height:20px;border-radius:50%;background:#fff;transition:transform .2s}' +
    '.ckb input:checked+.cks{background:#3B5DFF}.ckb input:checked+.cks:after{transform:translateX(20px)}.ckb input:disabled+.cks{opacity:.6}' +
    '.ckb .ckfix{font-size:13px;font-weight:700;color:#A9B8FF;white-space:nowrap}' +
    '@media (prefers-reduced-motion:reduce){.ckb .cks,.ckb .cks:after{transition:none}}';

  function banner() {
    var b = document.getElementById('ckb');
    if (b) return b;
    var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    b = document.createElement('section');
    b.className = 'ckb'; b.id = 'ckb'; b.setAttribute('aria-labelledby', 'ckb-h');
    b.hidden = true;
    b.innerHTML = '<h2 id="ckb-h">Cookies on ITjunkys</h2>' +
      '<p>We use one setting on your device to remember your choice. With your permission, we’d also like to use Google Analytics cookies to see how people use our website so we can improve it. Read our <a href="/cookies">cookie policy</a>.</p>' +
      '<div class="ckset" id="ckb-set" hidden>' +
        '<div class="ckrow"><div><b>Strictly necessary</b><small>Remembers your cookie choice on this device. The website needs this to work as you’d expect.</small></div><span class="ckfix">Always on</span></div>' +
        '<div class="ckrow"><div><b id="ck-an-l">Analytics</b><small>Google Analytics counts visits and shows which pages are used. Off unless you turn it on.</small></div>' +
          '<span class="cksw"><input type="checkbox" id="ck-an" role="switch" aria-labelledby="ck-an-l"><span class="cks" aria-hidden="true"></span></span></div>' +
      '</div>' +
      '<div class="ckr"><button type="button" data-c="denied">Reject all</button><button type="button" data-c="granted">Accept all</button>' +
      '<button type="button" class="ckl" data-c="settings" aria-expanded="false" aria-controls="ckb-set">Cookie settings</button></div>';
    var set_ = b.querySelector('#ckb-set'), sw = b.querySelector('#ck-an'), sb = b.querySelector('[data-c="settings"]');
    b.addEventListener('click', function (e) {
      var t = e.target.closest && e.target.closest('button[data-c]');
      if (!t) return;
      var v = t.getAttribute('data-c');
      if (v === 'settings') {
        if (set_.hidden) { set_.hidden = false; sb.textContent = 'Save my choices'; sb.setAttribute('aria-expanded', 'true'); sw.checked = get() === 'granted'; sw.focus(); return; }
        v = sw.checked ? 'granted' : 'denied';
      }
      choose(v);
      b.hidden = true;
      document.documentElement.classList.remove('ck-open');
    });
    document.body.appendChild(b);
    return b;
  }
  function choose(v) {
    set(v);
    if (v === 'granted') loadGA(); else clearGA();
    try { document.dispatchEvent(new CustomEvent('itj-consent', { detail: v })); } catch (e) {}
  }
  function openBanner(withSettings) {
    var b = banner();
    var set_ = b.querySelector('#ckb-set'), sb = b.querySelector('[data-c="settings"]');
    if (withSettings) { set_.hidden = false; sb.textContent = 'Save my choices'; sb.setAttribute('aria-expanded', 'true'); b.querySelector('#ck-an').checked = get() === 'granted'; }
    else { set_.hidden = true; sb.textContent = 'Cookie settings'; sb.setAttribute('aria-expanded', 'false'); }
    b.hidden = false;
    document.documentElement.classList.add('ck-open');
    return b;
  }
  window.itjCookieSettings = function () { var b = openBanner(true); var f = b.querySelector('#ck-an'); if (f) f.focus(); };

  function init() {
    var c = get();
    if (c === 'granted' && GA_ID) loadGA();
    if (!c) openBanner(false);
    // Any link or button with data-cookie-settings reopens the choice, with the settings shown
    document.addEventListener('click', function (e) {
      var t = e.target.closest && e.target.closest('[data-cookie-settings]');
      if (!t) return;
      e.preventDefault();
      window.itjCookieSettings();
    });
  }
  window.ITJ_ANALYTICS_ID = GA_ID;
  // Analytics events: only recorded once the visitor has accepted analytics cookies.
  window.itjTrack = function (name, params) {
    if (loaded && window.gtag) gtag('event', name, params || {});
  };
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a) return;
    var h = a.getAttribute('href');
    var where = a.closest('.mbar') ? 'mobile_bar' : a.closest('.hub') ? 'contact_hub' : a.closest('footer') ? 'footer' : 'page';
    if (/^tel:/i.test(h)) window.itjTrack('click_call', { phone_number: h.slice(4), link_location: where });
    else if (/wa\.me\//i.test(h)) window.itjTrack('click_whatsapp', { link_location: where });
    else if (/^mailto:/i.test(h)) window.itjTrack('click_email', { link_location: where });
    else if (/google\.com\/maps|maps\.google\.com/i.test(h)) window.itjTrack(a.classList.contains('hl-rev') ? 'click_reviews' : 'click_directions', { link_location: where, hub: (a.closest('.hub') && a.closest('.hub').querySelector('h3').textContent.trim()) || '' });
  }, true);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
