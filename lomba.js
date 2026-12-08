/* ============================================================
   lomba.js — Alentia
   Struktur mengikuti berkas asli: window.REAL_PROGRAMS_DB = [ { ... } ]
   Setiap objek: category, title, organizer, scale, deadline, guidebook, registerUrl, bg
   (+ field tambahan `note` berisi keterangan jadwal untuk ditampilkan).

   Format deadline:
   - "YYYY-MM-DD s.d. YYYY-MM-DD" = periode pendaftaran/pelaksanaan yang terverifikasi.
     Jika tanggal buka tidak diketahui, tanggal awal diisi 2026-12-07 (tanggal pemeriksaan).
   - "Berkala, cek situs resmi"    = program rutin tahunan; jadwal edisi berikutnya belum terverifikasi.
   - "Cek tanggal di tautan"       = lomba dibuka tetapi tanggalnya tidak tercantum jelas di sumber.

   Terakhir diperiksa: 7 Desember 2026.
   Tambah data: P("Kategori1;Kategori2", "Judul", "Penyelenggara", "Skala", "https://tautan", "deadline", "catatan")
   ============================================================ */
window.REAL_PROGRAMS_DB = (function () {
  var BG = {
    "Akademik": "linear-gradient(135deg, #dbeafe, #bfdbfe)",
    "Sains dan Teknologi": "linear-gradient(135deg, #cffafe, #a5f3fc)",
    "Matematika": "linear-gradient(135deg, #ede9fe, #ddd6fe)",
    "Bahasa dan Sastra": "linear-gradient(135deg, #fce7f3, #fbcfe8)",
    "Seni dan Desain": "linear-gradient(135deg, #ffedd5, #fed7aa)",
    "Olahraga": "linear-gradient(135deg, #d1fae5, #a7f3d0)",
    "Debat dan Public Speaking": "linear-gradient(135deg, #e0e7ff, #c7d2fe)",
    "Karya Tulis Ilmiah": "linear-gradient(135deg, #e0f2fe, #bae6fd)",
    "Bisnis dan Kewirausahaan": "linear-gradient(135deg, #fef9c3, #fef08a)",
    "Coding dan Pemrograman": "linear-gradient(135deg, #e0e7ff, #c7d2fe)",
    "Fotografi dan Videografi": "linear-gradient(135deg, #f3e8ff, #e9d5ff)",
    "Lingkungan dan Sosial": "linear-gradient(135deg, #dcfce7, #bbf7d0)",
    "Inovasi dan Penelitian": "linear-gradient(135deg, #fef3c7, #fde68a)",
    "Keagamaan": "linear-gradient(135deg, #ccfbf1, #99f6e4)",
    "Esports dan Game": "linear-gradient(135deg, #fae8ff, #f5d0fe)"
  };
  var ORDER = Object.keys(BG);
  var N = "Nasional", I = "Internasional", RANGE = "Kota/Kabupaten s.d. Nasional";
  var PP = "https://pusatprestasinasional.kemdikbud.go.id", KM = "https://kemenag.go.id";
  var BERKALA = "Berkala, cek situs resmi", NT = "Jadwal berubah tiap tahun, cek situs resmi";

  function P(cats, title, organizer, scale, url, deadline, note) {
    return cats.split(";").map(function (c) {
      return {
        category: c, title: title, organizer: organizer, scale: scale,
        deadline: deadline || BERKALA, guidebook: url, registerUrl: url,
        bg: BG[c], note: note || NT
      };
    });
  }

  return [].concat(
    /* ---- 1-5. Akademik, Sains, Matematika, Bahasa, Seni ---- */
    P("Akademik", "Olimpiade Sains Nasional (OSN)", "Pusat Prestasi Nasional, Kemendikdasmen", RANGE, PP, "2027-02-15 s.d. 2027-03-31", "Seleksi sekolah & OSN-K 2027; didaftarkan oleh sekolah"),
    P("Sains dan Teknologi", "OSN Bidang Sains (Fisika, Kimia, Biologi, Astronomi)", "Pusat Prestasi Nasional", RANGE, PP, "2027-02-15 s.d. 2027-03-31", "Seleksi sekolah & OSN-K 2027; didaftarkan oleh sekolah"),
    P("Matematika", "OSN Matematika", "Pusat Prestasi Nasional", RANGE, PP, "2027-02-15 s.d. 2027-03-31", "Seleksi sekolah & OSN-K 2027; didaftarkan oleh sekolah"),
    P("Akademik", "Kompetisi Sains Madrasah (KSM)", "Kementerian Agama RI", N, KM),
    P("Akademik;Sains dan Teknologi;Matematika", "Kompetisi Sains Ruangguru (KSR)", "Ruangguru", N, "https://ruangguru.com/event/kompetisi-sains", "", "Edisi 2026 ditutup 15 Sep 2026; edisi berikutnya belum terverifikasi"),
    P("Akademik;Debat dan Public Speaking", "World Scholar’s Cup", "World Scholar’s Cup", I, "https://www.scholarscup.org"),
    P("Akademik;Karya Tulis Ilmiah", "Dioscorides Student Competition 2027 (LKTI & Cerdas Cermat)", "HIMA Farmasi Klinis Universitas Bali Internasional", N, "https://linktr.ee/dsc.himafarmaaaunbi", "2026-10-29 s.d. 2026-12-12", "Gelombang 2 s.d. 12 Des 2026; pengumpulan karya LKTI 15–24 Jan 2027"),
    P("Akademik;Sains dan Teknologi;Karya Tulis Ilmiah;Seni dan Desain", "OSAGI Universitas Mulawarman (olimpiade, cerdas cermat, mading 3D, KTI, poster)", "Universitas Mulawarman", N, "https://osagiunmul.com", "2026-11-09 s.d. 2027-01-22", "Gelombang 1: 9 Nov–18 Des 2026; gelombang 2: 6–22 Jan 2027"),
    P("Akademik;Matematika;Sains dan Teknologi", "Infinity Science Competition (IFSC) 2026", "POSI", N, "https://posi.id/competitions/infinity-science-competition-ifsc-2026", "2026-12-07 s.d. 2026-12-11", "Lomba online 13 Des 2026; daftar mandiri s.d. 11 Des 2026"),
    P("Akademik;Matematika;Sains dan Teknologi", "Kompetisi Sains Madrasah (KSM) 2026 versi POSI (swasta, bukan KSM Kemenag)", "POSI", N, "https://posi.id/competitions/kompetisi-sains-madrasah-ksm-tahun-2026", "2026-12-07 s.d. 2026-12-18", "Lomba online 20 Des 2026; daftar mandiri s.d. 18 Des 2026"),
    P("Akademik;Matematika;Sains dan Teknologi;Bahasa dan Sastra", "BIRUNI International Olympiad 2026", "Global Next Generation Ltd (mitra: Kelas Olimpiade)", I, "https://kelasolimpiade.com/biruni", "2026-12-07 s.d. 2027-01-24", "Ujian online 31 Jan 2027; daftar individu atau kolektif"),
    P("Akademik;Matematika;Sains dan Teknologi;Bahasa dan Sastra;Coding dan Pemrograman", "12th OPSILON (Olimpiade Update Festival)", "Olimpiade Update Festival", N, "https://www.ou-festival.com/", "2026-10-01 s.d. 2026-12-31", "Penyisihan 16–17 Jan 2027, final 23–24 Jan 2027"),
    P("Sains dan Teknologi;Inovasi dan Penelitian", "Regeneron ISEF (International Science and Engineering Fair)", "Society for Science", I, "https://www.societyforscience.org/isef/"),
    P("Sains dan Teknologi;Coding dan Pemrograman", "World Robot Olympiad (WRO)", "WRO Association", I, "https://wro-association.org"),
    P("Sains dan Teknologi;Inovasi dan Penelitian", "FIRST Robotics Competition", "FIRST", I, "https://www.firstinspires.org"),
    P("Sains dan Teknologi;Fotografi dan Videografi;Inovasi dan Penelitian", "Breakthrough Junior Challenge", "Breakthrough Prize Foundation", I, "https://breakthroughjuniorchallenge.org"),
    P("Sains dan Teknologi;Lingkungan dan Sosial", "Stockholm Junior Water Prize", "Stockholm International Water Institute", I, "https://siwi.org/prizes/stockholmjuniorwaterprize/"),
    P("Sains dan Teknologi;Karya Tulis Ilmiah", "DESCOM 2027 (International DENTINE Scientific Essay Competition)", "BEM FKG Universitas Airlangga", I, "https://dentinefkg-unair.com", "2026-12-07 s.d. 2027-01-05", "Pendaftaran s.d. 5 Jan 2027; full paper maks. 8 Jan 2027"),
    P("Sains dan Teknologi", "CRYSTAL OKTAN ITB 2027 (Kompetisi Kimia)", "OKTAN ITB", N, "https://bit.ly/KITCrystalOKTAN2027", "2026-12-07 s.d. 2026-12-13", "Gelombang 3 s.d. 13 Des 2026; penyisihan 10 Jan 2027"),
    P("Sains dan Teknologi;Karya Tulis Ilmiah", "N-CEL Olimpiade, 12th Chemical Engineering Week", "Teknik Kimia Universitas Internasional Semen Indonesia", N, "https://www.ajanglomba.com/2026/10/lomba-sains-kti-dan-infografis-cew-12th.html", "2026-12-07 s.d. 2027-01-16", "Olimpiade 16 Jan–4 Feb 2027; cek batas daftar di tautan"),
    P("Sains dan Teknologi;Matematika;Coding dan Pemrograman", "7th International STEM Olympiad (menuju Lisbon 2027)", "Competzy", I, "https://stemolympiad.competzy.com", "2026-11-21 s.d. 2027-01-30", "Ujian kualifikasi 21 Nov 2026 atau 30 Jan 2027"),
    P("Sains dan Teknologi;Matematika", "Copernicus Olympiad (penyisihan online)", "Copernicus Olympiad", I, "https://copernicusolympiad.com", "2026-12-13 s.d. 2027-01-16", "Penyisihan 1: 13 Des 2026; penyisihan 2: 16 Jan 2027 (perkiraan)"),
    P("Matematika", "International Mathematical Olympiad (IMO)", "IMO Foundation", I, "https://www.imo-official.org"),
    P("Matematika", "SASMO (Singapore and Asian Schools Math Olympiad)", "SASMO / SIMCC", I, "https://sasmo.org", "2027-03-06 s.d. 2027-04-10", "Ujian utama (perkiraan); daftar via mitra resmi"),
    P("Matematika", "Mathematical Kangaroo (IKMC Indonesia)", "Association Kangourou Sans Frontières / KPM", I, "https://mathkangaroo.org", "2027-04-03 s.d. 2027-04-25", "Pelaksanaan (perkiraan); pendaftaran dibuka awal tahun"),
    P("Matematika", "Euclid Mathematics Contest", "CEMC, University of Waterloo", I, "https://cemc.uwaterloo.ca"),
    P("Matematika", "Canadian Pascal, Cayley & Fermat Contests 2027", "CEMC, University of Waterloo", I, "https://cemc.uwaterloo.ca/contests/pcf", "2026-12-07 s.d. 2027-02-02", "Lomba 24–25 Feb 2027; pemesanan sekolah s.d. 2 Feb 2027"),
    P("Matematika", "Kompetisi Matematika Nalaria Realistik (KMNR)", "Klinik Pendidikan MIPA (KPM)", N, "https://read1kpmseikhlasnya.com/", "2026-11-15 s.d. 2026-12-20", "Babak penyisihan"),
    P("Matematika", "Thailand International Mathematical Olympiad (TIMO), heat round", "TIMO (mitra Indonesia)", I, "https://www.olympiadchampion.com/", "2026-11-21 s.d. 2026-12-13", "Heat round online"),
    P("Matematika", "KOMPAS 2026, Kompetisi Matematika UAS (SMA/SMK se-Tapal Kuda)", "Universitas Al-Falah As-Sunniyah", "Provinsi", "https://wilayah5.ikahimatika.or.id/2026/11/kompas-2026-kompetisi-matematika-uas.html", "2026-12-07 s.d. 2026-12-13", "Pelaksanaan 13 Des 2026"),
    P("Matematika", "ITMC 2027 (International Talent Mathematics Contest)", "Klinik Pendidikan MIPA (KPM)", I, "https://read1kpmseikhlasnya.com/program/international-talent-mathematics-contest", "2026-12-07 s.d. 2026-12-27", "Round 1 online 27 Des 2026; final Bangkok 20–24 Feb 2027"),
    P("Matematika", "28th Undip’s Mathematics Competition (UMC) 2027", "HIMA Matematika Universitas Diponegoro", N, "https://umc-undip.com/", "2026-12-07 s.d. 2026-12-29", "Batch 3 s.d. 29 Des 2026; penyisihan 16 Jan 2027"),
    P("Matematika", "ANAVA #21 UGM (Olimpiade Statistika Matematika)", "HIMASTA UGM", N, "https://anavafest.com/", "2026-12-07 s.d. 2027-01-17", "Penyisihan 17 Jan, final 31 Jan 2027"),
    P("Matematika", "Gema Lomba Matematika (GLM) 2027", "HMJ Matematika Undiksha", N, "https://glmundiksha.id/", "2026-12-07 s.d. 2027-01-09", "Pendaftaran tutup 9 Jan 2027 pukul 23.59 WITA"),
    P("Matematika", "KOMET 2027, Kompetisi Matematika Universitas Subang (se-Jawa Barat)", "HIMAJUKA FKIP Universitas Subang", "Provinsi", "https://unsub.ac.id/2026/11/26/himajuka-fkip-universitas-subang-gelar-kompetisi-matematika-komet-2027-tingkat-sma-smk-ma-sederajat-se-jawa-barat/", "2026-12-07 s.d. 2027-01-30", "Pelaksanaan 30 Jan 2027"),
    P("Matematika;Seni dan Desain", "COCOMATH UNIBBA 2027 (olimpiade matematika & poster, Bandung Raya)", "FMIPA Universitas Bale Bandung (UNIBBA)", "Kota/Kabupaten", "https://www.ajanglomba.com/2026/12/lomba-poster-matematika-cocomath-unibba-2027.html", "2026-12-07 s.d. 2027-01-14", "Opening 14 Jan 2027; kuota poster 50 tim, cek tanggal di tautan"),
        P("Bahasa dan Sastra", "International Linguistics Olympiad (IOL)", "IOL", I, "https://ioling.org"),
    P("Bahasa dan Sastra;Karya Tulis Ilmiah", "Write the World (kompetisi menulis remaja)", "Write the World", I, "https://writetheworld.org"),
    P("Bahasa dan Sastra;Akademik", "ESOLIO 2027 (International English Olympiad)", "ABAK Academy & ESOLIO", I, "https://www.esolio.org/", "2026-10-28 s.d. 2027-01-30", "Batch 1 ditutup 30 Nov 2026; preliminary 30–31 Jan 2027, cek batch berikutnya"),
    P("Bahasa dan Sastra", "Hippo English Olympiad, 15th edition", "Hippo Contest", I, "https://hippo-thecontest.org/", "2027-03-20 s.d. 2027-03-22", "Babak penyisihan Asia-Pasifik; batas daftar belum terverifikasi"),
    P("Bahasa dan Sastra;Debat dan Public Speaking", "HECTION 14.0 (English Competition: newscasting, storytelling, debate, essay, speech)", "Polytechnic English Conversation Club, Politeknik Negeri Semarang", N, "https://www.ajanglomba.com/2026/11/kompetisi-bahasa-inggris-hection-14.html", "2026-12-07 s.d. 2027-01-28", "Lomba 28–30 Jan 2027; cek batas daftar di tautan"),
    P("Bahasa dan Sastra", "Lomba Puisi Pelajar Ramadhan 2027 (gratis)", "Majelis Sastra Bandung & Forum Sastra Bandung", N, "https://eljabar.com/sambut-ramadhan-2027-majelis-sastra-bandung-dan-fsb-gelar-lomba-puisi-pelajar-se-indonesia-hadiah-hingga-rp500-ribu/", "2026-12-07 s.d. 2027-02-10", "Pendaftaran & pengiriman karya; bisa ditutup lebih awal jika kuota penuh"),
    P("Bahasa dan Sastra", "Kompetisi Baca Puisi Nasional 2027", "Pemuda Internasional", N, "https://pemudainternasional.com/kbpn", "2026-11-21 s.d. 2027-01-18", "Karya dikumpulkan s.d. 21 Jan 2027"),
    P("Bahasa dan Sastra", "KOSA KATA (Kompetisi Sastra & Kreativitas Tulis, puisi & cerpen)", "Olimpiade Update Festival", N, "https://www.ou-festival.com/", "2026-10-01 s.d. 2026-12-24", "Pendaftaran s.d. 24 Des 2026"),
    P("Seni dan Desain", "Festival dan Lomba Seni Siswa Nasional (FLS2N)", "Pusat Prestasi Nasional", RANGE, PP),
    P("Seni dan Desain", "DENTINE 2027 International Poster Competition", "BEM FKG Universitas Airlangga", I, "https://dentinefkg-unair.com", "2026-12-07 s.d. 2027-01-08", "Pendaftaran s.d. 8 Jan 2027"),
    P("Seni dan Desain", "KOMPAS (Kompetisi Poster Kreatif Nasional)", "Olimpiade Update Festival", N, "https://www.ou-festival.com/", "2026-10-01 s.d. 2026-12-31", "Unggah poster s.d. 10 Jan 2027"),
    P("Seni dan Desain;Karya Tulis Ilmiah", "IMP UNDIP FAIR 2027 (esai nasional & poster digital)", "Ikatan Mahasiswa UNDIP Pemalang", N, "https://www.ajanglomba.com/2026/11/lomba-poster-esai-nasional-imp-undip-fair-2027.html", "Cek tanggal di tautan", "Tanggal belum tercantum jelas di sumber"),
    P("Seni dan Desain", "Lomba Poster Digital BEEang ID 2026 (Road to IYC 2027)", "PT BEEang Cipta Raya", N, "https://www.ajanglomba.com/2026/11/lomba-poster-digital-beeang-id-2026.html", "Cek tanggal di tautan", "Gratis, usia 16–27 tahun"),
    P("Seni dan Desain", "Lomba Ilustrasi Karakter KALA & KINA 2027", "TSU", N, "https://www.ajanglomba.com/2026/12/lomba-ilustrasi-karakter-kala-kina-2027.html", "2026-12-01 s.d. 2026-12-31", "Unggah karya 1–31 Des 2026"),
    P("Seni dan Desain", "Sayembara Logo HUT ke-70 Kalimantan Barat", "Dispora Provinsi Kalimantan Barat", "Provinsi", "https://luarkampus.id/events/1421", "2026-12-06 s.d. 2026-12-11", "Deadline 11 Des 2026"),
    P("Seni dan Desain", "Indonesia–Canada 75th Anniversary Logo Competition", "Kedutaan Besar Kanada di Jakarta", N, "https://luarkampus.id/events/1419", "2026-12-01 s.d. 2026-12-13", "Deadline 13 Des 2026"),
    P("Seni dan Desain", "DIGINATION Komik AI Competition", "OJK Provinsi Sumatera Selatan & Gen LIMAS", N, "https://luarkampus.id/events/1412", "2026-12-04 s.d. 2026-12-31", "Deadline 31 Des 2026"),

    /* ---- 6. Olahraga ---- */
    P("Olahraga", "Olimpiade Olahraga Siswa Nasional (O2SN)", "Pusat Prestasi Nasional", RANGE, PP),
    P("Olahraga", "Honda DBL (liga basket pelajar)", "DBL Indonesia", N, "https://dblindonesia.com"),
    P("Olahraga;Esports dan Game", "BSI FLASH (lomba olahraga & esports SMA/SMK)", "Bank Syariah Indonesia", N, "https://bsiflash.com", "", "Edisi 2026; cek jadwal edisi berikutnya"),

    /* ---- 7. Debat dan Public Speaking ---- */
    P("Debat dan Public Speaking", "Lomba Debat Bahasa Indonesia (LDBI)", "Pusat Prestasi Nasional & BPTI", N, PP, "", "Edisi 2026: 16 Feb–31 Mar 2026 (lewat sekolah); edisi 2027 cek portal"),
    P("Debat dan Public Speaking", "ESU International Public Speaking Competition", "English-Speaking Union", I, "https://www.esu.org"),
    P("Debat dan Public Speaking", "National Debate Competition: Voice of Tomorrow", "Universitas Esa Unggul", N, "https://luarkampus.id/events", "2026-11-24 s.d. 2027-01-10", "Deadline 10 Jan 2027"),
    P("Debat dan Public Speaking;Bisnis dan Kewirausahaan;Karya Tulis Ilmiah;Akademik", "KOMPeK 29 FEB UI (economic quiz, business challenge, research paper, debate)", "FEB Universitas Indonesia", N, "https://www.ambisbelajar.com/2026/11/kompek-29-feb-ui-2026-lomba-ekonomi-sma.html", "2026-12-07 s.d. 2026-12-18", "Pengumpulan karya s.d. 18 Des 2026; seleksi nasional 25–29 Jan 2027"),

    /* ---- 8. Karya Tulis Ilmiah ---- */
    P("Karya Tulis Ilmiah;Inovasi dan Penelitian", "Olimpiade Penelitian Siswa Indonesia (OPSI)", "Pusat Prestasi Nasional", N, PP),
    P("Karya Tulis Ilmiah", "Karya Tulis Ilmiah 2026 BEM Universitas Majalengka", "BEM Universitas Majalengka", N, "https://luarkampus.id/events/1420", "2026-12-05 s.d. 2026-12-17", "Deadline 17 Des 2026"),
    P("Karya Tulis Ilmiah", "National Future Fest Essay Competition 2027 (NaFFEC)", "IRIS Spacehub", N, "https://luarkampus.id/events/1408", "2026-12-05 s.d. 2026-12-15", "Deadline 15 Des 2026"),
    P("Karya Tulis Ilmiah;Lingkungan dan Sosial;Fotografi dan Videografi", "Young Reporters for the Environment (YRE)", "Foundation for Environmental Education", I, "https://yre.global"),

    /* ---- 9. Bisnis dan Kewirausahaan ---- */
    P("Bisnis dan Kewirausahaan", "Diamond Challenge (High School Entrepreneurship)", "University of Delaware", I, "https://diamondchallenge.org"),
    P("Bisnis dan Kewirausahaan", "Wharton Global High School Investment Competition", "Wharton Global Youth", I, "https://globalyouth.wharton.upenn.edu"),
        /* ---- 10. Coding dan Pemrograman ---- */
    P("Coding dan Pemrograman", "OSN Informatika", "Pusat Prestasi Nasional", RANGE, PP, "2027-02-15 s.d. 2027-03-31", "Seleksi sekolah & OSN-K 2027; didaftarkan oleh sekolah"),
    P("Coding dan Pemrograman", "Olimpiade AI SMA", "Pusat Prestasi Nasional", N, PP),
    P("Coding dan Pemrograman", "International Olympiad in Informatics (IOI)", "IOI", I, "https://ioinformatics.org"),
    P("Coding dan Pemrograman;Inovasi dan Penelitian", "Technovation Girls", "Technovation", I, "https://technovationchallenge.org"),
    P("Coding dan Pemrograman", "Bebras Computational Thinking Challenge", "Bebras", I, "https://www.bebras.org"),
    P("Coding dan Pemrograman", "USA Computing Olympiad (USACO)", "USACO", I, "https://usaco.org"),
    P("Coding dan Pemrograman", "Codeforces Rounds", "Codeforces", I, "https://codeforces.com", "", "Kontes rutin tiap pekan, lihat jadwal di situs"),
    P("Coding dan Pemrograman", "AtCoder Beginner Contest", "AtCoder", I, "https://atcoder.jp", "", "Kontes rutin tiap pekan, lihat jadwal di situs"),
    P("Coding dan Pemrograman", "Hackathon remaja (Hack Club)", "Hack Club", I, "https://hackathons.hackclub.com"),

    /* ---- 11. Fotografi dan Videografi ---- */
    P("Fotografi dan Videografi", "Sony World Photography Awards, kategori Youth", "World Photography Organisation", I, "https://www.worldphoto.org"),
    P("Fotografi dan Videografi", "UGC (User Generated Content) Competition", "Universitas Bunda Mulia & Amaterasun", N, "https://luarkampus.id/events/1410", "2026-12-05 s.d. 2026-12-17", "Deadline 17 Des 2026"),
    P("Fotografi dan Videografi", "Lomba Fotografi & Video BAKTI Komdigi 2026", "BAKTI Kementerian Komunikasi dan Digital", N, "https://www.ajanglomba.com/2026/12/lomba-fotografi-video-bakti-komdigi-2026.html", "2026-11-30 s.d. 2026-12-15", "Pendaftaran & pengumpulan karya; pengumuman 21 Des 2026"),
    P("Fotografi dan Videografi;Karya Tulis Ilmiah", "Lomba Karya Jurnalistik & Fotografi Kementerian ESDM 2026", "Kementerian ESDM", N, "https://bit.ly/LombaJurnalistikFotografi2026ESDM", "2026-11-09 s.d. 2026-12-09", "Pengiriman karya s.d. 9 Des 2026 pukul 23.59 WIB"),

    /* ---- 12. Lingkungan dan Sosial ---- */
    P("Lingkungan dan Sosial;Inovasi dan Penelitian", "The Earth Prize", "The Earth Prize", I, "https://www.theearthprize.org"),
    P("Lingkungan dan Sosial", "Zayed Sustainability Prize (kategori Global High Schools)", "Zayed Sustainability Prize", I, "https://zayedsustainabilityprize.com"),
    P("Lingkungan dan Sosial", "YOUTH4CHANGE 2026", "Yayasan PLATO", N, "https://luarkampus.id/events/1414", "2026-12-03 s.d. 2026-12-11", "Deadline 11 Des 2026"),

    /* ---- 13. Inovasi dan Penelitian ---- */
    P("Inovasi dan Penelitian;Sains dan Teknologi", "Conrad Challenge", "Conrad Foundation", I, "https://www.conradchallenge.org"),
    P("Inovasi dan Penelitian;Lingkungan dan Sosial", "Genius Olympiad", "SUNY Oswego", I, "https://geniusolympiad.org"),
    P("Inovasi dan Penelitian", "Mechanical and Technological Research Innovation", "HMM Fakultas Teknik Universitas Hasanuddin", N, "https://luarkampus.id/events", "2026-11-22 s.d. 2027-01-10", "Deadline 10 Jan 2027"),

    /* ---- 14. Keagamaan ---- */
    P("Keagamaan", "Pekan Olahraga dan Seni Antar Madrasah Nasional (Aksioma)", "Kementerian Agama RI", N, KM),
    P("Keagamaan", "Lomba Tahfidz Al-Qur’an 30 Juz Online Nasional ke-5", "Yayasan Amaliah Astra", N, "https://luarkampus.id/events/1406", "2026-12-01 s.d. 2026-12-15", "Deadline 15 Des 2026"),

    /* ---- 15. Esports dan Game ---- */
    P("Esports dan Game", "GOGOGO School Championship (Mobile Legends SMA)", "GOGOGO.id (berlisensi PBESI)", N, "https://gogogo.id/events/GSC", "", "Edisi 2025/26: pendaftaran 1–14 Des 2025; edisi berikutnya cek situs"),
    P("Esports dan Game", "IESF World Esports Championship", "International Esports Federation", I, "https://iesf.org", "", "Ikut melalui federasi esports nasional; cek situs resmi")
  ).sort(function (a, b) { return ORDER.indexOf(a.category) - ORDER.indexOf(b.category); });
})();
