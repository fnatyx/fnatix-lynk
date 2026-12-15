/* ==========================================================================
   FNATIX ID — Storefront Data + Official GSAP Plugins Motion Layer
   Plugins used: ScrollTrigger, Flip, ScrollToPlugin, SplitText
   Source: https://lynk.id/fnatyx
   ========================================================================== */

const PRODUCTS = [
  {
    id: 'bundle-3in1', group: 'edit-foto', featured: true,
    title: 'FNATIX Light Studio: Paket Lengkap 3 in 1 (72 Preset)',
    categoryLabel: 'Paket Hemat 3-in-1', badgeClass: 'is-bundle',
    priceText: 'Rp 80.000', comparePrice: 'Rp 95.000', savingNote: 'Hemat Rp 15.000',
    image: 'https://cdn.lynkid.my.id/draft-products/21-11-2026/1795245627917_8149443.webp?width=800&quality=90',
    url: 'https://lynk.id/fnatyx/3xm99lenr13w',
    description: 'Satu paket buat tiga kebutuhan foto sekaligus: Relight, Graduation, dan Wedding, total 72 preset siap pakai.',
    fullDescription: [
      'Mau ubah pencahayaan foto harian bisa, hias foto wisuda bisa, buat foto wedding lebih sinematik juga bisa, tanpa beli satu per satu.',
      'Isi paket: Relight 40+ preset pencahayaan, Graduation 16 gaya dekorasi wisuda, Wedding 16 preset editorial dan film grading, plus panduan pemakaian PDF.',
      'Lebih hemat Rp15.000 dibanding beli satuan. Sekali bayar, bisa dipakai berulang.',
      'Dipakai melalui Gemini di akunmu sendiri dan wajib browser buat mengunduh hasil.'
    ]
  },
  {
    id: 'ai-relight', group: 'edit-foto', featured: false,
    title: 'FNATIX Light Studio - Relight',
    categoryLabel: 'Tools Edit Foto', badgeClass: '',
    priceText: 'Rp 35.000', comparePrice: 'Rp 45.000', savingNote: '',
    image: 'https://cdn.lynkid.my.id/draft-products/27-11-2026/1795727952356_3511798.webp?width=800&quality=90',
    url: 'https://lynk.id/fnatyx/neq5j96dx972',
    description: 'Ubah suasana cahaya foto jadi lebih sinematik dan estetik sekali klik, wajah tetap natural.',
    fullDescription: [
      'Foto bagus tapi pencahayaannya kurang hidup? Tinggal unggah foto, pilih preset, lalu unduh hasilnya. Cocok buat portrait, foto jalan-jalan, foto malam, konten media sosial, sampai foto produk.',
      'Yang kamu dapatkan: 40+ preset pencahayaan (Direct Flash, Golden dan Senja, Studio dan Editorial, Neon dan Malam, Natural dan Siang, Retro dan Analog, Aesthetic Korea, Clean dan Editorial), pengaturan tambahan, fitur hapus objek, dan panduan PDF.',
      'Sekali bayar, bisa dipakai berulang. Dipakai melalui Gemini di akunmu sendiri dan wajib browser buat mengunduh hasil.',
      'Buat kamu yang malas ribet ngedit. Sekali klik, beres.'
    ]
  },
  {
    id: 'graduation-gemini', group: 'edit-foto', featured: false,
    title: 'FNATIX Light Studio - Graduation',
    categoryLabel: 'Tools Edit Foto', badgeClass: '',
    priceText: 'Rp 30.000', comparePrice: '', savingNote: '',
    image: 'https://cdn.lynkid.my.id/draft-products/19-11-2026/1795026371494_4432800.webp?width=800&quality=90',
    url: 'https://lynk.id/fnatyx/v5ej0p4e0zkv',
    description: 'Hias foto wisuda dengan dekorasi estetik yang manis dan rapi, siap posting dan dicetak.',
    fullDescription: [
      'Momen wisuda cuma sekali, fotonya jangan biasa saja. Unggah foto wisudamu, pilih gaya dekorasi, lalu unduh hasilnya. Wajah dan orang di foto tetap jadi fokus utama.',
      'Yang kamu dapatkan: 16 gaya dekorasi wisuda, ilustrasi bunga, pita, doodle, dan cincin cahaya, tema pastel lembut, plus panduan PDF.',
      'Cocok buat foto wisuda sendiri, bareng teman dan keluarga, dan konten ucapan kelulusan. Sekali bayar, bisa dipakai berulang.',
      'Dipakai melalui Gemini di akunmu sendiri dan wajib browser buat mengunduh hasil.'
    ]
  },
  {
    id: 'wedding-gemini', group: 'edit-foto', featured: false,
    title: 'FNATIX Light Studio - Wedding',
    categoryLabel: 'Tools Edit Foto', badgeClass: '',
    priceText: 'Rp 30.000', comparePrice: 'Rp 40.000', savingNote: '',
    image: 'https://cdn.lynkid.my.id/draft-products/21-11-2026/1795213897603_1911777.webp?width=800&quality=90',
    url: 'https://lynk.id/fnatyx/7dqpr6wy3d19',
    description: 'Sentuhan pencahayaan editorial dan grading film buat foto wedding yang hangat, mewah, dan sinematik.',
    fullDescription: [
      'Tinggal unggah foto, pilih preset wedding, lalu unduh hasilnya. Cocok buat prewedding, akad, resepsi, sampai foto pasangan yang ingin dibuat lebih romantis.',
      'Yang kamu dapatkan: 16 preset wedding, gaya editorial lighting, silk drape, film grading, sentuhan tipografi editorial, plus panduan PDF.',
      'Sekali bayar, bisa dipakai berulang. Dipakai melalui Gemini di akunmu sendiri dan wajib browser buat mengunduh hasil.',
      'Karena hari spesial pantas diabadikan dengan cahaya terbaik.'
    ]
  },
  {
    id: 'pop-lab-doodle', group: 'edit-foto', featured: false,
    title: 'FNATIX POP LAB: 3D Doodle & Stiker Sekali Klik',
    categoryLabel: 'Tools Edit Foto', badgeClass: 'is-poplab',
    priceText: 'Rp 25.000', comparePrice: 'Rp 35.000', savingNote: '',
    image: 'https://cdn.lynkid.my.id/draft-products/23-11-2026/1795397156920_1032246.webp?width=800&quality=90',
    url: 'https://lynk.id/fnatyx/40g2xk6jm6jm',
    description: 'Tambahkan stiker 3D, doodle, dan teks artistik yang nempel natural di foto, tanpa menggambar satu per satu.',
    fullDescription: [
      'Unggah foto, pilih preset stiker atau teks 3D, atur teks dan kepadatannya, lalu unduh hasilnya. Cocok buat foto anak, pasangan, produk, konten media sosial, dan story.',
      'Yang kamu dapatkan: 26 preset siap pakai (16 stiker dan doodle 3D, 10 text art), teks custom sampai 24 karakter, pilihan kepadatan elemen, mode elemen di belakang objek, plus panduan PDF.',
      'Sekali bayar, bisa dipakai berulang. Dipakai melalui Gemini di akunmu sendiri dan wajib browser buat mengunduh hasil.',
      'Foto polos minggir dulu, sekarang waktunya foto kamu yang pop.'
    ]
  },
  {
    id: 'musenatix-pro', group: 'muse-ai', featured: true,
    title: 'Musenatix Pro - Banyak Akun Muse, Satu Aplikasi',
    categoryLabel: 'Tools Muse AI', badgeClass: 'is-bundle',
    priceText: 'Rp 49.000', comparePrice: 'Rp 79.000', savingNote: '',
    image: 'assets/musenatix-pro-lynk.webp', imagePosition: 'top',
    url: 'https://lynk.id/fnatyx/654ykvgqxe2n',
    description: 'Kelola banyak akun Muse dalam satu aplikasi Android, lengkap dengan Muse Talk buat tim AI kamu.',
    fullDescription: [
      'Satu aplikasi untuk banyak akun Muse, satu ruangan untuk tim AI kamu. Tiap slot akun terpisah, jadi login, konektor, dan Vault tidak nyampur ke slot lain.',
      'Fitur Pro: Muse Talk (roomchat antar Muse, Stok Konten, Daftar Skill), Mode Auto Approve, Monitor sisa token dan status anggota, Broadcast, Floating Dock, wallpaper, dan update dalam aplikasi.',
      'Aktivasi otomatis cocok email dan nomor WhatsApp pembelian Lynk, terikat satu perangkat. Sekali bayar.',
      'Cocok buat yang menjalankan beberapa Muse sekaligus dan tidak mau ribet pindah-pindah akun.'
    ]
  },
  {
    id: 'roblox-mini', group: 'muse-ai', featured: false,
    title: 'Skill Muse AI - Paket Roblox Shorts Mini',
    categoryLabel: 'Skill Muse AI', badgeClass: '',
    priceText: 'Rp 40.000', comparePrice: '', savingNote: '',
    image: 'assets/roblox-mini.jpg',
    url: 'https://lynk.id/fnatyx/8me3dojpg3z0',
    description: 'Skill pengarahan Shorts Roblox plus template siap render, 5 karakter, dan 1 dunia kota Downtown.',
    fullDescription: [
      'Isi paket: skill pengarahan Shorts Roblox, template mini siap render, 5 karakter versi terbaru, pack rambut 5 gaya + 8 outfit, dan 1 dunia kota Downtown.',
      'Gerakan dasar + ekspresi tempo cepat anti-slowmo, kamera sinematik + DOF close-up (latar blur, fokus ke muka) + caption.',
      'Termasuk contoh cerita pendek dan panduan install & render.'
    ]
  },
  {
    id: 'roblox-plus', group: 'muse-ai', featured: false,
    title: 'Skill Muse AI - Paket Roblox Shorts Plus',
    categoryLabel: 'Skill Muse AI', badgeClass: '',
    priceText: 'Rp 79.000', comparePrice: '', savingNote: '',
    image: 'assets/roblox-plus.jpg',
    url: 'https://lynk.id/fnatyx/09ej08d7v95j',
    description: 'Semua isi Paket Mini, naik ke 10 karakter, 15 outfit, dan 2 dunia Downtown + perumahan Suburbs.',
    fullDescription: [
      'Isi paket: semua isi Paket Mini 40k, 10 karakter versi terbaru, pack rambut 10 gaya + 15 outfit, dan 2 dunia kota Downtown + perumahan Suburbs.',
      'Gerakan + ekspresi lebih lengkap tempo cepat anti-slowmo, kamera sinematik + DOF close-up (latar blur, fokus ke muka) + caption.',
      'Termasuk 3 contoh cerita pendek dan panduan install & render.'
    ]
  }
];

