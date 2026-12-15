(function () {
  var bar = document.querySelector('.progress');
  if (bar) {
    var upd = function () {
      var el = document.documentElement;
      var max = el.scrollHeight - el.clientHeight;
      var p = max > 0 ? el.scrollTop / max : 0;
      bar.style.width = (p * 100).toFixed(2) + '%';
    };
    window.addEventListener('scroll', upd, { passive: true });
    window.addEventListener('resize', upd);
    upd();
  }

  var items = document.querySelectorAll('.reveal');
  if (!items.length) return;

  var showAll = function () {
    for (var k = 0; k < items.length; k++) items[k].classList.add('is-in');
  };

  if (!('IntersectionObserver' in window)) {
    showAll();
    return;
  }

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) {
        e.target.classList.add('is-in');
        io.unobserve(e.target);
      }
    });
  }, { rootMargin: '0px 0px -6% 0px', threshold: 0.06 });

  for (var j = 0; j < items.length; j++) io.observe(items[j]);

  /* страховка: если наблюдатель не сработал (старый браузер, печать,
     предпросмотр, скриншот) — показываем содержимое целиком */
  window.setTimeout(function () {
    if (!document.querySelector('.reveal.is-in')) showAll();
  }, 1000);
})();
