(() => {
  document.documentElement.classList.add('js');

  const header = document.getElementById('site-header');
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.getElementById('main-nav');
  const backToTop = document.getElementById('back-to-top');
  const modal = document.getElementById('idea-modal');
  const openModalBtns = document.querySelectorAll('[data-open-modal="idea-modal"]');
  const closeModalBtns = document.querySelectorAll('[data-close-modal]');
  const form = document.getElementById('idea-form');
  const successView = document.getElementById('modal-success');
  const loader = document.getElementById('page-loader');
  const progressBar = document.getElementById('scroll-progress-bar');
  const cursorGlow = document.getElementById('cursor-glow');
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  document.body.classList.add('is-loading');
  window.addEventListener('load', () => {
    const heroImg = document.querySelector('.hero-image');
    if (heroImg) heroImg.classList.add('is-loaded');
    setTimeout(() => {
      loader.classList.add('is-hidden');
      document.body.classList.remove('is-loading');
    }, 900);
  });
  setTimeout(() => {
    loader.classList.add('is-hidden');
    document.body.classList.remove('is-loading');
  }, 2200);

  const onScroll = () => {
    const y = window.scrollY;
    const doc = document.documentElement;
    const max = doc.scrollHeight - window.innerHeight;
    const progress = max > 0 ? y / max : 0;
    header.classList.toggle('is-scrolled', y > 10);
    backToTop.classList.toggle('is-visible', y > 600);
    if (progressBar) progressBar.style.transform = `scaleX(${progress})`;

    const heroImg = document.querySelector('.hero-image');
    if (heroImg && !prefersReduced) {
      const shift = Math.min(y * 0.18, 90);
      heroImg.style.setProperty('--hero-shift', shift + 'px');
      heroImg.style.transform = `scale(1.08) translate3d(0, ${shift * 0.25}px, 0)`;
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('is-open');
    toggle.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    document.body.classList.toggle('nav-open', open);
  });

  nav.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener('click', () => {
      nav.classList.remove('is-open');
      toggle.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
      document.body.classList.remove('nav-open');
    });
  });

  document.addEventListener('click', (e) => {
    if (!nav.classList.contains('is-open')) return;
    if (header.contains(e.target)) return;
    nav.classList.remove('is-open');
    toggle.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('nav-open');
  });

  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  const navLinks = Array.from(document.querySelectorAll('.nav-link[href^="#"]'));
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  const setActiveLink = () => {
    let currentId = '';
    const offset = 140;
    sections.forEach((section) => {
      const top = section.offsetTop - offset;
      const bottom = top + section.offsetHeight;
      if (window.scrollY >= top && window.scrollY < bottom) currentId = '#' + section.id;
    });
    navLinks.forEach((link) => {
      link.classList.toggle('is-active', link.getAttribute('href') === currentId);
    });
  };
  window.addEventListener('scroll', setActiveLink, { passive: true });
  setActiveLink();

  let lastFocus = null;
  let successCloseTimer;
  const getFocusable = (root) =>
    root.querySelectorAll('button, [href], input, textarea, select, [tabindex]:not([tabindex="-1"])');

  const openModal = () => {
    lastFocus = document.activeElement;
    clearTimeout(successCloseTimer);
    form.hidden = false;
    successView.hidden = true;
    successView.classList.remove('is-visible');
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    const focusables = getFocusable(modal);
    if (focusables.length) focusables[0].focus();
  };

  const closeModal = () => {
    clearTimeout(successCloseTimer);
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
    if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus();
  };

  openModalBtns.forEach((btn) => btn.addEventListener('click', openModal));
  closeModalBtns.forEach((btn) => btn.addEventListener('click', closeModal));

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('is-open')) closeModal();
    if (e.key === 'Tab' && modal.classList.contains('is-open')) {
      const focusables = Array.from(getFocusable(modal)).filter((el) => !el.disabled && el.offsetParent !== null);
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  const showError = (id, msg) => {
    const el = document.getElementById(id);
    if (el) el.textContent = msg;
  };
  const clearErrors = () => {
    ['error-name', 'error-contact', 'error-idea'].forEach((id) => showError(id, ''));
  };

  const setFieldInvalid = (field, invalid) => {
    if (!field) return;
    field.classList.toggle('is-invalid', invalid);
    field.setAttribute('aria-invalid', invalid ? 'true' : 'false');
  };

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    clearErrors();
    const name = form.name.value.trim();
    const contact = form.contact.value.trim();
    const idea = form.idea.value.trim();
    let ok = true;

    if (name.length < 2) { showError('error-name', 'Введите имя (минимум 2 символа).'); setFieldInvalid(form.name, true); ok = false; }
    const contactOk = /^@?[a-zA-Z0-9_]{4,}$/.test(contact) || /^\+?[0-9\s\-()]{10,}$/.test(contact) || contact.includes('@');
    if (!contactOk) { showError('error-contact', 'Укажите телеграм (@username), телефон или email.'); setFieldInvalid(form.contact, true); ok = false; }
    if (idea.length < 10) { showError('error-idea', 'Опишите идею чуть подробнее (минимум 10 символов).'); setFieldInvalid(form.idea, true); ok = false; }
    if (!ok) return;

    form.reset();
    [form.name, form.contact, form.idea].forEach((f) => setFieldInvalid(f, false));
    form.hidden = true;
    successView.hidden = false;
    requestAnimationFrame(() => {
      successView.classList.add('is-visible');
      successView.focus();
    });
    successCloseTimer = setTimeout(closeModal, 1800);
  });

  form.querySelectorAll('input, textarea').forEach((field) => {
    field.addEventListener('input', () => {
      const err = document.getElementById('error-' + field.name);
      if (err) err.textContent = '';
      field.classList.remove('is-invalid');
      field.removeAttribute('aria-invalid');
    });
  });

  const filterBtns = document.querySelectorAll('.filter-btn');
  const eventItems = document.querySelectorAll('.event-item[data-category]');
  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach((b) => {
        b.classList.toggle('is-active', b === btn);
        b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
      });
      eventItems.forEach((item) => {
        const match = filter === 'all' || item.dataset.category === filter;
        item.classList.toggle('is-hidden', !match);
      });
    });
  });

  const menuTabs = document.querySelectorAll('.menu-tab[data-menu]');
  const menuLists = document.querySelectorAll('.menu-list[data-menu-list]');
  menuTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.menu;
      menuTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', active ? 'true' : 'false');
        t.setAttribute('tabindex', active ? '0' : '-1');
      });
      menuLists.forEach((list) => {
        list.classList.toggle('is-hidden', list.dataset.menuList !== target);
      });
    });
  });

  const revealItems = document.querySelectorAll('.reveal');
  const staggerItems = document.querySelectorAll('.stagger-item');
  staggerItems.forEach((el, i) => {
    const delay = (i % 6) * 90;
    el.style.setProperty('--delay', delay + 'ms');
  });

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');

          if (entry.target.classList.contains('facts-strip')) {
            entry.target.querySelectorAll('.stagger-item').forEach((item, i) => {
              item.style.transitionDelay = (i * 120) + 'ms';
              item.classList.add('is-visible');
            });
          }
          if (entry.target.classList.contains('events-list') || entry.target.classList.contains('menu-list') || entry.target.classList.contains('menu-tabs') || entry.target.classList.contains('events-filters')) {
            const children = entry.target.querySelectorAll('.stagger-item, .filter-btn, .menu-tab');
            children.forEach((item, i) => {
              item.style.transitionDelay = (i * 70) + 'ms';
            });
          }

          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealItems.forEach((el) => observer.observe(el));

    document.querySelectorAll('.events-list, .menu-panel, .menu-tabs, .events-filters, .facts-strip').forEach((container) => {
      const local = container.querySelectorAll('.stagger-item');
      if (!local.length) return;
      local.forEach((item) => {
        item.classList.add('reveal');
        observer.observe(item);
      });
    });
  } else {
    revealItems.forEach((el) => el.classList.add('is-visible'));
    document.querySelectorAll('.stagger-item').forEach((el) => el.classList.add('is-visible'));
  }

  const counters = document.querySelectorAll('[data-count]');
  const animateCounter = (el) => {
    const target = parseFloat(el.dataset.count);
    const isFloat = String(el.dataset.count).includes('.');
    const duration = 1600;
    const start = performance.now();
    const tick = (now) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      const value = target * eased;
      el.textContent = isFloat ? value.toFixed(1).replace('.', ',') : Math.round(value).toString();
      if (p < 1) requestAnimationFrame(tick);
      else el.textContent = isFloat ? target.toFixed(1).replace('.', ',') : String(target);
    };
    requestAnimationFrame(tick);
  };
  if ('IntersectionObserver' in window) {
    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          counterObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.6 });
    counters.forEach((el) => counterObserver.observe(el));
  } else {
    counters.forEach((el) => { el.textContent = String(el.dataset.count).replace('.', ','); });
  }

  const magneticBtns = document.querySelectorAll('.btn-magnetic');
  if (!prefersReduced && window.matchMedia('(pointer: fine)').matches) {
    magneticBtns.forEach((btn) => {
      btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        btn.style.transform = `translate(${x * 0.12}px, ${y * 0.18}px)`;
      });
      btn.addEventListener('mouseleave', () => {
        btn.style.transform = '';
      });
    });

    const heroMedia = document.querySelector('.hero-media');
    const heroContent = document.querySelector('.hero-content');
    if (heroMedia && heroContent) {
      heroMedia.addEventListener('mousemove', (e) => {
        const r = heroMedia.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        heroContent.style.transform = `translate3d(${px * -10}px, ${py * -8}px, 0)`;
      });
      heroMedia.addEventListener('mouseleave', () => {
        heroContent.style.transform = '';
      });
    }

    if (cursorGlow) {
      let gx = 0, gy = 0, tx = 0, ty = 0, raf = null;
      const renderGlow = () => {
        gx += (tx - gx) * 0.12;
        gy += (ty - gy) * 0.12;
        cursorGlow.style.left = gx + 'px';
        cursorGlow.style.top = gy + 'px';
        if (Math.abs(tx - gx) > 0.2 || Math.abs(ty - gy) > 0.2) raf = requestAnimationFrame(renderGlow);
        else raf = null;
      };
      window.addEventListener('mousemove', (e) => {
        tx = e.clientX; ty = e.clientY;
        cursorGlow.classList.add('is-visible');
        if (!raf) raf = requestAnimationFrame(renderGlow);
      });
      window.addEventListener('mouseout', (e) => {
        if (!e.relatedTarget) cursorGlow.classList.remove('is-visible');
      });
    }
  }

  document.querySelectorAll('.event-item').forEach((item) => {
    item.addEventListener('mouseenter', () => item.classList.add('is-hovered'));
    item.addEventListener('mouseleave', () => item.classList.remove('is-hovered'));
  });
})();
