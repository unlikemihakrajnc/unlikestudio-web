/**
 * Unlike Studios — site behaviour. Plain JS, no dependencies, loaded with `defer` from BaseLayout.
 *
 *  initReveal()    scroll-into-view motion, driven by data attributes (start states are in motion.css):
 *                    data-reveal                  slide up 100px + fade in, 1000 ms outQuart
 *                    data-reveal="left|right"     slide in from the side instead
 *                    data-reveal="fade"           fade only
 *                    data-reveal-delay="300"      delay in ms
 *                    data-reveal-heading          on .animation-content-wrap: heading rises and un-skews
 *                    data-curtain                 on .image-show-style: orange curtain uncovers the photo
 *                    data-counter                 on .counter-number-wrap: odometer digits roll in
 *                    data-reveal-line             a divider grows from 0 to full width, 1500 ms
 *  initNav()       navbar colours on scroll, mobile menu (≤991px), body scroll lock
 *  initSliders()   [data-slider] testimonial slider: arrows, swipe, keyboard
 *  initParallax()  hero mascot and CTA images follow the mouse (desktop only)
 *
 * Everything respects prefers-reduced-motion.
 */
(function () {
  'use strict';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var OUT_QUART = 'cubic-bezier(0.165, 0.84, 0.44, 1)';

  function clamp(v, a, b) {
    return Math.min(b, Math.max(a, v));
  }
  function mix(a, b, t) {
    return a + (b - a) * t;
  }
  function rgba(c0, c1, t) {
    return (
      'rgba(' +
      Math.round(mix(c0[0], c1[0], t)) +
      ',' +
      Math.round(mix(c0[1], c1[1], t)) +
      ',' +
      Math.round(mix(c0[2], c1[2], t)) +
      ',' +
      mix(c0[3], c1[3], t).toFixed(3) +
      ')'
    );
  }

  /* ---------------------------------------------------------------- reveal */
  function initReveal() {
    var els = document.querySelectorAll('[data-reveal],[data-reveal-heading],[data-reveal-line],[data-curtain],[data-counter]');
    if (!els.length) return;

    function play(el) {
      var delay = parseInt(el.getAttribute('data-reveal-delay') || '0', 10);
      var target = el.hasAttribute('data-reveal-heading') ? el.querySelector('.animation-content') || el : el;
      if (!reduce && (el.hasAttribute('data-reveal') || el.hasAttribute('data-reveal-heading'))) {
        var tr = '1000ms ' + OUT_QUART + ' ' + delay + 'ms';
        target.style.transition = 'opacity ' + tr + ', transform ' + tr;
        // hand the element back to its own CSS transitions (e.g. hover colours) once it has arrived
        setTimeout(function () {
          target.style.transition = '';
        }, 1000 + delay);
      }
      el.classList.add('is-in');
      if (el.hasAttribute('data-curtain')) {
        setTimeout(
          function () {
            el.classList.add('is-done');
          },
          reduce ? 0 : 1000,
        );
      }
    }

    // Checked on scroll/resize (≈40 elements, cheap): plays as soon as any part is inside the viewport.
    var pending = Array.prototype.slice.call(els);
    function check() {
      var vh = window.innerHeight;
      pending = pending.filter(function (el) {
        var r = el.getBoundingClientRect();
        if (r.top < vh && r.bottom > 0 && (r.width || r.height)) {
          play(el);
          return false;
        }
        return true;
      });
      if (!pending.length) {
        window.removeEventListener('scroll', check);
        window.removeEventListener('resize', check);
      }
    }
    window.addEventListener('scroll', check, { passive: true });
    window.addEventListener('resize', check, { passive: true });
    check();
  }

  /* ------------------------------------------------------------------- nav */
  function initNav() {
    var nav = document.querySelector('.navbar[data-nav]');
    if (!nav) return;
    var isMain = nav.getAttribute('data-nav') === 'main';
    var menu = nav.querySelector('.ui-nav-menu');
    var button = nav.querySelector('.ui-nav-button');
    var links = nav.querySelectorAll('.nav-link');
    var logoLight = nav.querySelector('.navbar-logo-image.light');
    var logoDark = nav.querySelector('.navbar-logo-image.dark');
    var burgerLight = nav.querySelector('.nav-hamburger-icon.light');
    var burgerDark = nav.querySelector('.nav-hamburger-icon.dark');
    var burgers = nav.querySelectorAll('.nav-hamburger-icon');
    var closeIcons = nav.querySelectorAll('.nav-close-icon');
    var mobile = window.matchMedia('(max-width: 991px)');
    var open = false;

    // Colours at the top of the page (0) and once scrolled (1).
    var PAPER = [243, 243, 242, 1];
    var INK = [13, 12, 14, 1];
    var filled = PAPER;
    if (!isMain) {
      var m = getComputedStyle(document.body).backgroundColor.match(/[\d.]+/g);
      filled = m && m.length >= 3 && (m[3] === undefined || +m[3] > 0) ? [+m[0], +m[1], +m[2], 1] : [243, 243, 243, 1];
    }

    // Scroll progress over the first 1% of the page, eased towards its target each frame.
    var shown = -1;
    var target = 0;
    var raf = 0;
    function progress() {
      var max = document.documentElement.scrollHeight - window.innerHeight;
      return max > 0 ? clamp(window.scrollY / (max * 0.01), 0, 1) : 0;
    }
    function paint(p) {
      nav.style.backgroundColor = p > 0 ? rgba([filled[0], filled[1], filled[2], 0], filled, p) : ''; // fade in, no grey midway
      if (!isMain) return;
      if (logoLight) logoLight.style.opacity = 1 - p;
      if (logoDark) logoDark.style.opacity = p;
      var linkColor = rgba(PAPER, INK, p);
      links.forEach(function (l) {
        l.style.color = linkColor;
      });
      if (menu) menu.style.backgroundColor = rgba(INK, PAPER, p);
      if (!open) {
        if (burgerLight) burgerLight.style.opacity = 1 - p;
        if (burgerDark) burgerDark.style.opacity = p;
      }
    }
    function tick() {
      raf = 0;
      var next = reduce ? target : shown < 0 ? target : shown + (target - shown) * 0.5;
      if (Math.abs(next - target) < 0.005) next = target;
      shown = next;
      paint(shown);
      if (shown !== target) raf = requestAnimationFrame(tick);
    }
    function onScroll() {
      target = progress();
      if (document.hidden) {
        shown = target;
        paint(shown);
      } else if (!raf) raf = requestAnimationFrame(tick);
    }
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    if (!menu || !button) return;
    var FADE = 'opacity 300ms ease';
    burgers.forEach(function (i) {
      i.style.transition = FADE;
    });
    closeIcons.forEach(function (i) {
      i.style.transition = FADE;
    });

    function setIcons() {
      burgers.forEach(function (i) {
        if (open) i.style.opacity = 0;
      });
      if (!open && isMain) paint(shown < 0 ? 0 : shown);
      if (!open && !isMain)
        burgers.forEach(function (i) {
          i.style.opacity = 1;
        });
      closeIcons.forEach(function (i) {
        i.style.opacity = open ? 1 : 0;
      });
    }

    function setOpen(next, instant) {
      if (next === open) return;
      open = next;
      button.classList.toggle('is-open', open);
      button.setAttribute('aria-expanded', String(open));
      button.setAttribute('aria-label', open ? 'Zapri meni' : 'Odpri meni');
      document.body.style.overflow = open ? 'hidden' : '';
      setIcons();
      var frames = [
        { transform: 'translateY(-100%)', clipPath: 'inset(100% 0 0 0)' },
        { transform: 'translateY(0)', clipPath: 'inset(0 0 0 0)' },
      ];
      var anim = !instant && !reduce && menu.animate;
      if (open) {
        nav.style.setProperty('--nav-bottom', nav.getBoundingClientRect().bottom + 'px');
        menu.classList.add('is-open');
        if (anim) menu.animate(frames, { duration: 400, easing: 'ease' });
      } else if (anim) {
        var out = menu.animate(frames.slice().reverse(), { duration: 400, easing: 'ease', fill: 'forwards' });
        setTimeout(function () {
          if (!open) menu.classList.remove('is-open');
          out.cancel();
        }, 400);
      } else {
        menu.classList.remove('is-open');
      }
    }

    button.addEventListener('click', function () {
      setOpen(!open);
    });
    button.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        setOpen(!open);
      }
    });
    menu.addEventListener('click', function (e) {
      if (e.target.closest('a')) setOpen(false, true);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && open) {
        setOpen(false);
        button.focus();
      }
    });
    mobile.addEventListener('change', function () {
      if (!mobile.matches) setOpen(false, true);
    });
    // back/forward cache: never come back with a locked page
    window.addEventListener('pageshow', function () {
      setOpen(false, true);
    });
  }

  /* --------------------------------------------------------------- sliders */
  function initSliders() {
    document.querySelectorAll('[data-slider]').forEach(function (root) {
      var mask = root.querySelector('.ui-slider-mask');
      if (!mask) return;
      var slides = Array.prototype.slice.call(mask.children);
      var n = slides.length;
      var cur = 0;
      var busy = false;
      var DUR = reduce ? 0 : 500;
      mask.setAttribute('aria-live', 'polite');

      function park(i, offset) {
        // slides sit side by side (inline-block); move slide i to `offset` slots from the visible one
        slides[i].style.transition = 'none';
        slides[i].style.transform = 'translateX(' + (offset - i) * 100 + '%)';
      }
      function label() {
        slides.forEach(function (s, i) {
          s.setAttribute('aria-label', i + 1 + ' / ' + n);
          s.setAttribute('aria-hidden', String(i !== cur));
          s.inert = i !== cur;
        });
      }
      slides.forEach(function (s, i) {
        park(i, i === cur ? 0 : 2);
      });
      label();
      if (n < 2) return;

      function go(dir) {
        if (busy) return;
        var next = (cur + dir + n) % n;
        park(next, dir);
        void mask.offsetWidth; // apply the parked position before animating
        var t = 'transform ' + DUR + 'ms ease';
        [cur, next].forEach(function (i) {
          slides[i].style.transition = t;
        });
        slides[cur].style.transform = 'translateX(' + (-dir - cur) * 100 + '%)';
        slides[next].style.transform = 'translateX(' + -next * 100 + '%)';
        cur = next;
        label();
        busy = DUR > 0;
        setTimeout(function () {
          busy = false;
        }, DUR);
      }

      function bind(sel, dir) {
        var el = root.querySelector(sel);
        if (!el) return;
        el.addEventListener('click', function () {
          go(dir);
        });
        el.addEventListener('keydown', function (e) {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            go(dir);
          }
        });
      }
      bind('[data-slider-prev]', -1);
      bind('[data-slider-next]', 1);
      root.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowLeft') go(-1);
        if (e.key === 'ArrowRight') go(1);
      });

      // swipe
      var x0 = null;
      var y0 = null;
      mask.style.touchAction = 'pan-y';
      mask.addEventListener('pointerdown', function (e) {
        x0 = e.clientX;
        y0 = e.clientY;
      });
      mask.addEventListener('pointerup', function (e) {
        if (x0 === null) return;
        var dx = e.clientX - x0;
        var dy = e.clientY - y0;
        x0 = null;
        if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) go(dx < 0 ? 1 : -1);
      });
      mask.addEventListener('pointercancel', function () {
        x0 = null;
      });
    });
  }

  /* -------------------------------------------------------------- parallax */
  // Each item eases towards its target; `translate` is used so it never fights the reveal `transform`.
  function follower(el, smoothing) {
    var cur = [0, 0];
    var goal = [0, 0];
    var raf = 0;
    function tick() {
      raf = 0;
      cur[0] += (goal[0] - cur[0]) * (1 - smoothing[0]);
      cur[1] += (goal[1] - cur[1]) * (1 - smoothing[1]);
      if (Math.abs(goal[0] - cur[0]) < 0.05 && Math.abs(goal[1] - cur[1]) < 0.05) cur = goal.slice();
      el.style.translate = cur[0].toFixed(2) + el.dataset.unitX + ' ' + cur[1].toFixed(2) + 'px';
      if (cur[0] !== goal[0] || cur[1] !== goal[1]) raf = requestAnimationFrame(tick);
    }
    return function (x, y) {
      goal = [x, y];
      if (!raf) raf = requestAnimationFrame(tick);
    };
  }

  function initParallax() {
    if (reduce || !window.matchMedia('(hover: hover)').matches) return;

    // Hero mascot (home): ±20% horizontally, ±10px vertically, relative to the viewport. Above 767px.
    var hero = document.querySelector('.hero-image-box');
    var wide = window.matchMedia('(min-width: 768px)');
    if (hero) {
      hero.dataset.unitX = '%';
      var moveHero = follower(hero, [0.8, 0.5]);
      window.addEventListener('mousemove', function (e) {
        if (!wide.matches) return moveHero(0, 0);
        moveHero((e.clientX / window.innerWidth - 0.5) * 40, (e.clientY / window.innerHeight - 0.5) * 20);
      });
      document.documentElement.addEventListener('mouseleave', function () {
        moveHero(0, 0);
      });
    }

    // CTA mascots: ±50px, in opposite directions, relative to the CTA block. Desktop (>991px).
    var desk = window.matchMedia('(min-width: 992px)');
    document.querySelectorAll('.cta-wrap').forEach(function (wrap) {
      var one = wrap.querySelector('.cta-image-box-one');
      var two = wrap.querySelector('.cta-image-box-two');
      if (!one || !two) return;
      one.dataset.unitX = two.dataset.unitX = 'px';
      var m1 = follower(one, [0.5, 0.5]);
      var m2 = follower(two, [0.5, 0.5]);
      wrap.addEventListener('mousemove', function (e) {
        if (!desk.matches) return;
        var r = wrap.getBoundingClientRect();
        var x = ((e.clientX - r.left) / r.width - 0.5) * 100;
        var y = ((e.clientY - r.top) / r.height - 0.5) * 100;
        m1(x, y);
        m2(-x, -y);
      });
      wrap.addEventListener('mouseleave', function () {
        m1(0, 0);
        m2(0, 0);
      });
    });
  }

  initReveal();
  initNav();
  initSliders();
  initParallax();
})();
