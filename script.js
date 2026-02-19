/* ============================================
   EXPLORE OUTBOUND - Main JavaScript
   ============================================ */

document.addEventListener('DOMContentLoaded', function () {

  // ---- Navbar Scroll Effect ----
  const navbar = document.querySelector('.navbar');
  const backToTop = document.querySelector('.back-to-top');

  function handleScroll() {
    if (window.scrollY > 80) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Back to top visibility
    if (backToTop) {
      if (window.scrollY > 400) {
        backToTop.classList.add('visible');
      } else {
        backToTop.classList.remove('visible');
      }
    }
  }

  window.addEventListener('scroll', handleScroll);
  handleScroll(); // initial check

  // ---- Back to Top ----
  if (backToTop) {
    backToTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ---- Mobile Navigation ----
  const navToggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');
  const navOverlay = document.querySelector('.nav-overlay');

  function closeMobileNav() {
    if (navToggle) navToggle.classList.remove('active');
    if (navLinks) navLinks.classList.remove('active');
    if (navOverlay) navOverlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  function openMobileNav() {
    if (navToggle) navToggle.classList.add('active');
    if (navLinks) navLinks.classList.add('active');
    if (navOverlay) navOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  if (navToggle) {
    navToggle.addEventListener('click', function () {
      if (navLinks.classList.contains('active')) {
        closeMobileNav();
      } else {
        openMobileNav();
      }
    });
  }

  if (navOverlay) {
    navOverlay.addEventListener('click', closeMobileNav);
  }

  // Close on link click
  document.querySelectorAll('.nav-links a').forEach(function (link) {
    link.addEventListener('click', closeMobileNav);
  });

  // ---- Scroll Reveal Animation ----
  const revealElements = document.querySelectorAll('.reveal');

  function checkReveal() {
    revealElements.forEach(function (el) {
      const rect = el.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      if (rect.top < windowHeight - 80) {
        el.classList.add('visible');
      }
    });
  }

  window.addEventListener('scroll', checkReveal);
  checkReveal(); // initial check

  // ---- Gallery Lightbox ----
  const galleryItems = document.querySelectorAll('.gallery-item');
  const lightbox = document.querySelector('.lightbox');
  const lightboxImg = document.querySelector('.lightbox img');
  const lightboxClose = document.querySelector('.lightbox-close');

  if (galleryItems.length && lightbox) {
    galleryItems.forEach(function (item) {
      item.addEventListener('click', function () {
        const img = item.querySelector('img');
        if (img && lightboxImg) {
          lightboxImg.src = img.src;
          lightboxImg.alt = img.alt;
          lightbox.classList.add('active');
          document.body.style.overflow = 'hidden';
        }
      });
    });

    if (lightboxClose) {
      lightboxClose.addEventListener('click', function () {
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
      });
    }

    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox) {
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
      }
    });
  }

  // ---- Counter Animation ----
  function animateCounters() {
    const counters = document.querySelectorAll('.stat-number, .counter');
    counters.forEach(function (counter) {
      if (counter.dataset.animated) return;

      const rect = counter.getBoundingClientRect();
      if (rect.top < window.innerHeight - 50) {
        counter.dataset.animated = 'true';
        const target = parseInt(counter.getAttribute('data-count') || counter.textContent);
        const suffix = counter.getAttribute('data-suffix') || '';
        const prefix = counter.getAttribute('data-prefix') || '';
        let current = 0;
        const increment = Math.ceil(target / 60);
        const timer = setInterval(function () {
          current += increment;
          if (current >= target) {
            current = target;
            clearInterval(timer);
          }
          counter.textContent = prefix + current.toLocaleString('id-ID') + suffix;
        }, 25);
      }
    });
  }

  window.addEventListener('scroll', animateCounters);
  animateCounters();

  // ---- Smooth Scroll for Anchor Links ----
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href === '#') return;
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        const offsetTop = target.offsetTop - 80;
        window.scrollTo({ top: offsetTop, behavior: 'smooth' });
      }
    });
  });

  // ---- WhatsApp Link Generation ----
  const waNumber = '6281234567890'; // Ganti dengan nomor WA asli
  const waMessage = encodeURIComponent('Halo, saya tertarik dengan paket outbound di Batu Malang. Bisa info lebih lanjut?');
  const waLink = `https://wa.me/${waNumber}?text=${waMessage}`;

  // Set all WA links
  document.querySelectorAll('.wa-link').forEach(function (el) {
    el.href = waLink;
    el.setAttribute('target', '_blank');
    el.setAttribute('rel', 'noopener noreferrer');
  });

  // Float WA link
  const waFloat = document.querySelector('.wa-float a');
  if (waFloat) {
    waFloat.href = waLink;
    waFloat.setAttribute('target', '_blank');
    waFloat.setAttribute('rel', 'noopener noreferrer');
  }

  // ---- Blog Detail: Share buttons ----
  const currentUrl = encodeURIComponent(window.location.href);
  const currentTitle = encodeURIComponent(document.title);

  document.querySelectorAll('.share-wa').forEach(function (btn) {
    btn.href = `https://wa.me/?text=${currentTitle}%20${currentUrl}`;
    btn.setAttribute('target', '_blank');
  });

  document.querySelectorAll('.share-fb').forEach(function (btn) {
    btn.href = `https://www.facebook.com/sharer/sharer.php?u=${currentUrl}`;
    btn.setAttribute('target', '_blank');
  });

  document.querySelectorAll('.share-tw').forEach(function (btn) {
    btn.href = `https://twitter.com/intent/tweet?url=${currentUrl}&text=${currentTitle}`;
    btn.setAttribute('target', '_blank');
  });

  // ---- Active Nav Link ----
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a:not(.nav-cta)').forEach(function (link) {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  // ---- FAQ Accordion (Blog Detail) ----
  document.querySelectorAll('.faq-question').forEach(function (q) {
    q.addEventListener('click', function () {
      const item = this.parentElement;
      const isOpen = item.classList.contains('active');

      // close all
      document.querySelectorAll('.faq-item').forEach(function (fi) {
        fi.classList.remove('active');
      });

      if (!isOpen) {
        item.classList.add('active');
      }
    });
  });

  // ---- Prevent Horizontal Overflow  ----
  // Ensures no horizontal scrollbar on mobile
  document.documentElement.style.overflowX = 'hidden';
  document.body.style.overflowX = 'hidden';

});
