/* ══════════════════════════════════════════════════
   kopikiro — JavaScript
   Smooth scroll, navbar, lightbox, counters, reveal
   ══════════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  // ─── Elements ───
  const navbar      = document.getElementById('navbar');
  const navToggle   = document.getElementById('nav-toggle');
  const navLinks    = document.querySelector('.navbar__links');
  const navAnchors  = document.querySelectorAll('.navbar__links a');
  const sections    = document.querySelectorAll('.section');
  const lightbox    = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxClose = document.getElementById('lightbox-close');
  const galleryItems  = document.querySelectorAll('.gallery__item img');
  const statNumbers   = document.querySelectorAll('.stat__number');


  // ─── Navbar scroll effect ───
  const handleNavScroll = () => {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', handleNavScroll, { passive: true });


  // ─── Mobile nav toggle ───
  navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('open');
    navLinks.classList.toggle('open');
  });

  // Close mobile nav on link click
  navAnchors.forEach(anchor => {
    anchor.addEventListener('click', () => {
      navToggle.classList.remove('open');
      navLinks.classList.remove('open');
    });
  });


  // ─── Active link highlighting ───
  const updateActiveLink = () => {
    let current = '';
    sections.forEach(section => {
      const top = section.offsetTop - 120;
      if (window.scrollY >= top) {
        current = section.getAttribute('id');
      }
    });

    navAnchors.forEach(a => {
      a.classList.remove('active');
      if (a.getAttribute('href') === '#' + current) {
        a.classList.add('active');
      }
    });
  };

  window.addEventListener('scroll', updateActiveLink, { passive: true });


  // ─── Gallery Lightbox ───
  galleryItems.forEach(img => {
    img.addEventListener('click', () => {
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
      lightbox.classList.add('active');
      lightbox.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    });
  });

  const closeLightbox = () => {
    lightbox.classList.remove('active');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  lightboxClose.addEventListener('click', closeLightbox);

  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox.classList.contains('active')) {
      closeLightbox();
    }
  });


  // ─── Counter animation ───
  let countersAnimated = false;

  const animateCounters = () => {
    statNumbers.forEach(num => {
      const target = +num.getAttribute('data-target');
      const duration = 2000;
      const startTime = performance.now();

      const tick = (now) => {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        // Ease out quad
        const eased = 1 - (1 - progress) * (1 - progress);
        num.textContent = Math.round(target * eased).toLocaleString();
        if (progress < 1) {
          requestAnimationFrame(tick);
        }
      };

      requestAnimationFrame(tick);
    });
  };


  // ─── Scroll-reveal + counter trigger ───
  const revealElements = document.querySelectorAll(
    '.section__label, .section__title, .about__text, .about__stats, .menu__card, .gallery__item, .contact__card, .contact__map'
  );

  revealElements.forEach(el => el.classList.add('reveal'));

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  revealElements.forEach(el => revealObserver.observe(el));

  // Counter observer
  const statsSection = document.querySelector('.about__stats');
  if (statsSection) {
    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !countersAnimated) {
          countersAnimated = true;
          animateCounters();
          counterObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    counterObserver.observe(statsSection);
  }


  // ─── Staggered reveal for menu cards & gallery items ───
  const staggerElements = document.querySelectorAll('.menu__card, .gallery__item');
  staggerElements.forEach((el, i) => {
    const colIndex = i % 3;
    el.style.transitionDelay = `${colIndex * 0.1}s`;
  });


  // ─── Parallax-lite for hero ───
  const heroContent = document.querySelector('.hero__content');

  const handleParallax = () => {
    if (window.innerWidth < 768) return;
    const scrollY = window.scrollY;
    const heroHeight = window.innerHeight;
    if (scrollY < heroHeight) {
      const progress = scrollY / heroHeight;
      heroContent.style.transform = `translateY(${scrollY * 0.3}px)`;
      heroContent.style.opacity = 1 - progress * 1.2;
    }
  };

  window.addEventListener('scroll', handleParallax, { passive: true });

});
