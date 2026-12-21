// Data Program Keahlian (gambar & data dari situs resmi smkn6yk.sch.id)
const programData = [
    {
        slug: 'uuw',
        title: 'Usaha Perjalanan Wisata',
        short: 'Usaha Perjalanan Wisata',
        badge: 'Pariwisata',
        icon: '🛫',
        image: 'https://smkn6yk.sch.id/wp-content/uploads/2026/04/kaprogli-ulw-600x800.webp',
        excerpt: 'Menciapkan tenaga kerja profesional, disiplin, dan jujur di industri perjalanan wisata.',
        chips: ['Tour Guide', 'Tour Operator', 'MICE'],
        url: 'programs/uuw.html'
    },
    {
        slug: 'perhotelan',
        title: 'Perhotelan',
        short: 'Perhotelan',
        badge: 'Akomodasi',
        icon: '🏨',
        image: 'https://smkn6yk.sch.id/wp-content/uploads/2026/04/kaprogli-perhotelan.webp',
        excerpt: 'Housekeeping, Front Office, dan Binatu (Laundry) dengan standar industri hotel.',
        chips: ['Front Office', 'Housekeeping', 'F&B'],
        url: 'programs/perhotelan.html'
    },
    {
        slug: 'kuliner',
        title: 'Kuliner',
        short: 'Kuliner / Tata Boga',
        badge: 'Tata Boga',
        icon: '👨‍🍳',
        image: 'https://smkn6yk.sch.id/wp-content/uploads/2026/04/kaprogli-kuliner-600x800.webp',
        excerpt: 'Menyiapkan tenaga-tenaga terampil dalam produksi dan menyajikan cuisine.',
        chips: ['Dapur', 'Pastry', 'Bakery'],
        url: 'programs/kuliner.html'
    },
    {
        slug: 'busana',
        title: 'Tata Busana',
        short: 'Tata Busana',
        badge: 'Fashion',
        icon: '👗',
        image: 'https://smkn6yk.sch.id/wp-content/uploads/2026/04/kaprogli-busana-600x800.webp',
        excerpt: 'Desain dan produksi busana modern maupun tradisional.',
        chips: ['Desain', 'Penjahitan', 'Pattern'],
        url: 'programs/busana.html'
    },
    {
        slug: 'kecantikan',
        title: 'Tata Kecantikan Rambut & Kulit',
        short: 'Tata Kecantikan (3th)',
        badge: 'Beauty',
        icon: '💄',
        image: 'https://smkn6yk.sch.id/wp-content/uploads/2026/04/kaprogli-kecantikan-600x800.webp',
        excerpt: 'Perawatan rambut, kulit, dan Makeup profesional bersertifikat.',
        chips: ['Hair', 'Skin Care', 'Makeup'],
        url: 'programs/kecantikan.html'
    },
    {
        slug: 'spa',
        title: 'SPA & Beauty Therapy',
        short: 'SPA & Beauty Therapy (4th)',
        badge: 'Wellness',
        icon: '🧖',
        image: 'https://smkn6yk.sch.id/wp-content/uploads/2025/12/Screenshot-2025-11-11-083226-1280x768-1.png',
        excerpt: 'Terapi spa kelas lanjutan dengan standar beleza internasional.',
        chips: ['Spa', 'Aromatherapy', 'Wellness'],
        url: 'programs/spa.html'
    }
];
const beritaData = [
    {
        id: 1,
        title: 'Bimtek Digitalisasi Pembelajaran dalam Rangka Implementasi BOSP Kinerja Terbaik Provinsi DIY Tahun 2026',
        date: 'September 9, 2026',
        image: 'https://smkn6yk.sch.id/wp-content/uploads/2026/09/IMG_20260908_135417-300x225.jpg',
        excerpt: 'SMKN 6 Yogyakarta menjadi tuan rumah pelaksanaan Bimbingan Teknis (Bimtek) Digitalisasi Pembelajaran dalam rangka Implementasi BOSP Kinerja Terbaik Provinsi DIY...'
    },
    {
        id: 2,
        title: 'Gema Sekolah Widya Pratita Edisi Mei-Juni 2026',
        date: 'July 7, 2026',
        image: 'https://smkn6yk.sch.id/wp-content/uploads/2026/07/Screenshot-2026-07-07-210849-250x300.png',
        excerpt: 'Gema Sekolah Widya Pratita Edisi Mei – Juni 2026'
    },
    {
        id: 3,
        title: 'Pengumuman SPMB',
        date: 'June 26, 2026',
        image: 'https://smkn6yk.sch.id/wp-content/uploads/2026/06/pengumuman-spmb.jpg',
        excerpt: 'PENGUMUMAN SPMB SMKN 6 Yogyakarta Tahun 2026/2027'
    },
    {
        id: 4,
        title: 'Pelaksanaan Pembelajaran Praktik Siswa',
        date: 'May 15, 2026',
        image: 'https://smkn6yk.sch.id/wp-content/uploads/2026/05/praktik-siswa.jpg',
        excerpt: 'Program pembelajaran praktik siswa berlangsung dengan baik di semua kompetensi keahlian'
    },
    {
        id: 5,
        title: 'Penghargaan Prestasi Akademik Siswa',
        date: 'April 20, 2026',
        image: 'https://smkn6yk.sch.id/wp-content/uploads/2026/04/penghargaan.jpg',
        excerpt: 'Siswa SMKN 6 berhasil meraih berbagai penghargaan dalam kompetisi akademik nasional'
    },
    {
        id: 6,
        title: 'Kunjungan Industri ke Hotel dan Restoran',
        date: 'March 10, 2026',
        image: 'https://smkn6yk.sch.id/wp-content/uploads/2026/03/kunjungan-industri.jpg',
        excerpt: 'Siswa kompetensi keahlian perhotelan dan kuliner melakukan kunjungan industri'
    }
];

