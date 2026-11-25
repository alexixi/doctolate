(function () {
  var d = document.documentElement;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
  d.classList.add('js');

  function count(n) {
    var to = +n.dataset.count, t0 = performance.now();
    (function f(t) {
      var p = Math.min((t - t0) / 1200, 1);
      n.textContent = Math.round(to * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(f);
    })(t0);
  }

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      e.target.classList.add('in');
      io.unobserve(e.target);
      e.target.querySelectorAll('[data-count]').forEach(count);
    });
  }, { threshold: .2 });

  document.querySelectorAll('.block, .q, .proof h2, .cta').forEach(function (el) {
    el.classList.add('rv');
    el.style.setProperty('--d', [].indexOf.call(el.parentNode.children, el) * .12 + 's');
    io.observe(el);
  });
})();
