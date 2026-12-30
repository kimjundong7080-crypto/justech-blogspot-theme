/* 미리보기 동작 스크립트 — 테마 XML의 </body> 직전 스크립트와 같은 로직입니다. */
(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  var nav = document.getElementById('site-nav');
  var burger = document.getElementById('nav-burger');

  function setMenu(open) {
    if (!nav || !burger) return;
    nav.classList.toggle('is-open', open);
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
  }
  if (burger) burger.addEventListener('click', function () {
    setMenu(!nav.classList.contains('is-open'));
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') setMenu(false);
  });
  document.addEventListener('click', function (e) {
    if (nav && nav.classList.contains('is-open') && !e.target.closest('#site-nav')) setMenu(false);
  });

  var here = location.origin + location.pathname;
  Array.prototype.forEach.call(document.querySelectorAll('#nav-tabs a'), function (a) {
    var raw = a.getAttribute('href') || '';
    if (!raw || raw.indexOf('#') > -1) return;
    var target = a.href.split('#')[0].split('?')[0];
    if (target === here) {
      a.classList.add('is-active');
      a.setAttribute('aria-current', 'page');
    }
  });

  /* ---------- 히어로: 배경 영상 + 궤도(링 기울기·스크롤 시차) ---------- */
  var hero = document.querySelector('[data-hero]');
  var orbit = document.getElementById('hero-orbit');
  var heroVideo = hero ? hero.querySelector('.hero__video') : null;
  var coarse = window.matchMedia('(max-width: 900px), (pointer: coarse)').matches;
  if (heroVideo && !coarse) {
    heroVideo.src = heroVideo.getAttribute('data-src');
    var playTry = heroVideo.play();
    if (playTry && playTry.catch) playTry.catch(function () {});
  }
  if (hero && orbit) {
    var items = [];
    Array.prototype.forEach.call(orbit.querySelectorAll('[data-orbit]'), function (el) {
      var ring = Number(el.getAttribute('data-orbit'));
      items.push({
        el: el,
        ring: ring,
        a: Number(el.getAttribute('data-i')) / Number(el.getAttribute('data-n')) * Math.PI * 2 + 0.3 * !!ring
      });
    });
    var pt = { x: 0, y: 0, tx: 0, ty: 0 };
    var raf = 0, last = performance.now(), sc = 0, active = true;
    function tick(now) {
      var dt = Math.min(50, now - last);
      last = now;
      pt.x += (pt.tx - pt.x) * 0.05;
      pt.y += (pt.ty - pt.y) * 0.05;
      var W = orbit.clientWidth, H = orbit.clientHeight, narrow = W < 760;
      var tilt = 0.32 + 0.25 * pt.y;
      var yaw = 0.35 * pt.x;
      items.forEach(function (it) {
        it.a += dt * (it.ring ? 8e-5 : -11e-5);
        var rx = it.ring ? Math.min(0.47 * W, 760) : Math.min(0.36 * W, 560);
        var ry = it.ring ? H * (narrow ? 0.36 : 0.3) : H * (narrow ? 0.34 : 0.33);
        var ang = it.a + yaw;
        var x = Math.cos(ang) * rx, sin = Math.sin(ang);
        var y = sin * ry * (0.75 + 0.6 * Math.sin(tilt)) + (it.ring ? -0.02 * H : 0.04 * H);
        var hf = (sin + 1) / 2;
        var scale = it.ring ? 0.65 + 0.45 * hf : 0.55 + 0.55 * hf;
        var bw = (1 - hf) * 2;
        var rotY = it.ring ? 0 : -(28 * Math.cos(ang));
        it.el.style.transform = 'translate3d(' + x + 'px, ' + (y - 120 * sc * (it.ring ? 1 : 1.6)) + 'px, 0) translate(-50%, -50%) perspective(900px) rotateY(' + rotY + 'deg) scale(' + scale + ')';
        it.el.style.zIndex = String(Math.round(10 * hf));
        it.el.style.opacity = String(0.25 + 0.75 * hf);
        if (!coarse) it.el.style.filter = bw > 0.3 ? 'blur(' + bw.toFixed(2) + 'px)' : 'none';
      });
      orbit.style.setProperty('--tilt', (57.3 * tilt).toFixed(1) + 'deg');
      orbit.style.setProperty('--yaw', (57.3 * yaw).toFixed(1) + 'deg');
      raf = active ? requestAnimationFrame(tick) : 0;
    }
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        active = entries[0].isIntersecting;
        if (active && !raf) {
          last = performance.now();
          raf = requestAnimationFrame(tick);
        }
      });
      io.observe(orbit);
    }
    window.addEventListener('pointermove', function (e) {
      pt.tx = e.clientX / window.innerWidth - 0.5;
      pt.ty = e.clientY / window.innerHeight - 0.5;
    }, { passive: true });
    window.addEventListener('scroll', function () {
      sc = Math.min(1, window.scrollY / window.innerHeight);
    }, { passive: true });
    raf = requestAnimationFrame(tick);
  }

  var reveals = document.querySelectorAll('.reveal');
  function inView(el) {
    var r = el.getBoundingClientRect();
    return r.top < window.innerHeight * 0.95 && r.bottom > 0;
  }
  Array.prototype.forEach.call(reveals, function (el) { if (inView(el)) el.classList.add('is-in'); });
  if ('IntersectionObserver' in window && !reduce.matches) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add('is-in');
          io.unobserve(en.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
    Array.prototype.forEach.call(reveals, function (el) {
      if (!el.classList.contains('is-in')) io.observe(el);
    });
  } else {
    Array.prototype.forEach.call(reveals, function (el) { el.classList.add('is-in'); });
  }

  var toc = document.getElementById('toc');
  if (toc) {
    var sections = Array.prototype.slice.call(document.querySelectorAll('[data-section]'));
    if (sections.length > 1) {
      var buttons = sections.map(function (sec) {
        var b = document.createElement('button');
        b.type = 'button';
        b.textContent = sec.getAttribute('data-section');
        b.addEventListener('click', function () {
          sec.scrollIntoView({ behavior: reduce.matches ? 'auto' : 'smooth', block: 'start' });
        });
        toc.appendChild(b);
        return b;
      });
      toc.hidden = false;
      var setActive = function (idx) {
        buttons.forEach(function (b, i) { b.classList.toggle('is-active', i === idx); });
      };
      setActive(0);
      var ticking = 0;
      function spy() {
        ticking = 0;
        var y = window.scrollY + window.innerHeight * 0.35;
        var idx = 0;
        sections.forEach(function (sec, i) {
          if (sec.getBoundingClientRect().top + window.scrollY <= y) idx = i;
        });
        setActive(idx);
      }
      window.addEventListener('scroll', function () {
        if (!ticking) ticking = requestAnimationFrame(spy);
      }, { passive: true });
      spy();
    }
  }
})();