// Data Mitra Kerja
const mitraData = [
    { name: 'Newtopsy', logo: 'https://smkn6yk.sch.id/wp-content/uploads/2026/04/newtopsy.webp' },
    { name: 'Manohara', logo: 'https://smkn6yk.sch.id/wp-content/uploads/2026/04/manohara.webp' },
    { name: 'Grand Hotel', logo: 'https://smkn6yk.sch.id/wp-content/uploads/2026/04/grandhotel.webp' },
    { name: 'Gram Hotel', logo: 'https://smkn6yk.sch.id/wp-content/uploads/2026/04/gramhotel.webp' },
    { name: 'Ambarukmo', logo: 'https://smkn6yk.sch.id/wp-content/uploads/2026/04/ambarukmo.webp' },
    { name: 'Bakpia', logo: 'https://smkn6yk.sch.id/wp-content/uploads/2026/04/bakpia.webp' },
    { name: 'Chiyo', logo: 'https://smkn6yk.sch.id/wp-content/uploads/2026/04/chiyo.webp' },
    { name: 'JTTC', logo: 'https://smkn6yk.sch.id/wp-content/uploads/2026/04/jttc.webp' },
    { name: 'Dewave', logo: 'https://smkn6yk.sch.id/wp-content/uploads/2026/04/dewave.webp' },
    { name: 'Fania', logo: 'https://smkn6yk.sch.id/wp-content/uploads/2026/04/fania.webp' }
];

// Carousel functionality
class Carousel {
    constructor() {
        this.currentSlide = 0;
        this.slides = document.querySelectorAll('.carousel-slide');
        this.totalSlides = this.slides.length;
        this.prevBtn = document.getElementById('prevBtn');
        this.nextBtn = document.getElementById('nextBtn');
        this.dotsContainer = document.getElementById('dotsContainer');
        
        this.init();
        this.createDots();
        this.attachEventListeners();
        this.startAutoSlide();
    }

    init() {
        if (!this.slides.length) return;
        this.slides.forEach((slide, index) => {
            slide.classList.remove('active');
        });
        if (this.slides[this.currentSlide]) {
            this.slides[this.currentSlide].classList.add('active');
        }
    }

