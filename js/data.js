/* ==========================================================================
   MA'HAD TAHFIZH QURROTA A'YUN BEKASI — CMS-READY BILINGUAL DATA STORE
   --------------------------------------------------------------------------
   Diperbarui dengan data resmi lengkap dari brosur TA 2027–2028, profil
   Pembina & Pengajar, rekening resmi Bank Muamalat, jadwal harian resmi,
   2 foto gedung, 2 foto brosur, dan 16 foto dokumentasi kegiatan asli.
   ========================================================================== */

window.MTQA = window.MTQA || {};

window.MTQA.SITE_META = {
  institutionNameId: "Ma'had Tahfizh Qurrota A'yun Bekasi",
  institutionNameAr: "معهد تحفيظ قرة أعين بيكاسي",
  shortTitleId: "Ma'had Tahfizh",
  shortSubId: "Qurrota A'yun Bekasi",
  shortTitleAr: "معهد تحفيظ",
  shortSubAr: "قرة أعين بيكاسي",
  establishedYear: "2011",
  quota: "26",
  admissionYear: "2027–2028",
  pembinaId: "Ustadz Mahfudz Umri, Lc.",
  pembinaAr: "الأستاذ محفوظ عمري، ليسانس",
  pengajarId: "Para Asatidzah lulusan LIPIA Jakarta dan Ma'had Tahfidz",
  pengajarAr: "نخبة من الأساتذة والمعلمات خريجي معهد العلوم الإسلامية والعربية بجاكرتا (LIPIA) ومعاهد التحفيظ",
  taglineId: "Tumbuh Menjadi Penghafal Al-Qur'an, Berpemahaman Salafus Shalih, Berbahasa Arab, Disiplin dan Mandiri.",
  taglineAr: "ننمو لنكون حافظات للقرآن الكريم، على فهم السلف الصالح، ناطقات باللغة العربية، منضبطات ومستقلات.",
  whatsappDisplay: "0878-8672-7425",
  whatsappInternational: "6287886727425",
  instagramHandle: "@mt_qurrota_ayun_bekasi",
  instagramUrl: "https://www.instagram.com/mt_qurrota_ayun_bekasi/",
  facebookName: "Ma'had Tahfidz Qurrota 'Ayun. Bekasi",
  facebookUrl: "",
  mapsUrl: "https://maps.app.goo.gl/MfrDD4MCzMoeqB3p6?g_st=ac",
  mapsEmbedQuery: "Perumahan+Mutiara+Insani+Blok+H+2-4+Padurenan+Mustika+Jaya+Kota+Bekasi",
  bank: {
    name: "Bank Muamalat",
    accountNumber: "305.0123.055",
    branch: "Cabang Kalimalang, Bekasi",
    branchAr: "فرع كاليمالانغ، بيكاسي",
    holder: "BAROKAH ILMU BEKASI YYS",
    registrationFee: "Rp200.000"
  },
  addressId: "Perumahan Mutiara Insani Blok H 2–4, Jl. Kelapa Dua, RT 06/RW 08, Kelurahan Padurenan, Kecamatan Mustika Jaya, Kota Bekasi.",
  addressAr: "مجمع موتيارا إنساني بلوك H 2–4، شارع كيلابا دوا، RT 06/RW 08، حي بادورينان، منطقة موستيكا جايا، مدينة بيكاسي.",
  shortAddressId: "Padurenan, Mustika Jaya, Kota Bekasi",
  shortAddressAr: "بادورينان، موستيكا جايا، مدينة بيكاسي",
  assets: {
    logoUrl: "images/logo-mahad.png",
    heroBuildingUrl: "images/gedung-mahad-1.jpg",
    profileCampusUrl: "images/gedung-mahad-2.jpg",
    programCircleUrl: "images/fasilitas_update/halaqah_di_musholla_01.jpg",
    tahfizhPhotoUrl: "images/fasilitas_update/halaqah_di_musholla_01.jpg",
    brosur1Url: "images/brosur-pendaftaran-1.jpg",
    brosur2Url: "images/brosur-pendaftaran-2.jpg"
  }
};

/* --------------------------------------------------------------------------
   TRANSLATIONS & STRUCTURED CONTENT (ID & AR)
   -------------------------------------------------------------------------- */
