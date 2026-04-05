document.addEventListener('DOMContentLoaded', function () {
  // ===== Mobile Navigation =====
  var hamburger = document.querySelector('.hamburger');
  var nav = document.querySelector('.nav');
  var overlay = document.querySelector('.nav-overlay');
  var body = document.body;
  var navLinks = document.querySelectorAll('.nav-list a');

  if (hamburger) {
    hamburger.addEventListener('click', function () {
      hamburger.classList.toggle('open');
      nav.classList.toggle('open');
      overlay.classList.toggle('active');
      body.classList.toggle('menu-open');
    });
  }

  var closeMenu = function () {
    hamburger.classList.remove('open');
    nav.classList.remove('open');
    overlay.classList.remove('active');
    body.classList.remove('menu-open');
  };

  if (overlay) {
    overlay.addEventListener('click', closeMenu);
  }

  for (var i = 0; i < navLinks.length; i++) {
    navLinks[i].addEventListener('click', closeMenu);
  }

  // ===== Page Top Button =====
  var backtop = document.getElementById('pc-backtop');
  var showRange = 100;

  if (backtop) {
    window.addEventListener('scroll', function () {
      if (window.pageYOffset > showRange) {
        backtop.classList.add('is-visible');
      } else {
        backtop.classList.remove('is-visible');
      }
    });

    backtop.addEventListener('click', function (e) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ===== Fade-in on Scroll =====
  var fadeEls = document.querySelectorAll('.fade-in');
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.15 });

  fadeEls.forEach(function (el) {
    observer.observe(el);
  });
});
