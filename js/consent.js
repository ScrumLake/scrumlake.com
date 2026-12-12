// Loads Google Analytics, Hotjar, Mailchimp and the Trustpilot review invite only after the visitor accepts
// cookies in the cookie bar (https://cookie-bar.eu), which stores the choice in
// the "cookiebar" cookie and fires a "cookiebarConsent" event.
(function () {
  var loaded = false;

  function addScript(src, id) {
    var s = document.createElement('script');
    s.async = true;
    s.src = src;
    if (id) { s.id = id; }
    document.head.appendChild(s);
  }

  function loadTrackers() {
    if (loaded) { return; }
    loaded = true;

    // Google Analytics
    addScript('https://www.googletagmanager.com/gtag/js?id=G-N0KBHZQ865');
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', 'G-N0KBHZQ865', {
      'linker': { 'domains': ['www.tickettailor.com'] }
    });

    // Hotjar
    window.hj = window.hj || function () { (window.hj.q = window.hj.q || []).push(arguments); };
    window._hjSettings = { hjid: 2120458, hjsv: 6 };
    addScript('https://static.hotjar.com/c/hotjar-' + window._hjSettings.hjid + '.js?sv=' + window._hjSettings.hjsv);

    // Mailchimp
    addScript('https://chimpstatic.com/mcjs-connected/js/users/a6ff8c94eaa554029d175588b/9b7cd0844ec85697945c22ffe.js', 'mcjs');

    // Trustpilot automatic review invitations
    window.TrustpilotObject = 'tp';
    window.tp = window.tp || function () { (window.tp.q = window.tp.q || []).push(arguments); };
    addScript('https://invitejs.trustpilot.com/tp.min.js');
    window.tp('register', 'N8cU0iAMaBBGGE0v');
  }

  if (/(?:^|;\s*)cookiebar=CookieAllowed(?:;|$)/.test(document.cookie)) {
    loadTrackers();
  }

  document.addEventListener('cookiebarConsent', function (e) {
    if (e.detail && e.detail.consent === 'CookieAllowed') {
      loadTrackers();
    }
  });

  // Friendlier cookie bar. The bar builds its own text, so once it appears we swap in our wording,
  // and make "Details" a plain link to the cookie policy. The Privacy policy link is set in the layout.
  function tidyBar() {
    var bar = document.getElementById('cookie-bar');
    var details = document.getElementById('cookie-bar-prompt-button');
    if (!bar || !details || bar.getAttribute('data-tidy')) { return !!bar && !!bar.getAttribute('data-tidy'); }
    bar.setAttribute('data-tidy', '1');
    bar.setAttribute('role', 'region');
    bar.setAttribute('aria-label', 'Cookies');
    var msg = bar.querySelector('p');
    if (msg && msg.firstChild && msg.firstChild.nodeType === 3) {
      msg.firstChild.nodeValue = 'A few cookies help us see which parts of the lake get visited. They only switch on if you say yes. ';
    }
    var link = details.cloneNode(false);
    link.id = 'cookie-bar-details-link';
    link.href = '/legal/cookies';
    link.textContent = 'Details';
    details.parentNode.replaceChild(link, details);
    return true;
  }
  if (!tidyBar() && window.MutationObserver) {
    var watcher = new MutationObserver(function () { if (tidyBar()) { watcher.disconnect(); } });
    watcher.observe(document.documentElement, { childList: true, subtree: true });
  }

  // "Cookie settings" in the footer: forget the visitor's choice and show the cookie bar again.
  document.addEventListener('click', function (e) {
    if (!e.target || e.target.id !== 'cookie-settings') { return; }
    e.preventDefault();
    var host = window.location.hostname;
    document.cookie.split(';').forEach(function (c) {
      var name = c.replace(/^\s+/, '').split('=')[0];
      if (!name) { return; }
      var expired = name + '=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/';
      document.cookie = expired;
      document.cookie = expired + ';domain=' + host;
      document.cookie = expired + ';domain=.' + host.replace(/^www\./, '');
    });
    window.location.reload();
  });
})();