    createDots() {
        if (!this.dotsContainer) return;
        this.dotsContainer.innerHTML = '';
        for (let i = 0; i < this.totalSlides; i++) {
            const dot = document.createElement('div');
            dot.className = 'dot' + (i === this.currentSlide ? ' active' : '');
            dot.addEventListener('click', () => this.goToSlide(i));
            this.dotsContainer.appendChild(dot);
        }
    }

    updateDots() {
        document.querySelectorAll('.dot').forEach((dot, index) => {
            dot.classList.toggle('active', index === this.currentSlide);
        });
    }

    nextSlide() {
        this.currentSlide = (this.currentSlide + 1) % this.totalSlides;
        this.updateCarousel();
    }

    prevSlide() {
        this.currentSlide = (this.currentSlide - 1 + this.totalSlides) % this.totalSlides;
        this.updateCarousel();
    }

    goToSlide(index) {
        this.currentSlide = index;
        this.updateCarousel();
    }

    updateCarousel() {
        this.slides.forEach((slide, index) => {
            slide.classList.toggle('active', index === this.currentSlide);
        });
        this.updateDots();
    }

    attachEventListeners() {
        if (this.nextBtn) {
            this.nextBtn.addEventListener('click', () => {
                clearInterval(this.autoSlideInterval);
                this.nextSlide();
                this.startAutoSlide();
            });
        }
        if (this.prevBtn) {
            this.prevBtn.addEventListener('click', () => {
                clearInterval(this.autoSlideInterval);
                this.prevSlide();
                this.startAutoSlide();
            });
        }
    }

    startAutoSlide() {
        if (!this.totalSlides) return;
        this.autoSlideInterval = setInterval(() => {
            this.nextSlide();
        }, 5000);
    }
}

// Hamburger Menu
class MobileMenu {
    constructor() {
        this.hamburgerBtn = document.getElementById('hamburgerBtn');
        this.navMenu = document.getElementById('navMenu');
        this.menuItems = this.navMenu.querySelectorAll('a');
        
        this.init();
    }

    init() {
        this.hamburgerBtn.addEventListener('click', () => this.toggleMenu());
        
        this.menuItems.forEach(item => {
            item.addEventListener('click', () => {
                if (!item.parentElement.classList.contains('dropdown')) {
                    this.closeMenu();
                }
            });
        });

        // Close menu on outside click
        document.addEventListener('click', (e) => {
            if (!e.target.closest('.navbar')) {
                this.closeMenu();
            }
        });
    }

    toggleMenu() {
        this.navMenu.classList.toggle('active');
        this.hamburgerBtn.classList.toggle('active');
    }

    closeMenu() {
        this.navMenu.classList.remove('active');
        this.hamburgerBtn.classList.remove('active');
    }
}

// Render Program Keahlian
function renderPrograms() {
    const grid = document.getElementById('programGrid');
    if (!grid) return;
    grid.innerHTML = '';

    programData.forEach((p, i) => {
        const card = document.createElement('article');
        card.className = 'program-card reveal reveal-zoom';
        card.setAttribute('data-delay', String((i % 3) + 1));
        card.innerHTML = `
            <div class="program-card__media">
                <span class="program-card__badge">${p.badge}</span>
                <img src="${p.image}" alt="Program Keahlian ${p.title}" loading="lazy"
                     onerror="this.src='https://via.placeholder.com/520x400?text=${encodeURIComponent(p.short)}'">
                <span class="program-card__icon" aria-hidden="true">${p.icon}</span>
            </div>
            <div class="program-card__body">
                <h3>${p.title}</h3>
                <p>${p.excerpt}</p>
                <div class="program-card__meta">
                    ${p.chips.map(c => `<span class="program-chip">${c}</span>`).join('')}
                </div>
                <a href="${p.url}" class="card-link">Selengkapnya</a>
            </div>
        `;
        grid.appendChild(card);
    });
}