window.MTQA.CONTENT = {
  id: {
    langName: "Bahasa Indonesia",
    dir: "ltr",
    skipToContent: "Lewati ke konten utama",
    badges: {
      confirmed: "Data Terkonfirmasi",
      draft: "Informasi Resmi",
      placeholder: "Menunggu Data Tambahan"
    },
    nav: [
      { id: "home", label: "Beranda", href: "index.html" },
      { id: "profil", label: "Profil", href: "profil.html" },
      {
        id: "pendidikan",
        label: "Pendidikan",
        href: "pendidikan.html",
        children: [
          { label: "Sistem & Masa Pendidikan", href: "pendidikan.html#sistem" },
          { label: "Program Tahfizh & Target 30 Juz", href: "pendidikan.html#tahfizh" },
          { label: "Kurikulum & 14 Mata Pelajaran", href: "pendidikan.html#kurikulum" },
          { label: "Pembinaan Muslimah & Pengabdian", href: "pendidikan.html#muslimah" }
        ]
      },
      { id: "kegiatan", label: "Kegiatan", href: "kegiatan.html" },
      { id: "galeri", label: "Galeri", href: "galeri.html" },
      { id: "berita", label: "Berita", href: "berita.html" },
      { id: "biaya", label: "Biaya Pendidikan", href: "biaya.html" },
      { id: "faq", label: "FAQ", href: "faq.html" },
      { id: "kontak", label: "Kontak", href: "kontak.html" }
    ],
    ctaNav: "Informasi Pendaftaran",
    waFloatLabel: "Hubungi WhatsApp",

    /* HERO SLIDES */
    heroSlides: [
      {
        tag: "Pendaftaran Santriwati Baru TA 2027–2028 • Setingkat SMA • Berdiri Sejak 2011",
        titleBefore: "Tumbuh Menjadi Penghafal Al-Qur'an, ",
        titleAccent: "Berpemahaman Salafus Shalih",
        desc: "Tumbuh Menjadi Penghafal Al-Qur'an, Berpemahaman Salafus Shalih, Berbahasa Arab, Disiplin dan Mandiri. Pendidikan wajib asrama lulusan SMP dengan target hafalan 30 juz minimal dalam 3 tahun.",
        imageSrc: "images/gedung-mahad-1.jpg",
        photoLabel: "Gedung Ma'had Tahfizh Qurrota A'yun Bekasi",
        photoSub: "Perumahan Mutiara Insani Blok H 2–4, Mustika Jaya, Kota Bekasi."
      },
      {
        tag: "Jadwal Pendaftaran: 21 Oktober 2026 – 15 Januari 2027 • Kuota 26 Santriwati",
        titleBefore: "Program Tahfizh Terarah & ",
        titleAccent: "14 Mata Pelajaran Syar'i",
        desc: "Dibina oleh Ustadz Mahfudz Umri, Lc. bersama para Asatidzah lulusan LIPIA Jakarta dan Ma'had Tahfidz melalui 4 sesi halaqah harian dan 14 mata pelajaran ilmu syar'i & bahasa Arab.",
        imageSrc: "images/fasilitas_update/halaqah_di_musholla_01.jpg",
        photoLabel: "Halaqoh Harian Santriwati Ma'had Qurrota A'yun",
        photoSub: "Target menyelesaikan hafalan 30 Juz minimal dalam waktu 3 tahun."
      },
      {
        tag: "Wajib Asrama Khusus Muslimah • Mustika Jaya, Kota Bekasi",
        titleBefore: "Berbahasa Arab, Disiplin, ",
        titleAccent: "dan Mandiri di Asrama",
        desc: "Didukung jadwal kegiatan harian terstruktur pukul 03.30–22.00 WIB, 9 fasilitas resmi, serta kegiatan olahraga pekanan, lomba memasak, MHQ, dan Rihlah Tarbawiyyah.",
        imageSrc: "images/gedung-mahad-2.jpg",
        photoLabel: "Tampak Depan Gedung Pendidikan & Asrama",
        photoSub: "Lingkungan kondusif untuk pembinaan adab, ilmu, dan kemandirian muslimah."
      }
    ],
    heroButtons: {
      primary: "Informasi Pendaftaran",
      secondary: "Kenali Ma'had"
    },

    /* HIGHLIGHTS (Floating Strip) */
    highlights: [
      {
        icon: "bookOpen",
        title: "Target Tahfizh 30 Juz",
        desc: "Target menyelesaikan hafalan 30 juz minimal dalam waktu 3 tahun disertai Syahadah Tahfidz."
      },
      {
        icon: "scroll",
        title: "Pemahaman Salafus Shalih",
        desc: "Dibina oleh Ustadz Mahfudz Umri, Lc. & Asatidzah lulusan LIPIA Jakarta dan Ma'had Tahfidz."
      },
      {
        icon: "languages",
        title: "Pembinaan Bahasa Arab",
        desc: "Membiasakan santriwati berbahasa Arab melalui muhadatsah, nahwu, sharaf, balaghah, dan qiroah."
      },
      {
        icon: "heartHandshake",
        title: "Materi Kewanitaan",
        desc: "Kesehatan, keterampilan kerajinan & memasak, serta pembinaan keluarga dengan tenaga ahli."
      },
      {
        icon: "shieldCheck",
        title: "Disiplin & Mandiri",
        desc: "Sistem wajib asrama setingkat SMA sejak 2011 dengan kuota terbatas 26 santriwati."
      }
    ],

    /* PROFILE BRIEF */
    profileBrief: {
      eyebrow: "Profil Singkat",
      heading: "Ma'had Tahfizh Qurrota A'yun Bekasi",
      taglineLabel: "Tagline Resmi Ma'had",
      tagline: "Tumbuh Menjadi Penghafal Al-Qur'an, Berpemahaman Salafus Shalih, Berbahasa Arab, Disiplin dan Mandiri.",
      lead: "Berdiri sejak tahun 2011 di Kota Bekasi di bawah pembinaan Ustadz Mahfudz Umri, Lc., Ma'had Tahfizh Qurrota A'yun Bekasi menyelenggarakan pendidikan wajib asrama khusus muslimah setingkat SMA bagi lulusan SMP.",
      visionLabel: "Visi Resmi Ma'had",
      vision: "Menjadi lembaga pendidikan Tahfidz Al-Qur'an yang bermanfaat dan membina Muslimah yang berupaya meneladani para Salafus Shalih dalam semua lingkup kehidupan.",
      missions: [
        "Mencetak santriwati penghafal Al-Qur'an.",
        "Menanamkan pemahaman Al-Qur'an dan Hadits sesuai pemahaman para Salafus Shalih.",
        "Membiasakan santriwati berbahasa Arab.",
        "Membiasakan santriwati hidup disiplin dan mandiri serta membekali dengan keterampilan kewanitaan."
      ],
      facts: [
        { value: "Sejak 2011", label: "Tahun Berdiri" },
        { value: "30 Juz / 3 Thn", label: "Target Hafalan Minimal" },
        { value: "26 Santriwati", label: "Kuota Penerimaan" },
        { value: "14 Mapel", label: "Syar'i & Bahasa Arab" }
      ],
      cta: "Selengkapnya Tentang Ma'had",
      photoLabel: "Gedung Ma'had Tahfizh Qurrota A'yun Bekasi",
      photoSub: "Perumahan Mutiara Insani Blok H 2–4, Padurenan, Mustika Jaya, Kota Bekasi."
    },

    /* PROGRAMS */
    programsSection: {
      eyebrow: "Program Pendidikan",
      heading: "Sistem & Program Resmi Ma'had",
      subtitle: "Program pendidikan setingkat SMA bagi lulusan SMP khusus muslimah dengan kuota penerimaan 26 santriwati dan target hafalan 30 juz minimal dalam 3 tahun.",
      cta: "Pelajari Kurikulum & Mata Pelajaran",
      circleTitle: "Pembinaan Terpadu",
      circleSub: "Tahfizh 30 Juz • Ilmu Syar'i • Adab Muslimah",
      circlePhotoLabel: "Halaqoh Harian Santriwati",
      items: [
        {
          icon: "home",
          title: "Pendidikan Wajib Asrama",
          desc: "Diperuntukkan bagi lulusan SMP khusus muslimah (setingkat SMA) dengan kuota 26 santriwati."
        },
        {
          icon: "calendar",
          title: "Masa Pendidikan 3 Tahun",
          desc: "Ditempuh selama 3 tahun dengan jadwal harian 03.30–22.00 WIB dan mendapatkan Ijazah Ma'had."
        },
        {
          icon: "sparkles",
          title: "Syahadah Tahfidz 30 Juz",
          desc: "Target menyelesaikan hafalan 30 juz minimal dalam 3 tahun dan memperoleh Syahadah Tahfidz."
        },
        {
          icon: "award",
          title: "Pengajar Berkompeten",
          desc: "Dibimbing langsung para Asatidzah lulusan LIPIA Jakarta dan Ma'had Tahfidz."
        },
        {
          icon: "users",
          title: "Program Pengabdian 1 Tahun",
          desc: "Kesempatan masa pengabdian selama 1 tahun bagi lulusan terpilih ma'had."
        },
        {
          icon: "graduationCap",
          title: "Fasilitas Kejar Paket C",
          desc: "Ma'had menyediakan fasilitas program Kejar Paket C bagi santriwati yang berminat."
        }
      ]
    },

    /* FACILITIES (ALL 9 CONFIRMED FACILITIES — UPDATED PHOTOS, CLEAN EMPTY FOR MAQSHOF & TEMPAT MAKAN) */
    facilitiesSection: {
      eyebrow: "Fasilitas Ma'had",
      heading: "9 Sarana & Fasilitas Resmi Ma'had",
      subtitle: "Fasilitas lingkungan pendidikan dan asrama yang mendukung kenyamanan belajar, ibadah, tahfizh, dan kemandirian santriwati.",
      ctaShowAll: "Lihat Semua 9 Fasilitas",
      ctaShowLess: "Tampilkan Ringkas",
      cta: "Lihat Profil & Lokasi Ma'had",
      items: [
        {
          icon: "compass",
          tag: "Fasilitas Utama",
          imageSrc: "images/kegiatan/kegiatan-15.jpg",
          title: "Qo'ah Ma'had",
          desc: "Aula dan ruang serbaguna ma'had untuk kegiatan bersama, Musabaqoh Hifdzil Qur'an, pemeriksaan kesehatan, dan acara santriwati."
        },
        {
          icon: "graduationCap",
          tag: "Sarana Belajar",
          imageSrc: "images/fasilitas_update/ruang_kelas_01.jpg",
          title: "3 Ruang Kelas",
          desc: "Tiga ruang kelas khusus untuk kegiatan belajar mengajar 14 mata pelajaran ilmu syar'i dan bahasa Arab."
        },
        {
          icon: "home",
          tag: "Asrama Santriwati",
          imageSrc: "images/fasilitas_update/11_kamar_01.jpg",
          title: "11 Kamar Santriwati & 1 Kamar Musyrifah",
          desc: "Sebelas kamar hunian asrama santriwati dilengkapi 1 kamar musyrifah untuk pendampingan harian yang intensif."
        },
        {
          icon: "bookOpen",
          tag: "Literasi & Referensi",
          imageSrc: "images/fasilitas_update/maktabah_01.jpg",
          title: "Maktabah",
          desc: "Perpustakaan ma'had sebagai sarana membaca, muroja'ah kitab, dan pendalaman ilmu syar'i santriwati."
        },
        {
          icon: "scroll",
          tag: "Sarana Ibadah",
          imageSrc: "images/fasilitas_update/musholla_01.jpg",
          title: "Musholla",
          desc: "Tempat pelaksanaan shalat berjamaah lima waktu, shalat malam, halaqoh tahfizh, dan pembinaan ruhiyah santriwati."
        },
        {
          icon: "shieldCheck",
          tag: "Kemandirian Asrama",
          imageSrc: "images/fasilitas_update/mesin_cuci_01.jpg",
          title: "Mesin Cuci (2 Unit)",
          desc: "Tersedia 2 unit mesin cuci untuk membantu pengelolaan kebersihan pakaian santriwati di asrama."
        },
        {
          icon: "checkCircle",
          tag: "Sanitasi Kamar",
          imageSrc: "images/fasilitas_update/2_kamar_mandi_01.jpg",
          title: "2 Kamar Mandi di Setiap Kamar",
          desc: "Setiap kamar asrama dilengkapi 2 kamar mandi agar aktivitas MCK santriwati lebih nyaman dan tepat waktu."
        },
        {
          icon: "sparkles",
          tag: "Kebutuhan Harian",
          imageSrc: "",
          title: "Maqshof",
          desc: "Kantin / koperasi di lingkungan ma'had yang memudahkan santriwati memenuhi kebutuhan sehari-hari."
        },
        {
          icon: "utensils",
          tag: "Konsumsi Asrama",
          imageSrc: "",
          title: "Tempat Makan",
          desc: "Area makan bersama yang tertib dan bersih untuk menunjang pola makan teratur santriwati."
        }
      ]
    },

    /* ACTIVITIES (ALL 7 ACTIVITIES WITH CORRECTED DRIVE PHOTOS!) */
    activitiesSection: {
      eyebrow: "Kegiatan Santriwati",
      heading: "Aktivitas Harian, Pekanan & Tahunan",
      subtitle: "Dokumentasi nyata rangkaian kegiatan yang membentuk kedisiplinan, kecintaan pada Al-Qur'an, wawasan syar'i, kesehatan, dan keterampilan muslimah.",
      ctaAll: "Lihat Jadwal Harian Lengkap",
      ctaGallery: "Buka Galeri Foto",
      categories: [
        { id: "all", label: "Semua Kegiatan" },
        { id: "harian", label: "Kegiatan Harian" },
        { id: "pekanan", label: "Kegiatan Pekanan" },
        { id: "tahunan", label: "Tahunan / Khusus" },
        { id: "keterampilan", label: "Keterampilan" },
        { id: "olahraga", label: "Olahraga" }
      ],
      items: [
        {
          id: "halaqoh-harian",
          category: "harian",
          categoryLabel: "Kegiatan Harian",
          icon: "bookOpen",
          imageSrc: "images/fasilitas_update/halaqah_di_musholla_01.jpg",
          title: "Halaqoh Harian",
          desc: "Terdiri dari Halaqah Setoran Hafalan Baru, Setoran Muroja'ah, Halaqah Tahsin, dan Halaqah Persiapan Hafalan Baru setiap hari (kecuali Ahad).",
          schedule: "05.00–06.30 • 08.00–09.30 • 18.15–19.00 • 19.30–21.00 WIB"
        },
        {
          id: "kbm",
          category: "harian",
          categoryLabel: "Kegiatan Harian",
          icon: "graduationCap",
          imageSrc: "images/fasilitas_update/kegiatan_belajar_mengajar_01.jpg",
          title: "Kegiatan Belajar Mengajar",
          desc: "Pembelajaran terstruktur 14 mata pelajaran ilmu syar'i, bahasa Arab, tajwid, dan hifdzul mutun pada sesi Kelas Pagi dan Kelas Siang.",
          schedule: "Kelas Pagi 10.00–11.30 • Kelas Siang 13.00–14.00 WIB"
        },
        {
          id: "kajian-pekanan",
          category: "pekanan",
          categoryLabel: "Kegiatan Pekanan",
          icon: "scroll",
          imageSrc: "images/fasilitas_update/kajian_pekanan_01.jpg",
          title: "Kajian Pekanan",
          desc: "Kajian ilmiah rutin pekanan bersama pembina ma'had Ustadz Mahfudz Umri, Lc. untuk memperdalam pemahaman aqidah, fiqh, tauhid, dan akhlak.",
          schedule: "Rutin Pekanan • Dibimbing Al Ustadz Mahfudz Umri, Lc."
        },
        {
          id: "olahraga-pekanan",
          category: "olahraga",
          categoryLabel: "Olahraga",
          icon: "activity",
          imageSrc: "images/kegiatan/kegiatan-01.jpg",
          title: "Olahraga Pekanan",
          desc: "Aktivitas kebugaran jasmani rutin setiap pekan (seperti bulu tangkis & olahraga lapangan) untuk menjaga kesehatan dan semangat santriwati.",
          schedule: "Rutin Pekanan • Lingkungan Ma'had"
        },
        {
          id: "mhq",
          category: "tahunan",
          categoryLabel: "Tahunan / Khusus",
          icon: "award",
          imageSrc: "images/kegiatan/kegiatan-11.jpg",
          title: "Musabaqoh Hifdzil Qur'an",
          desc: "Ajang musabaqoh hafalan Al-Qur'an dan musabaqoh ilmiah untuk memotivasi mutqinnya hafalan, keberanian, dan penguasaan materi santriwati.",
          schedule: "Agenda Khusus • Qo'ah Ma'had"
        },
        {
          id: "lomba-memasak",
          category: "keterampilan",
          categoryLabel: "Keterampilan",
          icon: "utensils",
          imageSrc: "images/kegiatan/kegiatan-03.jpg",
          title: "Lomba Memasak & Kesehatan",
          desc: "Praktik keterampilan kewanitaan (memasak & kerajinan tangan) serta pembinaan kesehatan dengan mendatangkan tenaga ahli di bidangnya.",
          schedule: "Agenda Keterampilan & Pembinaan Muslimah"
        },
        {
          id: "rihlah-tarbawiyyah",
          category: "tahunan",
          categoryLabel: "Tahunan / Khusus",
          icon: "compass",
          imageSrc: "images/kegiatan/kegiatan-08.jpg",
          title: "Rihlah Tarbawiyyah",
          desc: "Kegiatan rihlah edukatif dan perkemahan santriwati (seperti di Gunung Pancar) untuk mempererat ukhuwah serta tadabbur alam.",
          schedule: "Agenda Tahunan / Khusus Santriwati"
        }
      ]
    },

    /* GALLERY (UPDATED REAL OFFICIAL PHOTOS: GEDUNG + FASILITAS + KEGIATAN + BROSUR) */
    gallerySection: {
      eyebrow: "Galeri Dokumentasi",
      heading: "Dokumentasi Asli Gedung, Fasilitas & Kegiatan",
      subtitle: "Kumpulan foto asli gedung, fasilitas, brosur resmi, serta dokumentasi kegiatan santriwati Ma'had Tahfizh Qurrota A'yun Bekasi. Klik foto untuk memperbesar pada Lightbox.",
      notice: "Seluruh foto berikut merupakan dokumentasi resmi Ma'had Tahfizh Qurrota A'yun Bekasi.",
      cta: "Lihat Semua Foto Galeri",
      mediaTabs: {
        all: "Semua (27)",
        photo: "Foto Kegiatan & Fasilitas",
        brosur: "Brosur Resmi"
      },
      items: [
        {
          id: "gal-gedung-1",
          type: "photo",
          category: "harian",
          categoryLabel: "Gedung Ma'had",
          imageSrc: "images/gedung-mahad-1.jpg",
          title: "Gedung Ma'had Tahfizh Qurrota A'yun Bekasi",
          caption: "Tampak eksterior gedung Ma'had Tahfizh Qurrota A'yun Bekasi di Perumahan Mutiara Insani Blok H 2–4, Mustika Jaya, Kota Bekasi."
        },
        {
          id: "gal-gedung-2",
          type: "photo",
          category: "harian",
          categoryLabel: "Gedung Ma'had",
          imageSrc: "images/gedung-mahad-2.jpg",
          title: "Tampak Depan & Akses Masuk Gedung Ma'had",
          caption: "Sisi depan dan pintu masuk gedung pendidikan & asrama Ma'had Tahfizh Qurrota A'yun Bekasi."
        },
        {
          id: "gal-halaqah-musholla",
          type: "photo",
          category: "harian",
          categoryLabel: "Kegiatan Harian",
          imageSrc: "images/fasilitas_update/halaqah_di_musholla_01.jpg",
          title: "Halaqah Harian di Musholla",
          caption: "Santriwati melaksanakan halaqah setoran dan muroja'ah hafalan Al-Qur'an di musholla ma'had."
        },
        {
          id: "gal-kbm",
          type: "photo",
          category: "harian",
          categoryLabel: "Kegiatan Harian",
          imageSrc: "images/fasilitas_update/kegiatan_belajar_mengajar_01.jpg",
          title: "Kegiatan Belajar Mengajar di Kelas",
          caption: "Suasana pembelajaran ilmu syar'i dan bahasa Arab di ruang kelas bersama pengampu."
        },
        {
          id: "gal-keg-14",
          type: "photo",
          category: "harian",
          categoryLabel: "Kegiatan Harian",
          imageSrc: "images/kegiatan/kegiatan-14.jpg",
          title: "Setoran & Muroja'ah Hafalan Al-Qur'an",
          caption: "Sesi setoran hafalan Al-Qur'an harian santriwati bersama pengampu halaqoh."
        },
        {
          id: "gal-kajian-pekanan",
          type: "photo",
          category: "pekanan",
          categoryLabel: "Kegiatan Pekanan",
          imageSrc: "images/fasilitas_update/kajian_pekanan_01.jpg",
          title: "Kajian Pekanan Santriwati",
          caption: "Santriwati menyimak kajian rutin pekanan secara tertib dan khidmat."
        },
        {
          id: "gal-fac-kelas-1",
          type: "photo",
          category: "harian",
          categoryLabel: "Fasilitas",
          imageSrc: "images/fasilitas_update/ruang_kelas_01.jpg",
          title: "Ruang Kelas Santriwati",
          caption: "Salah satu ruang kelas pembelajaran Ma'had Tahfizh Qurrota A'yun Bekasi."
        },
        {
          id: "gal-fac-kelas-2",
          type: "photo",
          category: "harian",
          categoryLabel: "Fasilitas",
          imageSrc: "images/fasilitas_update/ruang_kelas_02.jpg",
          title: "Ruang Belajar & Halaqah",
          caption: "Ruang kelas pendukung kegiatan belajar mengajar dan diskusi santriwati."
        },
        {
          id: "gal-fac-kamar",
          type: "photo",
          category: "harian",
          categoryLabel: "Fasilitas",
          imageSrc: "images/fasilitas_update/11_kamar_01.jpg",
          title: "Kamar Asrama Santriwati",
          caption: "Salah satu dari 11 kamar santriwati di lingkungan asrama Ma'had Tahfizh Qurrota A'yun."
        },
        {
          id: "gal-fac-maktabah",
          type: "photo",
          category: "harian",
          categoryLabel: "Fasilitas",
          imageSrc: "images/fasilitas_update/maktabah_01.jpg",
          title: "Maktabah (Perpustakaan Ma'had)",
          caption: "Koleksi kitab tafsir, hadits, fiqh, dan literatur keislaman di Maktabah ma'had."
        },
        {
          id: "gal-fac-musholla",
          type: "photo",
          category: "harian",
          categoryLabel: "Fasilitas",
          imageSrc: "images/fasilitas_update/musholla_01.jpg",
          title: "Musholla Ma'had",
          caption: "Musholla ma'had sebagai pusat shalat berjamaah dan kegiatan halaqah santriwati."
        },
        {
          id: "gal-fac-mesincuci",
          type: "photo",
          category: "harian",
          categoryLabel: "Fasilitas",
          imageSrc: "images/fasilitas_update/mesin_cuci_01.jpg",
          title: "Fasilitas Mesin Cuci (2 Unit)",
          caption: "Dua unit mesin cuci untuk menunjang kemandirian dan kebersihan santriwati di asrama."
        },
        {
          id: "gal-fac-kamarmandi",
          type: "photo",
          category: "harian",
          categoryLabel: "Fasilitas",
          imageSrc: "images/fasilitas_update/2_kamar_mandi_01.jpg",
          title: "2 Kamar Mandi di Setiap Kamar",
          caption: "Fasilitas 2 kamar mandi yang tersedia pada setiap kamar asrama santriwati."
        },
        {
          id: "gal-fac-qoah",
          type: "photo",
          category: "pekanan",
          categoryLabel: "Fasilitas",
          imageSrc: "images/kegiatan/kegiatan-15.jpg",
          title: "Qo'ah Ma'had",
          caption: "Aula Qo'ah Ma'had untuk kegiatan bersama, perlombaan, dan acara santriwati."
        },
        {
          id: "gal-keg-11",
          type: "photo",
          category: "tahunan",
          categoryLabel: "Tahunan / Khusus",
          imageSrc: "images/kegiatan/kegiatan-11.jpg",
          title: "Final Musabaqoh Hifdzil Qur'an (MHQ)",
          caption: "Babak final Musabaqoh Hifdzil Qur'an santriwati Ma'had Tahfizh Qurrota A'yun Bekasi."
        },
        {
          id: "gal-keg-13",
          type: "photo",
          category: "tahunan",
          categoryLabel: "Tahunan / Khusus",
          imageSrc: "images/kegiatan/kegiatan-13.jpg",
          title: "Musabaqoh Ilmiyyah Santriwati",
          caption: "Kegiatan lomba keilmuan (Al-Musabaqoh Al-Ilmiyyah) di lingkungan ma'had."
        },
        {
          id: "gal-keg-01",
          type: "photo",
          category: "olahraga",
          categoryLabel: "Olahraga",
          imageSrc: "images/kegiatan/kegiatan-01.jpg",
          title: "Olahraga Pekanan Santriwati (Bulu Tangkis)",
          caption: "Aktivitas olahraga rutin pekanan untuk menjaga kesehatan dan kebugaran santriwati."
        },
        {
          id: "gal-keg-16",
          type: "photo",
          category: "olahraga",
          categoryLabel: "Olahraga",
          imageSrc: "images/kegiatan/kegiatan-16.jpg",
          title: "Kebersamaan Olahraga Pekanan",
          caption: "Suasana olahraga lapangan santriwati Ma'had Tahfizh Qurrota A'yun."
        },
        {
          id: "gal-keg-03",
          type: "photo",
          category: "keterampilan",
          categoryLabel: "Keterampilan",
          imageSrc: "images/kegiatan/kegiatan-03.jpg",
          title: "Hasil Lomba Memasak — Kelompok 2",
          caption: "Kreasi kuliner santriwati (Potato Katsu & Ice Campur) pada kegiatan lomba memasak."
        },
        {
          id: "gal-keg-04",
          type: "photo",
          category: "keterampilan",
          categoryLabel: "Keterampilan",
          imageSrc: "images/kegiatan/kegiatan-04.jpg",
          title: "Hasil Lomba Memasak — Kelompok 1",
          caption: "Hidangan kreasi santriwati dalam praktik keterampilan kewanitaan."
        },
        {
          id: "gal-keg-05",
          type: "photo",
          category: "keterampilan",
          categoryLabel: "Keterampilan",
          imageSrc: "images/kegiatan/kegiatan-05.jpg",
          title: "Hasil Lomba Memasak — Kelompok 5",
          caption: "Kreativitas penyajian hidangan (Cream Potato Soup, Kue Lumpur & Es Campur)."
        },
        {
          id: "gal-keg-10",
          type: "photo",
          category: "keterampilan",
          categoryLabel: "Keterampilan",
          imageSrc: "images/kegiatan/kegiatan-10.jpg",
          title: "Pembinaan & Pemeriksaan Kesehatan Santriwati",
          caption: "Kegiatan edukasi dan pemeriksaan kesehatan santriwati dengan mendatangkan tenaga ahli medis."
        },
        {
          id: "gal-keg-06",
          type: "photo",
          category: "tahunan",
          categoryLabel: "Tahunan / Khusus",
          imageSrc: "images/kegiatan/kegiatan-06.jpg",
          title: "Rihlah Tarbawiyyah — Gunung Pancar",
          caption: "Santriwati Kelas 1, 2, dan 3 setibanya di lokasi perkemahan Rihlah Tarbawiyyah Gunung Pancar."
        },
        {
          id: "gal-keg-07",
          type: "photo",
          category: "tahunan",
          categoryLabel: "Tahunan / Khusus",
          imageSrc: "images/kegiatan/kegiatan-07.jpg",
          title: "Dokumentasi Rihlah Tarbawiyyah 2026/2027",
          caption: "Kolase dokumentasi resmi rangkaian kegiatan Rihlah Tarbawiyyah santriwati."
        },
        {
          id: "gal-keg-08",
          type: "photo",
          category: "tahunan",
          categoryLabel: "Tahunan / Khusus",
          imageSrc: "images/kegiatan/kegiatan-08.jpg",
          title: "Malam Kebersamaan Rihlah Tarbawiyyah",
          caption: "Sesi kumpul dan pembinaan malam di area tenda perkemahan Rihlah Tarbawiyyah."
        },
        {
          id: "gal-brosur-1",
          type: "brosur",
          category: "tahunan",
          categoryLabel: "Brosur Resmi",
          imageSrc: "images/brosur-pendaftaran-1.jpg",
          title: "Brosur Pendaftaran Santriwati Baru TA 2027–2028 (Halaman 1)",
          caption: "Brosur resmi Ma'had Tahfizh Qurrota A'yun Bekasi berisi Visi, Misi, Program Pendidikan, 14 Mata Pelajaran, dan Materi Kewanitaan."
        },
        {
          id: "gal-brosur-2",
          type: "brosur",
          category: "tahunan",
          categoryLabel: "Brosur Resmi",
          imageSrc: "images/brosur-pendaftaran-2.jpg",
          title: "Brosur Pendaftaran Santriwati Baru TA 2027–2028 (Halaman 2)",
          caption: "Brosur resmi berisi Syarat Penerimaan, Biaya Pendidikan, Rekening Bank Muamalat, Jadwal Pendaftaran, serta Pembina & Pengajar."
        }
      ]
    },

    /* OFFICIAL NEWS & ANNOUNCEMENTS (NOW PUBLISHED WITH BROCHURE & REAL PHOTOS!) */
    newsSection: {
      eyebrow: "Berita & Pengumuman",
      heading: "Pengumuman & Dokumentasi Resmi Ma'had",
      subtitle: "Informasi resmi penerimaan santriwati baru Tahun Ajaran 2027–2028 lengkap dengan brosur serta dokumentasi kegiatan santriwati.",
      ctaAll: "Buka Halaman Berita",
      readMore: "Baca Selengkapnya",
      backToNews: "Kembali ke Daftar Berita",
      relatedHeading: "Berita & Pengumuman Lainnya",
      searchPlaceholder: "Cari berita atau pengumuman...",
      brochureGalleryHeading: "Brosur Resmi Pendaftaran TA 2027–2028 (Klik untuk Perbesar)",
      categories: [
        { id: "all", label: "Semua Kategori" },
        { id: "pengumuman", label: "Pengumuman" },
        { id: "kegiatan", label: "Kegiatan" },
        { id: "pendidikan", label: "Pendidikan" }
      ],
      articles: [
        {
          slug: "pendaftaran-santriwati-baru-2027-2028",
          category: "pengumuman",
          categoryLabel: "Pengumuman",
          date: "Tahun Ajaran 2027–2028",
          imageSrc: "images/brosur-pendaftaran-1.jpg",
          extraImages: [
            { src: "images/brosur-pendaftaran-1.jpg", label: "Brosur Halaman Depan — Program, Visi Misi & Mata Pelajaran" },
            { src: "images/brosur-pendaftaran-2.jpg", label: "Brosur Halaman Belakang — Syarat, Biaya, Rekening & Jadwal" }
          ],
          title: "Pendaftaran Santriwati Baru Setingkat SMA Tahun Ajaran 2027–2028",
          summary: "Ma'had Tahfizh Qurrota A'yun Bekasi membuka pendaftaran santriwati baru lulusan SMP mulai 21 Oktober 2026 – 15 Januari 2027 (Kuota 26 Santriwati). Lihat brosur resmi, syarat, jadwal tes, dan rekening pendaftaran.",
          paragraphs: [
            "Ma'had Tahfizh Qurrota A'yun Bekasi membuka Pendaftaran Santriwati Baru setingkat SMA untuk Tahun Ajaran 2027–2028 dengan kuota penerimaan 26 santriwati dan sistem pendidikan wajib asrama selama 3 tahun (target hafalan 30 juz minimal dalam 3 tahun).",
            "Jadwal Penerimaan Resmi: Pendaftaran dibuka mulai 21 Oktober 2026 hingga 15 Januari 2027, Tes Seleksi dilaksanakan pada 17 Januari 2027, Pengumuman kelulusan pada 23 Januari 2027, dan pelunasan biaya awal pendidikan sebelum 31 Januari 2027.",
            "Cara Pendaftaran: (1) Ketik DAFTAR kirim ke WhatsApp resmi 0878-8672-7425; (2) Mengisi formulir pendaftaran online melalui link yang dikirimkan; (3) Transfer biaya pendaftaran sebesar Rp200.000,- ke Bank Muamalat No. Rek. 305.0123.055 Cabang Kalimalang, Bekasi a.n. BAROKAH ILMU BEKASI YYS lalu segera konfirmasi ke nomor WhatsApp 0878-8672-7425.",
            "Syarat Penerimaan: Muslimah lulusan SMP, melengkapi berkas (pas foto 4×6 berwarna 6 lembar berjilbab hitam background merah, FC Ijazah SMP, FC KTP orangtua, FC Kartu Keluarga), lulus tes seleksi, wajib didampingi wali santriwati (ayah/paman), membawa surat keterangan sehat bebas TBC, serta mengisi surat pernyataan menaati peraturan ma'had."
          ]
        },
        {
          slug: "dokumentasi-rihlah-tarbawiyyah-2026-2027",
          category: "kegiatan",
          categoryLabel: "Kegiatan",
          date: "Dokumentasi 2026/2027",
          imageSrc: "images/kegiatan/kegiatan-07.jpg",
          extraImages: [
            { src: "images/kegiatan/kegiatan-06.jpg", label: "Santriwati Kelas 1, 2, dan 3 di Gunung Pancar" },
            { src: "images/kegiatan/kegiatan-08.jpg", label: "Sesi Kebersamaan Malam di Area Perkemahan" }
          ],
          title: "Dokumentasi Kegiatan Rihlah Tarbawiyyah Santriwati 2026/2027",
          summary: "Rangkaian kegiatan Rihlah Tarbawiyyah santriwati Kelas 1, 2, dan 3 Ma'had Tahfizh Qurrota A'yun Bekasi di Gunung Pancar untuk mempererat ukhuwah dan tadabbur alam.",
          paragraphs: [
            "Alhamdulillah, seluruh santriwati Kelas 1, Kelas 2, dan Kelas 3 Ma'had Tahfizh Qurrota A'yun Bekasi telah mengikuti agenda Rihlah Tarbawiyyah Tahun Ajaran 2026/2027 di kawasan hutan pinus Gunung Pancar.",
            "Kegiatan ini menjadi sarana penyegaran di luar rutinitas asrama sekaligus memperkuat ukhuwah islamiyah, kemandirian, dan kebersamaan antar santriwati di bawah pendampingan para pengampu."
          ]
        },
        {
          slug: "musabaqoh-hifdzil-quran-dan-pembinaan-muslimah",
          category: "pendidikan",
          categoryLabel: "Pendidikan",
          date: "Dokumentasi Resmi",
          imageSrc: "images/kegiatan/kegiatan-11.jpg",
          extraImages: [
            { src: "images/kegiatan/kegiatan-10.jpg", label: "Pembinaan & Pemeriksaan Kesehatan Santriwati" },
            { src: "images/kegiatan/kegiatan-03.jpg", label: "Karya Santriwati pada Lomba Memasak" }
          ],
          title: "Musabaqoh Hifdzil Qur'an, Lomba Memasak & Pembinaan Kesehatan Santriwati",
          summary: "Pembinaan seimbang antara penguatan hafalan Al-Qur'an melalui MHQ Final, musabaqoh ilmiah, keterampilan memasak, serta pemeriksaan kesehatan bersama tenaga ahli.",
          paragraphs: [
            "Selain kegiatan halaqoh harian dan 14 mata pelajaran syar'i serta bahasa Arab, Ma'had Tahfizh Qurrota A'yun Bekasi rutin menyelenggarakan Musabaqoh Hifdzil Qur'an (MHQ) dan Musabaqoh Ilmiyyah di Qo'ah Ma'had.",
            "Sesuai misi membekali santriwati dengan keterampilan kewanitaan, ma'had juga menyelenggarakan lomba memasak antar kelompok serta pembinaan kesehatan dengan mendatangkan tenaga ahli di bidangnya."
          ]
        }
      ]
    },

    /* CTA BANNER */
    ctaBanner: {
      title: "Pendaftaran Santriwati Baru TA 2027–2028 Telah Dibuka",
      text: "Jadwal pendaftaran 21 Oktober 2026 – 15 Januari 2027 (Tes Seleksi 17 Januari 2027 • Kuota 26 Santriwati). Ketik DAFTAR ke WhatsApp resmi kami untuk mendapatkan link formulir online.",
      note: "Setingkat SMA • Wajib Asrama 3 Tahun • Target 30 Juz",
      btnPrimary: "Lihat Syarat & Cara Daftar",
      btnSecondary: "Ketik DAFTAR via WhatsApp"
    },

    /* FOOTER */
    footer: {
      desc: "Tumbuh Menjadi Penghafal Al-Qur'an, Berpemahaman Salafus Shalih, Berbahasa Arab, Disiplin dan Mandiri. Berdiri sejak 2011 di Kota Bekasi di bawah pembinaan Ustadz Mahfudz Umri, Lc.",
      quickNavTitle: "Navigasi Cepat",
      infoTitle: "Informasi",
      contactTitle: "Kontak & Alamat",
      mapLinkLabel: "Buka Lokasi di Google Maps",
      hoursPlaceholder: "Pendaftaran TA 2027–2028: 21 Okt 2026 – 15 Jan 2027",
      copyright: "Hak Cipta © Ma'had Tahfizh Qurrota A'yun Bekasi (Berdiri 2011). Seluruh hak dilindungi.",
      dataStatusNote: "Website resmi informasi pendidikan dan penerimaan santriwati baru Ma'had Tahfizh Qurrota A'yun Bekasi."
    },

    /* INNER PAGE CONTENT */
    pages: {
      profil: {
        title: "Profil Ma'had",
        subtitle: "Mengenal identitas, Pembina Ma'had & Pengajar, visi, misi, tahun berdiri (2011), serta 9 fasilitas resmi Ma'had Tahfizh Qurrota A'yun Bekasi.",
        identityHeading: "Identitas Lembaga",
        identityRows: [
          { label: "Nama Resmi Lembaga", value: "Ma'had Tahfizh Qurrota A'yun Bekasi", status: "confirmed" },
          { label: "Tahun Berdiri", value: "Tahun 2011", status: "confirmed" },
          { label: "Pembina Ma'had", value: "Ustadz Mahfudz Umri, Lc.", status: "confirmed" },
          { label: "Pengajar Ma'had", value: "Para Asatidzah lulusan LIPIA Jakarta dan Ma'had Tahfidz", status: "confirmed" },
          { label: "Tagline Resmi", value: "Tumbuh Menjadi Penghafal Al-Qur'an, Berpemahaman Salafus Shalih, Berbahasa Arab, Disiplin dan Mandiri.", status: "confirmed" },
          { label: "Sistem, Target & Kuota", value: "Wajib Asrama Setingkat SMA (Lulusan SMP) • Target 30 Juz Minimal 3 Tahun • Kuota 26 Santriwati", status: "confirmed" },
          { label: "Alamat Sekretariat", value: "Perumahan Mutiara Insani Blok H 2–4, Jl. Kelapa Dua, RT 06/RW 08, Kelurahan Padurenan, Kecamatan Mustika Jaya, Kota Bekasi.", status: "confirmed" },
          { label: "Nomor Kontak Resmi", value: "WhatsApp: 0878-8672-7425", status: "confirmed" }
        ],
        visionTitle: "Visi Ma'had",
        missionTitle: "Misi Ma'had",
        leadershipTitle: "Pembina Ma'had & Tenaga Pengajar",
        pembinaRole: "Pembina Ma'had",
        pembinaName: "Ustadz Mahfudz Umri, Lc.",
        pembinaDesc: "Membina kurikulum keilmuan syar'i, manhaj pendidikan ma'had, serta membimbing Kajian Rutin Pekanan di Masjid Riyadhus Shalihin.",
        pengajarRole: "Pengajar Ma'had",
        pengajarName: "Para Asatidzah Lulusan LIPIA Jakarta & Ma'had Tahfidz",
        pengajarDesc: "Tenaga pengajar dan pengampu halaqoh berpengalaman dalam pembinaan Al-Qur'an, bahasa Arab, dan ilmu syar'i sesuai pemahaman Salafus Shalih.",
        facilitiesTitle: "Daftar 9 Fasilitas Resmi Ma'had",
        historyTitle: "Sejarah Ma'had",
        historyPlaceholderTitle: "Berdiri Tahun 2011 • [SEJARAH SINGKAT — Belum Tersedia]",
        historyPlaceholderText: "Ma'had Tahfizh Qurrota A'yun Bekasi berdiri pada tahun 2011 di Kota Bekasi. Narasi sejarah singkat perjalanan ma'had akan dilengkapi apabila naskah resmi telah tersedia."
      },

      pendidikan: {
        title: "Pendidikan & Kurikulum",
        subtitle: "Informasi resmi sistem pendidikan setingkat SMA wajib asrama, target hafalan 30 juz minimal 3 tahun, 14 mata pelajaran, materi kewanitaan, program pengabdian, dan ijazah/syahadah.",
        systemTitle: "Sistem & Masa Pendidikan",
        systemCards: [
          {
            icon: "home",
            title: "Wajib Asrama Setingkat SMA (Lulusan SMP)",
            desc: "Diperuntukkan khusus muslimah lulusan SMP dengan sistem wajib asrama dan kuota penerimaan 26 santriwati agar pembinaan tahfizh dan adab berjalan optimal.",
            status: "confirmed"
          },
          {
            icon: "calendar",
            title: "Masa Pendidikan 3 Tahun & Ijazah Ma'had",
            desc: "Program pendidikan inti ditempuh selama 3 tahun dengan jadwal harian 03.30–22.00 WIB dan lulusan memperoleh Ijazah Ma'had.",
            status: "confirmed"
          },
          {
            icon: "graduationCap",
            title: "Fasilitas Program Kejar Paket C",
            desc: "Ma'had menyediakan fasilitas program kesetaraan Kejar Paket C bagi santriwati yang berminat.",
            status: "confirmed"
          }
        ],
        tahfizhTitle: "Program Tahfizh Al-Qur'an",
        tahfizhDesc: "Program Tahfizh Al-Qur'an dibina setiap hari melalui 4 sesi halaqah (Setoran Hafalan Baru, Setoran Muroja'ah, Halaqah Tahsin, dan Halaqah Persiapan Hafalan Baru) serta dimotivasi lewat Musabaqoh Hifdzil Qur'an.",
        tahfizhTargetLabel: "Target Hafalan Santriwati (Terkonfirmasi)",
        tahfizhTargetDesc: "Menyelesaikan hafalan 30 Juz minimal dalam waktu 3 tahun dan memperoleh Syahadah Tahfidz.",
        curriculumTitle: "Kurikulum & 14 Mata Pelajaran Terkonfirmasi",
        curriculumSubtitle: "Diajarkan oleh para Asatidzah lulusan LIPIA Jakarta dan Ma'had Tahfidz pada sesi Kelas Pagi (10.00–11.30 WIB) dan Kelas Siang (13.00–14.00 WIB).",
        subjectGroups: [
          { id: "all", label: "Semua (14)" },
          { id: "syari", label: "Ilmu Syar'i & Adab" },
          { id: "quran", label: "Al-Qur'an & Mutun" },
          { id: "arab", label: "Bahasa Arab" }
        ],
        subjects: [
          { name: "Aqidah", group: "syari", groupLabel: "Ilmu Syar'i" },
          { name: "Tafsir", group: "quran", groupLabel: "Al-Qur'an" },
          { name: "Hadits", group: "syari", groupLabel: "Ilmu Syar'i" },
          { name: "Fiqh", group: "syari", groupLabel: "Ilmu Syar'i" },
          { name: "Akhlak", group: "syari", groupLabel: "Ilmu Syar'i & Adab" },
          { name: "Tajwid", group: "quran", groupLabel: "Al-Qur'an" },
          { name: "Muhadatsah", group: "arab", groupLabel: "Bahasa Arab" },
          { name: "Nahwu", group: "arab", groupLabel: "Bahasa Arab" },
          { name: "Sharaf", group: "arab", groupLabel: "Bahasa Arab" },
          { name: "Hifdzul Mutun", group: "quran", groupLabel: "Mutun Ilmiah" },
          { name: "Balaghoh", group: "arab", groupLabel: "Bahasa Arab" },
          { name: "Adab", group: "syari", groupLabel: "Ilmu Syar'i & Adab" },
          { name: "Kitabah", group: "arab", groupLabel: "Bahasa Arab" },
          { name: "Qiroah", group: "arab", groupLabel: "Bahasa Arab" }
        ],
        muslimahTitle: "Materi Kewanitaan & Pembinaan Muslimah",
        muslimahSubtitle: "Dilaksanakan secara khusus dengan mendatangkan tenaga ahli di bidangnya untuk membekali santriwati hidup disiplin, sehat, dan mandiri.",
        muslimahItems: [
          {
            icon: "heartHandshake",
            title: "Kesehatan",
            desc: "Edukasi dan pemeriksaan kesehatan muslimah dengan mendatangkan tenaga medis/ahli kesehatan di lingkungan ma'had."
          },
          {
            icon: "utensils",
            title: "Keterampilan (Kerajinan Tangan & Memasak)",
            desc: "Pelatihan keterampilan praktis seperti kerajinan tangan dan memasak, dilengkapi agenda praktik lomba memasak antar kelompok."
          },
          {
            icon: "users",
            title: "Pembinaan Keluarga",
            desc: "Pembekalan wawasan pembinaan keluarga islami sesuai nilai Al-Qur'an dan Sunnah."
          }
        ],
        pengabdianTitle: "Program Pengabdian & Ijazah / Syahadah",
        pengabdianCards: [
          {
            icon: "users",
            title: "Masa Pengabdian 1 Tahun",
            desc: "Kesempatan masa pengabdian selama 1 (satu) tahun diberikan bagi lulusan terpilih Ma'had Tahfizh Qurrota A'yun Bekasi."
          },
          {
            icon: "award",
            title: "Ijazah Ma'had",
            desc: "Diberikan kepada santriwati yang telah menempuh dan menyelesaikan masa pendidikan 3 tahun di ma'had."
          },
          {
            icon: "sparkles",
            title: "Syahadah Tahfidz (30 Juz)",
            desc: "Diberikan khusus kepada santriwati yang berhasil menyelesaikan hafalan Al-Qur'an 30 juz."
          }
        ]
      },

      kegiatan: {
        title: "Kegiatan Santriwati",
        subtitle: "Dokumentasi asli kegiatan santriwati, jadwal harian resmi (03.30–22.00 WIB), serta daftar Kajian Rutin Pekanan Masjid Riyadhus Shalihin.",
        scheduleTitle: "Jadwal Kegiatan Harian Santriwati Ma'had Qurrota A'yun",
        scheduleSubtitle: "Jadwal resmi kesantrian Ma'had Tahfizh Qurrota A'yun Bekasi.",
        scheduleLegend: [
          { type: "tahfizh", label: "Sesi Halaqah & Tahfizh" },
          { type: "kelas", label: "Pelajaran Kelas" },
          { type: "ibadah", label: "Shalat Berjamaah" },
          { type: "asrama", label: "Aktivitas Asrama & Istirahat" }
        ],
        scheduleHeaders: ["Waktu (WIB)", "Kegiatan", "Kategori"],
        scheduleRows: [
          { time: "03.30 - 04.30", activity: "Bangun - Shalat Malam", type: "ibadah", typeLabel: "Ibadah" },
          { time: "04.30 - 05.00", activity: "Shalat Shubuh", type: "ibadah", typeLabel: "Ibadah" },
          { time: "05.00 - 06.30", activity: "Halaqah Setoran Hafalan Baru", type: "tahfizh", typeLabel: "Tahfizh" },
          { time: "06.30 - 08.00", activity: "Sarapan - MCK - Piket Pagi", type: "asrama", typeLabel: "Asrama" },
          { time: "08.00 - 09.30", activity: "Halaqah Setoran Muroja'ah", type: "tahfizh", typeLabel: "Tahfizh" },
          { time: "09.30 - 09.50", activity: "Istirahat - Persiapan Pelajaran Kelas Pagi", type: "asrama", typeLabel: "Istirahat" },
          { time: "10.00 - 11.30", activity: "Pelajaran Kelas Pagi", type: "kelas", typeLabel: "Kelas" },
          { time: "11.30 - 12.00", activity: "Istirahat - Persiapan Shalat Dzuhur", type: "asrama", typeLabel: "Istirahat" },
          { time: "12.00 - 12.30", activity: "Shalat Dzhuhur", type: "ibadah", typeLabel: "Ibadah" },
          { time: "12.30 - 13.00", activity: "Makan Siang", type: "asrama", typeLabel: "Asrama" },
          { time: "13.00 - 14.00", activity: "Pelajaran Kelas Siang", type: "kelas", typeLabel: "Kelas" },
          { time: "14.00 - 15.00", activity: "Istirahat - Tidur Siang", type: "asrama", typeLabel: "Istirahat" },
          { time: "15.00 - 15.30", activity: "Shalat Ashar", type: "ibadah", typeLabel: "Ibadah" },
          { time: "15.30 - 17.00", activity: "MCK - Piket Sore", type: "asrama", typeLabel: "Asrama" },
          { time: "17.00 - 17.45", activity: "Makan Sore - Persiapan Shalat Maghrib", type: "asrama", typeLabel: "Asrama" },
          { time: "17.45 - 18.15", activity: "Shalat Maghrib", type: "ibadah", typeLabel: "Ibadah" },
          { time: "18.15 - 19.00", activity: "Halaqah Tahsin", type: "tahfizh", typeLabel: "Tahfizh" },
          { time: "19.00 - 19.30", activity: "Shalat Isya", type: "ibadah", typeLabel: "Ibadah" },
          { time: "19.30 - 21.00", activity: "Halaqah Persiapan Hafalan Baru", type: "tahfizh", typeLabel: "Tahfizh" },
          { time: "21.00 - 22.00", activity: "Menghafal Mandiri - MCK - Persiapan Tidur Malam", type: "tahfizh", typeLabel: "Mandiri" },
          { time: "22.00 - 03.30", activity: "Tidur Malam", type: "asrama", typeLabel: "Istirahat" }
        ],
        scheduleNotesTitle: "Catatan Resmi Jadwal:",
        scheduleNotes: [
          "Jadwal berlaku untuk semua hari, kecuali hari Ahad.",
          "Hari libur dimulai dari hari Sabtu Ashar sampai Ahad Sore."
        ],
        scheduleQuoteAr: "قال الوزير يحيى بن هبيرة البغدادي : \" الوقت أنفس ما عنيت بحفظه ، وأراه أسهل ما عليك يضيع \"",
        scheduleQuoteTrans: "Al-Wazir Yahya bin Hubairah Al-Baghdadi berkata: “Waktu adalah hal paling berharga yang engkau jaga, namun aku melihatnya sebagai hal yang paling mudah disia-siakan.”",
        kajianTitle: "Kajian Rutin Pekanan Masjid Riyadhus Shalihin",
        kajianSubtitle: "Semua kajian rutin dibimbing langsung oleh Al Ustadz Mahfudz Umri, Lc.",
        kajianList: [
          { title: "Kajian Ensiklopedia Larangan", badge: "Live RODJA TV" },
          { title: "Kajian Ad Daa' wad Dawaa' karya Al Imam Ibnul Qayyim", badge: "Live RODJA TV" },
          { title: "Kajian Kitab Prinsip Dasar Islam karya Al Ustadz Yazid Jawas rahimahullaah", badge: "Live RODJA TV" },
          { title: "Kajian Fiqh Bulughul Maram", badge: "Kajian Rutin" },
          { title: "Kajian Tauhid Al Qoulul Mufid", badge: "Kajian Rutin" },
          { title: "Kajian Tauhid Muyassar", badge: "Kajian Rutin" },
          { title: "Kajian Kitab Syarah Rukun Iman karya Al Ustadz Yazid Jawas rahimahullaah", badge: "Kajian Rutin" }
        ]
      },

      galeri: {
        title: "Galeri Foto & Brosur Resmi",
        subtitle: "Dokumentasi asli gedung, kegiatan harian, pekanan, lomba memasak, kesehatan, MHQ, Rihlah Tarbawiyyah, dan brosur resmi Ma'had Tahfizh Qurrota A'yun Bekasi."
      },

      berita: {
        title: "Berita & Pengumuman",
        subtitle: "Pengumuman resmi penerimaan santriwati baru TA 2027–2028 beserta brosur dan dokumentasi kegiatan ma'had."
      },

      beritaDetail: {
        title: "Detail Berita & Pengumuman",
        subtitle: "Informasi resmi Ma'had Tahfizh Qurrota A'yun Bekasi."
      },

      biaya: {
        title: "Biaya Pendidikan",
        subtitle: "Rincian resmi biaya pendidikan, biaya pendaftaran, dan rekening transfer Bank Muamalat Ma'had Tahfizh Qurrota A'yun Bekasi.",
        confirmedBannerTitle: "RINCIAN BIAYA PENDIDIKAN & REKENING RESMI TERKONFIRMASI",
        confirmedBannerText: "Rincian biaya pendidikan, biaya pendaftaran Rp200.000, serta rekening transfer Bank Muamalat di bawah ini bersumber langsung dari brosur resmi Penerimaan Santriwati Baru Tahun Ajaran 2027–2028.",
        tableHeading: "Rincian Komponen Biaya Pendidikan",
        colComponent: "Uraian",
        colNote: "Keterangan",
        colAmount: "Jumlah",
        rows: [
          { component: "Uang Pangkal", note: "Pembayaran awal masuk ma'had", amount: "Rp5.000.000" },
          { component: "Seragam (2 stel)", note: "Dua stel seragam resmi santriwati", amount: "Rp800.000" },
          { component: "Uang Kitab (1 tahun)", note: "Kebutuhan kitab & buku pelajaran selama 1 tahun", amount: "Rp1.200.000" },
          { component: "Kesantrian (1 tahun)", note: "Kegiatan & pembinaan kesantrian selama 1 tahun", amount: "Rp1.000.000" },
          { component: "Syahriyah (SPP)", note: "Iuran bulanan pendidikan & asrama", amount: "Rp850.000" }
        ],
        totalLabel: "Jumlah Total",
        totalAmount: "Rp8.850.000",
        paymentInfoTitle: "Biaya Pendaftaran, Rekening Transfer & Batas Pelunasan",
        paymentInfoItems: [
          {
            title: "Rekening Resmi Transfer",
            badge: "Data Terkonfirmasi",
            badgeType: "confirmed",
            desc: "Bank Muamalat No. Rekening 305.0123.055 — Cabang Kalimalang, Bekasi — a.n. BAROKAH ILMU BEKASI YYS."
          },
          {
            title: "Biaya Pendaftaran (Rp200.000)",
            badge: "Data Terkonfirmasi",
            badgeType: "confirmed",
            desc: "Bagi yang sudah transfer biaya pendaftaran Rp200.000,-, segera kirimkan bukti transfer untuk konfirmasi ke WhatsApp resmi 0878-8672-7425."
          },
          {
            title: "Batas Pelunasan Biaya Awal",
            badge: "Sebelum 31 Januari 2027",
            badgeType: "confirmed",
            desc: "Santriwati yang dinyatakan lulus tes seleksi wajib melunasi biaya awal pendidikan sebelum tanggal 31 Januari 2027. Jika tidak dapat melunasi pada waktu yang ditentukan maka dianggap mengundurkan diri."
          }
        ],
        waConfirmTitle: "Konfirmasi Transfer & Info Pembayaran via WhatsApp",
        waConfirmDesc: "Kirim bukti transfer biaya pendaftaran Rp200.000,- atau tanyakan informasi pembayaran langsung ke admin resmi Ma'had Tahfizh Qurrota A'yun Bekasi.",
        waConfirmBtn: "Konfirmasi via WhatsApp"
      },

      faq: {
        title: "Pertanyaan yang Sering Diajukan (FAQ)",
        subtitle: "Jawaban lengkap berdasarkan brosur resmi TA 2027–2028 dan data terkonfirmasi Ma'had Tahfizh Qurrota A'yun Bekasi.",
        searchPlaceholder: "Cari pertanyaan (misal: pendaftaran, syarat, rekening, biaya, jadwal)...",
        allTopics: "Semua Topik",
        notFound: "Pertanyaan tidak ditemukan. Silakan hubungi admin resmi ma'had melalui WhatsApp.",
        items: [
          {
            topic: "Pendaftaran",
            status: "confirmed",
            q: "Kapan jadwal pendaftaran TA 2027–2028 dan bagaimana cara mendaftarnya?",
            a: "Pendaftaran santriwati baru TA 2027–2028 dibuka mulai 21 Oktober 2026 hingga 15 Januari 2027 (Kuota 26 santriwati). Tes Seleksi dilaksanakan 17 Januari 2027 dan Pengumuman 23 Januari 2027. Cara mendaftar: ketik DAFTAR kirim ke WhatsApp 0878-8672-7425, lalu isi formulir online melalui link yang dikirimkan dan transfer biaya pendaftaran Rp200.000,- ke Bank Muamalat 305.0123.055 a.n. BAROKAH ILMU BEKASI YYS."
          },
          {
            topic: "Persyaratan",
            status: "confirmed",
            q: "Apa saja syarat dan berkas penerimaan santriwati baru?",
            a: "Muslimah lulusan SMP, mengisi formulir pendaftaran online, melengkapi berkas (pas photo 4×6 berwarna 6 lembar jilbab hitam & background merah, FC Ijazah SMP, FC KTP orangtua, FC Kartu Keluarga), lulus tes seleksi, wajib didampingi wali santriwati (ayah/paman), membawa surat keterangan sehat bebas dari TBC, mengisi surat pernyataan menaati peraturan ma'had, serta melunasi biaya awal sebelum 31 Januari 2027."
          },
          {
            topic: "Sistem Pendidikan",
            status: "confirmed",
            q: "Siapa Pembina & Pengajar Ma'had serta bagaimana jadwal hariannya?",
            a: "Ma'had berdiri sejak 2011 di bawah pembinaan Ustadz Mahfudz Umri, Lc. dengan pengajar para Asatidzah lulusan LIPIA Jakarta dan Ma'had Tahfidz. Jadwal harian berjalan terstruktur pukul 03.30–22.00 WIB setiap hari kecuali Ahad (libur dimulai Sabtu Ashar sampai Ahad Sore)."
          },
          {
            topic: "Asrama & Fasilitas",
            status: "confirmed",
            q: "Apakah santriwati wajib tinggal di asrama dan apa saja fasilitasnya?",
            a: "Ya, wajib asrama bagi lulusan SMP (setingkat SMA). Ma'had dilengkapi 9 fasilitas resmi: Qo'ah Ma'had, 3 ruang kelas, 11 kamar santriwati & 1 kamar musyrifah, Maktabah, Maqshof, Musholla, tempat makan, 2 unit mesin cuci, serta 2 kamar mandi di setiap kamar."
          },
          {
            topic: "Masa Pendidikan",
            status: "confirmed",
            q: "Berapa lama masa pendidikan dan apakah ada fasilitas Kejar Paket C?",
            a: "Masa pendidikan ditempuh selama 3 tahun dan mendapatkan Ijazah Ma'had. Tersedia fasilitas program Kejar Paket C bagi santriwati yang berminat, serta masa pengabdian selama 1 tahun bagi lulusan terpilih."
          },
          {
            topic: "Program Tahfizh",
            status: "confirmed",
            q: "Apa target hafalan santriwati dan bagaimana program tahfizhnya?",
            a: "Target hafalan santriwati adalah menyelesaikan hafalan 30 Juz minimal dalam waktu 3 tahun melalui 4 sesi halaqah harian. Santriwati yang menyelesaikan hafalan 30 juz mendapatkan Syahadah Tahfidz."
          },
          {
            topic: "Mata Pelajaran",
            status: "confirmed",
            q: "Apa saja 14 mata pelajaran dan materi kewanitaan yang diajarkan?",
            a: "14 mata pelajaran: Aqidah, Tafsir, Hadits, Fiqh, Akhlak, Tajwid, Muhadatsah, Nahwu, Sharaf, Hifdzul Mutun, Balaghoh, Adab, Kitabah, dan Qiroah. Materi kewanitaan meliputi Kesehatan, Keterampilan (kerajinan tangan & memasak), serta Pembinaan keluarga dengan mendatangkan tenaga ahli di bidangnya."
          },
          {
            topic: "Biaya & Rekening",
            status: "confirmed",
            q: "Berapa rincian biaya pendidikan dan ke mana transfer pembayarannya?",
            a: "Biaya pendaftaran Rp200.000,-. Rincian biaya pendidikan: Uang Pangkal Rp5.000.000, Seragam (2 stel) Rp800.000, Uang Kitab (1 tahun) Rp1.200.000, Kesantrian (1 tahun) Rp1.000.000, dan Syahriyah/SPP Rp850.000 (Jumlah Total Rp8.850.000). Transfer resmi ke Bank Muamalat No. Rek. 305.0123.055 Cabang Kalimalang, Bekasi a.n. BAROKAH ILMU BEKASI YYS, lalu konfirmasi ke WhatsApp 0878-8672-7425."
          },
          {
            topic: "Kontak",
            status: "confirmed",
            q: "Di mana alamat sekretariat dan bagaimana menghubungi admin ma'had?",
            a: "Sekretariat: Perumahan Mutiara Insani Blok H 2–4, Jl. Kelapa Dua, RT 06/RW 08, Kelurahan Padurenan, Kecamatan Mustika Jaya, Kota Bekasi. WhatsApp resmi: 0878-8672-7425, Instagram: @mt_qurrota_ayun_bekasi, Facebook: Ma'had Tahfidz Qurrota 'Ayun. Bekasi."
          }
        ]
      },

      kontak: {
        title: "Hubungi Kami",
        subtitle: "Alamat sekretariat, nomor WhatsApp resmi, tautan Google Maps resmi, media sosial, serta formulir pesan Ma'had Tahfizh Qurrota A'yun Bekasi.",
        infoHeading: "Informasi Kontak & Sekretariat",
        addressLabel: "Sekretariat Ma'had",
        waLabel: "WhatsApp Resmi",
        igLabel: "Instagram Resmi",
        fbLabel: "Facebook Resmi",
        fbNote: "Cari nama halaman resmi di Facebook.",
        emailLabel: "Rekening Transfer Resmi",
        emailPlaceholder: "Bank Muamalat 305.0123.055 (Cab. Kalimalang, Bekasi) a.n. BAROKAH ILMU BEKASI YYS",
        mapTitle: "Peta Lokasi Resmi Ma'had",
        mapBtnLabel: "Buka Lokasi di Google Maps",
        mapSubtext: "Klik tombol untuk membuka titik lokasi resmi Ma'had Tahfizh Qurrota A'yun Bekasi di Google Maps.",
        formTitle: "Kirim Pesan / Pertanyaan",
        formDesc: "Isi formulir di bawah ini untuk mengirim pesan terstruktur langsung ke WhatsApp resmi admin Ma'had Tahfizh Qurrota A'yun Bekasi.",
        fieldName: "Nama Lengkap (Orang Tua / Wali / Calon Santriwati)",
        fieldPhone: "Nomor WhatsApp Aktif",
        fieldTopic: "Topik Pertanyaan",
        fieldTopics: [
          "Pendaftaran Santriwati Baru TA 2027–2028",
          "Konfirmasi Transfer Biaya Pendaftaran Rp200.000",
          "Kurikulum, Target Tahfizh 30 Juz & Jadwal Harian",
          "Kunjungan Lokasi / Lainnya"
        ],
        fieldMessage: "Pesan atau Pertanyaan Anda",
        submitBtn: "Kirim Pesan via WhatsApp",
        formSuccess: "Pesan siap dikirim! Jendela WhatsApp resmi ma'had sedang dibuka."
      },

      pendaftaran: {
        title: "Pendaftaran Santriwati Baru TA 2027–2028",
        subtitle: "Pendidikan Wajib Asrama Setingkat SMA (Lulusan SMP) • Kuota 26 Santriwati • Ma'had Tahfizh Qurrota A'yun Bekasi.",
        statusBannerTitle: "PENDAFTARAN SANTRIWATI BARU TAHUN AJARAN 2027–2028 (SETINGKAT SMA)",
        statusBannerText: "Pendaftaran dibuka mulai 21 Oktober 2026 hingga 15 Januari 2027. Kuota penerimaan terbatas 26 santriwati. Ketik DAFTAR kirim ke WhatsApp 0878-8672-7425 untuk mendapatkan tautan formulir pendaftaran online.",
        timelineTitle: "Jadwal Resmi Penerimaan TA 2027–2028",
        timeline: [
          { label: "Jadwal Pendaftaran", value: "21 Oktober 2026 – 15 Januari 2027", icon: "calendar" },
          { label: "Tes Seleksi", value: "17 Januari 2027", icon: "bookOpen" },
          { label: "Pengumuman Kelulusan", value: "23 Januari 2027", icon: "award" },
          { label: "Pelunasan Biaya Awal", value: "Sebelum 31 Januari 2027", icon: "checkCircle" }
        ],
        stepsTitle: "Cara Pendaftaran & Pembayaran Via Transfer",
        steps: [
          "Ketik DAFTAR kirim ke nomor WhatsApp resmi: 0878-8672-7425.",
          "Mengisi formulir pendaftaran online melalui link yang akan dikirimkan oleh nomor WhatsApp tersebut.",
          "Transfer biaya pendaftaran sebesar Rp200.000,- ke Bank Muamalat No. Rek. 305.0123.055 Cabang Kalimalang, Bekasi a.n. BAROKAH ILMU BEKASI YYS.",
          "Bagi yang sudah transfer biaya pendaftaran Rp200.000,-, segera lakukan konfirmasi bukti transfer ke nomor WhatsApp 0878-8672-7425."
        ],
        requirementsTitle: "Syarat Penerimaan Resmi",
        requirements: [
          "Muslimah.",
          "Mengisi formulir pendaftaran online.",
          "Melengkapi berkas: (a) Pas photo 4 × 6 berwarna 6 lembar menggunakan jilbab hitam & background merah; (b) FC Ijazah SMP; (c) FC KTP orangtua; (d) FC Kartu Keluarga.",
          "Lulus tes seleksi.",
          "Wajib didampingi walisantriwati (ayah / paman).",
          "Membawa surat keterangan sehat bebas dari TBC.",
          "Mengisi surat pernyataan kesanggupan menta'ati peraturan dan kebijakan ma'had.",
          "Melunasi biaya awal pendidikan sebelum tanggal 31 Januari 2027."
        ],
        requirementsNote: "Catatan Penting: Jika tidak dapat melunasi pada waktu yang ditentukan maka kami anggap mengundurkan diri.",
        brochureTitle: "Brosur Resmi Pendaftaran TA 2027–2028",
        brochureSubtitle: "Klik gambar brosur di bawah ini untuk melihat tampilan penuh lebih jelas.",
        quickFormTitle: "Kirim Pesan DAFTAR / Tanya Panitia via WhatsApp",
        quickFormDesc: "Atau klik langsung tombol cepat di bawah untuk mengirim pesan 'DAFTAR' ke WhatsApp resmi 0878-8672-7425.",
        btnDaftarWa: "Ketik DAFTAR ke WhatsApp Sekarang",
        btnCheckFee: "Lihat Rincian Biaya Pendidikan",
        btnReadFaq: "Baca FAQ Lengkap"
      }
    }
  },

  /* ========================================================================
     ARABIC CONTENT (العربية — Natural Islamic Education Arabic, Full RTL)
     ======================================================================== */
  ar: {
    langName: "العربية",
    dir: "rtl",
    skipToContent: "الانتقال إلى المحتوى الرئيسي",
    badges: {
      confirmed: "بيانات مؤكدة",
      draft: "إعلان رسمي",
      placeholder: "بانتظار بيانات إضافية"
    },
    nav: [
      { id: "home", label: "الرئيسية", href: "index.html" },
      { id: "profil", label: "نبذة عن المعهد", href: "profil.html" },
      {
        id: "pendidikan",
        label: "البرامج التعليمية",
        href: "pendidikan.html",
        children: [
          { label: "النظام التعليمي ومدة الدراسة", href: "pendidikan.html#sistem" },
          { label: "برنامج التحفيظ وهدف 30 جزءاً", href: "pendidikan.html#tahfizh" },
          { label: "المنهج والمواد الدراسية (14 مادة)", href: "pendidikan.html#kurikulum" },
          { label: "تربية المسلمة وبرنامج الخدمة", href: "pendidikan.html#muslimah" }
        ]
      },
      { id: "kegiatan", label: "الأنشطة", href: "kegiatan.html" },
      { id: "galeri", label: "معرض الصور", href: "galeri.html" },
      { id: "berita", label: "الأخبار", href: "berita.html" },
      { id: "biaya", label: "الرسوم الدراسية", href: "biaya.html" },
      { id: "faq", label: "الأسئلة الشائعة", href: "faq.html" },
      { id: "kontak", label: "اتصل بنا", href: "kontak.html" }
    ],
    ctaNav: "معلومات التسجيل",
    waFloatLabel: "تواصل عبر واتساب",

    heroSlides: [
      {
        tag: "تسجيل الطالبات الجديدات 2027–2028 • المرحلة الثانوية • تأسس عام 2011م",
        titleBefore: "ننمو لنكون حافظات للقرآن الكريم، ",
        titleAccent: "على فهم السلف الصالح",
        desc: "ننمو لنكون حافظات للقرآن الكريم، على فهم السلف الصالح، ناطقات باللغة العربية، منضبطات ومستقلات. تعليم داخلي إلزامي لخريجات المتوسطة بهدف إتمام حفظ 30 جزءاً في 3 سنوات على الأقل.",
        imageSrc: "images/gedung-mahad-1.jpg",
        photoLabel: "مبنى معهد تحفيظ قرة أعين بيكاسي",
        photoSub: "مجمع موتيارا إنساني بلوك H 2–4، موستيكا جايا، مدينة بيكاسي."
      },
      {
        tag: "فترة التسجيل: 21 أكتوبر 2026 – 15 يناير 2027 • السعة 26 طالبة",
        titleBefore: "برنامج تحفيظ منهجي و",
        titleAccent: "14 مادة في العلوم الشرعية والعربية",
        desc: "بإشراف الأستاذ محفوظ عمري، ليسانس، ونخبة من الأساتذة خريجي معهد العلوم الإسلامية والعربية بجاكرتا (LIPIA) ومعاهد التحفيظ عبر 4 حلقات يومية و14 مادة شرعية ولغوية.",
        imageSrc: "images/fasilitas_update/halaqah_di_musholla_01.jpg",
        photoLabel: "حلقات التحفيظ اليومية في المعهد",
        photoSub: "هدف إتمام حفظ 30 جزءاً في مدة لا تقل عن 3 سنوات."
      },
      {
        tag: "سكن داخلي إلزامي للطالبات • موستيكا جايا، مدينة بيكاسي",
        titleBefore: "لغة عربية، انضباط، ",
        titleAccent: "واستقلالية في بيئة تربوية",
        desc: "جدول يومي منظم من 03:30 فجراً حتى 22:00 ليلاً، و9 مرافق رسمية، مع أنشطة الرياضة الأسبوعية ومسابقة الطبخ ومسابقة حفظ القرآن والرحلة التربوية.",
        imageSrc: "images/gedung-mahad-2.jpg",
        photoLabel: "الواجهة الأمامية لمبنى المعهد والسكن",
        photoSub: "بيئة تربوية مهيأة لبناء الأدب والعلم والاستقلالية للمسلمة."
      }
    ],
    heroButtons: {
      primary: "معلومات التسجيل",
      secondary: "تعرّف على المعهد"
    },

    highlights: [
      {
        icon: "bookOpen",
        title: "هدف حفظ 30 جزءاً",
        desc: "إتمام حفظ 30 جزءاً في مدة لا تقل عن 3 سنوات مع شهادة التحفيظ المعتمدة."
      },
      {
        icon: "scroll",
        title: "إشراف وكادر مؤهل",
        desc: "بإشراف الأستاذ محفوظ عمري، ليسانس، ومعلمين خريجي LIPIA جاكرتا ومعاهد التحفيظ."
      },
      {
        icon: "languages",
        title: "تنمية اللغة العربية",
        desc: "تعويد الطالبات على التحدث باللغة العربية عبر المحادثة والنحو والصرف والبلاغة والقراءة."
      },
      {
        icon: "heartHandshake",
        title: "المهارات النسائية",
        desc: "الصحة، والأشغال اليدوية والطبخ، والتربية الأسرية باستقطاب مختصين في كل مجال."
      },
      {
        icon: "shieldCheck",
        title: "انضباط واستقلالية",
        desc: "سكن داخلي إلزامي بمستوى الثانوية منذ 2011م بسعة محدودة 26 طالبة."
      }
    ],

    profileBrief: {
      eyebrow: "نبذة تعريفية",
      heading: "معهد تحفيظ قرة أعين بيكاسي",
      taglineLabel: "الشعار الرسمي للمعهد",
      tagline: "ننمو لنكون حافظات للقرآن الكريم، على فهم السلف الصالح، ناطقات باللغة العربية، منضبطات ومستقلات.",
      lead: "تأسس معهد تحفيظ قرة أعين بيكاسي عام 2011م في مدينة بيكاسي بإشراف الأستاذ محفوظ عمري، ليسانس، لتقديم تعليم داخلي إلزامي بمستوى المرحلة الثانوية لخريجات المرحلة المتوسطة.",
      visionLabel: "الرؤية الرسمية للمعهد",
      vision: "أن يصبح مؤسسة تعليمية نافعة لتحفيظ القرآن الكريم، وتربية المسلمات اللاتي يسعين للاقتداء بالسلف الصالح في جميع مجالات الحياة.",
      missions: [
        "إعداد طالبات حافظات لكتاب الله الكريم.",
        "غرس فهم القرآن الكريم والحديث النبوي وفق فهم السلف الصالح.",
        "تعويد الطالبات على التحدث باللغة العربية.",
        "تعويد الطالبات على الانضباط والاستقلالية، وتزويدهن بالمهارات النسائية النافعة."
      ],
      facts: [
        { value: "منذ 2011م", label: "سنة التأسيس" },
        { value: "30 جزءاً / 3 سنوات", label: "هدف الحفظ الأدنى" },
        { value: "26 طالبة", label: "مقاعد القبول" },
        { value: "14 مادة", label: "شرعية ولغوية" }
      ],
      cta: "المزيد عن المعهد",
      photoLabel: "مبنى معهد تحفيظ قرة أعين بيكاسي",
      photoSub: "مجمع موتيارا إنساني بلوك H 2–4، بادورينان، موستيكا جايا، مدينة بيكاسي."
    },

    programsSection: {
      eyebrow: "البرامج التعليمية",
      heading: "النظام والبرامج الرسمية للمعهد",
      subtitle: "برنامج تعليمي بمستوى المرحلة الثانوية لخريجات المتوسطة بسعة قبول 26 طالبة وهدف حفظ 30 جزءاً في 3 سنوات على الأقل.",
      cta: "استعراض المنهج والمواد الدراسية",
      circleTitle: "تربية متكاملة",
      circleSub: "حفظ 30 جزءاً • العلم الشرعي • أدب المسلمة",
      circlePhotoLabel: "حلقات التحفيظ اليومية",
      items: [
        {
          icon: "home",
          title: "سكن داخلي إلزامي",
          desc: "مخصص لخريجات المرحلة المتوسطة (بمستوى الثانوية) بسعة قبول 26 طالبة."
        },
        {
          icon: "calendar",
          title: "مدة الدراسة 3 سنوات وإجازة المعهد",
          desc: "دراسة منتظمة لمدة 3 سنوات وفق جدول 03:30–22:00 مع منح إجازة المعهد."
        },
        {
          icon: "sparkles",
          title: "شهادة التحفيظ (30 جزءاً)",
          desc: "هدف إتمام حفظ 30 جزءاً في 3 سنوات على الأقل ومنح شهادة التحفيظ للمُتمّات."
        },
        {
          icon: "award",
          title: "هيئة تدريس مؤهلة",
          desc: "نخبة من الأساتذة والمعلمات خريجي LIPIA جاكرتا ومعاهد تحفيظ القرآن."
        },
        {
          icon: "users",
          title: "برنامج الخدمة لمدة سنة",
          desc: "فرصة الالتحاق ببرنامج الخدمة لمدة عام واحد للخريجات المختارات."
        },
        {
          icon: "graduationCap",
          title: "برنامج المعادلة (Paket C)",
          desc: "يوفر المعهد تسهيلات برنامج المعادلة الثانوية (Kejar Paket C) للراغبات."
        }
      ]
    },

    facilitiesSection: {
      eyebrow: "مرافق المعهد",
      heading: "9 مرافق رسمية معتمدة في المعهد",
      subtitle: "مرافق تعليمية وسكنية متكاملة تدعم بيئة التعلم والعبادة وتحفيظ القرآن الكريم واستقلالية الطالبات.",
      ctaShowAll: "عرض جميع المرافق (9)",
      ctaShowLess: "عرض مختصر",
      cta: "استعراض نبذة المعهد والموقع",
      items: [
        {
          icon: "compass",
          tag: "مرفق رئيسي",
          imageSrc: "images/kegiatan/kegiatan-15.jpg",
          title: "قاعة المعهد (Qo'ah Ma'had)",
          desc: "قاعة رئيسية للمحاضرات ومسابقات حفظ القرآن والفحوصات الصحية والفعاليات الجماعية."
        },
        {
          icon: "graduationCap",
          tag: "مرافق تعليمية",
          imageSrc: "images/fasilitas_update/ruang_kelas_01.jpg",
          title: "3 قاعات دراسية",
          desc: "ثلاث قاعات دراسية مخصصة لتدريس 14 مادة في العلوم الشرعية واللغة العربية."
        },
        {
          icon: "home",
          tag: "سكن الطالبات",
          imageSrc: "images/fasilitas_update/11_kamar_01.jpg",
          title: "11 غرفة للطالبات وغرفة للمشرفة",
          desc: "إحدى عشرة غرفة سكنية للطالبات مع غرفة مخصصة للمشرفة للمتابعة التربوية اليومية."
        },
        {
          icon: "bookOpen",
          tag: "المطالعة والمراجع",
          imageSrc: "images/fasilitas_update/maktabah_01.jpg",
          title: "المكتبة (Maktabah)",
          desc: "مكتبة المعهد لدعم المطالعة ومراجعة الكتب العلمية والشرعية للطالبات."
        },
        {
          icon: "scroll",
          tag: "مرافق العبادة",
          imageSrc: "images/fasilitas_update/musholla_01.jpg",
          title: "المصلى",
          desc: "مكان لأداء الصلوات الجماعية وقيام الليل وحلقات التحفيظ والمراجعة."
        },
        {
          icon: "shieldCheck",
          tag: "الاستقلالية والنظافة",
          imageSrc: "images/fasilitas_update/mesin_cuci_01.jpg",
          title: "غسالتان (وحدتان)",
          desc: "توفير وحدتين من الغسالات لدعم نظافة الملابس وتسهيل شؤون الطالبات في السكن."
        },
        {
          icon: "checkCircle",
          tag: "المرافق الصحية",
          imageSrc: "images/fasilitas_update/2_kamar_mandi_01.jpg",
          title: "حمّامان في كل غرفة",
          desc: "تجهيز كل غرفة سكنية بحمّامين لتوفير الراحة والانضباط في أوقات الاستعداد اليومية."
        },
        {
          icon: "sparkles",
          tag: "الاحتياجات اليومية",
          imageSrc: "",
          title: "المقصف (Maqshof)",
          desc: "مقصف داخلي يوفر الاحتياجات اليومية للطالبات داخل بيئة المعهد."
        },
        {
          icon: "utensils",
          tag: "التغذية السكنية",
          imageSrc: "",
          title: "قاعة الطعام",
          desc: "مساحة مخصصة ومنظمة لتناول وجبات الطالبات بشكل جماعي ومنتظم."
        }
      ]
    },

    activitiesSection: {
      eyebrow: "أنشطة الطالبات",
      heading: "الأنشطة اليومية والأسبوعية والسنوية",
      subtitle: "توثيق حقيقي لمجموعة الأنشطة التربوية التي تغرس الانضباط ومحبة القرآن الكريم والوعي الشرعي والصحة والمهارات النسائية.",
      ctaAll: "عرض الجدول اليومي الكامل",
      ctaGallery: "تصفح معرض الصور",
      categories: [
        { id: "all", label: "جميع الأنشطة" },
        { id: "harian", label: "الأنشطة اليومية" },
        { id: "pekanan", label: "الأنشطة الأسبوعية" },
        { id: "tahunan", label: "السنوية والخاصة" },
        { id: "keterampilan", label: "المهارات" },
        { id: "olahraga", label: "الرياضة" }
      ],
      items: [
        {
          id: "halaqoh-harian",
          category: "harian",
          categoryLabel: "الأنشطة اليومية",
          icon: "bookOpen",
          imageSrc: "images/fasilitas_update/halaqah_di_musholla_01.jpg",
          title: "حلقات التحفيظ اليومية",
          desc: "تشمل حلقة تسميع الحفظ الجديد، وحلقة المراجعة، وحلقة التحسين، وحلقة التحضير يومياً (عدا يوم الأحد).",
          schedule: "05:00–06:30 • 08:00–09:30 • 18:15–19:00 • 19:30–21:00"
        },
        {
          id: "kbm",
          category: "harian",
          categoryLabel: "الأنشطة اليومية",
          icon: "graduationCap",
          imageSrc: "images/fasilitas_update/kegiatan_belajar_mengajar_01.jpg",
          title: "الأنشطة التعليمية والدراسية",
          desc: "دروس منتظمة في 14 مادة من العلوم الشرعية واللغة العربية والتجويد وحفظ المتون في فترتي الصباح والظهر.",
          schedule: "الفترة الصباحية 10:00–11:30 • فترة الظهر 13:00–14:00"
        },
        {
          id: "kajian-pekanan",
          category: "pekanan",
          categoryLabel: "الأنشطة الأسبوعية",
          icon: "scroll",
          imageSrc: "images/fasilitas_update/kajian_pekanan_01.jpg",
          title: "المحاضرات والدروس الأسبوعية",
          desc: "دروس علمية وتربوية أسبوعية بإشراف المشرف العام الأستاذ محفوظ عمري، ليسانس، لترسيخ العقيدة والفقه والأخلاق.",
          schedule: "أسبوعياً • بإشراف الأستاذ محفوظ عمري، ليسانس"
        },
        {
          id: "olahraga-pekanan",
          category: "olahraga",
          categoryLabel: "الرياضة",
          icon: "activity",
          imageSrc: "images/kegiatan/kegiatan-01.jpg",
          title: "الرياضة الأسبوعية",
          desc: "أنشطة رياضية أسبوعية منتظمة (مثل كرة الريشة والتمارين) للمحافظة على الصحة والنشاط البدني.",
          schedule: "أسبوعياً • ساحة الأنشطة"
        },
        {
          id: "mhq",
          category: "tahunan",
          categoryLabel: "السنوية والخاصة",
          icon: "award",
          imageSrc: "images/kegiatan/kegiatan-11.jpg",
          title: "مسابقة حفظ القرآن الكريم",
          desc: "مسابقة قرآنية وعلمية لإتقان الحفظ وتعزيز الهمة والتميز العلمي لدى الطالبات.",
          schedule: "نشاط خاص • قاعة المعهد"
        },
        {
          id: "lomba-memasak",
          category: "keterampilan",
          categoryLabel: "المهارات",
          icon: "utensils",
          imageSrc: "images/kegiatan/kegiatan-03.jpg",
          title: "مسابقة الطبخ والتوعية الصحية",
          desc: "تطبيق عملي للمهارات النسائية (الطبخ والأعمال اليدوية) والتوعية الصحية باستقطاب مختصين في كل مجال.",
          schedule: "أنشطة المهارات وتربية المسلمة"
        },
        {
          id: "rihlah-tarbawiyyah",
          category: "tahunan",
          categoryLabel: "السنوية والخاصة",
          icon: "compass",
          imageSrc: "images/kegiatan/kegiatan-08.jpg",
          title: "الرحلة التربوية",
          desc: "رحلة تربوية وتخييم تعليمي للطالبات لتقوية الأخوة الإيمانية وتجديد النشاط والتدبر في الطبيعة.",
          schedule: "نشاط سنوي / خاص"
        }
      ]
    },

    gallerySection: {
      eyebrow: "معرض الصور",
      heading: "التوثيق الرسمي للمبنى والمرافق والأنشطة",
      subtitle: "مجموعة الصور الأصلية لمبنى المعهد ومرافقه والمطوية الرسمية وتوثيق أنشطة الطالبات. انقر على أي صورة للتكبير.",
      notice: "جميع الصور المعروضة أدناه توثيق رسمي وحقيقي لمبنى ومرافق وأنشطة معهد تحفيظ قرة أعين بيكاسي.",
      cta: "عرض جميع صور المعرض",
      mediaTabs: {
        all: "الكل (27)",
        photo: "صور المرافق والأنشطة",
        brosur: "المطوية الرسمية"
      },
      items: [
        {
          id: "gal-gedung-1",
          type: "photo",
          category: "harian",
          categoryLabel: "مبنى المعهد",
          imageSrc: "images/gedung-mahad-1.jpg",
          title: "مبنى معهد تحفيظ قرة أعين بيكاسي",
          caption: "المنظر الخارجي لمبنى معهد تحفيظ قرة أعين بيكاسي في مجمع موتيارا إنساني بلوك H 2–4."
        },
        {
          id: "gal-gedung-2",
          type: "photo",
          category: "harian",
          categoryLabel: "مبنى المعهد",
          imageSrc: "images/gedung-mahad-2.jpg",
          title: "الواجهة الأمامية ومدخل مبنى المعهد",
          caption: "الواجهة الأمامية ومدخل مبنى التعليم والسكن الداخلي للمعهد."
        },
        {
          id: "gal-halaqah-musholla",
          type: "photo",
          category: "harian",
          categoryLabel: "الأنشطة اليومية",
          imageSrc: "images/fasilitas_update/halaqah_di_musholla_01.jpg",
          title: "حلقات التحفيظ اليومية في المصلى",
          caption: "طالبات المعهد في حلقات التسميع والمراجعة اليومية في المصلى."
        },
        {
          id: "gal-kbm",
          type: "photo",
          category: "harian",
          categoryLabel: "الأنشطة اليومية",
          imageSrc: "images/fasilitas_update/kegiatan_belajar_mengajar_01.jpg",
          title: "الأنشطة التعليمية في القاعات الدراسية",
          caption: "أجواء تدريس العلوم الشرعية واللغة العربية في القاعات الدراسية."
        },
        {
          id: "gal-keg-14",
          type: "photo",
          category: "harian",
          categoryLabel: "الأنشطة اليومية",
          imageSrc: "images/kegiatan/kegiatan-14.jpg",
          title: "تسميع ومراجعة حفظ القرآن الكريم",
          caption: "تسميع الطالبات لحفظ القرآن الكريم ضمن الحلقات اليومية."
        },
        {
          id: "gal-kajian-pekanan",
          type: "photo",
          category: "pekanan",
          categoryLabel: "الأنشطة الأسبوعية",
          imageSrc: "images/fasilitas_update/kajian_pekanan_01.jpg",
          title: "المحاضرة الأسبوعية للطالبات",
          caption: "حضور الطالبات للدرس العلمي الأسبوعي بانتظام."
        },
        {
          id: "gal-fac-kelas-1",
          type: "photo",
          category: "harian",
          categoryLabel: "المرافق",
          imageSrc: "images/fasilitas_update/ruang_kelas_01.jpg",
          title: "القاعة الدراسية للطالبات",
          caption: "إحدى القاعات الدراسية المجهزة لتعليم الطالبات."
        },
        {
          id: "gal-fac-kelas-2",
          type: "photo",
          category: "harian",
          categoryLabel: "المرافق",
          imageSrc: "images/fasilitas_update/ruang_kelas_02.jpg",
          title: "قاعة الدروس والحلقات",
          caption: "قاعة مخصصة للتعليم والمراجعة الجماعية للطالبات."
        },
        {
          id: "gal-fac-kamar",
          type: "photo",
          category: "harian",
          categoryLabel: "المرافق",
          imageSrc: "images/fasilitas_update/11_kamar_01.jpg",
          title: "غرفة السكن الداخلي للطالبات",
          caption: "إحدى الغرف الإحدى عشرة المخصصة لسكن الطالبات في المعهد."
        },
        {
          id: "gal-fac-maktabah",
          type: "photo",
          category: "harian",
          categoryLabel: "المرافق",
          imageSrc: "images/fasilitas_update/maktabah_01.jpg",
          title: "المكتبة (Maktabah)",
          caption: "رفوف المكتبة المزودة بكتب التفسير والحديث والفقه والمراجع العلمية."
        },
        {
          id: "gal-fac-musholla",
          type: "photo",
          category: "harian",
          categoryLabel: "المرافق",
          imageSrc: "images/fasilitas_update/musholla_01.jpg",
          title: "مصلى المعهد",
          caption: "مصلى المعهد للصلوات الجماعية وحلقات القرآن الكريم."
        },
        {
          id: "gal-fac-mesincuci",
          type: "photo",
          category: "harian",
          categoryLabel: "المرافق",
          imageSrc: "images/fasilitas_update/mesin_cuci_01.jpg",
          title: "مرفق الغسالات (وحدتان)",
          caption: "غسالتان لخدمة نظافة ملابس الطالبات في السكن الداخلي."
        },
        {
          id: "gal-fac-kamarmandi",
          type: "photo",
          category: "harian",
          categoryLabel: "المرافق",
          imageSrc: "images/fasilitas_update/2_kamar_mandi_01.jpg",
          title: "حمّامان في كل غرفة",
          caption: "تجهيز كل غرفة سكنية بحمّامين مستقلين لراحة الطالبات."
        },
        {
          id: "gal-fac-qoah",
          type: "photo",
          category: "pekanan",
          categoryLabel: "المرافق",
          imageSrc: "images/kegiatan/kegiatan-15.jpg",
          title: "قاعة المعهد (Qo'ah Ma'had)",
          caption: "قاعة المعهد للفعاليات الكبرى والمسابقات والأنشطة الجماعية."
        },
        {
          id: "gal-keg-11",
          type: "photo",
          category: "tahunan",
          categoryLabel: "السنوية والخاصة",
          imageSrc: "images/kegiatan/kegiatan-11.jpg",
          title: "نهائي مسابقة حفظ القرآن الكريم",
          caption: "فعاليات التصفيات النهائية لمسابقة حفظ القرآن الكريم في قاعة المعهد."
        },
        {
          id: "gal-keg-13",
          type: "photo",
          category: "tahunan",
          categoryLabel: "السنوية والخاصة",
          imageSrc: "images/kegiatan/kegiatan-13.jpg",
          title: "المسابقة العلمية للطالبات",
          caption: "فعاليات المسابقة العلمية لتعزيز التحصيل الشرعي واللغوي."
        },
        {
          id: "gal-keg-01",
          type: "photo",
          category: "olahraga",
          categoryLabel: "الرياضة",
          imageSrc: "images/kegiatan/kegiatan-01.jpg",
          title: "الرياضة الأسبوعية (كرة الريشة)",
          caption: "نشاط رياضي أسبوعي منتظم للحفاظ على صحة ونشاط الطالبات."
        },
        {
          id: "gal-keg-16",
          type: "photo",
          category: "olahraga",
          categoryLabel: "الرياضة",
          imageSrc: "images/kegiatan/kegiatan-16.jpg",
          title: "الأنشطة الرياضية الجماعية",
          caption: "أجواء الرياضة الأسبوعية الجماعية لطالبات المعهد."
        },
        {
          id: "gal-keg-03",
          type: "photo",
          category: "keterampilan",
          categoryLabel: "المهارات",
          imageSrc: "images/kegiatan/kegiatan-03.jpg",
          title: "إبداعات مسابقة الطبخ — المجموعة 2",
          caption: "نتائج مشاركة الطالبات في مسابقة الطبخ ضمن برنامج المهارات النسائية."
        },
        {
          id: "gal-keg-04",
          type: "photo",
          category: "keterampilan",
          categoryLabel: "المهارات",
          imageSrc: "images/kegiatan/kegiatan-04.jpg",
          title: "إبداعات مسابقة الطبخ — المجموعة 1",
          caption: "تطبيق عملي لمهارات الطبخ والتنظيم لدى الطالبات."
        },
        {
          id: "gal-keg-05",
          type: "photo",
          category: "keterampilan",
          categoryLabel: "المهارات",
          imageSrc: "images/kegiatan/kegiatan-05.jpg",
          title: "إبداعات مسابقة الطبخ — المجموعة 5",
          caption: "أطباق متنوعة من إعداد الطالبات خلال مسابقة الطبخ."
        },
        {
          id: "gal-keg-10",
          type: "photo",
          category: "keterampilan",
          categoryLabel: "المهارات",
          imageSrc: "images/kegiatan/kegiatan-10.jpg",
          title: "الفحص والتوعية الصحية للطالبات",
          caption: "نشاط الفحص الصحي والتوعية الطبية بإشراف مختصين في المجال الصحي."
        },
        {
          id: "gal-keg-06",
          type: "photo",
          category: "tahunan",
          categoryLabel: "السنوية والخاصة",
          imageSrc: "images/kegiatan/kegiatan-06.jpg",
          title: "الرحلة التربوية — جبل بانتشار",
          caption: "طالبات الصف الأول والثاني والثالث عند الوصول إلى موقع الرحلة التربوية."
        },
        {
          id: "gal-keg-07",
          type: "photo",
          category: "tahunan",
          categoryLabel: "السنوية والخاصة",
          imageSrc: "images/kegiatan/kegiatan-07.jpg",
          title: "توثيق الرحلة التربوية 2026/2027",
          caption: "توثيق مصوّر لفقرات الرحلة التربوية لطالبات المعهد."
        },
        {
          id: "gal-keg-08",
          type: "photo",
          category: "tahunan",
          categoryLabel: "السنوية والخاصة",
          imageSrc: "images/kegiatan/kegiatan-08.jpg",
          title: "الأمسية التربوية في الرحلة",
          caption: "جلسة الأمسية التربوية والتآخي في مخيم الرحلة التربوية."
        },
        {
          id: "gal-brosur-1",
          type: "brosur",
          category: "tahunan",
          categoryLabel: "المطوية الرسمية",
          imageSrc: "images/brosur-pendaftaran-1.jpg",
          title: "المطوية الرسمية للتسجيل 2027–2028 (الصفحة 1)",
          caption: "تتضمن الرؤية والرسالة والبرامج التعليمية والمواد الـ14 وبرامج المهارات النسائية."
        },
        {
          id: "gal-brosur-2",
          type: "brosur",
          category: "tahunan",
          categoryLabel: "المطوية الرسمية",
          imageSrc: "images/brosur-pendaftaran-2.jpg",
          title: "المطوية الرسمية للتسجيل 2027–2028 (الصفحة 2)",
          caption: "تتضمن شروط القبول والرسوم الدراسية ورقم الحساب ومواعيد التسجيل وهيئة الإشراف والتدريس."
        }
      ]
    },

    newsSection: {
      eyebrow: "الأخبار والإعلانات",
      heading: "الإعلانات الرسمية وتوثيق الأنشطة",
      subtitle: "إعلان تسجيل الطالبات الجديدات للعام الدراسي 2027–2028 مع المطوية الرسمية وتوثيق أنشطة المعهد.",
      ctaAll: "تصفح صفحة الأخبار",
      readMore: "اقرأ المزيد",
      backToNews: "العودة إلى قائمة الأخبار",
      relatedHeading: "أخبار وإعلانات أخرى",
      searchPlaceholder: "ابحث في الأخبار والإعلانات...",
      brochureGalleryHeading: "المطوية الرسمية للتسجيل 2027–2028 (انقر للتكبير)",
      categories: [
        { id: "all", label: "جميع التصنيفات" },
        { id: "pengumuman", label: "إعلانات" },
        { id: "kegiatan", label: "أنشطة" },
        { id: "pendidikan", label: "تعليم" }
      ],
      articles: [
        {
          slug: "pendaftaran-santriwati-baru-2027-2028",
          category: "pengumuman",
          categoryLabel: "إعلانات",
          date: "العام الدراسي 2027–2028",
          imageSrc: "images/brosur-pendaftaran-1.jpg",
          extraImages: [
            { src: "images/brosur-pendaftaran-1.jpg", label: "المطوية الرسمية — الصفحة الأولى (البرامج والمناهج)" },
            { src: "images/brosur-pendaftaran-2.jpg", label: "المطوية الرسمية — الصفحة الثانية (الشروط والرسوم والمواعيد)" }
          ],
          title: "إعلان تسجيل الطالبات الجديدات بمستوى الثانوية للعام الدراسي 2027–2028",
          summary: "يعلن معهد تحفيظ قرة أعين بيكاسي عن فتح باب التسجيل من 21 أكتوبر 2026 إلى 15 يناير 2027 (السعة 26 طالبة). اطلعي على المطوية الرسمية والشروط والمواعيد ورقم الحساب.",
          paragraphs: [
            "يعلن معهد تحفيظ قرة أعين بيكاسي عن فتح باب تسجيل الطالبات الجديدات بمستوى المرحلة الثانوية (خريجات المتوسطة) للعام الدراسي 2027–2028 بسعة قبول 26 طالبة وبنظام السكن الداخلي الإلزامي لمدة 3 سنوات.",
            "المواعيد الرسمية: يبدأ التسجيل من 21 أكتوبر 2026 حتى 15 يناير 2027، اختبار القبول يوم 17 يناير 2027، إعلان النتائج يوم 23 يناير 2027، وسداد الرسوم الأولية قبل 31 يناير 2027.",
            "طريقة التسجيل: إرسال كلمة DAFTAR عبر واتساب إلى الرقم 0878-8672-7425، ثم تعبئة استمارة التسجيل الإلكترونية، وتحويل رسوم التسجيل وقدرها Rp200.000 إلى حساب بنك معاملات رقم 305.0123.055 فرع كاليمالانغ بيكاسي باسم BAROKAH ILMU BEKASI YYS مع تأكيد الإيصال عبر واتساب.",
            "شروط القبول: طالبة مسلمة، استكمال الأوراق (6 صور شخصية 4×6 بحجاب أسود وخلفية حمراء، صورة شهادة المتوسطة، صورة بطاقة الوالدين، صورة بطاقة العائلة)، اجتياز اختبار القبول، مرافقة ولي الأمر (الأب أو العم)، شهادة صحية بالخلو من مرض السل (TBC)، والتعهد بالالتزام بأنظمة المعهد."
          ]
        },
        {
          slug: "dokumentasi-rihlah-tarbawiyyah-2026-2027",
          category: "kegiatan",
          categoryLabel: "أنشطة",
          date: "توثيق 2026/2027",
          imageSrc: "images/kegiatan/kegiatan-07.jpg",
          extraImages: [
            { src: "images/kegiatan/kegiatan-06.jpg", label: "طالبات الصفوف الثلاثة في موقع الرحلة" },
            { src: "images/kegiatan/kegiatan-08.jpg", label: "الأمسية التربوية في المخيم" }
          ],
          title: "توثيق فعاليات الرحلة التربوية للطالبات 2026/2027",
          summary: "فقرات الرحلة التربوية لطالبات الصف الأول والثاني والثالث في معهد تحفيظ قرة أعين بيكاسي لتعزيز الأخوة الإيمانية والتدبر في الطبيعة.",
          paragraphs: [
            "بحمد الله وتوفيقه شاركت طالبات الصفوف الأول والثاني والثالث في فعاليات الرحلة التربوية للعام الدراسي 2026/2027 في منطقة جبل بانتشار.",
            "هدفت الرحلة إلى تجديد النشاط وبناء روح التعاون والأخوة الإيمانية والاستقلالية لدى الطالبات بإشراف معلمات ومشرفات المعهد."
          ]
        },
        {
          slug: "musabaqoh-hifdzil-quran-dan-pembinaan-muslimah",
          category: "pendidikan",
          categoryLabel: "تعليم",
          date: "توثيق رسمي",
          imageSrc: "images/kegiatan/kegiatan-11.jpg",
          extraImages: [
            { src: "images/kegiatan/kegiatan-10.jpg", label: "التوعية والفحص الصحي للطالبات" },
            { src: "images/kegiatan/kegiatan-03.jpg", label: "إبداعات الطالبات في مسابقة الطبخ" }
          ],
          title: "مسابقة حفظ القرآن الكريم ومسابقة الطبخ والتوعية الصحية للطالبات",
          summary: "تكامل تربوي يجمع بين إتقان القرآن الكريم عبر مسابقة التحفيظ والمسابقة العلمية وبين تنمية المهارات النسائية والفحص الصحي بإشراف مختصين.",
          paragraphs: [
            "إلى جانب الحلقات اليومية والمواد الدراسية الـ14، ينظم المعهد دورياً مسابقة حفظ القرآن الكريم والمسابقة العلمية في قاعة المعهد.",
            "وتنفيذاً لرسالة تأهيل المسلمة، تُقام مسابقات الطبخ والمهارات اليدوية، إضافة إلى برامج الفحص والتوعية الصحية باستقطاب مختصين في المجال الطبي."
          ]
        }
      ]
    },

    ctaBanner: {
      title: "فتح باب تسجيل الطالبات الجديدات للعام الدراسي 2027–2028",
      text: "فترة التسجيل: 21 أكتوبر 2026 – 15 يناير 2027 (اختبار القبول 17 يناير 2027 • السعة 26 طالبة). أرسلي كلمة DAFTAR عبر واتساب للحصول على رابط التسجيل.",
      note: "مستوى الثانوية • سكن داخلي 3 سنوات • هدف 30 جزءاً",
      btnPrimary: "عرض الشروط وطريقة التسجيل",
      btnSecondary: "إرسال DAFTAR عبر واتساب"
    },

    footer: {
      desc: "ننمو لنكون حافظات للقرآن الكريم، على فهم السلف الصالح، ناطقات باللغة العربية، منضبطات ومستقلات. تأسس عام 2011م في بيكاسي بإشراف الأستاذ محفوظ عمري، ليسانس.",
      quickNavTitle: "روابط سريعة",
      infoTitle: "معلومات تهمك",
      contactTitle: "التواصل والعنوان",
      mapLinkLabel: "فتح الموقع على خرائط جوجل",
      hoursPlaceholder: "التسجيل 2027–2028: 21 أكتوبر 2026 – 15 يناير 2027",
      copyright: "جميع الحقوق محفوظة © معهد تحفيظ قرة أعين بيكاسي (تأسس 2011م).",
      dataStatusNote: "الموقع الرسمي للمعلومات التعليمية وتسجيل الطالبات الجديدات بمعهد تحفيظ قرة أعين بيكاسي."
    },

    pages: {
      profil: {
        title: "نبذة عن المعهد",
        subtitle: "التعرف على هوية المعهد والمشرف العام وهيئة التدريس والرؤية والرسالة والمرافق التسعة المعتمدة.",
        identityHeading: "هوية المؤسسة",
        identityRows: [
          { label: "الاسم الرسمي للمؤسسة", value: "معهد تحفيظ قرة أعين بيكاسي (Ma'had Tahfizh Qurrota A'yun Bekasi)", status: "confirmed" },
          { label: "سنة التأسيس", value: "عام 2011م", status: "confirmed" },
          { label: "المشرف العام على المعهد", value: "الأستاذ محفوظ عمري، ليسانس (Ustadz Mahfudz Umri, Lc.)", status: "confirmed" },
          { label: "هيئة التدريس", value: "نخبة من الأساتذة والمعلمات خريجي LIPIA جاكرتا ومعاهد التحفيظ", status: "confirmed" },
          { label: "الشعار الرسمي", value: "ننمو لنكون حافظات للقرآن الكريم، على فهم السلف الصالح، ناطقات باللغة العربية، منضبطات ومستقلات.", status: "confirmed" },
          { label: "النظام والهدف والسعة", value: "سكن داخلي بمستوى الثانوية لخريجات المتوسطة • هدف حفظ 30 جزءاً في 3 سنوات • السعة 26 طالبة", status: "confirmed" },
          { label: "عنوان الإدارة", value: "مجمع موتيارا إنساني بلوك H 2–4، شارع كيلابا دوا، RT 06/RW 08، حي بادورينان، منطقة موستيكا جايا، مدينة بيكاسي.", status: "confirmed" },
          { label: "رقم التواصل الرسمي", value: "واتساب: 0878-8672-7425", status: "confirmed" }
        ],
        visionTitle: "رؤية المعهد",
        missionTitle: "رسالة المعهد",
        leadershipTitle: "المشرف العام وهيئة التدريس",
        pembinaRole: "المشرف العام على المعهد",
        pembinaName: "الأستاذ محفوظ عمري، ليسانس (Ustadz Mahfudz Umri, Lc.)",
        pembinaDesc: "يشرف على المنهج العلمي والتربوي للمعهد ويلقي الدروس الأسبوعية المنتظمة في مسجد رياض الصالحين.",
        pengajarRole: "هيئة التدريس",
        pengajarName: "الأساتذة والمعلمات خريجو LIPIA جاكرتا ومعاهد التحفيظ",
        pengajarDesc: "كادر تعليمي وتربوي متمرس في تحفيظ القرآن الكريم وتدريس اللغة العربية والعلوم الشرعية على منهج السلف الصالح.",
        facilitiesTitle: "قائمة المرافق الرسمية التسعة في المعهد",
        historyTitle: "تاريخ المعهد",
        historyPlaceholderTitle: "تأسس عام 2011م • [النبذة التاريخية — غير متوفرة حالياً]",
        historyPlaceholderText: "تأسس معهد تحفيظ قرة أعين بيكاسي في عام 2011م في مدينة بيكاسي، وسيتم استكمال النبذة التاريخية فور توفر النص الرسمي."
      },

      pendidikan: {
        title: "البرامج التعليمية والمنهج",
        subtitle: "المعلومات الرسمية حول نظام السكن الداخلي بمستوى الثانوية وهدف حفظ 30 جزءاً و14 مادة والمهارات النسائية والشهادات.",
        systemTitle: "النظام التعليمي ومدة الدراسة",
        systemCards: [
          {
            icon: "home",
            title: "سكن داخلي بمستوى الثانوية (لخريجات المتوسطة)",
            desc: "مخصص للطالبات المسلمات من خريجات المرحلة المتوسطة بسعة قبول 26 طالبة لضمان بيئة تربوية وتحفيظية مثالية.",
            status: "confirmed"
          },
          {
            icon: "calendar",
            title: "مدة الدراسة 3 سنوات وإجازة المعهد",
            desc: "برنامج تعليمي متكامل يمتد لثلاث سنوات وفق جدول 03:30–22:00 مع منح إجازة المعهد للخريجات.",
            status: "confirmed"
          },
          {
            icon: "graduationCap",
            title: "برنامج المعادلة الثانوية (Kejar Paket C)",
            desc: "يوفر المعهد تسهيلات برنامج المعادلة (Kejar Paket C) للطالبات الراغبات.",
            status: "confirmed"
          }
        ],
        tahfizhTitle: "برنامج تحفيظ القرآن الكريم",
        tahfizhDesc: "يُنفذ برنامج التحفيظ عبر أربع حلقات يومية (تسميع الحفظ الجديد، المراجعة، التحسين، والتحضير) إضافة إلى مسابقة حفظ القرآن الكريم.",
        tahfizhTargetLabel: "هدف الحفظ للطالبات (بيانات مؤكدة)",
        tahfizhTargetDesc: "إتمام حفظ 30 جزءاً من القرآن الكريم في مدة لا تقل عن 3 سنوات ومنح شهادة التحفيظ.",
        curriculumTitle: "المنهج والمواد الدراسية المعتمدة (14 مادة)",
        curriculumSubtitle: "يُدرّسها نخبة من الأساتذة خريجي LIPIA جاكرتا ومعاهد التحفيظ خلال فترتي الصباح (10:00–11:30) والظهر (13:00–14:00).",
        subjectGroups: [
          { id: "all", label: "الكل (14)" },
          { id: "syari", label: "العلوم الشرعية والآداب" },
          { id: "quran", label: "القرآن والمتون" },
          { id: "arab", label: "اللغة العربية" }
        ],
        subjects: [
          { name: "العقيدة", group: "syari", groupLabel: "علوم شرعية" },
          { name: "التفسير", group: "quran", groupLabel: "علوم القرآن" },
          { name: "الحديث", group: "syari", groupLabel: "علوم شرعية" },
          { name: "الفقه", group: "syari", groupLabel: "علوم شرعية" },
          { name: "الأخلاق", group: "syari", groupLabel: "شرعية وآداب" },
          { name: "التجويد", group: "quran", groupLabel: "علوم القرآن" },
          { name: "المحادثة", group: "arab", groupLabel: "لغة عربية" },
          { name: "النحو", group: "arab", groupLabel: "لغة عربية" },
          { name: "الصرف", group: "arab", groupLabel: "لغة عربية" },
          { name: "حفظ المتون", group: "quran", groupLabel: "متون علمية" },
          { name: "البلاغة", group: "arab", groupLabel: "لغة عربية" },
          { name: "الأدب", group: "syari", groupLabel: "شرعية وآداب" },
          { name: "الكتابة", group: "arab", groupLabel: "لغة عربية" },
          { name: "القراءة", group: "arab", groupLabel: "لغة عربية" }
        ],
        muslimahTitle: "المهارات النسائية وتربية المسلمة",
        muslimahSubtitle: "تُقدَّم باستقطاب مختصين في كل مجال لتزويد الطالبات بالوعي الصحي والمهارات العملية والتربية الأسرية.",
        muslimahItems: [
          {
            icon: "heartHandshake",
            title: "الصحة",
            desc: "التوعية والفحوصات الصحية للطالبات باستقطاب مختصين في المجال الطبي."
          },
          {
            icon: "utensils",
            title: "المهارات (الأشغال اليدوية والطبخ)",
            desc: "التدريب على الأشغال اليدوية والطبخ، ومنها تنظيم مسابقات الطبخ العملية."
          },
          {
            icon: "users",
            title: "التربية الأسرية",
            desc: "بناء الوعي بأسس التربية الأسرية الإسلامية وفق هدي القرآن الكريم والسنة النبوية."
          }
        ],
        pengabdianTitle: "برنامج الخدمة والإجازة والشهادات",
        pengabdianCards: [
          {
            icon: "users",
            title: "فترة الخدمة لمدة سنة واحدة",
            desc: "تُتاح فرصة الخدمة التربوية لمدة عام واحد للخريجات المختارات من المعهد."
          },
          {
            icon: "award",
            title: "إجازة المعهد",
            desc: "تُمنح للطالبات اللاتي يُتممن سنوات الدراسة الثلاث المقررة في المعهد."
          },
          {
            icon: "sparkles",
            title: "شهادة التحفيظ (30 جزءاً)",
            desc: "تُمنح خصيصاً للطالبات اللاتي يُكملن حفظ القرآن الكريم كاملاً ثلاثين جزءاً."
          }
        ]
      },

      kegiatan: {
        title: "أنشطة الطالبات",
        subtitle: "التوثيق المصوّر لأنشطة الطالبات والجدول اليومي الرسمي (03:30–22:00) وقائمة الدروس الأسبوعية بمسجد رياض الصالحين.",
        scheduleTitle: "الجدول اليومي لأنشطة طالبات معهد قرة أعين",
        scheduleSubtitle: "الجدول اليومي الرسمي المعتمد في معهد تحفيظ قرة أعين بيكاسي.",
        scheduleLegend: [
          { type: "tahfizh", label: "حلقات التحفيظ والمراجعة" },
          { type: "kelas", label: "الدروس الصفية" },
          { type: "ibadah", label: "الصلوات والعبادة" },
          { type: "asrama", label: "شؤون السكن والراحة" }
        ],
        scheduleHeaders: ["الوقت", "النشاط", "التصنيف"],
        scheduleRows: [
          { time: "03.30 - 04.30", activity: "الاستيقاظ وصلاة الليل", type: "ibadah", typeLabel: "عبادة" },
          { time: "04.30 - 05.00", activity: "صلاة الفجر", type: "ibadah", typeLabel: "عبادة" },
          { time: "05.00 - 06.30", activity: "حلقة تسميع الحفظ الجديد", type: "tahfizh", typeLabel: "تحفيظ" },
          { time: "06.30 - 08.00", activity: "الإفطار والنظافة الشخصية والمناوبة الصباحية", type: "asrama", typeLabel: "السكن" },
          { time: "08.00 - 09.30", activity: "حلقة تسميع المراجعة", type: "tahfizh", typeLabel: "تحفيظ" },
          { time: "09.30 - 09.50", activity: "استراحة والاستعداد لدروس الفترة الصباحية", type: "asrama", typeLabel: "استراحة" },
          { time: "10.00 - 11.30", activity: "دروس الفترة الصباحية", type: "kelas", typeLabel: "دروس" },
          { time: "11.30 - 12.00", activity: "استراحة والاستعداد لصلاة الظهر", type: "asrama", typeLabel: "استراحة" },
          { time: "12.00 - 12.30", activity: "صلاة الظهر", type: "ibadah", typeLabel: "عبادة" },
          { time: "12.30 - 13.00", activity: "وجبة الغداء", type: "asrama", typeLabel: "السكن" },
          { time: "13.00 - 14.00", activity: "دروس فترة الظهر", type: "kelas", typeLabel: "دروس" },
          { time: "14.00 - 15.00", activity: "استراحة والقيلولة", type: "asrama", typeLabel: "استراحة" },
          { time: "15.00 - 15.30", activity: "صلاة العصر", type: "ibadah", typeLabel: "عبادة" },
          { time: "15.30 - 17.00", activity: "النظافة الشخصية والمناوبة المسائية", type: "asrama", typeLabel: "السكن" },
          { time: "17.00 - 17.45", activity: "وجبة العشاء المبكر والاستعداد لصلاة المغرب", type: "asrama", typeLabel: "السكن" },
          { time: "17.45 - 18.15", activity: "صلاة المغرب", type: "ibadah", typeLabel: "عبادة" },
          { time: "18.15 - 19.00", activity: "حلقة التحسين", type: "tahfizh", typeLabel: "تحفيظ" },
          { time: "19.00 - 19.30", activity: "صلاة العشاء", type: "ibadah", typeLabel: "عبادة" },
          { time: "19.30 - 21.00", activity: "حلقة التحضير للحفظ الجديد", type: "tahfizh", typeLabel: "تحفيظ" },
          { time: "21.00 - 22.00", activity: "الحفظ الذاتي والاستعداد للنوم", type: "tahfizh", typeLabel: "حفظ ذاتي" },
          { time: "22.00 - 03.30", activity: "النوم الليلي", type: "asrama", typeLabel: "استراحة" }
        ],
        scheduleNotesTitle: "ملاحظات رسمية حول الجدول:",
        scheduleNotes: [
          "يسري الجدول طوال أيام الأسبوع ما عدا يوم الأحد.",
          "تبدأ الإجازة الأسبوعية من عصر يوم السبت حتى مساء يوم الأحد."
        ],
        scheduleQuoteAr: "قال الوزير يحيى بن هبيرة البغدادي : \" الوقت أنفس ما عنيت بحفظه ، وأراه أسهل ما عليك يضيع \"",
        scheduleQuoteTrans: "",
        kajianTitle: "الدروس الأسبوعية المنتظمة في مسجد رياض الصالحين",
        kajianSubtitle: "جميع الدروس بإشراف وتقديم الأستاذ محفوظ عمري، ليسانس.",
        kajianList: [
          { title: "شرح موسوعة المناهي الشرعية", badge: "بث مباشر RODJA TV" },
          { title: "شرح كتاب الداء والدواء للإمام ابن القيم", badge: "بث مباشر RODJA TV" },
          { title: "شرح كتاب أصول الإسلام للأستاذ يزيد جواس رحمه الله", badge: "بث مباشر RODJA TV" },
          { title: "دروس الفقه من كتاب بلوغ المرام", badge: "درس أسبوعي" },
          { title: "دروس التوحيد من كتاب القول المفيد", badge: "درس أسبوعي" },
          { title: "دروس التوحيد الميسّر", badge: "درس أسبوعي" },
          { title: "شرح أركان الإيمان للأستاذ يزيد جواس رحمه الله", badge: "درس أسبوعي" }
        ]
      },

      galeri: {
        title: "معرض الصور والمطوية الرسمية",
        subtitle: "صور أصلية لمبنى المعهد والأنشطة اليومية والأسبوعية ومسابقة الطبخ والصحة ومسابقة التحفيظ والرحلة التربوية والمطوية الرسمية."
      },

      berita: {
        title: "الأخبار والإعلانات",
        subtitle: "إعلان تسجيل الطالبات الجديدات للعام الدراسي 2027–2028 مع المطوية الرسمية وتوثيق أنشطة المعهد."
      },

      beritaDetail: {
        title: "تفاصيل الخبر والإعلان",
        subtitle: "المعلومات الرسمية لمعهد تحفيظ قرة أعين بيكاسي."
      },

      biaya: {
        title: "الرسوم الدراسية",
        subtitle: "التفاصيل الرسمية للرسوم الدراسية ورسوم التسجيل والحساب البنكي المعتمد في بنك معاملات.",
        confirmedBannerTitle: "بيانات الرسوم الدراسية والحساب البنكي الرسمي المعتمدة",
        confirmedBannerText: "الرسوم الدراسية ورسوم التسجيل (Rp200.000) ورقم الحساب البنكي في بنك معاملات مأخوذة مباشرة من المطوية الرسمية لتسجيل العام الدراسي 2027–2028.",
        tableHeading: "تفاصيل بنود الرسوم الدراسية",
        colComponent: "البند",
        colNote: "التوضيح",
        colAmount: "المبلغ",
        rows: [
          { component: "رسوم التأسيس (Uang Pangkal)", note: "رسوم الالتحاق الأولية بالمعهد", amount: "Rp5.000.000" },
          { component: "الزي الرسمي (طقمَان)", note: "طقمَان من الزي الرسمي للطالبة", amount: "Rp800.000" },
          { component: "رسوم الكتب (سنة واحدة)", note: "الكتب والمقررات الدراسية لمدة عام", amount: "Rp1.200.000" },
          { component: "شؤون الطالبات (سنة واحدة)", note: "أنشطة ورعاية شؤون الطالبات لمدة عام", amount: "Rp1.000.000" },
          { component: "الرسوم الشهرية (Syahriyah / SPP)", note: "الرسوم الشهرية للدراسة والسكن", amount: "Rp850.000" }
        ],
        totalLabel: "الإجمالي الكلي",
        totalAmount: "Rp8.850.000",
        paymentInfoTitle: "رسوم التسجيل والحساب البنكي وموعد السداد",
        paymentInfoItems: [
          {
            title: "الحساب البنكي الرسمي للتحويل",
            badge: "بيانات مؤكدة",
            badgeType: "confirmed",
            desc: "بنك معاملات (Bank Muamalat) رقم الحساب 305.0123.055 — فرع كاليمالانغ، بيكاسي — باسم BAROKAH ILMU BEKASI YYS."
          },
          {
            title: "رسوم التسجيل (Rp200.000)",
            badge: "بيانات مؤكدة",
            badgeType: "confirmed",
            desc: "بعد تحويل رسوم التسجيل البالغة Rp200.000 يُرجى إرسال إيصال التحويل فوراً لتأكيده عبر واتساب الرسمي 0878-8672-7425."
          },
          {
            title: "الموعد النهائي لسداد الرسوم الأولية",
            badge: "قبل 31 يناير 2027",
            badgeType: "confirmed",
            desc: "يجب سداد الرسوم التعليمية الأولية قبل تاريخ 31 يناير 2027، وفي حال عدم السداد في الموعد المحدد تُعد الطالبة منسحبة."
          }
        ],
        waConfirmTitle: "تأكيد التحويل والاستفسار عبر واتساب",
        waConfirmDesc: "أرسلي إيصال تحويل رسوم التسجيل أو استفسري عن إجراءات السداد مباشرة عبر واتساب الإدارة.",
        waConfirmBtn: "التأكيد عبر واتساب"
      },

      faq: {
        title: "الأسئلة الشائعة",
        subtitle: "إجابات شاملة مستندة إلى المطوية الرسمية للعام الدراسي 2027–2028 والبيانات المعتمدة للمعهد.",
        searchPlaceholder: "ابحث في الأسئلة (مثل: التسجيل، الشروط، الحساب البنكي، الرسوم)...",
        allTopics: "جميع الموضوعات",
        notFound: "لم يتم العثور على سؤال مطابق. يُرجى التواصل مع الإدارة عبر واتساب.",
        items: [
          {
            topic: "التسجيل",
            status: "confirmed",
            q: "ما هي مواعيد التسجيل للعام الدراسي 2027–2028 وكيفية التقديم؟",
            a: "التسجيل مفتوح من 21 أكتوبر 2026 حتى 15 يناير 2027 (السعة 26 طالبة)، واختبار القبول يوم 17 يناير 2027، وإعلان النتائج يوم 23 يناير 2027. للتسجيل: أرسلي كلمة DAFTAR إلى واتساب 0878-8672-7425، ثم عبّئي الاستمارة الإلكترونية وحوّلي رسوم التسجيل Rp200.000 إلى بنك معاملات 305.0123.055 باسم BAROKAH ILMU BEKASI YYS."
          },
          {
            topic: "الشروط",
            status: "confirmed",
            q: "ما هي شروط وأوراق القبول المطلوبة؟",
            a: "مسلمة خريجة المرحلة المتوسطة، تعبئة الاستمارة الإلكترونية، تقديم 6 صور شخصية 4×6 بحجاب أسود وخلفية حمراء، صورة شهادة المتوسطة، صورة هوية الوالدين، صورة بطاقة العائلة، اجتياز اختبار القبول، الحضور مع ولي الأمر (الأب أو العم)، شهادة صحية بالخلو من مرض السل (TBC)، توقيع التعهد بالأنظمة، وسداد الرسوم الأولية قبل 31 يناير 2027."
          },
          {
            topic: "النظام التعليمي",
            status: "confirmed",
            q: "من هو المشرف العام وهيئة التدريس وما هو الجدول اليومي؟",
            a: "المشرف العام هو الأستاذ محفوظ عمري، ليسانس، وهيئة التدريس من خريجي معهد LIPIA جاكرتا ومعاهد التحفيظ. يسير الجدول اليومي من 03:30 فجراً حتى 22:00 ليلاً كل يوم عدا الأحد (الإجازة من عصر السبت حتى مساء الأحد)."
          },
          {
            topic: "السكن والمرافق",
            status: "confirmed",
            q: "هل السكن الداخلي إلزامي وما هي مرافق المعهد؟",
            a: "نعم، السكن الداخلي إلزامي. يضم المعهد 9 مرافق معتمدة: قاعة المعهد، 3 قاعات دراسية، 11 غرفة للطالبات وغرفة للمشرفة، المكتبة، المقصف، المصلى، قاعة الطعام، غسالتان، وحمّامان في كل غرفة."
          },
          {
            topic: "مدة الدراسة",
            status: "confirmed",
            q: "كم مدة الدراسة وهل يتوفر برنامج المعادلة (Paket C)؟",
            a: "مدة الدراسة 3 سنوات وتحصل الخريجة على إجازة المعهد، مع توفر برنامج المعادلة (Kejar Paket C) للراغبات وفرصة الخدمة لمدة سنة للخريجات المختارات."
          },
          {
            topic: "برنامج التحفيظ",
            status: "confirmed",
            q: "ما هو هدف الحفظ للطالبات؟",
            a: "إتمام حفظ 30 جزءاً من القرآن الكريم في مدة لا تقل عن 3 سنوات عبر 4 حلقات يومية، وتُمنح شهادة التحفيظ لمن تُتم حفظ القرآن كاملاً."
          },
          {
            topic: "المواد الدراسية",
            status: "confirmed",
            q: "ما هي المواد الدراسية الـ14 وبرامج المهارات النسائية؟",
            a: "14 مادة: العقيدة، التفسير، الحديث، الفقه، الأخلاق، التجويد، المحادثة، النحو، الصرف، حفظ المتون، البلاغة، الأدب، الكتابة، والقراءة. وبرامج المهارات النسائية تشمل الصحة والأشغال اليدوية والطبخ والتربية الأسرية باستقطاب مختصين."
          },
          {
            topic: "الرسوم والحساب",
            status: "confirmed",
            q: "كم تبلغ الرسوم الدراسية وما هو رقم الحساب البنكي الرسمي؟",
            a: "رسوم التسجيل Rp200.000، وإجمالي الرسوم الدراسية Rp8.850.000 (التأسيس Rp5.000.000، الزي Rp800.000، الكتب Rp1.200.000، شؤون الطالبات Rp1.000.000، والرسوم الشهرية Rp850.000). التحويل إلى بنك معاملات رقم 305.0123.055 فرع كاليمالانغ بيكاسي باسم BAROKAH ILMU BEKASI YYS."
          },
          {
            topic: "التواصل",
            status: "confirmed",
            q: "أين يقع مقر المعهد وكيف يمكن التواصل مع الإدارة؟",
            a: "مجمع موتيارا إنساني بلوك H 2–4، شارع كيلابا دوا، حي بادورينان، موستيكا جايا، مدينة بيكاسي. واتساب: 0878-8672-7425، إنستغرام: @mt_qurrota_ayun_bekasi."
          }
        ]
      },

      kontak: {
        title: "اتصل بنا",
        subtitle: "عنوان الإدارة ورقم واتساب الرسمي ورابط خرائط جوجل وحسابات التواصل ونموذج المراسلة.",
        infoHeading: "بيانات التواصل والإدارة",
        addressLabel: "عنوان الإدارة",
        waLabel: "واتساب الرسمي",
        igLabel: "حساب إنستغرام الرسمي",
        fbLabel: "صفحة فيسبوك الرسمية",
        fbNote: "يمكن البحث باسم الصفحة الرسمي على فيسبوك.",
        emailLabel: "الحساب البنكي الرسمي للتحويل",
        emailPlaceholder: "بنك معاملات 305.0123.055 (فرع كاليمالانغ، بيكاسي) باسم BAROKAH ILMU BEKASI YYS",
        mapTitle: "خريطة الموقع الرسمي للمعهد",
        mapBtnLabel: "فتح الموقع على خرائط جوجل",
        mapSubtext: "انقر لفتح الموقع الرسمي لمعهد تحفيظ قرة أعين بيكاسي على خرائط جوجل.",
        formTitle: "أرسل رسالة أو استفساراً",
        formDesc: "عبّئ النموذج التالي لإرسال رسالتك مباشرة إلى رقم واتساب الرسمي لإدارة المعهد.",
        fieldName: "الاسم الكامل (ولي الأمر / الطالبة)",
        fieldPhone: "رقم واتساب الفعّال",
        fieldTopic: "موضوع الاستفسار",
        fieldTopics: [
          "تسجيل الطالبات الجديدات 2027–2028",
          "تأكيد تحويل رسوم التسجيل Rp200.000",
          "المنهج وهدف حفظ 30 جزءاً والجدول اليومي",
          "زيارة مقر المعهد / استفسار آخر"
        ],
        fieldMessage: "رسالتك أو استفسارك",
        submitBtn: "إرسال الرسالة عبر واتساب",
        formSuccess: "تم تجهيز الرسالة! جارٍ فتح محادثة واتساب الرسمية للمعهد."
      },

      pendaftaran: {
        title: "تسجيل الطالبات الجديدات 2027–2028",
        subtitle: "تعليم داخلي إلزامي بمستوى الثانوية (خريجات المتوسطة) • السعة 26 طالبة • معهد تحفيظ قرة أعين بيكاسي.",
        statusBannerTitle: "تسجيل الطالبات الجديدات للعام الدراسي 2027–2028 (بمستوى الثانوية)",
        statusBannerText: "فترة التسجيل: من 21 أكتوبر 2026 حتى 15 يناير 2027، بسعة استيعابية 26 طالبة. أرسلي كلمة DAFTAR عبر واتساب 0878-8672-7425 للحصول على رابط الاستمارة الإلكترونية.",
        timelineTitle: "الجدول الزمني الرسمي للتسجيل 2027–2028",
        timeline: [
          { label: "فترة التسجيل", value: "21 أكتوبر 2026 – 15 يناير 2027", icon: "calendar" },
          { label: "اختبار القبول", value: "17 يناير 2027", icon: "bookOpen" },
          { label: "إعلان النتائج", value: "23 يناير 2027", icon: "award" },
          { label: "سداد الرسوم الأولية", value: "قبل 31 يناير 2027", icon: "checkCircle" }
        ],
        stepsTitle: "طريقة التسجيل والتحويل البنكي",
        steps: [
          "إرسال كلمة DAFTAR إلى رقم واتساب الرسمي: 0878-8672-7425.",
          "تعبئة استمارة التسجيل الإلكترونية عبر الرابط الذي سيُرسل عبر الرقم أعلاه.",
          "تحويل رسوم التسجيل وقدرها Rp200.000 إلى بنك معاملات رقم الحساب 305.0123.055 فرع كاليمالانغ، بيكاسي، باسم BAROKAH ILMU BEKASI YYS.",
          "تأكيد إيصال تحويل رسوم التسجيل فوراً عبر رقم واتساب 0878-8672-7425."
        ],
        requirementsTitle: "شروط القبول الرسمية",
        requirements: [
          "أن تكون طالبة مسلمة.",
          "تعبئة استمارة التسجيل الإلكترونية.",
          "استكمال المستندات: (أ) 6 صور شخصية 4×6 ملونة بحجاب أسود وخلفية حمراء؛ (ب) صورة شهادة المتوسطة (SMP)؛ (ج) صورة بطاقة هوية الوالدين؛ (د) صورة بطاقة العائلة.",
          "اجتياز اختبار القبول.",
          "حضور ومرافقة ولي أمر الطالبة (الأب أو العم).",
          "إحضار شهادة صحية تُثبت الخلو من مرض السل (TBC).",
          "توقيع تعهد بالالتزام بأنظمة وسياسات المعهد.",
          "سداد الرسوم التعليمية الأولية قبل تاريخ 31 يناير 2027."
        ],
        requirementsNote: "ملاحظة هامة: في حال عدم إتمام السداد خلال الموعد المحدد تُعتبر الطالبة منسحبة.",
        brochureTitle: "المطوية الرسمية للتسجيل 2027–2028",
        brochureSubtitle: "انقر على صور المطوية أدناه للتكبير والمراجعة التفصيلية.",
        quickFormTitle: "إرسال DAFTAR أو استفسار للجنة القبول عبر واتساب",
        quickFormDesc: "أو انقر مباشرة على الزر السريع لإرسال كلمة DAFTAR إلى رقم واتساب الرسمي 0878-8672-7425.",
        btnDaftarWa: "إرسال DAFTAR عبر واتساب الآن",
        btnCheckFee: "عرض تفاصيل الرسوم الدراسية",
        btnReadFaq: "قراءة الأسئلة الشائعة"
      }
    }
  }
};
