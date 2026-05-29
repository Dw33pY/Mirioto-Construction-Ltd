/* ═══════════════════════════════════════════════
   MIRIOTO CONSTRUCTION — MOTION & INTERACTION
   Architectural Noir | Dw33pY V10
   ═══════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {
  
  // ── Initialize Lucide Icons ──
  lucide.createIcons();

  // ── GSAP & ScrollTrigger Setup ──
  gsap.registerPlugin(ScrollTrigger);

  // ── Lenis Smooth Scroll Setup ──
  const lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    orientation: 'vertical',
    smoothWheel: true,
  });

  // Synchronize Lenis scrolling with GSAP ScrollTrigger
  lenis.on('scroll', ScrollTrigger.update);

  // Add Lenis requestAnimationFrame to GSAP ticker
  gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
  });
  gsap.ticker.lagSmoothing(0);

  // ── Image Lazy Load Observer ──
  const lazyImages = document.querySelectorAll('img[loading="lazy"]');
  if ('IntersectionObserver' in window) {
    const imgObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-loaded');
          imgObserver.unobserve(entry.target);
        }
      });
    }, { rootMargin: '100px' });

    lazyImages.forEach(img => imgObserver.observe(img));
  } else {
    // Fallback for old browsers
    lazyImages.forEach(img => img.classList.add('is-loaded'));
  }

  // ── Cached Selectors ──
  const preloader = document.getElementById('preloader');
  const navbar = document.getElementById('navbar');
  const menuToggle = document.getElementById('menuToggle');
  const mobileMenu = document.getElementById('mobileMenu');
  const backToTopBtn = document.getElementById('backToTop');
  const scrollProgress = document.querySelector('.scroll-progress-fill');
  const contactForm = document.getElementById('contactForm');

  // ── Initial Scroll Lock (Prevents jumping while loading) ──
  document.documentElement.classList.add('no-scroll');
  lenis.stop();

  // ── Preloader Sequence ──
  const preloaderTL = gsap.timeline({
    onComplete: () => {
      preloader.classList.add('loaded');
      // Unlock scroll and start Lenis
      document.documentElement.classList.remove('no-scroll');
      lenis.start();
      initPageAnimations();
    }
  });

  preloaderTL
    .to('.preloader-brand', { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' })
    .to('.preloader-sub', { opacity: 1, duration: 0.4 }, "-=0.3")
    .to('.preloader-fill', { width: '100%', duration: 1.2, ease: 'power2.inOut' }, "-=0.2")
    .to('.preloader-brand, .preloader-sub', { opacity: 0, y: -20, duration: 0.4, stagger: 0.1 }, "+=0.2");


  // ── Core Page Animations (Fires after preloader) ──
  function initPageAnimations() {
    
    // Hero Section Entrance
    // FIX: Changed .from() to .to() because CSS classes already set opacity:0
    if (document.querySelector('.hero')) {
      const heroTL = gsap.timeline();
      heroTL
        .from('.hero-bg-img', { scale: 1.2, duration: 1.5, ease: 'power2.out' })
        .to('.hero-tag.reveal-text', { opacity: 1, y: 0, duration: 0.6 }, "-=1.0")
        .to('.hero-line.reveal-text', { opacity: 1, y: 0, duration: 0.8, stagger: 0.15, ease: 'power3.out' }, "-=0.5")
        .to('.hero-subtitle.reveal-text', { opacity: 1, y: 0, duration: 0.6 }, "-=0.4")
        .to('.hero-actions.reveal-text', { opacity: 1, y: 0, duration: 0.6 }, "-=0.3")
        .to('.hero-scroll-indicator', { opacity: 1, y: 0, duration: 0.8 }, "-=0.2");
    }

    // Page Hero Entrance (Inner Pages)
    if (document.querySelector('.page-hero')) {
      const pageHeroTL = gsap.timeline();
      pageHeroTL
        .from('.page-hero-bg img', { scale: 1.2, duration: 1.5, ease: 'power2.out' })
        .to('.page-hero-content .reveal-text', { opacity: 1, y: 0, duration: 0.8, stagger: 0.15, ease: 'power3.out' }, "-=0.8");
    }

    // General Scroll Reveal Animations
    const revealElements = document.querySelectorAll('.reveal-up, .reveal-text, .reveal-image');
    revealElements.forEach(el => {
      gsap.to(el, {
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          toggleActions: 'play none none none'
        },
        opacity: 1,
        y: 0,
        scale: 1,
        filter: 'grayscale(0%)',
        duration: 0.8,
        ease: 'power3.out',
        delay: el.classList.contains('glass-card') ? 0.1 : 0
      });
    });

    // Parallax Hero Background
    if (document.querySelector('.hero-bg-img')) {
      gsap.to('.hero-bg-img', {
        scrollTrigger: {
          trigger: '.hero',
          start: 'top top',
          end: 'bottom top',
          scrub: 1
        },
        y: 150,
        ease: 'none'
      });
    }

    // Parallax Divider Background
    if (document.querySelector('.parallax-divider-bg')) {
      gsap.to('.parallax-divider-bg img', {
        scrollTrigger: {
          trigger: '.parallax-divider',
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1
        },
        y: -100,
        ease: 'none'
      });
    }

    // WOW: Horizontal Scroll Process Section (Desktop only)
    if (document.querySelector('.process-track') && window.innerWidth > 1024) {
      const track = document.querySelector('.process-track');
      const totalScrollWidth = track.scrollWidth - window.innerWidth;

      gsap.to(track, {
        x: -totalScrollWidth,
        ease: 'none',
        scrollTrigger: {
          trigger: '.process-section',
          start: 'top top',
          end: () => `+=${totalScrollWidth}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
          anticipatePin: 1
        }
      });
    }

    // Stats Counter Animation
    const statNumbers = document.querySelectorAll('.stat-number');
    statNumbers.forEach(num => {
      const target = parseFloat(num.getAttribute('data-target'));
      const isDecimal = target % 1 !== 0;

      gsap.to(num, {
        innerText: target,
        duration: 2,
        ease: 'power2.out',
        snap: { innerText: isDecimal ? 0.1 : 1 },
        scrollTrigger: {
          trigger: num,
          start: 'top 85%',
          toggleActions: 'play none none none'
        }
      });
    });
  }

  // ── Navbar Scroll State (Using Lenis) ──
  lenis.on('scroll', ({ scroll }) => {
    // Navbar background
    if (scroll > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Scroll progress bar
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = (scroll / docHeight) * 100;
    if (scrollProgress) {
      scrollProgress.style.width = `${scrollPercent}%`;
    }

    // Back to top button
    if (backToTopBtn) {
      if (scroll > 600) {
        backToTopBtn.classList.add('visible');
      } else {
        backToTopBtn.classList.remove('visible');
      }
    }
  });

  // ── Back to Top Click ──
  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      lenis.scrollTo(0);
    });
  }

  // ── Mobile Menu Toggle ──
  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', () => {
      const isActive = menuToggle.classList.contains('active');
      
      if (isActive) {
        menuToggle.classList.remove('active');
        menuToggle.setAttribute('aria-expanded', 'false');
        mobileMenu.classList.remove('open');
        mobileMenu.setAttribute('aria-hidden', 'true');
        document.documentElement.classList.remove('no-scroll');
        lenis.start(); // Restart smooth scroll
      } else {
        menuToggle.classList.add('active');
        menuToggle.setAttribute('aria-expanded', 'true');
        mobileMenu.classList.add('open');
        mobileMenu.setAttribute('aria-hidden', 'false');
        document.documentElement.classList.add('no-scroll');
        lenis.stop(); // Pause smooth scroll while menu open
      }
    });

    // Close mobile menu on link click
    const mobileLinks = mobileMenu.querySelectorAll('.mobile-link');
    mobileLinks.forEach(link => {
      link.addEventListener('click', () => {
        menuToggle.classList.remove('active');
        menuToggle.setAttribute('aria-expanded', 'false');
        mobileMenu.classList.remove('open');
        mobileMenu.setAttribute('aria-hidden', 'true');
        document.documentElement.classList.remove('no-scroll');
        lenis.start();
      });
    });
  }

  // ── Custom Select Dropdown Logic ──
  const customSelects = document.querySelectorAll('.custom-select');
  customSelects.forEach(select => {
    const trigger = select.querySelector('.select-trigger');
    const options = select.querySelectorAll('.select-options li');
    const hiddenInput = select.parentElement.querySelector('input[type="hidden"]');
    const triggerText = trigger.querySelector('span');
    const errorSpan = select.parentElement.querySelector('.form-error');

    trigger.addEventListener('click', () => {
      // Close other dropdowns
      customSelects.forEach(s => { if (s !== select) s.classList.remove('open'); });
      select.classList.toggle('open');
    });

    options.forEach(opt => {
      opt.addEventListener('click', () => {
        const val = opt.getAttribute('data-value');
        const text = opt.textContent;
        
        // Update UI
        options.forEach(o => o.classList.remove('selected'));
        opt.classList.add('selected');
        triggerText.textContent = text;
        
        // Update hidden input for form validation
        hiddenInput.value = val;
        select.classList.remove('open');
        
        // Clear error state if exists
        if (errorSpan) errorSpan.textContent = '';
        trigger.style.borderColor = '';
      });
    });
  });

  // Close dropdowns if clicking outside
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.custom-select-wrapper')) {
      customSelects.forEach(s => s.classList.remove('open'));
    }
  });


  // ── Contact Form Validation ──
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      let isValid = true;

      // Clear previous errors
      const errorElements = contactForm.querySelectorAll('.form-error');
      errorElements.forEach(err => err.textContent = '');

      // Validate First Name
      const firstName = document.getElementById('firstName');
      if (!firstName.value.trim()) {
        showError(firstName, 'First name is required');
        isValid = false;
      }

      // Validate Last Name
      const lastName = document.getElementById('lastName');
      if (!lastName.value.trim()) {
        showError(lastName, 'Last name is required');
        isValid = false;
      }

      // Validate Email
      const email = document.getElementById('email');
      if (!email.value.trim() || !isValidEmail(email.value)) {
        showError(email, 'Valid email is required');
        isValid = false;
      }

      // Validate Service (Hidden Input)
      const service = document.getElementById('service');
      if (!service.value) {
        const selectWrapper = service.closest('.custom-select-wrapper');
        const errSpan = selectWrapper.querySelector('.form-error');
        const trigger = selectWrapper.querySelector('.select-trigger');
        if(errSpan) errSpan.textContent = 'Please select a service';
        trigger.style.borderColor = '#ef4444';
        isValid = false;
      }

      // Validate Message
      const message = document.getElementById('message');
      if (!message.value.trim()) {
        showError(message, 'Please describe your project');
        isValid = false;
      }

      if (isValid) {
        // Simulate submission
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        submitBtn.disabled = true;
        submitBtn.innerHTML = 'Sending... <svg class="btn-icon" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="2" x2="12" y2="6"></line><line x1="12" y1="18" x2="12" y2="22"></line><line x1="4.93" y1="4.93" x2="7.76" y2="7.76"></line><line x1="16.24" y1="16.24" x2="19.07" y2="19.07"></line><line x1="2" y1="12" x2="6" y2="12"></line><line x1="18" y1="12" x2="22" y2="12"></line><line x1="4.93" y1="19.07" x2="7.76" y2="16.24"></line><line x1="16.24" y1="7.76" x2="19.07" y2="4.93"></line></svg>';
        
        setTimeout(() => {
          contactForm.style.display = 'none';
          document.getElementById('formSuccess').hidden = false;
          lucide.createIcons();
        }, 1500);
      }
    });
  }

  function showError(input, message) {
    const errorSpan = input.parentElement.querySelector('.form-error');
    if (errorSpan) {
      errorSpan.textContent = message;
    }
    input.style.borderColor = '#ef4444';
    input.addEventListener('input', () => {
      input.style.borderColor = '';
      if (errorSpan) errorSpan.textContent = '';
    }, { once: true });
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  // ── Smooth Scroll for Anchor Links (using Lenis) ──
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href !== '#') {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
          lenis.scrollTo(target);
        }
      }
    });
  });

});