// Render Berita
function renderBerita() {
    const container = document.getElementById('beritaContainer');
    if (!container) return;
    container.innerHTML = '';

    beritaData.slice(0, 6).forEach(berita => {
        const card = document.createElement('div');
        card.className = 'berita-card';
        card.innerHTML = `
            <div class="berita-image">
                <img src="${berita.image}" alt="${berita.title}" onerror="this.src='https://via.placeholder.com/300x200?text=Berita'">
            </div>
            <div class="berita-content">
                <div class="berita-date">${berita.date}</div>
                <h3>${berita.title}</h3>
                <p>${berita.excerpt}</p>
                <a href="#" class="berita-link">Baca Selengkapnya →</a>
            </div>
        `;
        container.appendChild(card);
    });
}

// Render Mitra
function renderMitra() {
    const container = document.getElementById('mitraContainer');
    if (!container) return;
    container.innerHTML = '';

    mitraData.forEach(mitra => {
        const mitraItem = document.createElement('div');
        mitraItem.className = 'mitra-logo';
        mitraItem.innerHTML = `<img src="${mitra.logo}" alt="${mitra.name}" title="${mitra.name}" onerror="this.src='https://via.placeholder.com/150x100?text=${mitra.name}'">`;
        container.appendChild(mitraItem);
    });
}

// Smooth Scroll for anchor links
function setupSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href !== '#' && document.querySelector(href)) {
                e.preventDefault();
                const target = document.querySelector(href);
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = target.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ===== ANIMATION MODULES =====

// Scroll Reveal
class ScrollReveal {
    constructor() {
        this.items = document.querySelectorAll('.reveal');
        this.init();
    }

    init() {
        if (!('IntersectionObserver' in window)) {
            this.items.forEach(i => i.classList.add('is-visible'));
            return;
        }

        this.observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    this.observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

        this.items.forEach(item => this.observer.observe(item));
    }
}

// Counter Animation untuk statistik
class CounterAnimation {
    constructor() {
        this.cards = document.querySelectorAll('.stat-card');
        this.init();
    }

    init() {
        if (!this.cards.length) return;

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;
                this.animateCard(entry.target);
                observer.unobserve(entry.target);
            });
        }, { threshold: 0.4 });

        this.cards.forEach(c => observer.observe(c));
    }

    animateCard(card) {
        const el = card.querySelector('.stat-number');
        if (!el) return;

        const raw = el.textContent.trim();
        const target = parseInt(raw.replace(/[^0-9]/g, ''), 10);
        const isLetter = isNaN(target);
        const duration = 1400;
        const start = performance.now();

        if (isLetter) {
            el.animate(
                [{ transform: 'scale(0.4)', opacity: 0 }, { transform: 'scale(1)', opacity: 1 }],
                { duration: 700, easing: 'cubic-bezier(0.34,1.56,0.64,1)' }
            );
            return;
        }

        const tick = (now) => {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            el.textContent = Math.floor(target * eased);
            if (progress < 1) requestAnimationFrame(tick);
            else el.textContent = raw;
        };
        requestAnimationFrame(tick);
    }
}

// Parallax halus pada hero/banner
function initParallax() {
    const layers = document.querySelectorAll('.carousel-slide.active img, .program-banner::before');
    const hero = document.querySelector('.hero');
    if (!hero) return;

    let ticking = false;
    window.addEventListener('scroll', () => {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(() => {
            const y = window.scrollY;
            if (y < window.innerHeight) {
                document.querySelectorAll('.carousel-slide img').forEach(img => {
                    img.style.transform = `translateY(${y * 0.18}px) scale(1.06)`;
                });
            }
            ticking = false;
        });
    }, { passive: true });
}

// Efek ripple pada tombol
function initRipple() {
    document.querySelectorAll('.btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const rect = btn.getBoundingClientRect();
            const span = document.createElement('span');
            const size = Math.max(rect.width, rect.height);
            span.style.cssText = `
                position:absolute; left:${e.clientX - rect.left - size / 2}px;
                top:${e.clientY - rect.top - size / 2}px; width:${size}px; height:${size}px;
                border-radius:50%; background:rgba(255,255,255,.45);
                transform:scale(0); animation:rippleOut .6s ease-out forwards;
                pointer-events:none; z-index:2;`;
            btn.appendChild(span);
            setTimeout(() => span.remove(), 620);
        });
    });
}

