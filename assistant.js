/* "Ask ITjunkys" website assistant.
   Scripted: it matches questions to answers written from this website's own content.
   No AI model, no server call, no cookies or storage. The chat lives only in the open page.
   Edit FACTS and TOPICS below when details change. */
(function () {
  if (window.__itjAssistant) return;
  window.__itjAssistant = true;

  var onHome = location.pathname === '/' || /\/index(\.html)?$/.test(location.pathname);
  var H = onHome ? '' : '/';          // section links work from any page
  var FACTS = {
    hours: 'Monday to Saturday, 9am to 8pm',
    whatsapp: 'https://wa.me/447908470392', whatsappShow: '07908 470392',
    email: 'support@itjunkys.com',
    hubs: [
      { name: 'Littlehampton', addr: '54 High St, Littlehampton, BN17 5EA', tel: '+441903726000', show: '01903 726000' },
      { name: 'Rustington', addr: '150 The Street, Rustington, BN16 3DA', tel: '+441903730150', show: '01903 730150' },
      { name: 'Worthing', addr: '17 Goring Road, Worthing, BN12 4AP', tel: '+441903245000', show: '01903 245000' }
    ]
  };
  var L = {
    mobile: { href: H + '#repair-mobile', label: 'Start a phone repair request' },
    laptop: { href: H + '#repair-laptop', label: 'Start a laptop or gadget request' },
    home: { href: H + '#repair-home', label: 'Start a home & office request' },
    finder: { href: H + '#finder', label: 'Start a repair request' },
    business: { href: H + '#business-enquiry', label: 'Business enquiry form' },
    contact: { href: H + '#contact', label: 'Our hubs' },
    careers: { href: H + '#careers', label: 'See current jobs' },
    privacy: { href: '/privacy', label: 'Privacy notice' },
    device: { href: '/privacy#your-device', label: 'How we handle your device data' },
    cookies: { href: '/cookies', label: 'Cookie policy' },
    story: { href: '/our-story', label: 'Our story' },
    reshapio: { href: 'https://www.reshapio.com/', label: 'Visit reshapio.com', ext: true },
    wa: { href: FACTS.whatsapp, label: 'WhatsApp us', ext: true }
  };
  var hubList = FACTS.hubs.map(function (h) { return h.name + ': ' + h.addr + ', ' + h.show; }).join('\n');

  var PERSON = {
    text: 'Of course. You can talk to a real person at any of our hubs, ' + FACTS.hours + ':\n' +
      FACTS.hubs.map(function (h) { return h.name + ' ' + h.show; }).join(' · ') +
      '\nOr WhatsApp us on ' + FACTS.whatsappShow + ', or email ' + FACTS.email + '.',
    links: [L.wa, { href: 'tel:' + FACTS.hubs[0].tel, label: 'Call Littlehampton' }]
  };

  // Each topic: keywords (any match scores), answer, links. Checked in order; best score wins.
  var TOPICS = [
    { w: 2, k: ['person', 'human', 'someone', 'staff', 'speak', 'talk', 'call', 'phone number', 'contact', 'whatsapp', 'email', 'ring'], a: PERSON },
    { w: 3, k: ['price', 'cost', 'how much', 'quote', 'charge', 'fee', 'cheap', 'expensive', '£'], a: {
      text: 'Every device and fault is different, so we don’t give prices before a technician has looked at it. We check the problem first, explain what we found and your options, and you decide before any work starts. Seniors save 10% on all three repair categories.',
      links: [L.finder] } },
    { w: 2, k: ['senior', 'pensioner', 'older', 'elderly', 'retired', 'discount', 'offer', 'oap', 'age'], a: {
      text: 'Seniors save 10% on mobile phone repairs, laptop and gadget repairs, and home and office support. Just mention it when you contact us or visit a hub, and the team will explain how it applies.',
      links: [L.finder, L.contact] } },
    { k: ['hours', 'open', 'opening', 'close', 'closing', 'time', 'today', 'saturday', 'sunday', 'weekend'], a: {
      text: 'Our hubs are open ' + FACTS.hours + '. You can send a repair request on the website at any time and we’ll reply during opening hours.',
      links: [L.contact] } },
    { k: ['where', 'address', 'location', 'located', 'hub', 'hubs', 'shop', 'store', 'find you', 'directions', 'near', 'littlehampton', 'rustington', 'worthing', 'parking'], a: {
      text: 'We have three hubs:\n' + hubList + '\nAll are open ' + FACTS.hours + '.',
      links: [L.contact] } },
    { k: ['phone', 'iphone', 'samsung', 'mobile', 'smartphone', 'android', 'pixel', 'screen', 'battery', 'charging', 'charge', 'cracked', 'camera', 'speaker', 'microphone', 'water'], a: {
      text: 'Yes, we look after mobile phones: screens, batteries, charging ports, cameras, speakers and microphones, buttons, water damage and software problems, plus setting up a new phone and moving your data. A technician checks it first and tells you what they found before any repair. We can’t promise a fix before that check.',
      links: [L.mobile] } },
    { k: ['laptop', 'computer', 'pc', 'macbook', 'mac', 'tablet', 'ipad', 'gadget', 'slow', 'keyboard', 'trackpad', 'virus', 'upgrade', 'backup', 'recovery', 'files', 'data recovery'], a: {
      text: 'Yes, we help with laptops and IT gadgets: broken screens, battery and charging faults, keyboards and trackpads, liquid damage, slow or misbehaving computers, Wi-Fi problems, upgrades, backups and getting files back. A technician checks it first and explains your options.',
      links: [L.laptop] } },
    { k: ['printer', 'printing', 'wifi', 'wi-fi', 'router', 'internet', 'network', 'broadband', 'smart', 'alexa', 'office', 'home'], a: {
      text: 'Yes, our Home & Office support covers printers, paper jams and print quality, Wi-Fi coverage, routers, network connections, setting up devices, email and software, and smart home devices that won’t connect.',
      links: [L.home] } },
    { k: ['business', 'company', 'managed', 'it support', 'staff', 'cyber', 'security', 'cloud', 'microsoft', 'server'], a: {
      text: 'For businesses and offices we offer managed IT services, network and cloud support, and security and continuity, including backups and recovery planning. Tell us a little about your team through the business enquiry form and we’ll suggest a useful next step, with no obligation.',
      links: [L.business] } },
    { k: ['fix', 'repair', 'broken', 'help', 'start', 'book', 'booking', 'request', 'appointment', 'drop'], a: {
      text: 'You can start a repair request on the website in four short steps, call your nearest hub, or just drop in. A rough description is fine. A technician checks the problem first, explains what they found and your options, and you decide before we start.',
      links: [L.finder] } },
    { w: 2, k: ['how long', 'long', 'quick', 'same day', 'today', 'wait', 'turnaround', 'ready'], a: {
      text: 'It depends on the device and the fault, and sometimes on parts. The technician will tell you how long it should take once they’ve checked it. For a quick answer about your device, call your nearest hub.',
      links: [L.contact] } },
    { w: 3, k: ['warranty', 'guarantee', 'guaranteed'], a: {
      text: 'I don’t have warranty details to share here, and I’d rather not guess. Please ask the team at your hub, who can tell you what applies to your repair.',
      links: [L.contact] } },
    { k: ['data', 'privacy', 'passcode', 'password', 'pin', 'photos', 'gdpr', 'personal'], a: {
      text: 'We only access what the repair needs, we don’t look through your photos, messages or browsing, a passcode is optional and deleted when you collect your device, and we warn you before any repair that could erase data. Our privacy notice has the full details.',
      links: [L.device, L.privacy] } },
    { k: ['cookie', 'cookies', 'analytics', 'tracking'], a: {
      text: 'We only use Google Analytics cookies if you accept them. You can change your choice at any time in Cookie settings.',
      links: [L.cookies], settings: true } },
    { w: 2, k: ['job', 'jobs', 'career', 'careers', 'hiring', 'vacancy', 'vacancies', 'work for', 'apply', 'cv'], a: {
      text: 'We’re hiring in Littlehampton. You can see the current roles and apply with your CV in the Work with us section.',
      links: [L.careers] } },
    { k: ['reshapio', 'ai', 'automation', 'chatbot'], a: {
      text: 'Reshapio is a separate AI and automation agency for businesses, which we feature on our homepage. It has its own website.',
      links: [L.reshapio] } },
    { k: ['who', 'about', 'story', 'founded', 'history', 'since', 'owner', 'company'], a: {
      text: 'ITjunkys has been helping people with their technology since 2008, and today we have three local hubs in Littlehampton, Rustington and Worthing. IT Junkys Ltd is registered in England and Wales, company no. 15819076.',
      links: [L.story] } },
    { k: ['hello', 'hi', 'hey', 'thanks', 'thank'], a: {
      text: 'Hello! Ask me about repairs, our hubs, opening hours or the senior discount, or tap “Talk to a person” any time.' } }
  ];
  var FALLBACK = {
    text: 'I don’t know the answer to that, and I’d rather not guess. A person on our team can help:\n' +
      FACTS.hubs.map(function (h) { return h.name + ' ' + h.show; }).join(' · ') + '\nWhatsApp ' + FACTS.whatsappShow + ' · ' + FACTS.email,
    links: [L.wa, L.contact]
  };
  var QUICK = [
    ['Can you fix my phone?', 'Can you fix my phone?'],
    ['Opening hours', 'What are your opening hours?'],
    ['Where are you?', 'Where are your hubs?'],
    ['Senior discount', 'Tell me about the senior discount'],
    ['Talk to a person', 'I want to talk to a person']
  ];

  function norm(s) { return (' ' + s.toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9£\- ]+/g, ' ').replace(/\s+/g, ' ') + ' '); }
  function answer(q) {
    var n = norm(q), best = null, score = 0;
    TOPICS.forEach(function (t, i) {
      var s = 0;
      t.k.forEach(function (k) { if (n.indexOf(' ' + k + ' ') > -1 || (k.length > 4 && n.indexOf(k) > -1)) s += k.indexOf(' ') > -1 ? 2 : 1; });
      s *= t.w || 1;
      if (s > score) { score = s; best = t.a; }
    });
    return best || FALLBACK;
  }

  var css =
    '.ita-l{position:fixed;right:18px;bottom:18px;z-index:85;display:inline-flex;align-items:center;gap:10px;min-height:52px;padding:0 20px 0 16px;border-radius:999px;border:0;background:#161D33;color:#fff;font:800 16px/1 Nunito,"Nunito Sans",system-ui,sans-serif;box-shadow:0 14px 32px -10px rgba(11,15,25,.55);cursor:pointer}' +
    '.ita-l:hover{background:#0B0F19}.ita-l svg{width:22px;height:22px;color:#7C93FF}' +
    '.ita-l:focus-visible,.ita button:focus-visible,.ita a:focus-visible,.ita input:focus-visible{outline:3px solid #3B5DFF;outline-offset:2px}' +
    '.ck-open .ita-l{display:none}' +
    '.ita{position:fixed;right:18px;bottom:18px;z-index:95;width:min(400px,calc(100vw - 24px));height:min(620px,calc(100dvh - 36px));display:flex;flex-direction:column;background:#F8FAFC;border-radius:26px;overflow:hidden;box-shadow:0 28px 60px -18px rgba(11,15,25,.6);border:1px solid #E2E8F0;font:15.5px/1.5 "Nunito Sans",system-ui,sans-serif;color:#161D33}' +
    '.ita[hidden],.ita-l[hidden]{display:none}' +
    '.ita-h{background:#0B0F19;color:#fff;padding:18px 18px 16px 22px;display:flex;justify-content:space-between;align-items:flex-start;gap:12px}' +
    '.ita-h strong{display:block;font:900 21px/1.2 Nunito,system-ui,sans-serif}.ita-h small{display:block;color:#94A3B8;font-size:13.5px;margin-top:3px}' +
    '.ita-x{flex:none;width:44px;height:44px;border-radius:14px;border:1px solid rgba(255,255,255,.22);background:transparent;color:#fff;cursor:pointer;display:grid;place-items:center}.ita-x svg{width:20px;height:20px}' +
    '.ita-g{flex:1;overflow-y:auto;padding:18px 16px 8px;display:flex;flex-direction:column;gap:10px;overscroll-behavior:contain}' +
    '.ita-m{max-width:88%;padding:11px 15px;border-radius:18px;white-space:pre-line;word-wrap:break-word}' +
    '.ita-m.b{align-self:flex-start;background:#fff;border:1px solid #E2E8F0;border-top-left-radius:6px}' +
    '.ita-m.u{align-self:flex-end;background:#3B5DFF;color:#fff;border-top-right-radius:6px}' +
    '.ita-m .lk{display:flex;flex-wrap:wrap;gap:6px 14px;margin-top:8px}.ita-m .lk a,.ita-m .lk button{font:800 14.5px Nunito,system-ui,sans-serif;color:#3B5DFF;text-decoration:none;background:none;border:0;padding:0;cursor:pointer}.ita-m .lk a:hover,.ita-m .lk button:hover{text-decoration:underline}' +
    '.ita-q{display:flex;flex-wrap:wrap;gap:8px;margin:2px 0 6px}' +
    '.ita-q button{min-height:40px;padding:0 15px;border-radius:999px;border:1px solid #CBD5E1;background:#fff;color:#161D33;font:700 14.5px "Nunito Sans",system-ui,sans-serif;cursor:pointer}.ita-q button:hover{border-color:#3B5DFF;color:#3B5DFF}' +
    '.ita-f{border-top:1px solid #E2E8F0;background:#fff;padding:12px 12px 10px}' +
    '.ita-f form{display:flex;gap:8px}' +
    '.ita-f input{flex:1;min-height:48px;border-radius:14px;border:1.5px solid #CBD5E1;padding:0 14px;font:16px "Nunito Sans",system-ui,sans-serif;color:#161D33;background:#fff}.ita-f input:focus{border-color:#3B5DFF}' +
    '.ita-f button{min-height:48px;padding:0 20px;border-radius:14px;border:0;background:#3B5DFF;color:#fff;font:800 15.5px Nunito,system-ui,sans-serif;cursor:pointer}' +
    '.ita-n{margin:8px 2px 0;font-size:12.5px;color:#64748B;line-height:1.4}.ita-n a{color:#64748B}' +
    '.ita-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}' +
    '@media(max-width:720px){.ita-l{bottom:84px;right:12px;min-height:48px;padding:0 16px 0 13px;font-size:15px}.ita{right:12px;bottom:12px;height:min(600px,calc(100dvh - 24px))}}';

  var ICON_CHAT = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20.5l1.4-4.9A8 8 0 1 1 21 12Z"/><path d="M8.5 12h.01M12 12h.01M15.5 12h.01"/></svg>';
  var ICON_X = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>';

  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }

  function build() {
    var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

    var launch = el('button', 'ita-l', ICON_CHAT + '<span>Ask ITjunkys</span>');
    launch.type = 'button';
    launch.setAttribute('aria-label', 'Ask ITjunkys, an automated assistant');
    launch.setAttribute('aria-haspopup', 'dialog');

    var win = el('section', 'ita');
    win.hidden = true;
    win.setAttribute('role', 'dialog');
    win.setAttribute('aria-labelledby', 'ita-t');
    win.innerHTML =
      '<div class="ita-h"><div><strong id="ita-t">Ask ITjunkys</strong><small>Automated assistant · answers from our website</small></div>' +
      '<button type="button" class="ita-x" aria-label="Close assistant">' + ICON_X + '</button></div>' +
      '<div class="ita-g" aria-live="polite"></div>' +
      '<div class="ita-f"><form autocomplete="off"><label for="ita-in" class="ita-sr">Ask a question</label>' +
      '<input id="ita-in" type="text" maxlength="200" placeholder="Ask a question" enterkeyhint="send"><button type="submit">Send</button></form>' +
      '<p class="ita-n">You’re chatting with an automated assistant, not a person. Please don’t share personal details here. Nothing you type is sent to us or stored. <a href="/privacy#ai">How this works</a></p></div>';

    var log = win.querySelector('.ita-g'), form = win.querySelector('form'), input = win.querySelector('input');

    function linksHTML(a) {
      var out = (a.links || []).map(function (l) {
        return '<a href="' + l.href + '"' + (l.ext ? ' target="_blank" rel="noopener noreferrer"' : '') + ' data-ita-nav>' + l.label + ' →' + (l.ext ? '<span class="ita-sr"> (opens in a new tab)</span>' : '') + '</a>';
      });
      if (a.settings) out.push('<button type="button" data-cookie-settings>Cookie settings →</button>');
      return out.length ? '<div class="lk">' + out.join('') + '</div>' : '';
    }
    function say(from, text, a) {
      var m = el('div', 'ita-m ' + from);
      m.textContent = text;
      if (a) m.insertAdjacentHTML('beforeend', linksHTML(a));
      log.appendChild(m);
      log.scrollTop = log.scrollHeight;
      return m;
    }
    function ask(q) {
      q = (q || '').trim();
      if (!q) return;
      var chips = log.querySelector('.ita-q'); if (chips) chips.remove();
      say('u', q);
      var a = answer(q);
      setTimeout(function () { say('b', a.text, a); }, 250);
      input.value = '';
      if (window.itjTrack) window.itjTrack('assistant_question', { matched: a === FALLBACK ? 'no' : 'yes' });
    }

    say('b', 'Hi, I’m ITjunkys’ automated assistant, not a person. I can answer questions about our repairs, hubs and opening hours using the information on our website. For anything I can’t answer, I’ll point you to a real person.');
    var q = el('div', 'ita-q');
    QUICK.forEach(function (c) {
      var b = el('button'); b.type = 'button'; b.textContent = c[0];
      b.addEventListener('click', function () { ask(c[1]); });
      q.appendChild(b);
    });
    log.appendChild(q);

    function open() { win.hidden = false; launch.hidden = true; launch.setAttribute('aria-expanded', 'true'); input.focus(); }
    function close() { win.hidden = true; launch.hidden = false; launch.setAttribute('aria-expanded', 'false'); launch.focus(); }
    launch.addEventListener('click', open);
    win.querySelector('.ita-x').addEventListener('click', close);
    win.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
    form.addEventListener('submit', function (e) { e.preventDefault(); ask(input.value); });
    // Same-page section links: close the panel so the visitor sees where they landed
    log.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('a[data-ita-nav]');
      if (a && a.getAttribute('href').charAt(0) === '#') { win.hidden = true; launch.hidden = false; }
    });

    document.body.appendChild(launch);
    document.body.appendChild(win);
    window.itjAssistant = { open: open, close: close, answer: answer };
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build); else build();
})();
