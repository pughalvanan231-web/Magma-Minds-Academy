/* ============================================================
   MAGMA MINDS ACADEMY - Main JavaScript
   ============================================================ */

'use strict';

// ==================== DOM READY ====================
document.addEventListener('DOMContentLoaded', function () {

  // ==================== AOS INITIALIZATION ====================
  AOS.init({
    duration: 800,
    once: true,
    offset: 80,
    easing: 'ease-out-cubic',
  });

  // ==================== NAVIGATION ====================
  const navbar = document.getElementById('navbar');
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link');

  // Mobile menu toggle
  navToggle.addEventListener('click', function () {
    this.classList.toggle('active');
    navMenu.classList.toggle('active');
    document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
  });

  // Close menu on link click
  navLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      navToggle.classList.remove('active');
      navMenu.classList.remove('active');
      document.body.style.overflow = '';
    });
  });

  // Navbar scroll effect
  window.addEventListener('scroll', function () {
    if (window.scrollY > 80) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    updateActiveNavLink();
  });

  // Active nav link based on scroll position
  function updateActiveNavLink() {
    var scrollPos = window.scrollY + 150;
    var sections = document.querySelectorAll('section[id]');

    sections.forEach(function (section) {
      var top = section.offsetTop;
      var height = section.offsetHeight;
      var id = section.getAttribute('id');
      var link = document.querySelector('.nav-link[href="#' + id + '"]');

      if (link) {
        if (scrollPos >= top && scrollPos < top + height) {
          navLinks.forEach(function (l) { l.classList.remove('active'); });
          link.classList.add('active');
        }
      }
    });
  }

  // ==================== HERO PARTICLES ====================
  (function createParticles() {
    var container = document.getElementById('heroParticles');
    if (!container) return;

    var count = 30;
    for (var i = 0; i < count; i++) {
      var particle = document.createElement('div');
      particle.className = 'particle';
      var size = Math.random() * 4 + 2;
      particle.style.width = size + 'px';
      particle.style.height = size + 'px';
      particle.style.left = Math.random() * 100 + '%';
      particle.style.animationDuration = (Math.random() * 20 + 15) + 's';
      particle.style.animationDelay = (Math.random() * 20) + 's';
      particle.style.opacity = Math.random() * 0.3 + 0.1;
      container.appendChild(particle);
    }
  })();

  // ==================== STAT COUNTER ANIMATION ====================
  function animateCounters() {
    var counters = document.querySelectorAll('.stat-number');
    var animated = false;

    function startCounters() {
      if (animated) return;
      animated = true;

      counters.forEach(function (counter) {
        var target = parseFloat(counter.getAttribute('data-count'));
        var isDecimal = target % 1 !== 0;
        var duration = 2000;
        var startTime = null;

        function updateCounter(timestamp) {
          if (!startTime) startTime = timestamp;
          var progress = Math.min((timestamp - startTime) / duration, 1);
          var eased = 1 - Math.pow(1 - progress, 3);
          var current = eased * target;

          if (isDecimal) {
            counter.textContent = current.toFixed(1);
          } else {
            counter.textContent = Math.floor(current);
          }

          if (progress < 1) {
            requestAnimationFrame(updateCounter);
          } else {
            counter.textContent = isDecimal ? target.toFixed(1) : Math.floor(target);
          }
        }

        requestAnimationFrame(updateCounter);
      });
    }

    // Use Intersection Observer to trigger when stats section is visible
    var statsSection = document.querySelector('.stats');
    if (!statsSection) return;

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          startCounters();
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });

    observer.observe(statsSection);
  }

  animateCounters();

  // ==================== TESTIMONIAL REVEAL ====================
  (function testimonialReveal() {
    var cards = document.querySelectorAll('.testimonial-card');
    if (!cards.length) return;

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    cards.forEach(function (card, i) {
      card.style.opacity = '0';
      card.style.transform = 'translateY(20px)';
      card.style.transition = 'all 0.5s ease ' + (i * 0.1) + 's';
      observer.observe(card);
    });
  })();

  // ==================== FORM TABS ====================
  (function formTabs() {
    var tabs = document.querySelectorAll('.form-tab');
    if (!tabs.length) return;

    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        var targetForm = this.getAttribute('data-form');

        tabs.forEach(function (t) { t.classList.remove('active'); });
        this.classList.add('active');

        var forms = document.querySelectorAll('.contact-form');
        forms.forEach(function (f) { f.classList.remove('active'); });

        var target = document.getElementById(targetForm + 'Form');
        if (target) target.classList.add('active');
      });
    });
  })();

  // ==================== FORM SUBMISSION ====================
  (function formSubmission() {
    var forms = document.querySelectorAll('.contact-form');

    forms.forEach(function (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();

        var submitBtn = this.querySelector('.btn-submit');
        var originalText = submitBtn.innerHTML;

        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';

        // Simulate form submission (replace with actual endpoint)
        setTimeout(function () {
          submitBtn.innerHTML = '<i class="fas fa-check-circle"></i> Message Sent Successfully!';
          submitBtn.style.background = 'linear-gradient(135deg, #22c55e, #16a34a)';

          setTimeout(function () {
            submitBtn.innerHTML = originalText;
            submitBtn.style.background = '';
            submitBtn.disabled = false;
            form.reset();
          }, 3000);
        }, 1500);
      });
    });
  })();

  // ==================== SMOOTH SCROLL FOR ANCHOR LINKS ====================
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var targetId = this.getAttribute('href');
      if (targetId === '#') return;

      var target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        var offset = 80;
        var targetPos = target.getBoundingClientRect().top + window.pageYOffset - offset;

        window.scrollTo({
          top: targetPos,
          behavior: 'smooth'
        });
      }
    });
  });

  // ==================== WHATSAPP BUTTON SCROLL EFFECT ====================
  (function whatsappScroll() {
    var wa = document.getElementById('whatsappFloat');
    if (!wa) return;

    window.addEventListener('scroll', function () {
      if (window.scrollY > 300) {
        wa.style.opacity = '1';
        wa.style.pointerEvents = 'auto';
      } else {
        wa.style.opacity = '0.7';
      }
    });
  })();

  // ==================== LAZY LOAD AOS ON MOBILE ====================
  function handleReducedMotion() {
    var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (prefersReducedMotion.matches) {
      document.querySelectorAll('[data-aos]').forEach(function (el) {
        el.removeAttribute('data-aos');
        el.removeAttribute('data-aos-delay');
        el.removeAttribute('data-aos-duration');
      });
    }
  }
  handleReducedMotion();

  // ==================== SCROLL INDICATOR ====================
  (function scrollProgress() {
    var bar = document.createElement('div');
    bar.style.cssText =
      'position:fixed;top:0;left:0;height:3px;background:linear-gradient(90deg,#1d4ed8,#3b82f6);z-index:1001;transition:width 0.1s ease';
    document.body.prepend(bar);

    window.addEventListener('scroll', function () {
      var scrollTop = window.scrollY;
      var docHeight = document.documentElement.scrollHeight - window.innerHeight;
      var scrollPercent = (scrollTop / docHeight) * 100;
      bar.style.width = scrollPercent + '%';
    });
  })();

});
