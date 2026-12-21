/* layout.js — merender header & footer bersama untuk halaman profil & program.
   Header/footer cukup ditulis sekali di sini agar mudah dipelihara. */

(function () {
    'use strict';

    // Deteksi kedalaman folder untuk menyesuaikan path relatif
    var path = window.location.pathname;
    var depth = (path.match(/\/[^/]+\.html$/) ? path.replace(/\/[^/]+\.html$/, '').split('/').length - 1 : 0);
    var base = '';
    for (var i = 0; i < depth; i++) base += '../';

    var LOGO = 'https://smkn6yk.sch.id/wp-content/uploads/2025/12/1723992027086-e1723992462866.png';

    var iconPhone = '<svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor"><path d="M3.654 1.328a.678.678 0 00-1.015-.063l-1.857 1.857a.678.678 0 00-.063 1.015c2.422 3.555 5.753 6.886 9.308 9.309.24.163.505.207.768.063l1.857-1.857a.678.678 0 001.015-.063l1.52-2.037a.678.678 0 00-.063-1.015l-2.382-1.859a.678.678 0 00-.77.064L8.34 5.534c-.572-.52-1.54-1.487-2.06-2.06l1.921-1.921a.678.678 0 00.064-.77L5.691 1.328z"/></svg>';
    var iconMail = '<svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor"><path d="m.5 1 5.717 4.033L.5 1zm6.5 1.027L6.5 7.854 0 2.5v11.5h12V2.5L6.5 8.027z"/></svg>';
    var iconPin = '<svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor"><path d="M8 1a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM1.5 8a2.5 2.5 0 1 0 5 0 2.5 2.5 0 0 0-5 0z"/></svg>';
    var iconFb = '<svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor"><path d="M16 8.049c0-4.446-3.582-8.05-8-8.05C3.58 0-.002 3.603-.002 8.05c0 4.017 2.926 7.347 6.75 7.951v-5.625h-2.03V8.05H6.75V6.275c0-2.017 1.195-3.131 3.022-3.131.876 0 1.791.166 1.791.166v1.98h-1.009c-.993 0-1.303.621-1.303 1.258v1.51h2.218l-.354 2.326H9.25V16c3.824-.604 6.75-3.934 6.75-7.951z"/></svg>';
    var iconIg = '<svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor"><path d="M8 0C5.829 0 5.556.01 4.703.048 3.85.088 3.269.222 2.76.42a3.917 3.917 0 0 0-1.417.923c-.463.462-.71.854-.92 1.417-.198.509-.332 1.09-.372 1.942C.008 5.555 0 5.827 0 8.001c0 2.172.01 2.444.048 3.297.04.852.174 1.433.372 1.942.216.567.543.954.923 1.417.463.462.854.71 1.417.92.509.198 1.09.333 1.942.372.853.04 1.125.048 3.298.048 2.172 0 2.444-.01 3.297-.048.852-.04 1.433-.174 1.942-.372.567-.216.954-.543 1.417-.923.462-.463.71-.854.92-1.417.198-.509.333-1.09.372-1.942.04-.853.048-1.125.048-3.298 0-2.172-.01-2.444-.048-3.297-.04-.852-.174-1.433-.372-1.942a3.916 3.916 0 0 0-.923-1.417 3.886 3.886 0 0 0-1.417-.923c-.509-.198-1.09-.333-1.942-.372C10.444.013 10.172 0 8 0zm0 1.441c2.136 0 2.39.009 3.233.048.78.036 1.203.166 1.485.276.374.145.64.319.92.599.28.28.453.546.599.92.11.282.24.705.276 1.485.039.844.047 1.097.047 3.233s-.008 2.388-.047 3.232c-.036.78-.166 1.203-.276 1.485-.145.374-.319.64-.599.92-.28.28-.546.453-.92.599-.282.11-.705.24-1.485.276-.844.038-1.097.047-3.233.047s-2.388-.008-3.232-.047c-.78-.036-1.203-.166-1.485-.276-.374-.145-.64-.319-.92-.599a2.5 2.5 0 0 1-.6-.92c-.11-.282-.24-.705-.276-1.485-.038-.844-.046-1.097-.046-3.233 0-2.136.008-2.388.046-3.231.036-.78.166-1.204.276-1.486.145-.373.319-.64.599-.92.28-.28.546-.453.92-.599.282-.11.705-.24 1.485-.276.844-.037 1.096-.046 3.232-.046z"/><circle cx="8" cy="8" r="1.919"/><circle cx="12.221" cy="3.775" r=".461"/></svg>';
    var iconYt = '<svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor"><path d="M8.051 1.999h.089c.822.003 4.987.033 6.11.335a2.88 2.88 0 0 1 2.04 2.031c.44 1.054.887 2.367.887 5.635 0 3.268-.444 4.581-.887 5.634-.44 1.054-1.185 1.784-2.04 2.032-1.122.302-5.288.334-6.11.335h-.089c-.822 0-4.987-.033-6.11-.335a2.884 2.884 0 0 1-2.04-2.031c-.44-1.054-.887-2.367-.887-5.635 0-3.268.444-4.581.887-5.635A2.884 2.884 0 0 1 1.84 1.334c1.122-.302 5.288-.335 6.11-.335zM8 4.308a2.692 2.692 0 1 0 0 5.384A2.692 2.692 0 0 0 8 4.308zM12.267 4.102a.667.667 0 1 0 0 1.334.667.667 0 0 0 0-1.334z"/></svg>';

    function topbar() {
        return '' +
            '<div class="topbar">' +
            '<div class="topbar-content">' +
            '<div class="topbar-left">' +
            '<a class="contact-item" href="tel:+62274512251">' + iconPhone + '0274 512251</a>' +
            '<a class="contact-item" href="mailto:smkn6yk@gmail.com">' + iconMail + 'smkn6yk@gmail.com</a>' +
            '<span class="contact-item">' + iconPin + 'Jl. Kenari No.4, Yogyakarta</span>' +
            '</div>' +
            '<div class="topbar-right">' +
            '<a href="https://www.facebook.com/" class="social-icon" title="Facebook" target="_blank" rel="noopener">' + iconFb + '</a>' +
            '<a href="https://www.instagram.com/smkn6yogyakarta" class="social-icon" title="Instagram" target="_blank" rel="noopener">' + iconIg + '</a>' +
            '<a href="https://youtube.com/@smkn6yogyakartaofficial" class="social-icon" title="YouTube" target="_blank" rel="noopener">' + iconYt + '</a>' +
            '</div>' +
            '</div>' +
            '</div>';
    }

    function header(active) {
        function item(href, label, key) {
            var cls = 'nav-menu__item' + (active === key ? ' is-active' : '');
            return '<li class="' + cls + '"><a href="' + href + '">' + label + '</a></li>';
        }

        return '' +
            '<header class="header">' +
            '<div class="header-content">' +
            '<a class="logo" href="' + base + 'index.html">' +
            '<img src="' + LOGO + '" alt="Logo SMKN 6 Yogyakarta">' +
            '<span class="logo-text"><span class="logo-text__main">SMKN 6</span><span class="logo-text__sub">Yogyakarta</span></span>' +
            '</a>' +
            '<nav class="navbar">' +
            '<button class="hamburger" id="hamburgerBtn" aria-label="Menu" aria-expanded="false"><span></span><span></span><span></span></button>' +
            '<ul class="nav-menu" id="navMenu">' +
            item(base + 'index.html', 'Beranda', 'beranda') +
            '<li class="dropdown' + (active === 'profil' ? ' is-active' : '') + '">' +
            '<a href="' + base + 'profil/visi-misi.html">Profil</a>' +
            '<ul class="submenu">' +
            '<li><a href="' + base + 'profil/visi-misi.html">Visi &amp; Misi</a></li>' +
            '<li><a href="' + base + 'profil/sejarah.html">Sejarah Sekolah</a></li>' +
            '<li><a href="' + base + 'profil/struktur.html">Struktur Organisasi</a></li>' +
            '<li><a href="' + base + 'profil/prestasi.html">Prestasi Sekolah</a></li>' +
            '<li><a href="' + base + 'profil/galeri.html">Galeri Foto &amp; Video</a></li>' +
            '</ul>' +
            '</li>' +
            '<li class="dropdown' + (active === 'kompetensi' ? ' is-active' : '') + '">' +
            '<a href="' + base + 'index.html#kompetensi">Kompetensi Keahlian</a>' +
            '<ul class="submenu">' +
            '<li><a href="' + base + 'programs/uuw.html">Usaha Perjalanan Wisata</a></li>' +
            '<li><a href="' + base + 'programs/perhotelan.html">Perhotelan</a></li>' +
            '<li><a href="' + base + 'programs/kuliner.html">Kuliner</a></li>' +
            '<li><a href="' + base + 'programs/kecantikan.html">Tata Kecantikan Rambut dan Kulit</a></li>' +
            '<li><a href="' + base + 'programs/busana.html">Tata Busana</a></li>' +
            '<li><a href="' + base + 'programs/spa.html">SPA &amp; Beauty Therapy</a></li>' +
            '</ul>' +
            '</li>' +
            item(base + 'guru-karyawan.html', 'Guru &amp; Karyawan', 'guru') +
            '<li class="dropdown' + (active === 'siswa' ? ' is-active' : '') + '">' +
            '<a href="' + base + 'siswa/prestasi.html">Siswa</a>' +
            '<ul class="submenu">' +
            '<li><a href="' + base + 'siswa/prestasi.html">Prestasi Siswa</a></li>' +
            '<li><a href="' + base + 'siswa/ekstrakurikuler.html">Ekstrakurikuler</a></li>' +
            '</ul>' +
            '</li>' +
            '<li class="dropdown' + (active === 'fitur' || active === 'galeri' ? ' is-active' : '') + '">' +
            '<a href="' + base + 'profil/galeri.html">Fitur</a>' +
            '<ul class="submenu">' +
            '<li><a href="' + base + 'profil/galeri.html#foto">Galeri Foto</a></li>' +
            '<li><a href="' + base + 'profil/galeri.html#video">Video Sekolah</a></li>' +
            '</ul>' +
            '</li>' +
            item(base + 'index.html#berita', 'Berita', 'berita') +
            '<li class="dropdown' + (active === 'lulusan' ? ' is-active' : '') + '">' +
            '<a href="' + base + 'lulusan/bkk.html">Lulusan</a>' +
            '<ul class="submenu">' +
            '<li><a href="' + base + 'lulusan/bkk.html">BKK SMKN 6 Yogyakarta</a></li>' +
            '<li><a href="' + base + 'lulusan/pendataan.html">Pendataan Lulusan</a></li>' +
            '</ul>' +
            '</li>' +
            item(base + 'index.html#mitra', 'Mitra', 'mitra') +
            item(base + 'index.html#kontak', 'Kontak', 'kontak') +
            '</ul>' +
            '</nav>' +
            '</div>' +
            '</header>';
    }

    function footer() {
        return '' +
            '<footer class="footer" id="kontak">' +
            '<div class="footer-content">' +
            '<div class="footer-section">' +
            '<h3>SMKN 6 Yogyakarta</h3>' +
            '<p><strong>Alamat:</strong><br>Jl. Kenari No.4, Semaki, Kec. Umbulharjo<br>Kota Yogyakarta, Daerah Istimewa Yogyakarta 55166</p>' +
            '<p><strong>Kontak:</strong><br>Telepon: <a href="tel:+62274512251">(0274) 512251</a><br>Email: <a href="mailto:smkn6yk@gmail.com">smkn6yk@gmail.com</a></p>' +
            '</div>' +
            '<div class="footer-section">' +
            '<h3>Profil</h3>' +
            '<ul>' +
            '<li><a href="' + base + 'profil/visi-misi.html">Visi &amp; Misi</a></li>' +
            '<li><a href="' + base + 'profil/sejarah.html">Sejarah Sekolah</a></li>' +
            '<li><a href="' + base + 'profil/struktur.html">Struktur Organisasi</a></li>' +
            '<li><a href="' + base + 'profil/prestasi.html">Prestasi Sekolah</a></li>' +
            '<li><a href="' + base + 'profil/galeri.html">Galeri Foto &amp; Video</a></li>' +
            '<li><a href="' + base + 'guru-karyawan.html">Guru &amp; Karyawan</a></li>' +
            '</ul>' +
            '</div>' +
            '<div class="footer-section">' +
            '<h3>Siswa &amp; Lulusan</h3>' +
            '<ul>' +
            '<li><a href="' + base + 'siswa/prestasi.html">Prestasi Siswa</a></li>' +
            '<li><a href="' + base + 'siswa/ekstrakurikuler.html">Ekstrakurikuler</a></li>' +
            '<li><a href="' + base + 'lulusan/bkk.html">BKK SMKN 6 Yogyakarta</a></li>' +
            '<li><a href="' + base + 'lulusan/pendataan.html">Pendataan Lulusan</a></li>' +
            '</ul>' +
            '</div>' +
            '<div class="footer-section">' +
            '<h3>Kompetensi Keahlian</h3>' +
            '<ul>' +
            '<li><a href="' + base + 'programs/uuw.html">Usaha Perjalanan Wisata</a></li>' +
            '<li><a href="' + base + 'programs/perhotelan.html">Perhotelan</a></li>' +
            '<li><a href="' + base + 'programs/kuliner.html">Kuliner</a></li>' +
            '<li><a href="' + base + 'programs/kecantikan.html">Tata Kecantikan</a></li>' +
            '<li><a href="' + base + 'programs/busana.html">Tata Busana</a></li>' +
            '<li><a href="' + base + 'programs/spa.html">SPA &amp; Beauty Therapy</a></li>' +
            '</ul>' +
            '</div>' +
            '<div class="footer-section">' +
            '<h3>Ikuti Kami</h3>' +
            '<div class="footer-social">' +
            '<a href="https://www.facebook.com/" target="_blank" rel="noopener">Facebook</a>' +
            '<a href="https://www.instagram.com/smkn6yogyakarta" target="_blank" rel="noopener">Instagram</a>' +
            '<a href="https://youtube.com/@smkn6yogyakartaofficial" target="_blank" rel="noopener">YouTube</a>' +
            '</div>' +
            '<h3 style="margin-top:20px">Jam Operasional</h3>' +
            '<p>Senin - Jumat: 07:00 - 16:00<br>Sabtu: Tutup<br>Minggu: Tutup</p>' +
            '</div>' +
            '</div>' +
            '<div class="footer-bottom"><p>&copy; 2026 SMK Negeri 6 Yogyakarta. All Rights Reserved.</p></div>' +
            '</footer>';
    }

    // ===== Data Galeri & Video (dari smkn6yk.sch.id) =====
    var U = 'https://smkn6yk.sch.id/wp-content/uploads/';

    var galleryPhotos = [
        { src: U + '2025/12/WhatsApp-Image-2019-05-02-at-08.31.45.jpeg', cap: 'Lingkungan Kampus Hijau SMK Negeri 6 Yogyakarta', cat: 'fasilitas' },
        { src: U + '2025/12/Screenshot-2024-10-22-075132-Copy.png', cap: 'Bapak Mujari, S.Pd, M.Pd — Kepala SMKN 6 Yogyakarta', cat: 'profil' },
        { src: U + '2026/09/IMG_20260908_135417-1024x768.jpg', cap: 'Bimtek Digitalisasi Pembelajaran Implementasi BOSP Kinerja Terbaik DIY 2026', cat: 'kegiatan' },
        { src: U + '2026/07/MAKLUMAT-PELAYANAN-2026-SMKN-6-Yogyakarta_page-0001.jpg', cap: 'Maklumat Pelayanan Publik dan Integritas Sekolah', cat: 'sekolah' },
        { src: U + '2026/05/WhatsApp-Image-2026-05-03-at-08.43.19.jpeg', cap: 'Tes Kemampuan Akademik Daerah TKAD DIY 2026', cat: 'kegiatan' },
        { src: U + '2026/05/Screenshot_2026-05-13-14-36-04-182_com.android.chrome-edit-768x1084.jpg', cap: 'Praktik Pembelajaran Kejuruan & Budaya Kerja Industri', cat: 'kegiatan' },
        { src: U + '2026/07/Screenshot-2026-07-07-210849-768x923.png', cap: 'Majalah Gema Sekolah Widya Pratita Edisi Khusus', cat: 'sekolah' },
        { src: U + '2025/12/Eduma-cover-banner-17.jpg', cap: 'Ekstrakurikuler dan Pengembangan Karakter Unggul Siswa', cat: 'kegiatan' },
        { src: U + '2025/12/Screenshot-2025-11-11-083226-1280x768-1.png', cap: 'Laboratorium Praktik SPA and Beauty Therapy Standard Internasional', cat: 'fasilitas' },
        { src: U + '2026/04/kaprogli-ulw-600x800.webp', cap: 'Kaprogli Usaha Perjalanan Wisata (UPW)', cat: 'kejuruan' },
        { src: U + '2026/04/kaprogli-perhotelan.webp', cap: 'Kaprogli Perhotelan & Hospitality', cat: 'kejuruan' },
        { src: U + '2026/04/kaprogli-kuliner-600x800.webp', cap: 'Kaprogli Kuliner dan Tata Boga', cat: 'kejuruan' },
        { src: U + '2026/04/kaprogli-kecantikan-600x800.webp', cap: 'Kaprogli Tata Kecantikan Rambut dan Kulit', cat: 'kejuruan' },
        { src: U + '2026/04/kaprogli-busana-600x800.webp', cap: 'Kaprogli Tata Busana / Fashion Design', cat: 'kejuruan' },
        { src: U + '2026/01/Picture1.jpg', cap: 'Produk Busana Fashion Show Karya Siswa Tata Busana', cat: 'karya' },
        { src: U + '2026/01/Picture2.jpg', cap: 'Busana Etnik Kontemporer Siswa SMKN 6 Yogyakarta', cat: 'karya' },
        { src: U + '2026/02/Nastar-Potong.jpg', cap: 'Katalog Produk TeFa Bakery: Nastar Potong Premium Edoboga', cat: 'karya' },
        { src: U + '2026/02/Kastangel.jpg', cap: 'Katalog Produk TeFa Bakery: Kastangel Keju Spesial Edoboga', cat: 'karya' }
    ];

    var schoolVideos = [
        { id: 'M5Hzb9NaeaI', title: 'Lomba Niscala Swara Art Festival 2026 - Tari Kreasi Tradisional Siswa', cat: 'prestasi' },
        { id: 'SUgaEyMLmrw', title: 'Simulasi Kesiapsiagaan Bencana Gempa & Evakuasi Mandiri 2026', cat: 'kegiatan' },
        { id: '_DJrP7_rDZk', title: 'Debat Kandidat Calon Ketua OSIS Masa Bakti 2026-2027', cat: 'kegiatan' },
        { id: 'pflsXJgSZqw', title: 'Podcast YES (Young Entrepreneur School) - MPLS Ramah Anak', cat: 'podcast' },
        { id: '3B_osAa3Fas', title: 'Podcast YES - Kunjungan Industri & Benchmarking SMK Yapek Gombong', cat: 'podcast' },
        { id: '-HNXGodlOLg', title: 'Podcast YES - Serba-Serbi Asesmen Sumatif Akhir Semester (ASAS)', cat: 'podcast' }
    ];

    function esc(s) {
        return String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
    }

    function renderGallery(elId, limit, filterCat) {
        var el = document.getElementById(elId);
        if (!el) return;
        var list = galleryPhotos;
        if (filterCat && filterCat !== 'all') {
            list = list.filter(function (p) { return p.cat === filterCat; });
        }
        if (limit) {
            list = list.slice(0, limit);
        }
        el.innerHTML = list.map(function (p, i) {
            return '<a class="gallery-item reveal reveal-zoom" data-delay="' + ((i % 4) + 1) + '"' +
                ' href="' + esc(p.src) + '" data-lightbox="' + esc(p.src) + '" data-caption="' + esc(p.cap) + '" data-cat="' + esc(p.cat || 'foto') + '">' +
                '<img src="' + esc(p.src) + '" alt="' + esc(p.cap) + '" loading="lazy">' +
                '<span class="gallery-item__zoom">+</span>' +
                '<span class="gallery-item__label">' + esc(p.cap) + '</span>' +
                '</a>';
        }).join('');

        if (window.initLightbox) {
            window.initLightbox();
        }
    }

    function renderVideos(elId, limit, filterCat) {
        var el = document.getElementById(elId);
        if (!el) return;
        var list = schoolVideos;
        if (filterCat && filterCat !== 'all') {
            list = list.filter(function (v) { return v.cat === filterCat; });
        }
        if (limit) {
            list = list.slice(0, limit);
        }
        el.innerHTML = list.map(function (v, i) {
            return '<article class="video-card reveal" data-delay="' + ((i % 3) + 1) + '" data-cat="' + esc(v.cat || 'video') + '">' +
                '<div class="video-card__frame">' +
                '<span class="video-badge">' + (v.cat ? v.cat.toUpperCase() : 'VIDEO') + '</span>' +
                '<iframe src="https://www.youtube.com/embed/' + v.id + '" title="' + esc(v.title) + '"' +
                ' loading="lazy" allowfullscreen allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"></iframe>' +
                '</div>' +
                '<div class="video-card__body"><h3>' + esc(v.title) + '</h3>' +
                '<span>SMK Negeri 6 Yogyakarta Official</span></div>' +
                '</article>';
        }).join('');
    }

    window.SMKN6 = {
        topbar: topbar,
        header: header,
        footer: footer,
        galleryPhotos: galleryPhotos,
        schoolVideos: schoolVideos,
        renderGallery: renderGallery,
        renderVideos: renderVideos,
        base: function () { return base; }
    };
})();