/**
 * PMII Rayon Saintek UIN SGD Cabang Kota Bandung
 * Shared interactive behavior for all 5 portal pages.
 */

(function () {
  'use strict';

  /* -------------------------------------------------------------------------
   * 1. Mobile Hamburger Navigation
   * ---------------------------------------------------------------------- */
  function initMobileMenu() {
    const toggleBtn = document.getElementById('mobile-menu-btn');
    const drawer = document.getElementById('mobile-menu');
    const iconEl = document.getElementById('mobile-menu-icon');
    if (!toggleBtn || !drawer) return;

    function setDrawerState(open) {
      toggleBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggleBtn.setAttribute('aria-label', open ? 'Tutup menu navigasi' : 'Buka menu navigasi');
      if (iconEl) iconEl.textContent = open ? 'close' : 'menu';
      if (open) {
        drawer.classList.remove('hidden');
        drawer.classList.add('mobile-drawer-open');
      } else {
        drawer.classList.add('hidden');
        drawer.classList.remove('mobile-drawer-open');
      }
    }

    toggleBtn.addEventListener('click', function () {
      const isOpen = toggleBtn.getAttribute('aria-expanded') === 'true';
      setDrawerState(!isOpen);
    });

    drawer.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        setDrawerState(false);
      });
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && toggleBtn.getAttribute('aria-expanded') === 'true') {
        setDrawerState(false);
        toggleBtn.focus();
      }
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth >= 1024 && toggleBtn.getAttribute('aria-expanded') === 'true') {
        setDrawerState(false);
      }
    });
  }

  /* -------------------------------------------------------------------------
   * 2. Struktur Pengurus: Interactive Period Filter (2025-2026 & 2024-2025)
   * ---------------------------------------------------------------------- */
  const periodData = {
    '2025-2026': {
      ketua: {
        name: 'M. Rizki Maulana',
        dept: 'Teknik Informatika • 2022',
        desc: 'Mengawal arah kebijakan strategis Rayon Saintek, konsolidasi lintas 9 jurusan, serta sinergi gerakan di tingkat Komisariat UIN SGD.'
      },
      sekretaris: {
        name: 'Fajar Nurrahman',
        dept: 'Teknik Elektro • 2022',
        desc: 'Mengelola tata kelola administrasi kesekretariatan, sistem informasi kader berbasis data, dan koordinasi program kerja antar-biro.'
      },
      bendahara: {
        name: 'Siti Aisyah Putri',
        dept: 'Matematika • 2022',
        desc: 'Menjamin transparansi tata kelola keuangan organisasi, penggalangan dana mandiri, dan dukungan logistik kegiatan pengkaderan.'
      },
      biro: {
        kaderisasi: {
          koor: 'Ahmad Baihaqi',
          dept: 'Sistem Informasi',
          members: ['Wildan Pratama (Fisika)', 'Nabila Az-Zahra (Biologi)', 'Raka Aditya (Agroteknologi)']
        },
        riset: {
          koor: 'Ilham Kurniawan',
          dept: 'Teknik Informatika',
          members: ['Hasna Salsabila (Kimia)', 'Bagas Setiawan (Teknik Elektro)', 'Daffa Ramadhan (Ilmu Lingkungan)']
        },
        media: {
          koor: 'Rafi Alamsyah',
          dept: 'Sistem Informasi',
          members: ['Alya Khairunnisa (Matematika)', 'Tegar Firmansyah (Teknik Informatika)', 'Salma Maulida (Biologi)']
        },
        kopri: {
          koor: 'Zahra Rahmawati',
          dept: 'Kimia',
          members: ['Annisa Fitriani (Agroteknologi)', 'Hana Mutmainnah (Fisika)', 'Dewi Kartika (Ilmu Lingkungan)']
        }
      }
    },
    '2024-2025': {
      ketua: {
        name: 'Zulfikar Hidayat',
        dept: 'Teknik Elektro • 2021',
        desc: 'Memimpin penguatan fondasi kaderisasi Saintek, memperluas jejaring riset terapan, dan memantapkan peran Rayon di Komisariat UIN SGD.'
      },
      sekretaris: {
        name: 'Bagus Prakoso',
        dept: 'Sistem Informasi • 2021',
        desc: 'Membangun digitalisasi arsip kesekretariatan, database keanggotaan lintas jurusan, serta sinkronisasi agenda kerja rayon.'
      },
      bendahara: {
        name: 'Nadia Kusuma',
        dept: 'Kimia • 2021',
        desc: 'Menjalankan akuntabilitas pelaporan kas rayon, unit usaha mandiri kader, serta dukungan pembiayaan kegiatan MAPABA dan PKD.'
      },
      biro: {
        kaderisasi: {
          koor: 'Reza Pahlevi',
          dept: 'Teknik Informatika',
          members: ['Farhan Maulana (Matematika)', 'Syifa Nurlaila (Biologi)', 'Yusuf Ibrahim (Agroteknologi)']
        },
        riset: {
          koor: 'Fikri Hakim',
          dept: 'Fisika',
          members: ['Luthfi Rahman (Teknik Elektro)', 'Amalia Putri (Kimia)', 'Rizky Pratama (Ilmu Lingkungan)']
        },
        media: {
          koor: 'Dimas Nugroho',
          dept: 'Teknik Informatika',
          members: ['Tiara Salsabila (Sistem Informasi)', 'Naufal Azizi (Fisika)', 'Kania Larasati (Biologi)']
        },
        kopri: {
          koor: 'Putri Melati',
          dept: 'Matematika',
          members: ['Rina Marlina (Kimia)', 'Shofia Azzahra (Sistem Informasi)', 'Mutiara Dewi (Agroteknologi)']
        }
      }
    }
  };

  function renderMemberList(elId, members) {
    const listEl = document.getElementById(elId);
    if (!listEl) return;
    listEl.innerHTML = '';
    members.forEach(function (member) {
      const li = document.createElement('li');
      li.textContent = '• ' + member;
      listEl.appendChild(li);
    });
  }

  window.selectPeriod = function (period) {
    const data = periodData[period];
    if (!data) return;

    document.querySelectorAll('[data-period-btn]').forEach(function (btn) {
      const isActive = btn.getAttribute('data-period-btn') === period;
      btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
      if (isActive) {
        btn.classList.add('bg-secondary', 'text-on-secondary');
        btn.classList.remove('text-on-primary-container', 'hover:text-on-primary');
      } else {
        btn.classList.remove('bg-secondary', 'text-on-secondary');
        btn.classList.add('text-on-primary-container', 'hover:text-on-primary');
      }
    });

    const indicator = document.getElementById('period-indicator');
    if (indicator) indicator.textContent = 'Masa Khidmat ' + period;

    const mapText = [
      ['leader-ketua-name', data.ketua.name],
      ['leader-ketua-dept', data.ketua.dept],
      ['leader-ketua-desc', data.ketua.desc],
      ['leader-sekretaris-name', data.sekretaris.name],
      ['leader-sekretaris-dept', data.sekretaris.dept],
      ['leader-sekretaris-desc', data.sekretaris.desc],
      ['leader-bendahara-name', data.bendahara.name],
      ['leader-bendahara-dept', data.bendahara.dept],
      ['leader-bendahara-desc', data.bendahara.desc],
      ['biro-kaderisasi-koor', data.biro.kaderisasi.koor],
      ['biro-kaderisasi-dept', data.biro.kaderisasi.dept],
      ['biro-riset-koor', data.biro.riset.koor],
      ['biro-riset-dept', data.biro.riset.dept],
      ['biro-media-koor', data.biro.media.koor],
      ['biro-media-dept', data.biro.media.dept],
      ['biro-kopri-koor', data.biro.kopri.koor],
      ['biro-kopri-dept', data.biro.kopri.dept]
    ];

    mapText.forEach(function (pair) {
      const el = document.getElementById(pair[0]);
      if (el) el.textContent = pair[1];
    });

    renderMemberList('biro-kaderisasi-members', data.biro.kaderisasi.members);
    renderMemberList('biro-riset-members', data.biro.riset.members);
    renderMemberList('biro-media-members', data.biro.media.members);
    renderMemberList('biro-kopri-members', data.biro.kopri.members);
  };

  /* -------------------------------------------------------------------------
   * 3. Pendaftaran MAPABA: Validation & Confirmation
   * ---------------------------------------------------------------------- */
  function setFieldError(inputId, errorId, message) {
    const input = document.getElementById(inputId);
    const errorEl = document.getElementById(errorId);
    if (!input || !errorEl) return;
    if (message) {
      input.classList.add('input-invalid');
      input.setAttribute('aria-invalid', 'true');
      errorEl.textContent = message;
      errorEl.classList.remove('hidden');
    } else {
      input.classList.remove('input-invalid');
      input.removeAttribute('aria-invalid');
      errorEl.textContent = '';
      errorEl.classList.add('hidden');
    }
  }

  function initMapabaForm() {
    const form = document.getElementById('mapaba-registration-form');
    if (!form) return;

    const fields = ['reg-nama', 'reg-nim', 'reg-jurusan', 'reg-angkatan', 'reg-whatsapp', 'reg-alasan'];
    fields.forEach(function (id) {
      const el = document.getElementById(id);
      if (el) {
        el.addEventListener('input', function () {
          setFieldError(id, id + '-error', '');
        });
        el.addEventListener('change', function () {
          setFieldError(id, id + '-error', '');
        });
      }
    });
  }

  window.handleRegistrationSubmit = function (e) {
    e.preventDefault();

    const nama = (document.getElementById('reg-nama')?.value || '').trim();
    const nim = (document.getElementById('reg-nim')?.value || '').trim();
    const jurusan = (document.getElementById('reg-jurusan')?.value || '').trim();
    const angkatan = (document.getElementById('reg-angkatan')?.value || '').trim();
    const whatsappRaw = (document.getElementById('reg-whatsapp')?.value || '').trim();
    const whatsapp = whatsappRaw.replace(/[\s-]/g, '');
    const alasan = (document.getElementById('reg-alasan')?.value || '').trim();

    let isValid = true;
    let firstInvalidId = null;

    function fail(id, msg) {
      setFieldError(id, id + '-error', msg);
      if (!firstInvalidId) firstInvalidId = id;
      isValid = false;
    }

    if (nama.length < 3) {
      fail('reg-nama', 'Nama lengkap minimal 3 karakter.');
    } else {
      setFieldError('reg-nama', 'reg-nama-error', '');
    }

    if (!/^\d{8,12}$/.test(nim)) {
      fail('reg-nim', 'NIM harus berupa 8–12 digit angka (contoh: 1247050042).');
    } else {
      setFieldError('reg-nim', 'reg-nim-error', '');
    }

    if (!jurusan) {
      fail('reg-jurusan', 'Silakan pilih jurusan Anda di Fakultas Saintek.');
    } else {
      setFieldError('reg-jurusan', 'reg-jurusan-error', '');
    }

    if (!angkatan) {
      fail('reg-angkatan', 'Silakan pilih tahun angkatan Anda.');
    } else {
      setFieldError('reg-angkatan', 'reg-angkatan-error', '');
    }

    if (!/^(\+62|62|0)8[1-9][0-9]{7,11}$/.test(whatsapp)) {
      fail('reg-whatsapp', 'Masukkan nomor WhatsApp Indonesia yang valid (contoh: 0812xxxxxxxx).');
    } else {
      setFieldError('reg-whatsapp', 'reg-whatsapp-error', '');
    }

    if (alasan.length < 20) {
      fail('reg-alasan', 'Tuliskan alasan bergabung minimal 20 karakter.');
    } else {
      setFieldError('reg-alasan', 'reg-alasan-error', '');
    }

    const successBox = document.getElementById('mapaba-form-success');
    if (!isValid) {
      if (successBox) successBox.classList.add('hidden');
      const focusTarget = document.getElementById(firstInvalidId);
      if (focusTarget) focusTarget.focus();
      return;
    }

    const regCode = 'MAPABA-' + (angkatan || '2026') + '-' + nim.slice(-4);
    const summaryEl = document.getElementById('mapaba-success-summary');
    if (summaryEl) {
      summaryEl.textContent =
        'Peserta: ' + nama + ' (' + nim + ' • ' + jurusan + ' ' + angkatan + ') — Kode Registrasi: ' + regCode +
        '. Tim Biro Kaderisasi akan menghubungi nomor ' + whatsapp + ' untuk jadwal screening kader.';
    }

    if (successBox) {
      successBox.classList.remove('hidden');
      successBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
    e.target.reset();
  };

  /* -------------------------------------------------------------------------
   * 4. Pustaka & Produk Hukum PMII: Search, Filter & PDF Download
   * ---------------------------------------------------------------------- */
  let activeCategory = 'Semua';

  window.selectCategory = function (category) {
    activeCategory = category;
    document.querySelectorAll('[data-cat-btn]').forEach(function (btn) {
      const isActive = btn.getAttribute('data-cat-btn') === category;
      btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
      if (isActive) {
        btn.className = 'px-4 py-2 rounded-full font-label text-label-md bg-primary text-on-primary transition-colors duration-state-change';
      } else {
        btn.className = 'px-4 py-2 rounded-full font-label text-label-md bg-surface border border-outline-variant text-on-surface hover:border-tertiary hover:text-tertiary transition-colors duration-state-change';
      }
    });
    window.filterResources();
  };

  window.filterResources = function () {
    const searchInput = document.getElementById('pustaka-search');
    const query = (searchInput ? searchInput.value : '').trim().toLowerCase();
    const rows = document.querySelectorAll('#pustaka-table-body tr');
    let visibleCount = 0;

    rows.forEach(function (row) {
      const cat = row.getAttribute('data-category');
      const text = row.textContent.toLowerCase();
      const matchesCat = activeCategory === 'Semua' || cat === activeCategory;
      const matchesQuery = !query || text.includes(query);
      if (matchesCat && matchesQuery) {
        row.classList.remove('hidden');
        visibleCount++;
      } else {
        row.classList.add('hidden');
      }
    });

    const countEl = document.getElementById('pustaka-count');
    if (countEl) {
      countEl.textContent = 'Menampilkan ' + visibleCount + ' dari ' + rows.length + ' dokumen';
    }

    const emptyEl = document.getElementById('pustaka-empty');
    if (emptyEl) {
      if (visibleCount === 0) {
        emptyEl.classList.remove('hidden');
      } else {
        emptyEl.classList.add('hidden');
      }
    }
  };

  window.resetPustakaFilter = function () {
    const searchInput = document.getElementById('pustaka-search');
    if (searchInput) searchInput.value = '';
    window.selectCategory('Semua');
  };

  function buildMinimalPdfBlob(title, subtitle) {
    function pdfEscape(str) {
      return String(str).replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)');
    }
    const streamContent = [
      'BT',
      '/F1 16 Tf',
      '56 750 Td',
      '(PMII RAYON SAINTEK UIN SGD BANDUNG) Tj',
      '/F1 11 Tf',
      '0 -22 Td',
      '(Repositori Pustaka & Produk Hukum Resmi) Tj',
      '0 -32 Td',
      '/F1 14 Tf',
      '(' + pdfEscape(title) + ') Tj',
      '0 -22 Td',
      '/F1 11 Tf',
      '(' + pdfEscape(subtitle || 'Dokumen resmi kaderisasi dan produk hukum PMII.') + ') Tj',
      '0 -30 Td',
      '(Dzikir, Fikir, Amal Sholeh - Komisariat UIN SGD Cabang Kota Bandung) Tj',
      'ET'
    ].join('\n');

    const objects = [
      '1 0 obj << /Type /Catalog /Pages 2 0 R >> endobj\n',
      '2 0 obj << /Type /Pages /Kids [3 0 R] /Count 1 >> endobj\n',
      '3 0 obj << /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >> endobj\n',
      '4 0 obj << /Length ' + streamContent.length + ' >>\nstream\n' + streamContent + '\nendstream\nendobj\n',
      '5 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica >> endobj\n'
    ];

    let body = '%PDF-1.4\n';
    const offsets = [0];
    objects.forEach(function (obj) {
      offsets.push(body.length);
      body += obj;
    });
    const xrefStart = body.length;
    body += 'xref\n0 ' + (objects.length + 1) + '\n0000000000 65535 f \n';
    for (let i = 1; i < offsets.length; i++) {
      body += String(offsets[i]).padStart(10, '0') + ' 00000 n \n';
    }
    body += 'trailer << /Size ' + (objects.length + 1) + ' /Root 1 0 R >>\nstartxref\n' + xrefStart + '\n%%EOF';
    return new Blob([body], { type: 'application/pdf' });
  }

  window.triggerDownload = function (title, filename, subtitle) {
    const notice = document.getElementById('download-notice');
    const noticeText = document.getElementById('download-notice-text');
    if (notice && noticeText) {
      noticeText.textContent = 'Mengunduh dokumen "' + title + '" (PDF)...';
      notice.classList.remove('hidden');
    }

    try {
      const blob = buildMinimalPdfBlob(title, subtitle);
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename || (title.toLowerCase().replace(/[^a-z0-9]+/g, '-') + '.pdf');
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(function () {
        URL.revokeObjectURL(url);
      }, 1500);
    } catch (_err) {
      // Notice banner still informs user if browser blocks programmatic download
    }
  };

  /* -------------------------------------------------------------------------
   * 5. Detail Artikel Warta Saintek: Dynamic Content & Share Link
   * ---------------------------------------------------------------------- */
  const articles = {
    'etika-kecerdasan-buatan': {
      category: 'Opini Kader',
      badgeClass: 'text-tertiary bg-tertiary-container',
      date: '24 Nov 2026',
      readTime: '5 menit baca',
      title: 'Etika Kecerdasan Buatan dalam Perspektif Keadilan Sosial Mahasiswa',
      authorInitials: 'IK',
      authorName: 'Ilham Kurniawan',
      authorRole: 'Biro Intelektual & Riset Saintek • Teknik Informatika',
      image: 'https://lh3.googleusercontent.com/aida/ALJJyrAR_fR5T6Yi3z97R6IoPKrvLkyXpKKe7y3Xk4c1hf3dGFZI9Mzg9cz2id31VcO5f4WKt2GU9zTXVPO4LHrY7lqlbjsB2lWRDgQA0oJs54g39-1tEUfPzFWdf09L-2ytEZPRLaKNGUMBgGCeRoDmIasYaOtaDSAClk1hj6W9uKqBNm4UXxp1uTsfaiTuPsOKYIo-DyKF6n3gigggyOgVhytV-EGhlpAgAbQFZmIIhCjjXj4Wk-Bm71DAUeL2_g',
      imageAlt: 'Diskusi panel dan forum opini kader PMII Rayon Saintek',
      lead: 'Perkembangan kecerdasan buatan (AI) generatif dan sistem pengambilan keputusan otomatis telah mengubah lanskap riset di perguruan tinggi secara drastis. Bagi mahasiswa Fakultas Sains dan Teknologi, teknologi ini bukan sekadar alat bantu komputasi, melainkan arena baru yang menuntut kepekaan etis dan keberpihakan sosial.',
      sub1: 'Bias Algoritma dan Tanggung Jawab Saintis Muda',
      p1: 'Sering kali kita terjebak pada anggapan bahwa kode pemrograman dan model statistik bersifat netral. Padahal, setiap himpunan data latih membawa jejak ketimpangan sosial yang ada di masyarakat. Tanpa audit etis, otomatisasi justru berisiko memperlebar jurang eksklusi digital bagi kelompok rentan.',
      quote: '“Dalam nalar Dzikir, Fikir, dan Amal Sholeh, kecanggihan algoritma harus selalu tunduk pada nilai kemanusiaan dan keadilan sosial.”',
      sub2: 'Agenda Riset Kritis di Rayon Saintek',
      p2: 'Melalui Sekolah Riset & Teknologi di PMII Rayon Saintek UIN Sunan Gunung Djati Bandung, kader dari sembilan jurusan didorong untuk tidak hanya menjadi pengguna pasif teknologi impor, tetapi juga perancang solusi lokal—mulai dari sistem pemantauan lingkungan hingga literasi data publik bagi masyarakat Jawa Barat.'
    },
    'sensor-kualitas-air-iot': {
      category: 'Riset & Tech',
      badgeClass: 'text-tertiary bg-tertiary-container',
      date: '18 Nov 2026',
      readTime: '6 menit baca',
      title: 'Prototipe Sensor Kualitas Air Berbasis IoT Karya Kolaborasi Kader Elektro & Kimia',
      authorInitials: 'BS',
      authorName: 'Bagas Setiawan & Hasna Salsabila',
      authorRole: 'Sekolah Riset & Teknologi • Teknik Elektro & Kimia',
      image: 'https://lh3.googleusercontent.com/aida/ALJJyrDE1fxy1srhmgA0iVrzIE0K_e_fCwdv0VpiHjpohUSmVPL856JIAEZUHn9miFZ1MtCMgEQJG4V-Usg4z3ctlrPpVdnzmJRF_EE7cWVZcaBRUPr4ZGk96ZXbPs0gYk4gBmu1qNAZUl3tMGnL7wPlPO_WcZ4uWlMOlWGB0SInIfo_va628LmfuA-JRK7_jgRzWAwKo2TPgm4UkoZ1lky0cQ761EGsMkAeQy_hjHm0QvlrIdsLC6jgYQrdbBQ',
      imageAlt: 'Mahasiswa Saintek mengembangkan sistem sensor IoT di laboratorium',
      lead: 'Berangkat dari keresahan terhadap pencemaran anak sungai di kawasan Bandung Timur, tim riset lintas jurusan PMII Rayon Saintek merancang node sensor kualitas air berbasis Internet of Things (IoT) berbiaya rendah untuk pemantauan pH, kekeruhan, dan TDS secara real-time.',
      sub1: 'Sinergi Rekayasa Perangkat Keras dan Kalibrasi Kimia',
      p1: 'Proyek ini memadukan keahlian kader Teknik Elektro dalam merancang mikrokontroler hemat daya serta telemetri LoRa, bersama kader Kimia yang melakukan kalibrasi elektroda dan validasi sampel air di laboratorium. Data pengukuran dikirimkan tiap lima belas menit ke dasbor terbuka.',
      quote: '“Sains yang bermakna adalah sains yang turun dari menara gading laboratorium untuk menjawab persoalan nyata warga sekitar kampus.”',
      sub2: 'Uji Lapangan di Hulu DAS Citarum',
      p2: 'Setelah melewati tahap uji coba di tiga titik aliran sungai kawasan Cibiru dan Ujungberung, tim Biro Intelektual & Riset Saintek kini menyiapkan dokumentasi terbuka agar perangkat ini dapat direplikasi oleh komunitas peduli sungai dan karang taruna setempat.'
    },
    'konsolidasi-ekologi-bandung-timur': {
      category: 'Pergerakan',
      badgeClass: 'text-on-secondary-container bg-secondary-container',
      date: '11 Nov 2026',
      readTime: '4 menit baca',
      title: 'Konsolidasi Ekologi Bandung Timur: Saintek Mengawal Literasi Lingkungan Kampus',
      authorInitials: 'DR',
      authorName: 'Daffa Ramadhan',
      authorRole: 'Biro Intelektual & Riset Saintek • Ilmu Lingkungan',
      image: 'https://lh3.googleusercontent.com/aida/ALJJyrBRSs7NUFZUDy2xQ3BkL9dH7Ze-krqlAlRAROKCADUuxv1oXdWzfuxZSi2mnk6zoPEJGdqp7eTAepD1Y7Y4sZFAjA7OAHbW6wUVwM8eVtOUhr9NlLCLIUnbOGXP0VxPOVJUoFkzYSQH7jiEApiFosGEbVor7tRcLgnHawGgNLfMnnvHMmWcbLgTLJeNo6orLosC6b77AWOVdu-5iXIASmbcrSvxkEdBh9rpL9stTEx8eGUJElfKba3RDUY',
      imageAlt: 'Kegiatan pengabdian dan literasi lingkungan kader PMII di Bandung',
      lead: 'Kawasan Bandung Timur menghadapi tekanan ekologis yang semakin kompleks akibat alih fungsi lahan dan peningkatan timbulan sampah domestik. Kader PMII Rayon Saintek menginisiasi forum konsolidasi lintas himpunan untuk merumuskan aksi ekologis berbasis riset.',
      sub1: 'Gerakan Ekoteologi dan Pengelolaan Sampah Terpadu',
      p1: 'Melibatkan kader Biologi, Agroteknologi, dan Ilmu Lingkungan, program ini memetakan titik penumpukan sampah organik di sekitar kawasan Cipadung dan mengembangkan unit biokonversi maggot serta kompos skala komunitas bersama warga.',
      quote: '“Merawat bumi adalah manifestasi amal sholeh dan amanah intelektual mahasiswa Islam di tengah krisis iklim.”',
      sub2: 'Rekomendasi Kebijakan Kampus Hijau',
      p2: 'Selain aksi lapangan, hasil audit jejak sampah dan ruang terbuka hijau akan disusun menjadi naskah kebijakan (policy brief) untuk didialogkan bersama pimpinan fakultas dan Komisariat UIN SGD Bandung.'
    }
  };

  function initArticlePage() {
    const titleEl = document.getElementById('article-title');
    if (!titleEl) return;

    const params = new URLSearchParams(window.location.search);
    const slug = params.get('slug');
    const activeSlug = articles[slug] ? slug : 'etika-kecerdasan-buatan';
    const art = articles[activeSlug];

    document.title = art.title + ' — Warta Saintek PMII';

    const set = function (id, val) {
      const el = document.getElementById(id);
      if (el) el.textContent = val;
    };

    set('article-breadcrumb-cat', art.category);
    set('article-date', art.date);
    set('article-readtime', '• ' + art.readTime);
    set('article-title', art.title);
    set('article-author-initials', art.authorInitials);
    set('article-author-name', art.authorName);
    set('article-author-role', art.authorRole);
    set('article-lead', art.lead);
    set('article-sub1', art.sub1);
    set('article-p1', art.p1);
    set('article-quote', art.quote);
    set('article-sub2', art.sub2);
    set('article-p2', art.p2);

    const catBadge = document.getElementById('article-category');
    if (catBadge) {
      catBadge.textContent = art.category;
      catBadge.className = 'font-label text-label-md px-3 py-1 rounded-full ' + art.badgeClass;
    }

    const heroImg = document.getElementById('article-hero-img');
    if (heroImg) {
      heroImg.src = art.image;
      heroImg.alt = art.imageAlt;
    }

    const relatedContainer = document.getElementById('related-articles-list');
    if (relatedContainer) {
      const otherKeys = Object.keys(articles).filter(function (k) {
        return k !== activeSlug;
      });
      relatedContainer.innerHTML = '';
      otherKeys.forEach(function (key, idx) {
        const item = articles[key];
        const a = document.createElement('a');
        a.href = 'artikel.html?slug=' + encodeURIComponent(key);
        a.className = 'group flex flex-col gap-2' + (idx < otherKeys.length - 1 ? ' pb-4 border-b border-outline-variant/60' : '');
        a.innerHTML =
          '<div class="flex items-center justify-between gap-2">' +
          '<span class="font-label text-label-md px-2.5 py-0.5 rounded-full ' + item.badgeClass + '"></span>' +
          '<span class="font-mono text-mono-sm text-outline tabular-nums"></span>' +
          '</div>' +
          '<h3 class="font-title text-title-md text-on-surface group-hover:text-tertiary transition-colors text-balance"></h3>';
        a.querySelector('span:first-child').textContent = item.category;
        a.querySelector('span:last-child').textContent = item.date;
        a.querySelector('h3').textContent = item.title;
        relatedContainer.appendChild(a);
      });
    }
  }

  window.copyArticleLink = function () {
    const label = document.getElementById('copy-label');
    const url = window.location.href;

    function showCopied() {
      if (!label) return;
      label.textContent = 'Tautan Disalin';
      setTimeout(function () {
        label.textContent = 'Salin Tautan';
      }, 2000);
    }

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(showCopied).catch(showCopied);
    } else {
      const tmp = document.createElement('input');
      tmp.value = url;
      document.body.appendChild(tmp);
      tmp.select();
      try {
        document.execCommand('copy');
      } catch (_err) {
        // Ignore fallback copy restriction
      }
      document.body.removeChild(tmp);
      showCopied();
    }
  };

  /* -------------------------------------------------------------------------
   * Bootstrap on DOMContentLoaded
   * ---------------------------------------------------------------------- */
  document.addEventListener('DOMContentLoaded', function () {
    initMobileMenu();
    initMapabaForm();
    initArticlePage();
    if (document.getElementById('pustaka-table-body')) {
      window.filterResources();
    }
  });
})();
