/* ==========================================================================
   FNATIX ID — Storefront Data + Official GSAP Plugins Motion Layer
   Plugins used: ScrollTrigger, Flip, ScrollToPlugin, SplitText
   Source: https://lynk.id/fnatyx
   ========================================================================== */

const PRODUCTS = [
  {
    id: 'bundle-3in1',
    title: 'FNATIX Light Studio: Paket Lengkap 3 in 1 (72 Preset)',
    category: 'light-studio',
    categoryLabel: 'Paket Hemat 3-in-1',
    badgeClass: 'is-bundle',
    featured: true,
    priceText: 'Rp 80.000',
    comparePrice: 'Rp 95.000',
    savingNote: 'Hemat Rp 15.000',
    image: 'https://cdn.lynkid.my.id/draft-products/21-11-2026/1795245627917_8149443.webp?width=800&quality=90',
    url: 'https://lynk.id/fnatyx/3xm99lenr13w',
    description: 'Gabungan 3 seri FNATIX Light Studio sekaligus (AI Relight, Wedding, dan Graduation) dalam satu paket hemat. Cukup pakai Gemini tanpa install aplikasi tambahan.'
  },
  {
    id: 'ai-relight',
    title: 'AI Relight Gemini Edit Foto Sekali Klik',
    category: 'light-studio',
    categoryLabel: 'Light Studio',
    badgeClass: '',
    featured: false,
    priceText: 'Rp 35.000',
    comparePrice: 'Rp 45.000',
    savingNote: '',
    image: 'https://cdn.lynkid.my.id/draft-products/27-11-2026/1795727952356_3511798.webp?width=800&quality=90',
    url: 'https://lynk.id/fnatyx/neq5j96dx972',
    description: '40 preset lighting untuk ubah pencahayaan foto sekali klik di Gemini tanpa install aplikasi. Hasil natural dan wajah tetap identik.'
  },
  {
    id: 'wedding-gemini',
    title: 'WEDDING Gemini Edit Foto Sekali Klik',
    category: 'light-studio',
    categoryLabel: 'Light Studio',
    badgeClass: '',
    featured: false,
    priceText: 'Rp 30.000',
    comparePrice: 'Rp 40.000',
    savingNote: '',
    image: 'https://cdn.lynkid.my.id/draft-products/21-11-2026/1795213897603_1911777.webp?width=800&quality=90',
    url: 'https://lynk.id/fnatyx/7dqpr6wy3d19',
    description: '16 preset signature khusus foto wedding dan prewedding. Edit sekali klik di Gemini tanpa install aplikasi, wajah tetap 100% identik.'
  },
  {
    id: 'graduation-gemini',
    title: 'Graduation Gemini Edit Foto Sekali Klik',
    category: 'light-studio',
    categoryLabel: 'Light Studio',
    badgeClass: '',
    featured: false,
    priceText: 'Rp 30.000',
    comparePrice: 'Rp 40.000',
    savingNote: '',
    image: 'https://cdn.lynkid.my.id/draft-products/19-11-2026/1795026371494_4432800.webp?width=800&quality=90',
    url: 'https://lynk.id/fnatyx/v5ej0p4e0zkv',
    description: '16 gaya dekorasi dan pencahayaan khusus foto wisuda. Edit sekali klik di Gemini tanpa install aplikasi, hasil cerah dan tetap natural.'
  },
  {
    id: 'pop-lab-doodle',
    title: 'FNATIX POP LAB: 3D Doodle & Stiker Sekali Klik',
    category: 'pop-lab',
    categoryLabel: 'POP LAB',
    badgeClass: 'is-poplab',
    featured: false,
    priceText: 'Rp 25.000',
    comparePrice: 'Rp 35.000',
    savingNote: '',
    image: 'https://cdn.lynkid.my.id/draft-products/23-11-2026/1795397156920_1032246.webp?width=800&quality=90',
    url: 'https://lynk.id/fnatyx/40g2xk6jm6jm',
    description: '26 preset 3D doodle, stiker lucu, dan teks chrome 3D sekali klik di Gemini tanpa install aplikasi tambahan.'
  }
];

let activeCategory = 'all';
let toastTimer = null;