let activeCategory = 'none';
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
      <article class="product-card ${item.featured ? 'is-featured' : ''}" data-category="${item.group}">
        <div class="product-thumb-wrap">
          <img
            src="${item.image}"
            alt="${item.title}"
            width="600"
            height="600"
            loading="lazy"
            ${item.imagePosition ? `style="object-position:${item.imagePosition}"` : ''}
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
          <details class="product-details">
            <summary>Baca deskripsi lengkap</summary>
            ${item.fullDescription.map((p) => `<p>${p}</p>`).join('')}
          </details>
          <div class="product-footer">
            <div class="price-stack">
              ${item.comparePrice ? `<span class="price-compare">${item.comparePrice}</span>` : ''}
              <span class="product-price">${item.priceText}</span>
            </div>
            <a
              href="${item.url}"
              target="_blank"
              rel="noopener noreferrer"
              class="btn ${item.featured ? 'btn-primary' : 'btn-glass'}"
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

function initGSAPAnimations() {
  const runHeroIntro = () => {
    if (!hasGSAP || prefersReducedMotion) return;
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
  };

  // Safety fallback so loader can never get stuck
  const safetyTimer = setTimeout(dismissLoaderImmediate, 4500);

  if (!hasGSAP) {
    runFallbackLoader(() => clearTimeout(safetyTimer));
    return;
  }

  const startLoaderWithGSAP = () => {
    if (!pageLoader) {
      clearTimeout(safetyTimer);
      runHeroIntro();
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
      .add(runHeroIntro, '-=0.35');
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


const catalogSection = document.getElementById('etalase');
function openCatalog(category) {
  if (catalogSection) catalogSection.hidden = false;
  ['info-malaysia','penutup'].forEach((id)=>{const s=document.getElementById(id); if(s) s.hidden=false;});
  setCategory(category);
  const target = document.getElementById('etalase');
  if (target) target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
  if (hasScrollTrigger) window.ScrollTrigger.refresh();
}
document.querySelectorAll('[data-gate]').forEach((btn) => {
  btn.addEventListener('click', () => openCatalog(btn.dataset.gate));
});
document.querySelectorAll('a[href="#etalase"]').forEach((link) => {
  link.addEventListener('click', () => {
    if (catalogSection && catalogSection.hidden) openCatalog('all');
  });
});

// Boot
buildProductCards();
initGSAPAnimations();
