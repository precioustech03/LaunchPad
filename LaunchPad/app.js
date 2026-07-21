/* ============================================================
   LAUNCHPAD — Ecommerce Design System Interactivity
   Fonts: Playfair Display (serif) | Lato (sans)
   Palette: Monochrome (Black + White + Gray)
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  /* ---- Elements ---- */
  const header = document.querySelector('.header');
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');
  const navLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');
  const revealCards = document.querySelectorAll(
    '.feature-card, .step-card, .pricing-card, .stat-item, .testimonial-card, .integration-card'
  );
  const revealElements = document.querySelectorAll('.reveal');
  const contactForm = document.getElementById('contactForm');
  const formFeedback = document.getElementById('formFeedback');
  const submitBtn = document.getElementById('submitBtn');
  const scrollProgress = document.getElementById('scrollProgress');
  const stickyCTA = document.getElementById('stickyMobileCTA');
  const heroSection = document.getElementById('hero');

  /* ==========================================================
     1. SCROLL PROGRESS BAR
     ========================================================== */
  if (scrollProgress) {
    window.addEventListener('scroll', () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      scrollProgress.style.width = progress + '%';
    }, { passive: true });
  }

  /* ==========================================================
     2. MOBILE MENU TOGGLE
     ========================================================== */
  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      const isOpen = mobileMenu.classList.toggle('open');
      hamburger.classList.toggle('active');
      hamburger.setAttribute('aria-expanded', isOpen);
    });

    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        mobileMenu.classList.remove('open');
        hamburger.classList.remove('active');
        hamburger.setAttribute('aria-expanded', 'false');
      });
    });

    document.addEventListener('click', (e) => {
      if (!header.contains(e.target) && mobileMenu.classList.contains('open')) {
        mobileMenu.classList.remove('open');
        hamburger.classList.remove('active');
        hamburger.setAttribute('aria-expanded', 'false');
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mobileMenu.classList.contains('open')) {
        mobileMenu.classList.remove('open');
        hamburger.classList.remove('active');
        hamburger.setAttribute('aria-expanded', 'false');
        hamburger.focus();
      }
    });
  }

  /* ==========================================================
     3. HEADER SCROLL EFFECT
     ========================================================== */
  window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }, { passive: true });

  /* ==========================================================
     4. SCROLL REVEAL (IntersectionObserver)
     ========================================================== */
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -60px 0px' }
  );

  revealCards.forEach((card) => revealObserver.observe(card));
  revealElements.forEach((el) => revealObserver.observe(el));

  /* ==========================================================
     5. SMOOTH SCROLL FOR ANCHOR LINKS
     ========================================================== */
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (targetId === '#') return;

      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();
        const headerHeight = header.offsetHeight + 20;
        const targetPosition =
          targetElement.getBoundingClientRect().top + window.scrollY - headerHeight;

        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth',
        });
      }
    });
  });

  /* ==========================================================
     6. ANIMATED COUNTERS
     ========================================================== */
  (function initCounters() {
    const counters = document.querySelectorAll('.counter-value');
    if (!counters.length) return;

    const counterObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target;
            const target = parseInt(el.getAttribute('data-target'), 10);
            const suffix = el.getAttribute('data-suffix') || '';
            const duration = parseInt(el.getAttribute('data-duration')) || 2000;
            const startTime = performance.now();

            function updateCounter(currentTime) {
              const elapsed = currentTime - startTime;
              const progress = Math.min(elapsed / duration, 1);
              const eased = 1 - Math.pow(1 - progress, 3);
              const currentVal = Math.round(eased * target);

              if (target >= 1000) {
                el.textContent = currentVal.toLocaleString() + suffix;
              } else {
                el.textContent = currentVal + suffix;
              }

              if (progress < 1) {
                requestAnimationFrame(updateCounter);
              } else {
                el.textContent = target.toLocaleString() + suffix;
              }
            }

            requestAnimationFrame(updateCounter);
            counterObserver.unobserve(el);
          }
        });
      },
      { threshold: 0.5 }
    );

    counters.forEach((c) => counterObserver.observe(c));
  })();

  /* ==========================================================
     7. CONTACT FORM HANDLING
     ========================================================== */
  if (contactForm) {
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const messageInput = document.getElementById('message');

    [nameInput, emailInput, messageInput].forEach((input) => {
      if (!input) return;

      input.addEventListener('blur', () => {
        validateField(input);
      });

      input.addEventListener('input', () => {
        if (input.classList.contains('border-red-400')) {
          validateField(input);
        }
      });
    });

    function validateField(input) {
      if (!input) return true;
      const value = input.value.trim();
      let isValid = true;

      if (input.id === 'name') {
        isValid = value.length >= 2;
      } else if (input.id === 'email') {
        isValid = isValidEmail(value);
      } else if (input.id === 'message') {
        isValid = value.length >= 10;
      }

      if (!value) {
        input.classList.remove('border-red-400', 'border-emerald-400');
      } else if (isValid) {
        input.classList.remove('border-red-400');
        input.classList.add('border-emerald-400');
      } else {
        input.classList.remove('border-emerald-400');
        input.classList.add('border-red-400');
      }

      return isValid;
    }

    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = nameInput ? nameInput.value.trim() : '';
      const email = emailInput ? emailInput.value.trim() : '';
      const message = messageInput ? messageInput.value.trim() : '';
      const subject = document.getElementById('subject');
      const subjectValue = subject ? subject.value : '';

      const isNameValid = name.length >= 2;
      const isEmailValid = isValidEmail(email);
      const isMessageValid = message.length >= 10;
      const isSubjectValid = subjectValue !== '';

      if (nameInput) validateField(nameInput);
      if (emailInput) validateField(emailInput);
      if (messageInput) validateField(messageInput);

      if (!isNameValid || !isEmailValid || !isMessageValid || !isSubjectValid) {
        let errorMsg = 'Please fix the following:';
        const issues = [];
        if (!isNameValid) issues.push('Name (min 2 characters)');
        if (!isEmailValid) issues.push('Valid email');
        if (!isMessageValid) issues.push('Message (min 10 characters)');
        if (!isSubjectValid) issues.push('Subject selection');
        showFeedback(errorMsg + ' ' + issues.join(', '), 'error');
        return;
      }

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = `
          <span class="inline-flex items-center justify-center gap-2">
            <svg class="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
              <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Sending...
          </span>
        `;
      }

      setTimeout(() => {
        showFeedback(
          `Thanks, ${name}! Your message has been received. We'll get back to you within 24 hours.`,
          'success'
        );
        contactForm.reset();

        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = `
            <span class="inline-flex items-center justify-center gap-2">
              Send Message
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"/></svg>
            </span>
          `;
        }

        [nameInput, emailInput, messageInput].forEach((input) => {
          if (input) {
            input.classList.remove('border-red-400', 'border-emerald-400');
          }
        });
      }, 1500);
    });
  }

  /* ==========================================================
     8. UTILITY FUNCTIONS
     ========================================================== */
  function showFeedback(msg, type) {
    if (!formFeedback) return;

    formFeedback.textContent = msg;
    formFeedback.className = 'form-feedback mt-4 text-center text-sm font-bold min-h-[1.5rem]';

    if (type === 'success') {
      formFeedback.classList.add('text-emerald-600');
    } else if (type === 'error') {
      formFeedback.classList.add('text-red-600');
    }

    clearTimeout(formFeedback._timeout);
    formFeedback._timeout = setTimeout(() => {
      formFeedback.textContent = '';
      formFeedback.className = 'form-feedback mt-4 text-center text-sm font-bold min-h-[1.5rem]';
    }, 6000);
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  /* ==========================================================
     9. HERO ENTRANCE ANIMATION
     ========================================================== */
  setTimeout(() => {
    document.querySelectorAll('.hero-el').forEach((el) => {
      el.classList.add('visible');
    });
  }, 100);

  /* ==========================================================
     10. PRICING TOGGLE
     ========================================================== */
  (function initPricingToggle() {
    const toggle = document.getElementById('pricingToggle');
    const amounts = document.querySelectorAll('.pricing-amount');
    const periods = document.querySelectorAll('.pricing-period');
    const annualNotes = document.querySelectorAll('.pricing-annual-note');
    const monthlyLabel = document.getElementById('toggleMonthlyLabel');
    const annualLabel = document.getElementById('toggleAnnualLabel');

    if (!toggle || !amounts.length) return;

    function setPricing(isAnnual) {
      toggle.setAttribute('aria-checked', isAnnual);

      amounts.forEach((el) => {
        const monthly = parseInt(el.getAttribute('data-monthly'), 10);
        const annual = parseInt(el.getAttribute('data-annual'), 10);
        el.textContent = '$' + (isAnnual ? annual : monthly);
      });

      periods.forEach((el) => {
        el.textContent = '/month';
      });

      annualNotes.forEach((el) => {
        el.classList.toggle('hidden', !isAnnual);
      });

      if (monthlyLabel && annualLabel) {
        monthlyLabel.className = isAnnual
          ? 'text-sm font-bold text-slate-500'
          : 'text-sm font-bold text-slate-900';
        annualLabel.className = isAnnual
          ? 'text-sm font-bold text-slate-900'
          : 'text-sm font-bold text-slate-500';
      }
    }

    toggle.addEventListener('click', () => {
      const isAnnual = toggle.getAttribute('aria-checked') === 'true';
      setPricing(!isAnnual);
    });

    toggle.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        const isAnnual = toggle.getAttribute('aria-checked') === 'true';
        setPricing(!isAnnual);
      }
    });
  })();

  /* ==========================================================
     11. STICKY MOBILE CTA
     ========================================================== */
  if (stickyCTA && heroSection) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) {
            stickyCTA.classList.add('visible');
          } else {
            stickyCTA.classList.remove('visible');
          }
        });
      },
      { threshold: 0 }
    );
    observer.observe(heroSection);
  }

  /* ==========================================================
     12. FAQ ACCORDION
     ========================================================== */
  (function initFaqAccordion() {
    const details = document.querySelectorAll('.faq-item details');

    details.forEach((detail) => {
      detail.addEventListener('click', () => {
        if (detail.open) return;
        details.forEach((other) => {
          if (other !== detail && other.open) {
            other.removeAttribute('open');
          }
        });
      });
    });
  })();

  /* ==========================================================
     13. REDUCED MOTION CHECK
     ========================================================== */
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (prefersReducedMotion.matches) {
    document.querySelectorAll('.animate-float, .animate-pulse-slow').forEach((el) => {
      el.style.animation = 'none';
    });
  }

  /* ==========================================================
     14. NEWSLETTER SIGNUP
     ========================================================== */
  (function initNewsletter() {
    const form = document.getElementById('newsletterForm');
    const input = document.getElementById('newsletterEmail');
    const feedback = document.querySelector('.newsletter-feedback');

    if (!form || !input || !feedback) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = input.value.trim();

      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        feedback.textContent = 'Please enter a valid email.';
        feedback.classList.add('text-red-500');
        feedback.classList.remove('text-emerald-500');
        return;
      }

      feedback.textContent = 'Thanks! You\'re subscribed.';
      feedback.classList.remove('text-red-500');
      feedback.classList.add('text-emerald-500');
      input.value = '';

      clearTimeout(feedback._newsletterTimeout);
      feedback._newsletterTimeout = setTimeout(() => {
        feedback.textContent = '';
      }, 4000);
    });
  })();

  console.log('LaunchPad (plum/gold/cream design system) initialized successfully.');
});
