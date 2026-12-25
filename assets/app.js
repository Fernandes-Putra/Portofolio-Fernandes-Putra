/* ==========================================================================
   Fernandes Putra Pasaribu — Interactive Portfolio Script
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* 1. Scroll progress bar & header state */
  const progressBar = document.getElementById('scrollProgress');
  const header = document.querySelector('.site-header');
  const waveBack = document.getElementById('waveBack');
  const waveFront = document.getElementById('waveFront');

  let mouseX = 0;
  let mouseY = 0;
  let scrollY = window.scrollY || 0;
  let rafId = null;

  function renderParallax() {
    rafId = null;
    if (!prefersReduced && waveBack && waveFront) {
      waveBack.style.transform = `translate3d(${mouseX * -20}px, ${mouseY * -14 + scrollY * -0.035}px, 0)`;
      waveFront.style.transform = `translate3d(${mouseX * 26}px, ${mouseY * 18 + scrollY * 0.045}px, 0)`;
    }
    if (progressBar) {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, (scrollY / docHeight) * 100) : 0;
      progressBar.style.width = `${pct}%`;
    }
    if (header) {
      header.classList.toggle('scrolled', scrollY > 18);
    }
  }

  function scheduleRender() {
    if (!rafId) rafId = window.requestAnimationFrame(renderParallax);
  }

  window.addEventListener('mousemove', (e) => {
    mouseX = (e.clientX / window.innerWidth) - 0.5;
    mouseY = (e.clientY / window.innerHeight) - 0.5;
    scheduleRender();
  }, { passive: true });

  window.addEventListener('scroll', () => {
    scrollY = window.scrollY || 0;
    scheduleRender();
  }, { passive: true });

  scheduleRender();

  /* 2. Custom Cursor */
  const cursor = document.getElementById('cursor');
  if (cursor && window.matchMedia('(pointer: fine)').matches && !prefersReduced) {
    window.addEventListener('mousemove', (e) => {
      cursor.style.left = `${e.clientX}px`;
      cursor.style.top = `${e.clientY}px`;
    }, { passive: true });

    const interactiveSelector = 'a, button, input, textarea, select, [data-lightbox-src]';
    document.addEventListener('mouseover', (e) => {
      if (e.target.closest(interactiveSelector)) cursor.classList.add('is-active');
    });
    document.addEventListener('mouseout', (e) => {
      if (e.target.closest(interactiveSelector)) cursor.classList.remove('is-active');
    });
  }

  /* 3. Mobile Navigation (sinkron dengan layout.js & body.mobile-nav-open) */
  const menuToggle = document.getElementById('menuToggle');
  const mobileNav = document.getElementById('mobileNav');
  if (menuToggle && mobileNav) {
    const syncNavUI = (isOpen) => {
      mobileNav.classList.toggle('open', isOpen);
      document.body.classList.toggle('mobile-nav-open', isOpen);
      menuToggle.setAttribute('aria-expanded', String(isOpen));
      menuToggle.setAttribute('aria-label', isOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi');
      menuToggle.innerHTML = isOpen
        ? '<i class="fa-solid fa-xmark"></i>'
        : '<i class="fa-solid fa-bars"></i>';
      document.body.style.overflow = isOpen ? 'hidden' : '';
    };

    const closeNav = () => syncNavUI(false);

    // Hindari listener ganda bila layout.js sudah mendaftarkan toggle
    if (!menuToggle.dataset.navBound) {
      menuToggle.dataset.navBound = '1';
      menuToggle.addEventListener('click', (e) => {
        e.stopPropagation();
        const nextOpen = !mobileNav.classList.contains('open');
        syncNavUI(nextOpen);
      });
    }

    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeNav);
    });

    // Pastikan state UI selalu ikut bila ditutup dari #mobileNavClose / backdrop / Escape
    const navObserver = new MutationObserver(() => {
      const isOpen = mobileNav.classList.contains('open');
      if (document.body.classList.contains('mobile-nav-open') !== isOpen) {
        syncNavUI(isOpen);
      } else {
        const icon = menuToggle.querySelector('i');
        const expectedClass = isOpen ? 'fa-xmark' : 'fa-bars';
        if (icon && !icon.classList.contains(expectedClass)) {
          menuToggle.innerHTML = `<i class="fa-solid ${expectedClass}"></i>`;
          menuToggle.setAttribute('aria-expanded', String(isOpen));
        }
      }
    });
    navObserver.observe(mobileNav, { attributes: true, attributeFilter: ['class'] });
  }

  /* 4. Scroll Reveal Animations (reveal once cleanly) */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !prefersReduced) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -32px 0px' });

    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  /* 5. Hero Rotating Blur-Reveal Role */
  const blurTitle = document.getElementById('blurTitle');
  if (blurTitle && !prefersReduced) {
    const phrases = [
      { top: 'Digital Marketing', bottom: '& Web Builder' },
      { top: 'Paid Ads Strategist', bottom: 'Meta · Google · TikTok' },
      { top: 'Laravel Builder', bottom: 'Sistem & Dashboard' }
    ];
    let idx = 0;

    function showPhrase(p) {
      blurTitle.innerHTML = '';
      const buildLine = (txt, cls) => {
        const div = document.createElement('div');
        if (cls) div.className = cls;
        [...txt].forEach((ch) => {
          const span = document.createElement('span');
          span.className = 'blur-char';
          span.textContent = ch === ' ' ? '\u00A0' : ch;
          div.appendChild(span);
        });
        return div;
      };

      blurTitle.appendChild(buildLine(p.top, ''));
      blurTitle.appendChild(buildLine(p.bottom, 'role-sub'));

      const chars = [...blurTitle.querySelectorAll('.blur-char')];
      chars.forEach((c, i) => {
        window.setTimeout(() => c.classList.add('show'), 32 * i);
      });

      window.setTimeout(() => {
        chars.slice().reverse().forEach((c, i) => {
          window.setTimeout(() => c.classList.remove('show'), 18 * i);
        });
        window.setTimeout(() => {
          idx = (idx + 1) % phrases.length;
          showPhrase(phrases[idx]);
        }, 18 * chars.length + 140);
      }, 32 * chars.length + 2600);
    }

    showPhrase(phrases[idx]);
  }

  /* 6. Performance Platform Tabs */
  const tabButtons = document.querySelectorAll('.tab-btn[data-tab]');
  const tabPanels = document.querySelectorAll('.perf-panel');
  tabButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-tab');
      tabButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', String(active));
      });
      tabPanels.forEach((p) => {
        p.classList.toggle('active', p.id === `panel-${target}`);
      });
    });
  });

  /* 7. Accordion */
  document.querySelectorAll('.acc-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.acc-item');
      const isOpen = item.classList.toggle('open');
      btn.setAttribute('aria-expanded', String(isOpen));
    });
  });

  /* 8. Toast Helper & Copy Email */
  const toast = document.getElementById('toast');
  let toastTimer = null;
  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('show');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove('show'), 2400);
  }

  document.querySelectorAll('[data-copy-email]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const email = 'fernandesputra0911@gmail.com';
      try {
        await navigator.clipboard.writeText(email);
        showToast(`Email tersalin: ${email}`);
      } catch {
        const temp = document.createElement('textarea');
        temp.value = email;
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        document.body.removeChild(temp);
        showToast(`Email tersalin: ${email}`);
      }
    });
  });

  /* 9. WhatsApp Direct Contact Form */
  const waForm = document.getElementById('waContactForm');
  if (waForm) {
    waForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = (document.getElementById('senderName')?.value || '').trim();
      const topic = (document.getElementById('senderTopic')?.value || 'Konsultasi Digital Marketing').trim();
      const message = (document.getElementById('senderMessage')?.value || '').trim();
      const text = [
        `Halo Fernandes, saya ${name || 'calon klien'}.`,
        `Topik: ${topic}`,
        message ? `Detail: ${message}` : ''
      ].filter(Boolean).join('\n');

      const waUrl = `https://wa.me/6287823760741?text=${encodeURIComponent(text)}`;
      window.open(waUrl, '_blank', 'noopener,noreferrer');
      showToast('Membuka WhatsApp dengan pesan Anda…');
    });
  }

  /* 10. Lightbox Viewer (Gallery & Case Study Slides) */
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCap = document.getElementById('lightboxCaption');
  const triggers = [...document.querySelectorAll('[data-lightbox-src]')];
  let currentIdx = 0;

  if (lightbox && lightboxImg && triggers.length > 0) {
    function openAt(index) {
      currentIdx = (index + triggers.length) % triggers.length;
      const el = triggers[currentIdx];
      lightboxImg.src = el.getAttribute('data-lightbox-src');
      lightboxImg.alt = el.getAttribute('data-lightbox-caption') || 'Dokumentasi';
      if (lightboxCap) lightboxCap.textContent = el.getAttribute('data-lightbox-caption') || '';
      lightbox.classList.add('open');
      lightbox.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    }

    function closeBox() {
      lightbox.classList.remove('open');
      lightbox.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }

    triggers.forEach((el, i) => {
      el.addEventListener('click', () => openAt(i));
    });

    document.getElementById('lightboxClose')?.addEventListener('click', closeBox);
    document.getElementById('lightboxPrev')?.addEventListener('click', () => openAt(currentIdx - 1));
    document.getElementById('lightboxNext')?.addEventListener('click', () => openAt(currentIdx + 1));

    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeBox();
    });

    window.addEventListener('keydown', (e) => {
      if (!lightbox.classList.contains('open')) return;
      if (e.key === 'Escape') closeBox();
      if (e.key === 'ArrowLeft') openAt(currentIdx - 1);
      if (e.key === 'ArrowRight') openAt(currentIdx + 1);
    });
  }
});