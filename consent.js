/* IT Junkys cookie consent.
   Google Analytics is only loaded after the visitor clicks "Accept analytics".
   Until then (and after "Reject"), no analytics script is requested and no cookies are set.
   Set GA_ID to the GA4 measurement ID (G-XXXXXXXXXX). Empty = analytics off, banner is info-only. */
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

  var css = '.ckb{position:fixed;left:16px;right:16px;bottom:16px;z-index:80;max-width:580px;margin-left:auto;background:#0B0F19;color:#CBD5E1;border:1px solid rgba(255,255,255,.12);border-radius:20px;padding:18px 20px;box-shadow:0 24px 48px -16px rgba(0,0,0,.5);font:15px/1.5 "Nunito Sans",system-ui,sans-serif}' +
    '.ckb[hidden]{display:none}.ckb p{margin:0 0 12px}.ckb b{color:#fff}.ckb a{color:#A9B8FF}' +
    '.ckb .ckr{display:flex;flex-wrap:wrap;gap:10px}' +
    '.ckb button{flex:1 1 150px;min-height:44px;border-radius:999px;padding:0 20px;font:700 15px/1 "Nunito Sans",system-ui,sans-serif;cursor:pointer;border:1px solid rgba(255,255,255,.28);background:transparent;color:#fff}' +
    '.ckb button.ckp{background:#3B5DFF;border-color:#3B5DFF}' +
    '.ckb button:focus-visible{outline:3px solid #A9B8FF;outline-offset:2px}';

  function banner() {
    var b = document.getElementById('ckb');
    if (b) return b;
    var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    b = document.createElement('div');
    b.className = 'ckb'; b.id = 'ckb'; b.setAttribute('role', 'region'); b.setAttribute('aria-label', 'Cookies');
    b.hidden = true;
    if (GA_ID) {
      b.innerHTML = '<p><b>Can we use analytics cookies?</b> We’d like to use Google Analytics to see how people use our website, so we can improve it. These cookies are only set if you accept. Read our <a href="/privacy#cookies">privacy notice</a>.</p>' +
        '<div class="ckr"><button type="button" data-c="denied">Reject</button><button type="button" class="ckp" data-c="granted">Accept analytics</button></div>';
    } else {
      b.innerHTML = '<p><b>Your privacy matters.</b> This website doesn’t use cookies, analytics or tracking. Read our <a href="/privacy">privacy notice</a> to see how we handle your information.</p>' +
        '<div class="ckr"><button type="button" class="ckp" data-c="denied">OK, got it</button></div>';
    }
    b.addEventListener('click', function (e) {
      var v = e.target.getAttribute && e.target.getAttribute('data-c');
      if (!v) return;
      set(v); b.hidden = true;
      if (v === 'granted') loadGA(); else clearGA();
    });
    document.body.appendChild(b);
    return b;
  }

  function init() {
    var c = get();
    if (c === 'granted' && GA_ID) loadGA();
    if (!c) banner().hidden = false;
    // Any link or button with data-cookie-settings reopens the choice
    document.addEventListener('click', function (e) {
      var t = e.target.closest && e.target.closest('[data-cookie-settings]');
      if (!t) return;
      e.preventDefault();
      var b = banner(); b.hidden = false;
      var f = b.querySelector('button'); if (f) f.focus();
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
