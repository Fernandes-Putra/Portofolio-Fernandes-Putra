(function () {
  // Deteksi otomatis apakah halaman berada di dalam subfolder (projects/ atau artikel/)
  const path = window.location.pathname;
  const isSubfolder = path.includes('/projects/') || path.includes('/artikel/');
  const base = isSubfolder ? '../' : '';

  // Ambil nama file saat ini untuk menandai menu aktif
  const currentFile = path.split('/').pop() || 'index.html';

  function isActive(target) {
    if (target === 'index.html' && (currentFile === '' || currentFile === 'index.html')) {
      return ' class="active"';
    }
    if (target === 'karya.html' && path.includes('/projects/')) {
      return ' class="active"';
    }
    if (target === 'artikel.html' && path.includes('/artikel/')) {
      return ' class="active"';
    }
    return currentFile === target ? ' class="active"' : '';
  }

  // 1. Render Header & Mobile Nav
  const headerPlaceholder = document.getElementById('site-header');
  if (headerPlaceholder) {
    headerPlaceholder.outerHTML = `
      <header class="site-header">
        <div class="container header-inner">
          <a href="${base}index.html" class="brand">
            <img src="${base}favicon.jpg" alt="Logo Fernandes Putra" class="brand-logo" />
            <span>Fernandes Putra</span>
          </a>
          <nav class="nav-links" aria-label="Navigasi utama">
            <a href="${base}index.html"${isActive('index.html')}>Beranda</a>
            <a href="${base}tentang.html"${isActive('tentang.html')}>Tentang</a>
            <a href="${base}karya.html"${isActive('karya.html')}>Karya</a>
            <a href="${base}performa.html"${isActive('performa.html')}>Performa</a>
            <a href="${base}karier.html"${isActive('karier.html')}>Karier</a>
            <a href="${base}galeri.html"${isActive('galeri.html')}>Galeri</a>
            <a href="${base}layanan.html"${isActive('layanan.html')}>Layanan</a>
            <a href="${base}artikel.html"${isActive('artikel.html')}>Artikel</a>
          </nav>
          <div class="nav-actions">
            <a href="${base}kontak.html" class="btn btn-primary btn-sm">Kontak</a>
            <button id="menuToggle" class="menu-toggle" type="button" aria-label="Buka menu navigasi" aria-expanded="false">
              <i class="fa-solid fa-bars"></i>
            </button>
          </div>
        </div>
      </header>

      <nav id="mobileNav" class="mobile-nav" aria-label="Navigasi seluler">
        <div class="mobile-nav-top">
          <a href="${base}index.html" class="brand" style="border:none; padding:0;">
            <img src="${base}favicon.jpg" alt="Logo Fernandes Putra" class="brand-logo" />
            <span>Fernandes Putra</span>
          </a>
          <button id="mobileNavClose" type="button" aria-label="Tutup menu navigasi" style="width:34px; height:34px; border-radius:999px; border:1px solid var(--line-strong); background:#fff; display:inline-flex; align-items:center; justify-content:center; cursor:pointer;">
            <i class="fa-solid fa-xmark"></i>
          </button>
        </div>
        <a href="${base}index.html">Beranda</a>
        <a href="${base}tentang.html">Tentang</a>
        <a href="${base}karya.html">Karya &amp; Brand</a>
        <a href="${base}performa.html">Performa Iklan</a>
        <a href="${base}karier.html">Perjalanan Karier</a>
        <a href="${base}galeri.html">Dokumentasi</a>
        <a href="${base}layanan.html">Layanan &amp; Skill</a>
        <a href="${base}artikel.html">Artikel</a>
        <a href="${base}kontak.html" class="btn btn-primary">Hubungi Fernandes</a>
      </nav>
    `;
  }

  // 2. Render Footer (minimalis: copyright kiri, tombol kembali ke atas kanan)
  const footerPlaceholder = document.getElementById('site-footer');
  if (footerPlaceholder) {
    const backLink = currentFile === 'index.html' || currentFile === ''
      ? '<a href="#top" style="color:var(--ink); font-weight:500;">Ke Atas ↑</a>'
      : `<a href="${base}index.html" style="color:var(--ink); font-weight:500;">Beranda ↑</a>`;

    footerPlaceholder.outerHTML = `
      <footer class="site-footer">
        <div class="container footer-inner" style="display:flex; flex-direction:row; align-items:center; justify-content:space-between; padding:20px 0; font-size:13px;">
          <span>© 2026 Fernandes Putra</span>
          ${backLink}
        </div>
      </footer>
    `;
  }

  // 3. Render Floating WhatsApp Button (otomatis tampil di semua halaman)
  if (!document.querySelector('.wa-float')) {
    const waLink = document.createElement('a');
    waLink.href = 'https://wa.me/6287823760741?text=' + encodeURIComponent('Halo Fernandes, saya ingin berdiskusi mengenai proyek / kerja sama.');
    waLink.className = 'wa-float';
    waLink.target = '_blank';
    waLink.rel = 'noopener noreferrer';
    waLink.setAttribute('aria-label', 'Hubungi via WhatsApp');
    waLink.innerHTML = `
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2zm5.78 14.12c-.24.67-1.39 1.29-1.92 1.36-.49.07-1.11.1-1.79-.11-.41-.13-.94-.31-1.62-.6-2.85-1.23-4.71-4.11-4.85-4.3-.14-.19-1.16-1.54-1.16-2.94s.73-2.09.99-2.37c.26-.28.57-.35.76-.35.19 0 .38 0 .55.01.18.01.41-.07.64.49.24.57.81 1.98.88 2.12.07.14.12.31.02.5-.1.19-.14.31-.29.48-.14.17-.3.37-.43.5-.14.14-.29.3-.12.58.17.28.75 1.24 1.61 2 1.11.99 2.04 1.3 2.33 1.44.29.14.45.12.62-.07.17-.19.71-.83.9-1.11.19-.28.38-.24.64-.14.26.1 1.66.78 1.95.92.28.14.47.21.54.33.07.12.07.68-.17 1.35z"/>
      </svg>
      <span>WhatsApp</span>
    `;
    document.body.appendChild(waLink);
  }

  // 4. Sinkronisasi backdrop, ikon toggle, & buka/tutup drawer mobile
  const mobileNav = document.getElementById('mobileNav');
  const menuToggle = document.getElementById('menuToggle');
  const closeBtn = document.getElementById('mobileNavClose');

  function syncBodyBackdrop() {
    const isOpen = !!(mobileNav && mobileNav.classList.contains('open'));
    document.body.classList.toggle('mobile-nav-open', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';

    if (menuToggle) {
      menuToggle.setAttribute('aria-expanded', String(isOpen));
      menuToggle.setAttribute('aria-label', isOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi');
      const icon = menuToggle.querySelector('i');
      if (icon) {
        icon.classList.toggle('fa-bars', !isOpen);
        icon.classList.toggle('fa-xmark', isOpen);
      } else {
        menuToggle.innerHTML = isOpen
          ? '<i class="fa-solid fa-xmark"></i>'
          : '<i class="fa-solid fa-bars"></i>';
      }
    }
  }

  function closeMobileNav() {
    if (!mobileNav) return;
    mobileNav.classList.remove('open');
    syncBodyBackdrop();
  }

  if (mobileNav && menuToggle) {
    const observer = new MutationObserver(syncBodyBackdrop);
    observer.observe(mobileNav, { attributes: true, attributeFilter: ['class'] });

    if (!menuToggle.dataset.navBound) {
      menuToggle.dataset.navBound = '1';
      menuToggle.addEventListener('click', (e) => {
        e.stopPropagation();
        const willOpen = !mobileNav.classList.contains('open');
        mobileNav.classList.toggle('open', willOpen);
        syncBodyBackdrop();
      });
    }

    if (closeBtn) {
      closeBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        closeMobileNav();
      });
    }

    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        closeMobileNav();
      });
    });

    document.addEventListener('click', (e) => {
      if (!mobileNav.classList.contains('open')) return;
      const clickedInsideNav = mobileNav.contains(e.target);
      const clickedToggle = menuToggle.contains(e.target);
      const clickedClose = closeBtn ? closeBtn.contains(e.target) : false;

      if (!clickedInsideNav && !clickedToggle && !clickedClose) {
        closeMobileNav();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mobileNav.classList.contains('open')) {
        closeMobileNav();
      }
    });

    syncBodyBackdrop();
  }
})();