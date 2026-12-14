/* drei A Architekten · Demo-Entwurf von Bleron Mustafa, nicht die offizielle Website */
(function () {
  'use strict';
  var root = document.documentElement;
  var body = document.body;
  root.classList.add('js');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var hasIO = 'IntersectionObserver' in window;

  /* Navigation: transparent über dem Bild, hell nach dem Bild */
  var hero = document.querySelector('.hero');
  if (hero && hasIO) {
    new IntersectionObserver(function (entries) {
      body.classList.toggle('is-solid', !entries[0].isIntersecting);
    }, { rootMargin: '-80px 0px 0px 0px' }).observe(hero);
  } else {
    body.classList.add('is-solid');
  }

  /* Handy-Menü */
  var toggle = document.querySelector('.menu-toggle');
  var nav = document.getElementById('nav');
  if (toggle && nav) {
    toggle.hidden = false;
    var setMenu = function (open) {
      nav.classList.toggle('open', open);
      body.classList.toggle('menu-open', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.textContent = open ? 'Schliessen' : 'Menü';
    };
    toggle.addEventListener('click', function () {
      var open = !nav.classList.contains('open');
      setMenu(open);
      if (open) { nav.querySelector('a').focus(); }
    });
    nav.addEventListener('click', function (event) {
      if (event.target.closest('a')) { setMenu(false); }
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && nav.classList.contains('open')) {
        setMenu(false);
        toggle.focus();
      }
    });
    /* Fokus im offenen Menü halten */
    nav.addEventListener('keydown', function (event) {
      if (event.key !== 'Tab' || !nav.classList.contains('open')) { return; }
      var links = nav.querySelectorAll('a');
      var first = links[0];
      var last = links[links.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); toggle.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); toggle.focus(); }
    });
    window.matchMedia('(min-width: 900px)').addEventListener('change', function (mq) {
      if (mq.matches) { setMenu(false); }
    });
  }

  /* Einblenden beim Scrollen */
  var items = document.querySelectorAll('.reveal, .sec-head');
  if (hasIO && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    items.forEach(function (item) { io.observe(item); });
  } else {
    items.forEach(function (item) { item.classList.add('in'); });
  }

  /* Hero-Bild bewegt sich langsamer als die Seite */
  var media = document.querySelector('.hero-media');
  if (media && !reduce) {
    var ticking = false;
    window.addEventListener('scroll', function () {
      if (ticking) { return; }
      ticking = true;
      window.requestAnimationFrame(function () {
        var y = window.scrollY;
        if (y < window.innerHeight * 1.2) {
          media.style.transform = 'translate3d(0,' + (y * 0.22).toFixed(1) + 'px,0)';
        }
        ticking = false;
      });
    }, { passive: true });
  }

  /* Anruf-Leiste auf dem Handy: nach dem Hero, nicht beim Kontakt */
  var callbar = document.querySelector('.callbar');
  if (callbar) {
    if (hasIO) {
      var heroVisible = !!hero;
      var contactVisible = false;
      var update = function () { callbar.classList.toggle('show', !heroVisible && !contactVisible); };
      if (hero) {
        new IntersectionObserver(function (e) { heroVisible = e[0].isIntersecting; update(); }).observe(hero);
      }
      var contact = document.getElementById('kontakt');
      if (contact) {
        new IntersectionObserver(function (e) { contactVisible = e[0].isIntersecting; update(); }).observe(contact);
      }
      update();
    } else {
      callbar.classList.add('show');
    }
  }

  /* Bildansicht */
  var viewer = document.querySelector('dialog.viewer');
  if (viewer && typeof viewer.showModal === 'function') {
    var image = viewer.querySelector('img');
    var count = viewer.querySelector('.viewer-count');
    var cap = viewer.querySelector('.viewer-cap');
    var prev = viewer.querySelector('.prev');
    var next = viewer.querySelector('.next');
    var list = [];
    var pos = 0;
    var opener = null;
    var show = function (step) {
      pos = (pos + step + list.length) % list.length;
      var source = list[pos].querySelector('img');
      image.src = source.currentSrc || source.src;
      image.alt = source.alt;
      count.textContent = (pos + 1) + ' / ' + list.length;
      var fig = list[pos].closest('figure');
      var caption = fig ? fig.querySelector('figcaption') : null;
      cap.textContent = caption ? caption.lastChild.textContent : source.alt;
    };
    document.querySelectorAll('[data-zoom]').forEach(function (button) {
      button.addEventListener('click', function () {
        list = Array.prototype.slice.call(document.querySelectorAll('[data-zoom="' + button.dataset.zoom + '"]'));
        pos = list.indexOf(button);
        opener = button;
        show(0);
        viewer.showModal();
        viewer.querySelector('.close').focus();
      });
    });
    viewer.querySelector('.close').addEventListener('click', function () { viewer.close(); });
    viewer.addEventListener('close', function () { if (opener) { opener.focus(); } });
    prev.addEventListener('click', function () { show(-1); });
    next.addEventListener('click', function () { show(1); });
    viewer.addEventListener('click', function (event) { if (event.target === viewer) { viewer.close(); } });
    viewer.addEventListener('keydown', function (event) {
      if (event.key === 'ArrowRight') { show(1); }
      if (event.key === 'ArrowLeft') { show(-1); }
    });
    var startX = null;
    image.addEventListener('touchstart', function (event) {
      startX = event.touches.length === 1 ? event.touches[0].clientX : null;
    }, { passive: true });
    image.addEventListener('touchend', function (event) {
      if (startX === null) { return; }
      var distance = event.changedTouches[0].clientX - startX;
      if (Math.abs(distance) > 50) { show(distance > 0 ? -1 : 1); }
      startX = null;
    });
  }
})();

/* Seitenleiste der Projekte: auf grossen Bildschirmen offen, aktuelles Projekt sichtbar */
(function () {
  'use strict';
  var side = document.querySelector('[data-side]');
  if (!side) { return; }
  var wide = window.matchMedia('(min-width: 1000px)');
  var sync = function () { if (wide.matches) { side.open = true; } };
  sync();
  wide.addEventListener('change', sync);
  var current = side.querySelector('[aria-current="page"]');
  if (current && wide.matches) {
    side.scrollTop = Math.max(0, current.offsetTop - side.clientHeight / 2);
  }
})();