const productGrid = document.getElementById('productGrid');
const emptyState = document.getElementById('emptyState');
const resetFilterBtn = document.getElementById('resetFilterBtn');
const filterBtns = document.querySelectorAll('.filter-btn');
const filterPillBg = document.getElementById('filterPillBg');
const menuToggle = document.getElementById('menuToggle');
const mobileMenu = document.getElementById('mobileMenu');
const copyStoreLinkBtn = document.getElementById('copyStoreLinkBtn');
const toastEl = document.getElementById('toast');
const pageLoader = document.getElementById('pageLoader');
const loaderBar = document.getElementById('loaderBar');
const loaderPercent = document.getElementById('loaderPercent');
const portalScreen = document.getElementById('portalScreen');
const appShell = document.getElementById('appShell');
const photoView = document.getElementById('photoView');
const museView = document.getElementById('museView');
const backToPortalBtn = document.getElementById('backToPortalBtn');
const modeSwitchBtns = document.querySelectorAll('[data-switch-mode]');
const portalEnterBtns = document.querySelectorAll('[data-enter-mode]');

let currentMode = null;
let heroAnimated = false;

const hasGSAP = typeof window.gsap !== 'undefined';
const hasFlip = typeof window.Flip !== 'undefined';
const hasScrollTrigger = typeof window.ScrollTrigger !== 'undefined';
const hasScrollTo = typeof window.ScrollToPlugin !== 'undefined';
const hasSplitText = typeof window.SplitText !== 'undefined';
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (hasGSAP) {
  const plugins = [];
  if (hasScrollTrigger) plugins.push(window.ScrollTrigger);
  if (hasFlip) plugins.push(window.Flip);
  if (hasScrollTo) plugins.push(window.ScrollToPlugin);
  if (hasSplitText) plugins.push(window.SplitText);
  if (plugins.length) {
    window.gsap.registerPlugin(...plugins);
  }
}

function showToast(message) {
  toastEl.textContent = message;
  toastEl.hidden = false;
  if (hasGSAP && !prefersReducedMotion) {
    window.gsap.fromTo(
      toastEl,
      { y: 16, opacity: 0, scale: 0.96 },
      { y: 0, opacity: 1, scale: 1, duration: 0.28, ease: 'back.out(1.6)' }
    );
  }
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.hidden = true;
  }, 2600);
}

async function copyToClipboard(text, successMsg) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
    } else {
      const temp = document.createElement('textarea');
      temp.value = text;
      temp.setAttribute('readonly', '');
      temp.style.position = 'fixed';
      temp.style.opacity = '0';
      document.body.appendChild(temp);
      temp.select();
      document.execCommand('copy');
      document.body.removeChild(temp);
    }
    showToast(successMsg);
  } catch {
    showToast('Gagal menyalin link. Silakan salin manual.');
  }
}

function buildProductCards() {
  productGrid.innerHTML = PRODUCTS.map(
    (item) => `
      <article class="product-card ${item.featured ? 'is-featured' : ''}" data-category="${item.category}">
        <div class="product-thumb-wrap">
          <img
            src="${item.image}"
            alt="${item.title}"
            width="600"
            height="600"
            loading="lazy"
            class="product-thumb"
          >
        </div>
        <div class="product-body">
          <div class="product-meta">
            <span class="product-badge ${item.badgeClass}">${item.categoryLabel}</span>
            ${item.savingNote ? `<span class="product-saving">${item.savingNote}</span>` : ''}
          </div>
          <h3 class="product-title">${item.title}</h3>
          <p class="product-desc">${item.description}</p>
          <div class="product-footer">
            <div class="price-stack">
              ${item.comparePrice ? `<span class="price-compare">Satuan: ${item.comparePrice}</span>` : ''}
              <span class="product-price">${item.priceText}</span>
            </div>
            <a
              href="${item.url}"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn-primary"
            >
              ${item.featured ? 'Ambil Paket di Lynk.id' : 'Beli di Lynk.id'}
            </a>
          </div>
        </div>
      </article>
    `
  ).join('');
}

function setCategory(category) {
  if (activeCategory === category) return;
  activeCategory = category;

  const cards = Array.from(productGrid.querySelectorAll('.product-card'));
  const activeBtn = Array.from(filterBtns).find((b) => b.dataset.category === category);

  // Capture layout state with GSAP Flip before DOM changes
  const pillState = hasGSAP && hasFlip && !prefersReducedMotion && filterPillBg
    ? window.Flip.getState(filterPillBg)
    : null;
  const cardState = hasGSAP && hasFlip && !prefersReducedMotion
    ? window.Flip.getState(cards)
    : null;

  filterBtns.forEach((btn) => {
    const isSelected = btn.dataset.category === category;
    btn.classList.toggle('is-active', isSelected);
    btn.setAttribute('aria-selected', String(isSelected));
  });

  if (activeBtn && filterPillBg) {
    activeBtn.prepend(filterPillBg);
  }

  let visibleCount = 0;
  cards.forEach((card) => {
    const show = category === 'all' || card.dataset.category === category;
    card.classList.toggle('is-hidden', !show);
    if (show) visibleCount += 1;
  });

  emptyState.hidden = visibleCount > 0;

  if (pillState) {
    window.Flip.from(pillState, {
      duration: 0.35,
      ease: 'power3.out'
    });
  }

  if (cardState) {
    window.Flip.from(cardState, {
      duration: 0.5,
      ease: 'power3.out',
      stagger: 0.04,
      absolute: true,
      onEnter: (elements) =>
        window.gsap.fromTo(
          elements,
          { opacity: 0, scale: 0.92, y: 14 },
          { opacity: 1, scale: 1, y: 0, duration: 0.4, ease: 'power2.out' }
        ),
      onLeave: (elements) =>
        window.gsap.to(elements, {
          opacity: 0,
          scale: 0.94,
          duration: 0.25,
          ease: 'power2.in'
        }),
      onComplete: () => {
        if (hasScrollTrigger) window.ScrollTrigger.refresh();
      }
    });
  } else if (hasScrollTrigger) {
    window.ScrollTrigger.refresh();
  }
}

