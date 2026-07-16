/* ==================================================================
   JUNLY VINA — CRM VIRTUAL ASSISTANT
   main.js — organized into sections:
   1. Sticky Header
   2. Mobile Menu
   3. Smooth Scrolling
   4. Active Navigation on Scroll
   5. Fade-in Scroll Animations
   6. Contact Form Validation
   7. Back to Top Button
   8. Misc (footer year)
   ================================================================== */

document.addEventListener('DOMContentLoaded', function () {

  /* ----------------------------------------------------------------
     1. STICKY HEADER — add shadow/border once page is scrolled
     ---------------------------------------------------------------- */
  var header = document.getElementById('site-header');

  function updateHeaderState() {
    if (window.scrollY > 8) {
      header.classList.add('is-scrolled');
    } else {
      header.classList.remove('is-scrolled');
    }
  }
  updateHeaderState();
  window.addEventListener('scroll', updateHeaderState, { passive: true });

  /* ----------------------------------------------------------------
     2. MOBILE MENU — hamburger toggle
     ---------------------------------------------------------------- */
  var hamburger = document.getElementById('hamburger');
  var navLinks = document.getElementById('nav-links');

  function closeMobileMenu() {
    hamburger.classList.remove('is-open');
    navLinks.classList.remove('is-open');
    hamburger.setAttribute('aria-expanded', 'false');
  }

  hamburger.addEventListener('click', function () {
    var isOpen = navLinks.classList.toggle('is-open');
    hamburger.classList.toggle('is-open', isOpen);
    hamburger.setAttribute('aria-expanded', String(isOpen));
  });

  // Close mobile menu whenever a nav link is chosen
  document.querySelectorAll('.nav-link').forEach(function (link) {
    link.addEventListener('click', closeMobileMenu);
  });

  /* ----------------------------------------------------------------
     3. SMOOTH SCROLLING — for all in-page anchor links
     ---------------------------------------------------------------- */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var targetId = this.getAttribute('href');
      if (targetId.length < 2) return; // ignore bare "#"
      var target = document.querySelector(targetId);
      if (!target) return;

      e.preventDefault();
      var headerOffset = header.offsetHeight + 8;
      var targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerOffset;

      window.scrollTo({ top: targetPosition, behavior: 'smooth' });
    });
  });

  /* ----------------------------------------------------------------
     4. ACTIVE NAVIGATION ON SCROLL — IntersectionObserver per section
     ---------------------------------------------------------------- */
  var sections = document.querySelectorAll('main section[id]');
  var navItems = document.querySelectorAll('.nav-link[data-nav]');

  function setActiveNav(id) {
    navItems.forEach(function (link) {
      var isMatch = link.getAttribute('href') === '#' + id;
      link.classList.toggle('active', isMatch);
    });
  }

  var navObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        setActiveNav(entry.target.id);
      }
    });
  }, {
    rootMargin: '-45% 0px -50% 0px', // triggers when section is near vertical center
    threshold: 0
  });

  sections.forEach(function (section) { navObserver.observe(section); });

  /* ----------------------------------------------------------------
     5. FADE-IN SCROLL ANIMATIONS — IntersectionObserver reveal
     ---------------------------------------------------------------- */
  var fadeEls = document.querySelectorAll('.fade-in');

  var fadeObserver = new IntersectionObserver(function (entries, obs) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  fadeEls.forEach(function (el) { fadeObserver.observe(el); });

  /* ----------------------------------------------------------------
     6. CONTACT FORM VALIDATION
     ---------------------------------------------------------------- */
  var form = document.getElementById('contact-form');
  var successMessage = document.getElementById('form-success');

  var fields = {
    name: { el: document.getElementById('name'), error: document.getElementById('error-name') },
    email: { el: document.getElementById('email'), error: document.getElementById('error-email') },
    message: { el: document.getElementById('message'), error: document.getElementById('error-message') }
  };

  function validateField(key) {
    var field = fields[key];
    var value = field.el.value.trim();
    var isValid = true;
    var message = '';

    if (value === '') {
      isValid = false;
      message = 'This field is required.';
    } else if (key === 'email') {
      var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(value)) {
        isValid = false;
        message = 'Please enter a valid email address.';
      }
    } else if (key === 'name' && value.length < 2) {
      isValid = false;
      message = 'Please enter your full name.';
    } else if (key === 'message' && value.length < 10) {
      isValid = false;
      message = 'Please add a few more details (10+ characters).';
    }

    field.el.classList.toggle('is-invalid', !isValid);
    field.error.textContent = isValid ? '' : message;
    return isValid;
  }

  Object.keys(fields).forEach(function (key) {
    fields[key].el.addEventListener('blur', function () { validateField(key); });
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    var allValid = Object.keys(fields).map(validateField).every(Boolean);

    if (!allValid) {
      successMessage.classList.remove('is-visible');
      return;
    }

    // No backend — simulate a successful submission.
    successMessage.classList.add('is-visible');
    form.reset();

    Object.keys(fields).forEach(function (key) {
      fields[key].el.classList.remove('is-invalid');
      fields[key].error.textContent = '';
    });

    successMessage.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });

  /* ----------------------------------------------------------------
     7. BACK TO TOP BUTTON
     ---------------------------------------------------------------- */
  var backToTop = document.getElementById('back-to-top');
  backToTop.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ----------------------------------------------------------------
     8. MISC — dynamic footer year
     ---------------------------------------------------------------- */
  document.getElementById('footer-year').textContent = new Date().getFullYear();

});