// Lightbox Galeri
class Lightbox {
    constructor() {
        this.items = Array.from(document.querySelectorAll('[data-lightbox]'));
        if (!this.items.length) return;
        this.current = 0;
        this.build();
        this.bind();
    }

    build() {
        let box = document.querySelector('.lightbox');
        if (!box) {
            box = document.createElement('div');
            box.className = 'lightbox';
            box.setAttribute('role', 'dialog');
            box.setAttribute('aria-modal', 'true');
            box.innerHTML = `
                <button class="lightbox__close" aria-label="Tutup">&times;</button>
                <button class="lightbox__nav lightbox__nav--prev" aria-label="Sebelumnya">&#10094;</button>
                <figure class="lightbox__figure">
                    <img src="" alt="">
                    <figcaption></figcaption>
                </figure>
                <button class="lightbox__nav lightbox__nav--next" aria-label="Berikutnya">&#10095;</button>`;
            document.body.appendChild(box);
            box.querySelector('.lightbox__close').addEventListener('click', () => this.close());
            box.querySelector('.lightbox__nav--prev').addEventListener('click', (e) => { e.stopPropagation(); this.step(-1); });
            box.querySelector('.lightbox__nav--next').addEventListener('click', (e) => { e.stopPropagation(); this.step(1); });
            box.addEventListener('click', (e) => { if (e.target === box) this.close(); });
        }
        this.box = box;
        this.img = box.querySelector('img');
        this.caption = box.querySelector('figcaption');
    }

    bind() {
        this.items.forEach((el, i) => {
            el.onclick = (e) => {
                e.preventDefault();
                this.open(i);
            };
        });
        if (!window._lightboxKeyBound) {
            window._lightboxKeyBound = true;
            document.addEventListener('keydown', (e) => {
                if (!this.box || !this.box.classList.contains('is-open')) return;
                if (e.key === 'Escape') this.close();
                if (e.key === 'ArrowLeft') this.step(-1);
                if (e.key === 'ArrowRight') this.step(1);
            });
        }
    }

    open(i) {
        this.current = (i + this.items.length) % this.items.length;
        const el = this.items[this.current];
        const img = el.dataset.lightbox ? null : el.querySelector('img');
        const src = el.dataset.lightbox || (img ? img.src : '');
        this.img.src = src;
        this.caption.textContent = el.dataset.caption || '';
        this.box.classList.add('is-open');
        document.body.style.overflow = 'hidden';
    }

    step(dir) {
        this.open(this.current + dir);
    }

    close() {
        this.box.classList.remove('is-open');
        document.body.style.overflow = '';
    }
}

window.Lightbox = Lightbox;
window.initLightbox = () => new Lightbox();

// Initialize all
document.addEventListener('DOMContentLoaded', () => {
    const carousel = new Carousel();
    new MobileMenu();
    window.initLightbox();

    renderPrograms();
    renderBerita();
    renderMitra();
    setupSmoothScroll();

    // Animasi
    setTimeout(() => {
        new ScrollReveal();
        new CounterAnimation();
    }, 60);
    initParallax();
    initRipple();

    // Add scroll event for sticky header effects if needed
    window.addEventListener('scroll', () => {
        const header = document.querySelector('.header');
        if (header) {
            header.style.boxShadow = window.scrollY > 100
                ? '0 4px 16px rgba(0, 0, 0, 0.15)'
                : '0 2px 8px rgba(0, 0, 0, 0.1)';
        }
    });
});

// Keyboard navigation for carousel
document.addEventListener('keydown', (e) => {
    const carousel = document.querySelector('.carousel-container');
    if (carousel && carousel.offsetHeight > 0) {
        if (e.key === 'ArrowLeft') {
            document.getElementById('prevBtn').click();
        } else if (e.key === 'ArrowRight') {
            document.getElementById('nextBtn').click();
        }
    }
});