function dismissLoaderImmediate() {
  if (pageLoader) {
    pageLoader.classList.add('is-done');
    pageLoader.setAttribute('aria-hidden', 'true');
  }
}

function runFallbackLoader(onDone) {
  if (!pageLoader) {
    if (onDone) onDone();
    return;
  }
  const duration = 1400;
  const start = performance.now();
  function step(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    if (loaderBar) loaderBar.style.transform = `scaleX(${eased})`;
    if (loaderPercent) loaderPercent.textContent = `${Math.round(eased * 100)}%`;
    if (progress < 1) {
      requestAnimationFrame(step);
    } else {
      pageLoader.classList.add('is-leaving');
      setTimeout(() => {
        dismissLoaderImmediate();
        if (onDone) onDone();
      }, 620);
    }
  }
  requestAnimationFrame(step);
}

function runHeroIntro() {
  if (!hasGSAP || prefersReducedMotion || heroAnimated) return;
  heroAnimated = true;
  const heroHeading = document.querySelector('.js-split-hero');
  const tl = window.gsap.timeline({ defaults: { ease: 'power3.out' } });

  if (hasSplitText && heroHeading) {
    window.SplitText.create(heroHeading, {
      type: 'words',
      mask: 'words',
      autoSplit: true,
      onSplit(self) {
        return window.gsap.from(self.words, {
          yPercent: 110,
          opacity: 0,
          duration: 0.6,
          stagger: 0.04,
          ease: 'power3.out'
        });
      }
    });
  }

  tl.from('.js-hero-fade', {
    y: 18,
    opacity: 0,
    duration: 0.5,
    stagger: 0.09
  }, 0.16);
}

function runPortalIntro() {
  if (!hasGSAP || prefersReducedMotion) return;
  window.gsap.from('.js-portal-in', {
    y: 20,
    opacity: 0,
    duration: 0.5,
    stagger: 0.07,
    ease: 'power3.out',
    clearProps: 'transform,opacity'
  });
}

function switchStoreMode(mode) {
  currentMode = mode;
  const isPhoto = mode === 'photo';

  if (portalScreen) portalScreen.hidden = true;
  if (appShell) appShell.hidden = false;
  if (photoView) photoView.hidden = !isPhoto;
  if (museView) museView.hidden = isPhoto;

  modeSwitchBtns.forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.switchMode === mode);
  });

  if (!mobileMenu.hidden) {
    mobileMenu.hidden = true;
    menuToggle.setAttribute('aria-expanded', 'false');
  }

  window.scrollTo({ top: 0, behavior: 'auto' });

  if (isPhoto) {
    runHeroIntro();
  }

  if (hasGSAP && !prefersReducedMotion) {
    const activeContainer = isPhoto ? photoView : museView;
    if (activeContainer) {
      window.gsap.fromTo(
        activeContainer,
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, duration: 0.35, ease: 'power2.out', clearProps: 'transform,opacity' }
      );
    }
  }

  if (hasScrollTrigger) {
    requestAnimationFrame(() => window.ScrollTrigger.refresh());
  }
}

function returnToPortal() {
  if (appShell) appShell.hidden = true;
  if (portalScreen) portalScreen.hidden = false;
  window.scrollTo({ top: 0, behavior: 'auto' });
  runPortalIntro();
}

