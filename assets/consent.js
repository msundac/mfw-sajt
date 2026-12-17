(function () {
  var MFW_ANALYTICS = { ga4: '', metaPixel: '' };

  var ga4 = MFW_ANALYTICS.ga4;
  var pixel = MFW_ANALYTICS.metaPixel;
  if (!ga4 && !pixel) return;

  var en = (document.documentElement.lang || '').indexOf('en') === 0;
  var t = en
    ? {
        title: 'Cookies',
        text: 'With your consent we use Google Analytics and Meta Pixel to measure visits and ad performance. Without consent they are not loaded.',
        more: 'Learn more',
        href: '/en/privacy/#cookies',
        accept: 'Accept',
        reject: 'Necessary only',
        settings: 'Cookie settings'
      }
    : {
        title: 'Kolačići',
        text: 'Uz tvoj pristanak koristimo Google Analytics i Meta Pixel da merimo posete i uspeh reklama. Bez pristanka se ne učitavaju.',
        more: 'Više o tome',
        href: '/privatnost/#kolacici',
        accept: 'Prihvatam',
        reject: 'Samo neophodni',
        settings: 'Podešavanja kolačića'
      };

  var KEY = 'mfw-consent';
  var loaded = false;

  function read() {
    try {
      var v = localStorage.getItem(KEY);
      return v === 'all' || v === 'necessary' ? v : null;
    } catch (e) {
      return null;
    }
  }

  function save(v) {
    try {
      localStorage.setItem(KEY, v);
    } catch (e) {}
  }

  function addScript(src) {
    var s = document.createElement('script');
    s.async = true;
    s.src = src;
    document.head.appendChild(s);
  }

  function track(name) {
    var ga = { signup: 'sign_up_click', meeting: 'meeting_click', contact: 'generate_lead' };
    var fb = { signup: 'Lead', meeting: 'Schedule', contact: 'Contact' };
    if (window.gtag && ga[name]) window.gtag('event', ga[name], { transport_type: 'beacon' });
    if (window.fbq && fb[name]) window.fbq('track', fb[name]);
  }

  function load() {
    if (loaded) return;
    loaded = true;
    if (ga4) {
      window.dataLayer = window.dataLayer || [];
      window.gtag = function () {
        window.dataLayer.push(arguments);
      };
      window.gtag('js', new Date());
      window.gtag('config', ga4, { anonymize_ip: true });
      addScript('https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(ga4));
    }
    if (pixel) {
      var f = function () {
        if (f.callMethod) f.callMethod.apply(f, arguments);
        else f.queue.push(arguments);
      };
      f.push = f;
      f.loaded = true;
      f.version = '2.0';
      f.queue = [];
      window.fbq = f;
      window._fbq = f;
      addScript('https://connect.facebook.net/en_US/fbevents.js');
      window.fbq('init', pixel);
      window.fbq('track', 'PageView');
    }
    var conv = document.body.getAttribute('data-conversion');
    if (conv) track(conv);
  }

  var box = document.createElement('div');
  box.className = 'cc';
  box.setAttribute('role', 'dialog');
  box.setAttribute('aria-labelledby', 'cc-title');
  box.hidden = true;
  box.innerHTML =
    '<div class="cc-in"><div class="cc-text"><p class="cc-title" id="cc-title">' + t.title + '</p><p>' + t.text +
    ' <a href="' + t.href + '">' + t.more + '</a></p></div><div class="cc-actions">' +
    '<button type="button" class="btn btn-cta" data-cc="all">' + t.accept + '</button>' +
    '<button type="button" class="btn btn-ghost" data-cc="necessary">' + t.reject + '</button></div></div>';
  document.body.appendChild(box);

  box.addEventListener('click', function (e) {
    var b = e.target.closest('[data-cc]');
    if (!b) return;
    var v = b.getAttribute('data-cc');
    save(v);
    box.hidden = true;
    if (v === 'all') load();
  });

  var copy = document.querySelector('footer .copy span:last-child');
  if (copy) {
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'cc-open';
    btn.textContent = t.settings;
    btn.addEventListener('click', function () {
      box.hidden = false;
      var a = box.querySelector('[data-cc="all"]');
      if (a) a.focus();
    });
    copy.appendChild(document.createTextNode(' · '));
    copy.appendChild(btn);
  }

  document.addEventListener('click', function (e) {
    if (!loaded) return;
    var a = e.target.closest('a');
    if (!a) return;
    var href = a.getAttribute('href') || '';
    if (href.indexOf('app.myfitworld.net/auth/register') > -1) track('signup');
    else if (href.indexOf('calendly.com') > -1) track('meeting');
  });

  var choice = read();
  if (choice === 'all') load();
  if (!choice) box.hidden = false;
})();
