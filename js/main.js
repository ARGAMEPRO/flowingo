// появление блоков при скролле
(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var items = document.querySelectorAll('.hero-copy, .hero-art, .sec-head, .item, .showroom figure, .steps, .how-photo, .del-panel, .del-photo, blockquote, .foot-grid');
  if (reduce || !('IntersectionObserver' in window)) return;
  items.forEach(function (el) { el.classList.add('reveal'); });
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    });
  }, { rootMargin: '0px 0px -6% 0px', threshold: .1 });
  items.forEach(function (el) { io.observe(el); });
})();
