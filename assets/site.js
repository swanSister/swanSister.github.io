// Language switch (Korean / English). No cookies, storage or tracking:
// the choice lives only in the URL (?lang=en) and links carry it along.
(function () {
  var params = new URLSearchParams(location.search);
  var lang = params.get('lang');
  if (lang !== 'ko' && lang !== 'en') {
    lang = (navigator.language || 'ko').toLowerCase().indexOf('ko') === 0 ? 'ko' : 'en';
  }
  var root = document.documentElement;
  function apply(l) {
    root.setAttribute('data-lang', l);
    root.setAttribute('lang', l);
    document.querySelectorAll('a[href]').forEach(function (a) {
      var href = a.getAttribute('href');
      if (!href || /^(https?:|mailto:|#)/.test(href)) return;
      a.setAttribute('href', href.split('?')[0] + '?lang=' + l);
    });
    var t = document.querySelector('[data-title-' + l + ']');
    if (t) document.title = t.getAttribute('data-title-' + l);
  }
  apply(lang);
  document.addEventListener('click', function (e) {
    if (!e.target.closest('.lang-toggle')) return;
    lang = lang === 'ko' ? 'en' : 'ko';
    params.set('lang', lang);
    history.replaceState(null, '', location.pathname + '?' + params.toString());
    apply(lang);
  });
})();
