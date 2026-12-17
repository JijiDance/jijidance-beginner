// Click tracking for Google Analytics.
// One delegated listener on the document, so links added later (or rewritten by the
// language switch) are tracked too.
(function () {
  var RULES = [
    { event: 'whatsapp_click',  test: function (h) { return /^https?:\/\/(wa\.me|api\.whatsapp\.com)\//i.test(h); } },
    { event: 'instagram_click', test: function (h) { return /^https?:\/\/([a-z0-9-]+\.)*instagram\.com(\/|$)/i.test(h); } },
    { event: 'phone_click',     test: function (h) { return /^tel:/i.test(h); } },
    { event: 'email_click',     test: function (h) { return /^mailto:/i.test(h); } }
  ];

  function linkText(a) {
    var text = (a.textContent || '').replace(/\s+/g, ' ').trim();
    if (!text) {
      var img = a.querySelector('img[alt]');
      text = a.getAttribute('aria-label') || a.getAttribute('title') || (img && img.alt) || '';
    }
    return text.slice(0, 100);
  }

  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a) return;
    var href = a.getAttribute('href').trim();
    for (var i = 0; i < RULES.length; i++) {
      if (RULES[i].test(href)) {
        if (typeof window.gtag === 'function') {
          window.gtag('event', RULES[i].event, {
            page_location: window.location.href,
            link_text: linkText(a)
          });
        }
        return;
      }
    }
  }, true);
})();
