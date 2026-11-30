/**
 * Motion for content added AFTER the Webflow migration.
 *
 * Migrated elements animate through Webflow's own runtime (data-w-id + webflow.js). New elements
 * have no Webflow interaction id, so these attributes give them the same motion, with the same
 * timings Webflow used (decoded from the site's IX2 data):
 *
 *   data-reveal              slide in from bottom: opacity 0→1, translateY 100px→0, 1000 ms outQuart
 *   data-reveal-delay="300"  optional delay in ms (Webflow used 300 / 600)
 *   data-reveal-heading      heading animation on the inner .animation-content:
 *                            skew 5°→0, translateY 100px→0, opacity 0→1, 1000 ms outQuart
 *   .primary-button / .nav-button without data-w-id
 *                            text + arrow swap on hover (500 ms outQuart) — handled in motion.css
 *
 * Respects prefers-reduced-motion: everything is shown immediately.
 */
(function () {
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var EASE = 'cubic-bezier(0.165, 0.84, 0.44, 1)'; // outQuart

  function prep(el, heading) {
    var t = heading ? el.querySelector('.animation-content') || el : el;
    if (reduce) return null;
    t.style.opacity = '0';
    t.style.transform = heading ? 'translate3d(0, 100px, 0) skew(0, 5deg)' : 'translate3d(0, 100px, 0)';
    t.style.willChange = 'transform, opacity';
    return t;
  }
  function play(t, delay) {
    t.style.transition = 'opacity 1000ms ' + EASE + ' ' + delay + 'ms, transform 1000ms ' + EASE + ' ' + delay + 'ms';
    t.style.opacity = '1';
    t.style.transform = 'none';
    setTimeout(function () { t.style.willChange = ''; }, 1000 + delay);
  }

  var items = [];
  document.querySelectorAll('[data-reveal],[data-reveal-heading]').forEach(function (el) {
    var heading = el.hasAttribute('data-reveal-heading');
    var t = prep(el, heading);
    if (t) items.push({ el: el, t: t, delay: parseInt(el.getAttribute('data-reveal-delay') || '0', 10) });
  });
  if (!items.length) return;
  if (!('IntersectionObserver' in window)) { items.forEach(function (i) { play(i.t, 0); }); return; }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      var it = items.find(function (i) { return i.el === e.target; });
      if (it) play(it.t, it.delay);
      io.unobserve(e.target);
    });
  }, { threshold: 0 });
  items.forEach(function (i) { io.observe(i.el); });
})();