function initGSAPAnimations() {

  // Safety fallback so loader can never get stuck
  const safetyTimer = setTimeout(dismissLoaderImmediate, 4500);

  if (!hasGSAP) {
    runFallbackLoader(() => clearTimeout(safetyTimer));
    return;
  }

  const startLoaderWithGSAP = () => {
    if (!pageLoader) {
      clearTimeout(safetyTimer);
      runPortalIntro();
      return;
    }

    const counter = { val: 0 };
    const ringSpin = window.gsap.to('.loader-ring', {
      rotation: 360,
      transformOrigin: '50% 50%',
      duration: 0.9,
      repeat: -1,
      ease: 'none'
    });

    const loaderTl = window.gsap.timeline({
      onComplete: () => {
        clearTimeout(safetyTimer);
        if (ringSpin) ringSpin.kill();
        dismissLoaderImmediate();
        if (hasScrollTrigger) window.ScrollTrigger.refresh();
      }
    });

    loaderTl
      .from('.loader-ring-wrap', { scale: 0.9, opacity: 0, duration: 0.35, ease: 'power2.out' }, 0)
      .from('.loader-brand', { y: 8, opacity: 0, duration: 0.3, ease: 'power2.out' }, 0.06)
      .to(loaderBar, { scaleX: 1, duration: 1.65, ease: 'power2.inOut' }, 0.12)
      .to(
        counter,
        {
          val: 100,
          duration: 1.65,
          ease: 'power2.inOut',
          onUpdate: () => {
            if (loaderPercent) loaderPercent.textContent = `${Math.round(counter.val)}%`;
          }
        },
        0.12
      )
      .to('.loader-inner', { y: -12, opacity: 0, duration: 0.32, ease: 'power2.in' }, '+=0.15')
      .to(pageLoader, { yPercent: -100, duration: 0.65, ease: 'power4.inOut' }, '-=0.14')
      .add(runPortalIntro, '-=0.32');
  };

  startLoaderWithGSAP();

  const mm = window.gsap.matchMedia();

  mm.add('(prefers-reduced-motion: no-preference)', () => {

    // 2. ScrollTrigger parallax on fun background shapes + card reveals
    if (hasScrollTrigger) {
      window.gsap.utils.toArray('.js-bg-parallax').forEach((shape) => {
        const speed = Number(shape.dataset.speed || 35);
        window.gsap.to(shape, {
          y: speed,
          rotation: speed > 0 ? 18 : -18,
          ease: 'none',
          scrollTrigger: {
            trigger: document.body,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 1
          }
        });
      });

      window.gsap.utils.toArray('.js-reveal-card').forEach((card) => {
        window.gsap.from(card, {
          y: 26,
          opacity: 0,
          duration: 0.6,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 88%',
            once: true
          }
        });
      });

      window.ScrollTrigger.batch('.product-card', {
        start: 'top 90%',
        once: true,
        onEnter: (batch) => {
          window.gsap.from(batch, {
            y: 30,
            opacity: 0,
            duration: 0.55,
            stagger: 0.08,
            ease: 'power2.out',
            clearProps: 'transform,opacity'
          });
        }
      });
    }

    // Gentle floating idle for Muse AI companion mascot
    window.gsap.to('.js-muse-mascot', {
      y: -8,
      duration: 2.2,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut'
    });
  });
}

// Smooth scrolling via GSAP ScrollToPlugin
document.querySelectorAll('.js-scroll-link').forEach((link) => {
  link.addEventListener('click', (e) => {
    const href = link.getAttribute('href');
    if (!href || !href.startsWith('#')) return;
    const target = document.querySelector(href);
    if (!target) return;

    e.preventDefault();
    if (!mobileMenu.hidden) {
      mobileMenu.hidden = true;
      menuToggle.setAttribute('aria-expanded', 'false');
    }

    if (hasGSAP && hasScrollTo && !prefersReducedMotion) {
      window.gsap.to(window, {
        duration: 0.75,
        scrollTo: { y: target, offsetY: 82 },
        ease: 'power3.inOut'
      });
    } else {
      target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    }
  });
});

filterBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    setCategory(btn.dataset.category);
  });
});

resetFilterBtn.addEventListener('click', () => {
  setCategory('all');
});

copyStoreLinkBtn.addEventListener('click', () => {
  copyToClipboard('https://lynk.id/fnatyx', 'Link lynk.id/fnatyx berhasil disalin!');
});

menuToggle.addEventListener('click', () => {
  const isOpen = !mobileMenu.hidden;
  mobileMenu.hidden = isOpen;
  menuToggle.setAttribute('aria-expanded', String(!isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Buka menu navigasi' : 'Tutup menu navigasi');
});

portalEnterBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    switchStoreMode(btn.dataset.enterMode);
  });
});

modeSwitchBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    switchStoreMode(btn.dataset.switchMode);
  });
});

if (backToPortalBtn) {
  backToPortalBtn.addEventListener('click', returnToPortal);
}

// Boot
buildProductCards();
initGSAPAnimations();
