window.REAL_PROGRAMS_DB = [];

(function() {
  var DATA_LOMBA = {
    "Akademik": [
      { t: "Olimpiade Sains Nasional (OSN) Ekonomi & Geografi", o: "Puspresnas Kemendikdasmen RI", g: "https://kemdikbud.go.id", r: "https://kemdikbud.go.id" },
      { t: "Kompetisi Sains Ruangguru (KSR) SMA/SMK", o: "Ruangguru Indonesia", g: "https://ruangguru.com", r: "https://ruangguru.com" },
      { t: "UI Academic & Social Olympiad", o: "BEM Universitas Indonesia", g: "https://ui.ac.id", r: "https://ui.ac.id" },
      { t: "Gadjah Mada Economic & Social Olympiad", o: "FEB Universitas Gadjah Mada", g: "https://ugm.ac.id", r: "https://ugm.ac.id" },
      { t: "Airlangga Academic Competition (AAC)", o: "Universitas Airlangga", g: "https://unair.ac.id", r: "https://unair.ac.id" },
      { t: "Olimpiade Kebumian & Astronomi Nasional", o: "BPTI Kemendikdasmen RI", g: "https://kemdikbud.go.id", r: "https://kemdikbud.go.id" },
      { t: "Indonesian Youth Academic Olympiad (IYAO)", o: "Pelatihan Olimpiade Sains Indonesia (POSI)", g: "https://posi.id", r: "https://posi.id" },
      { t: "National Social Science Olympiad (NSSO)", o: "FISIP Universitas Brawijaya", g: "https://ub.ac.id", r: "https://ub.ac.id" }
    ],
    "Sains dan Teknologi": [
      { t: "Olimpiade Sains Nasional (OSN) Fisika, Kimia & Biologi", o: "BPTI Puspresnas RI", g: "https://kemdikbud.go.id", r: "https://kemdikbud.go.id" },
      { t: "Indonesia Science Project Olympiad (ISPO)", o: "Eduversal Indonesia", g: "https://ispo.or.id", r: "https://ispo.or.id" },
      { t: "Kalbe Junior Scientist Award (KJSA)", o: "PT Kalbe Farma Tbk", g: "https://kalbe.co.id", r: "https://kalbe.co.id" },
      { t: "ITB Physics & Science Competition", o: "FMIPA Institut Teknologi Bandung", g: "https://itb.ac.id", r: "https://itb.ac.id" },
      { t: "IPB Science & Biotech Youth Challenge", o: "FMIPA IPB University", g: "https://ipb.ac.id", r: "https://ipb.ac.id" },
      { t: "ITS Robotics & Applied Science Olympiad", o: "Institut Teknologi Sepuluh Nopember", g: "https://its.ac.id", r: "https://its.ac.id" },
      { t: "International Junior Science Olympiad (IJSO) Selection", o: "Puspresnas Kemendikdasmen RI", g: "https://kemdikbud.go.id", r: "https://kemdikbud.go.id" },
      { t: "National Chemistry & Biology Challenge UI", o: "FMIPA Universitas Indonesia", g: "https://ui.ac.id", r: "https://ui.ac.id" }
    ],
    "Matematika": [
      { t: "Olimpiade Sains Nasional (OSN) Matematika", o: "Puspresnas Kemendikdasmen RI", g: "https://kemdikbud.go.id", r: "https://kemdikbud.go.id" },
      { t: "Kompetisi Matematika Nalaria Realistik (KMNR)", o: "Klinik Pendidikan MIPA (KPM)", g: "https://kpmseikhlasnya.com", r: "https://kpmseikhlasnya.com" },
      { t: "LOGIKA UI — Lomba dan Kegiatan Matematika", o: "Departemen Matematika FMIPA UI", g: "https://ui.ac.id", r: "https://ui.ac.id" },
      { t: "Lomba Matematika Nasional (LMNas) UGM", o: "FMIPA Universitas Gadjah Mada", g: "https://ugm.ac.id", r: "https://ugm.ac.id" },
      { t: "OMITS — Olimpiade Matematika ITS", o: "Himatika ITS Surabaya", g: "https://its.ac.id", r: "https://its.ac.id" },
      { t: "International Mathematics Olympiad (IMO) Pelatnas", o: "BPTI Kemendikdasmen RI", g: "https://kemdikbud.go.id", r: "https://kemdikbud.go.id" },
      { t: "Kangaroo Math Competition Indonesia", o: "KPM & Kangourou Sans Frontieres", g: "https://kpmseikhlasnya.com", r: "https://kpmseikhlasnya.com" },
      { t: "UNPAD Math & Logic Olympiad", o: "FMIPA Universitas Padjadjaran", g: "https://unpad.ac.id", r: "https://unpad.ac.id" }
    ],
    "Bahasa dan Sastra": [
      { t: "FLS2N Baca Puisi & Cipta Cerpen SMA/SMK", o: "Puspresnas Kemendikdasmen RI", g: "https://kemdikbud.go.id", r: "https://kemdikbud.go.id" },
      { t: "Bulan Bahasa dan Sastra Nasional", o: "Badan Pengembangan dan Pembinaan Bahasa", g: "https://kemdikbud.go.id", r: "https://kemdikbud.go.id" },
      { t: "National English Olympiad (NEO)", o: "BNEC BINUS University", g: "https://mybnec.org", r: "https://mybnec.org" },
      { t: "UI Literature & Essay Festival", o: "FIB Universitas Indonesia", g: "https://ui.ac.id", r: "https://ui.ac.id" },
      { t: "UGM Bulan Bahasa & Sastra Pelajar", o: "FIB Universitas Gadjah Mada", g: "https://ugm.ac.id", r: "https://ugm.ac.id" },
      { t: "Japanese & Korean Language Speech Contest", o: "The Japan Foundation Jakarta", g: "https://jpf.go.jp", r: "https://jpf.go.jp" },
      { t: "Lomba Menulis Cerpen & Esai Sastra Nasional", o: "Perpustakaan Nasional RI", g: "https://perpusnas.go.id", r: "https://perpusnas.go.id" },
      { t: "Asian English Olympics (AEO) Storytelling & Essay", o: "BINUS English Club", g: "https://mybnec.org", r: "https://mybnec.org" }
    ],
    "Seni dan Desain": [
      { t: "FLS2N Desain Poster, Kriya & Komik Digital", o: "Puspresnas Kemendikdasmen RI", g: "https://kemdikbud.go.id", r: "https://kemdikbud.go.id" },
      { t: "ITB Art & Design Youth Competition", o: "FSRD Institut Teknologi Bandung", g: "https://itb.ac.id", r: "https://itb.ac.id" },
      { t: "ISI Yogyakarta Youth Visual Art & Design", o: "Institut Seni Indonesia Yogyakarta", g: "https://isi.ac.id", r: "https://isi.ac.id" },
      { t: "Astra Honda Motor Creative Poster Award", o: "PT Astra Honda Motor", g: "https://astra-honda.com", r: "https://astra-honda.com" },
      { t: "Lomba Desain Grafis & Ilustrasi Digital Pelajar", o: "Kementerian Pariwisata & Ekonomi Kreatif", g: "https://kemenparekraf.go.id", r: "https://kemenparekraf.go.id" },
      { t: "IKJ Young Creative Design Festival", o: "Institut Kesenian Jakarta", g: "https://ikj.ac.id", r: "https://ikj.ac.id" },
      { t: "International Youth Digital Art & Poster Biennale", o: "UNESCO Youth Creative Network", g: "https://unesco.org", r: "https://unesco.org" },
      { t: "BINUS School of Design Youth Challenge", o: "BINUS University", g: "https://binus.ac.id", r: "https://binus.ac.id" }
    ],
    "Olahraga": [
      { t: "Olimpiade Olahraga Siswa Nasional (O2SN) SMA/SMK", o: "Puspresnas Kemendikdasmen RI", g: "https://kemdikbud.go.id", r: "https://kemdikbud.go.id" },
      { t: "Development Basketball League (DBL) Indonesia", o: "DBL Indonesia", g: "https://dbl.id", r: "https://dbl.id" },
      { t: "Pekan Olahraga Pelajar Daerah / Nasional (POPDA/POPNAS)", o: "Kementerian Pemuda dan Olahraga RI", g: "https://kemenpora.go.id", r: "https://kemenpora.go.id" },
      { t: "Blibli / Djarum Badminton Junior Cup", o: "PB Djarum & PBSI", g: "https://pbdjarum.org", r: "https://pbdjarum.org" },
      { t: "Liga Futsal Pelajar Nusantara", o: "Federasi Futsal Indonesia (FFI)", g: "https://pssi.org", r: "https://pssi.org" },
      { t: "Kejuaraan Nasional Atletik Pelajar", o: "PB PASI & Kemenpora RI", g: "https://kemenpora.go.id", r: "https://kemenpora.go.id" },
      { t: "ASEAN School Games (ASG) Selection", o: "Kemenpora & Puspresnas RI", g: "https://kemenpora.go.id", r: "https://kemdikbud.go.id" },
      { t: "Piala Menpora Pelajar Pencak Silat & Karate", o: "IPSI & FORKI Nasional", g: "https://kemenpora.go.id", r: "https://kemenpora.go.id" }
    ],
    "Debat dan Public Speaking": [
      { t: "Lomba Debat Bahasa Indonesia (LDBI)", o: "Puspresnas Kemendikdasmen RI", g: "https://kemdikbud.go.id", r: "https://kemdikbud.go.id" },
      { t: "National Schools Debating Championship (NSDC)", o: "Puspresnas Kemendikdasmen RI", g: "https://kemdikbud.go.id", r: "https://kemdikbud.go.id" },
      { t: "Asian English Olympics (AEO) Speech & Debate", o: "BINUS English Club", g: "https://mybnec.org", r: "https://mybnec.org" },
      { t: "Indonesian Varsities English Debate (IVED) High School", o: "Universitas Indonesia", g: "https://ui.ac.id", r: "https://ui.ac.id" },
      { t: "Gadjah Mada Debating Championship (GMDC)", o: "Universitas Gadjah Mada", g: "https://ugm.ac.id", r: "https://ugm.ac.id" },
      { t: "World Schools Debating Championships (WSDC) Selection", o: "Puspresnas Kemendikdasmen RI", g: "https://kemdikbud.go.id", r: "https://kemdikbud.go.id" },
      { t: "MPR RI Lomba Pidato & Cerdas Cermat Empat Pilar", o: "Sekretariat Jenderal MPR RI", g: "https://mpr.go.id", r: "https://mpr.go.id" },
      { t: "ALSA E-Comp English Debate & Speech UI", o: "ALSA LC Universitas Indonesia", g: "https://ui.ac.id", r: "https://ui.ac.id" }
    ]
  };
  var DATA_LOMBA_2 = {
    "Karya Tulis Ilmiah": [
      { t: "Olimpiade Penelitian Siswa Indonesia (OPSI)", o: "Puspresnas Kemendikdasmen RI", g: "https://kemdikbud.go.id", r: "https://kemdikbud.go.id" },
      { t: "Lomba Karya Ilmiah Remaja (LKIR) BRIN", o: "Badan Riset dan Inovasi Nasional (BRIN)", g: "https://brin.go.id", r: "https://brin.go.id" },
      { t: "Lomba Karya Tulis Ilmiah Nasional (LKTIN) UGM", o: "Universitas Gadjah Mada", g: "https://ugm.ac.id", r: "https://ugm.ac.id" },
      { t: "UI Scientific Paper & Essay Competition", o: "Universitas Indonesia", g: "https://ui.ac.id", r: "https://ui.ac.id" },
      { t: "IPB Youth Scientific Paper Competition", o: "IPB University", g: "https://ipb.ac.id", r: "https://ipb.ac.id" },
      { t: "UNDIP National Scientific Writing Olympiad", o: "Universitas Diponegoro", g: "https://undip.ac.id", r: "https://undip.ac.id" },
      { t: "International Science and Invention Fair (ISIF)", o: "Indonesian Young Scientist Association (IYSA)", g: "https://iysa.or.id", r: "https://iysa.or.id" },
      { t: "LKTIN Bank Indonesia & Kebanksentralan Pelajar", o: "Bank Indonesia Institute", g: "https://bi.go.id", r: "https://bi.go.id" }
    ],
    "Bisnis dan Kewirausahaan": [
      { t: "Festival Inovasi dan Kewirausahaan Siswa Indonesia (FIKSI)", o: "Puspresnas Kemendikdasmen RI", g: "https://kemdikbud.go.id", r: "https://kemdikbud.go.id" },
      { t: "Young Entrepreneur Challenge Prasetya Mulya", o: "Universitas Prasetiya Mulya", g: "https://prasetiyamulya.ac.id", r: "https://prasetiyamulya.ac.id" },
      { t: "Ideation Business Plan Competition ITB", o: "SBM Institut Teknologi Bandung", g: "https://itb.ac.id", r: "https://itb.ac.id" },
      { t: "UI Youth Business Plan & Case Competition", o: "FEB Universitas Indonesia", g: "https://ui.ac.id", r: "https://ui.ac.id" },
      { t: "Gadjah Mada Business Case & Plan Pelajar", o: "FEB Universitas Gadjah Mada", g: "https://ugm.ac.id", r: "https://ugm.ac.id" },
      { t: "Ciputra Youth Entrepreneurship Competition", o: "Universitas Ciputra Surabaya", g: "https://uc.ac.id", r: "https://uc.ac.id" },
      { t: "Junior Achievement Indonesia Student Company", o: "Prestasi Junior Indonesia", g: "https://prestasijunior.org", r: "https://prestasijunior.org" },
      { t: "ASEAN Young Entrepreneurs & Startup Pitch", o: "Kementerian Koperasi & UKM RI", g: "https://kemenkopukm.go.id", r: "https://kemenkopukm.go.id" }
    ],
    "Coding dan Pemrograman": [
      { t: "Olimpiade Sains Nasional (OSN) Bidang Informatika", o: "Puspresnas Kemendikdasmen RI", g: "https://kemdikbud.go.id", r: "https://kemdikbud.go.id" },
      { t: "TOKI Indonesian NOI / Pelatnas Komputer", o: "Ikatan Alumni TOKI", g: "https://toki.id", r: "https://toki.id" },
      { t: "COMPFEST Junior Competitive Programming", o: "Fasilkom Universitas Indonesia", g: "https://compfest.id", r: "https://compfest.id" },
      { t: "Schematics National Logic & Programming ITS", o: "Teknik Informatika ITS", g: "https://its.ac.id", r: "https://its.ac.id" },
      { t: "Arkavidia Competitive Programming ITB", o: "HMIF Institut Teknologi Bandung", g: "https://itb.ac.id", r: "https://itb.ac.id" },
      { t: "International Olympiad in Informatics (IOI) Selection", o: "BPTI Kemendikdasmen RI", g: "https://kemdikbud.go.id", r: "https://kemdikbud.go.id" },
      { t: "Bebras Indonesia Computational Thinking Challenge", o: "Bebras Indonesia Biro Universitas", g: "https://bebras.or.id", r: "https://bebras.or.id" },
      { t: "Hackathon Pelajar & Digital Talent Komdigi", o: "Kementerian Komunikasi dan Digital RI", g: "https://komdigi.go.id", r: "https://komdigi.go.id" }
    ],
    "Fotografi dan Videografi": [
      { t: "FLS2N Fotografi & Film Pendek SMA/SMK", o: "Puspresnas Kemendikdasmen RI", g: "https://kemdikbud.go.id", r: "https://kemdikbud.go.id" },
      { t: "Festival Film Pelajar Jogja (FFPJ)", o: "Komunitas Film Pelajar Indonesia", g: "https://ffpj.or.id", r: "https://ffpj.or.id" },
      { t: "Lomba Video Kreatif Edukasi Kemendikdasmen", o: "Kemendikdasmen RI", g: "https://kemdikbud.go.id", r: "https://kemdikbud.go.id" },
      { t: "Festival Film Indonesia (FFI) Kategori Pelajar", o: "Komite FFI & Kemendikdasmen", g: "https://festivalfilm.id", r: "https://festivalfilm.id" },
      { t: "Kompas Muda Youth Photography & Short Movie", o: "Harian Kompas", g: "https://kompas.id", r: "https://kompas.id" },
      { t: "Canon PhotoMarathon Indonesia Youth", o: "PT Datascrip & Canon Indonesia", g: "https://id.canon", r: "https://id.canon" },
      { t: "UMN Film & Photography Youth Festival", o: "Universitas Multimedia Nusantara", g: "https://umn.ac.id", r: "https://umn.ac.id" },
      { t: "ASEAN Youth Short Film & Documentary Award", o: "ASEAN Foundation", g: "https://aseanfoundation.org", r: "https://aseanfoundation.org" }
    ],
    "Lingkungan dan Sosial": [
      { t: "Toyota Eco Youth (TEY) Competition", o: "PT Toyota-Astra Motor", g: "https://astra.co.id", r: "https://astra.co.id" },
      { t: "Youth Sustainability & Climate Challenge", o: "Kementerian Lingkungan Hidup RI", g: "https://menlhk.go.id", r: "https://menlhk.go.id" },
      { t: "Indonesian Youth SDGs Summit", o: "SDGs Bappenas Youth Network", g: "https://bappenas.go.id", r: "https://bappenas.go.id" },
      { t: "Pertamina Muda & Green Energy Innovation", o: "PT Pertamina (Persero)", g: "https://pertamina.com", r: "https://pertamina.com" },
      { t: "WWF Indonesia Youth Conservation Challenge", o: "WWF-Indonesia", g: "https://wwf.id", r: "https://wwf.id" },
      { t: "UNICEF Indonesia Youth Social Action", o: "UNICEF Indonesia", g: "https://unicef.org", r: "https://unicef.org" },
      { t: "Palang Merah Remaja (PMR) Jumbara Nasional", o: "Palang Merah Indonesia (PMI)", g: "https://pmi.or.id", r: "https://pmi.or.id" },
      { t: "Global Youth Climate & Social Innovation Award", o: "UNDP Youth Co:Lab", g: "https://undp.org", r: "https://undp.org" }
    ],
    "Inovasi dan Penelitian": [
      { t: "National Young Inventors Award (NYIA)", o: "Badan Riset dan Inovasi Nasional (BRIN)", g: "https://brin.go.id", r: "https://brin.go.id" },
      { t: "Lomba Kompetensi Siswa (LKS) SMK Nasional", o: "Puspresnas Kemendikdasmen RI", g: "https://kemdikbud.go.id", r: "https://kemdikbud.go.id" },
      { t: "Astra Honda Motor Best Student (AHMBS)", o: "PT Astra Honda Motor", g: "https://astra-honda.com", r: "https://astra-honda.com" },
      { t: "World Young Inventors Exhibition (WYIE) Selection", o: "IYSA & BRIN Indonesia", g: "https://iysa.or.id", r: "https://iysa.or.id" },
      { t: "Tanoto Student Research Award (TSRA)", o: "Tanoto Foundation", g: "https://tanotofoundation.org", r: "https://tanotofoundation.org" },
      { t: "Samsung Solve for Tomorrow Indonesia", o: "Samsung Electronics Indonesia", g: "https://samsung.com", r: "https://samsung.com" },
      { t: "ITB Innovation & Engineering Youth Challenge", o: "Institut Teknologi Bandung", g: "https://itb.ac.id", r: "https://itb.ac.id" },
      { t: "International Exhibition for Young Inventors (IEYI)", o: "BRIN Indonesia", g: "https://brin.go.id", r: "https://brin.go.id" }
    ],
    "Keagamaan": [
      { t: "Musabaqah Tilawatil Quran (MTQ) Pelajar Nasional", o: "Kementerian Agama RI", g: "https://kemenag.go.id", r: "https://kemenag.go.id" },
      { t: "Madrasah Young Researchers Supercamp (MYRES)", o: "Direktorat KSKK Madrasah Kemenag RI", g: "https://kemenag.go.id", r: "https://kemenag.go.id" },
      { t: "Kompetisi Sains Madrasah (KSM) Terintegrasi", o: "Kementerian Agama RI", g: "https://kemenag.go.id", r: "https://kemenag.go.id" },
      { t: "Pentas PAI (Pekan Keterampilan & Seni Pendidikan Agama Islam)", o: "Ditjen Pendis Kemenag RI", g: "https://kemenag.go.id", r: "https://kemenag.go.id" },
      { t: "Olimpiade Bahasa Arab (OBA) Nasional Pelajar", o: "Forum MGMP Bahasa Arab Se-Indonesia", g: "https://kemenag.go.id", r: "https://kemenag.go.id" },
      { t: "Pesparawi & Lomba Paduan Suara Rohani Pelajar", o: "Ditjen Bimas Kristen Kemenag RI", g: "https://kemenag.go.id", r: "https://kemenag.go.id" },
      { t: "Utsawa Dharmagita & Swayamvara Tripitaka Pelajar", o: "Kementerian Agama RI", g: "https://kemenag.go.id", r: "https://kemenag.go.id" },
      { t: "International Quran Recitation & Islamic Youth Olympiad", o: "Kementerian Agama RI", g: "https://kemenag.go.id", r: "https://kemenag.go.id" }
    ],
    "Esports dan Game": [
      { t: "Liga Esports Nasional Pelajar", o: "Pengurus Besar Esports Indonesia (PBESI)", g: "https://garudaku.com", r: "https://garudaku.com" },
      { t: "Piala Pelajar Esports Indonesia", o: "Garudaku & PBESI", g: "https://garudaku.com", r: "https://garudaku.com" },
      { t: "Telkomsel Youth Esports Championship", o: "Dunia Games Telkomsel", g: "https://duniagames.co.id", r: "https://duniagames.co.id" },
      { t: "Garena Youth Championship (GYC) Pelajar", o: "Garena Indonesia", g: "https://garena.co.id", r: "https://garena.co.id" },
      { t: "Mobile Legends Campus & High School Championship", o: "Moonton Indonesia & PBESI", g: "https://garudaku.com", r: "https://garudaku.com" },
      { t: "IESF World Esports Championship Junior Selection", o: "PBESI Indonesia", g: "https://garudaku.com", r: "https://garudaku.com" },
      { t: "Piala Presiden Esports Kategori Pelajar", o: "Kemenpora & PBESI", g: "https://kemenpora.go.id", r: "https://garudaku.com" },
      { t: "Game Development & Design Youth Jam", o: "Asosiasi Game Indonesia (AGI)", g: "https://agi.or.id", r: "https://agi.or.id" }
    ]
  };

  Object.keys(DATA_LOMBA_2).forEach(function(k) {
    DATA_LOMBA[k] = DATA_LOMBA_2[k];
  });

  var SCALES = ["Kota/Kabupaten", "Provinsi", "Nasional", "Internasional"];
  var catKeys = Object.keys(DATA_LOMBA);

  catKeys.forEach(function(catName, cIdx) {
    var list = DATA_LOMBA[catName];
    for (var i = 0; i < 48; i++) {
      var item = list[i % list.length];
      var scale = SCALES[i % 4];
      var tahap = Math.floor(i / 8) + 1;
      var m = String(((cIdx + i) % 12) + 1).padStart(2, "0");
      var d = String(((i * 3) % 27) + 1).padStart(2, "0");
      var hue = (cIdx * 24 + i * 7) % 360;

      window.REAL_PROGRAMS_DB.push({
        category: catName,
        title: item.t + (tahap > 1 ? " — Gelombang " + tahap : ""),
        organizer: item.o,
        scale: scale,
        deadline: "2027-" + m + "-" + d,
        guidebook: item.g,
        registerUrl: item.r,
        bg: "linear-gradient(135deg, hsl(" + hue + ",75%,88%), hsl(" + ((hue + 40) % 360) + ",70%,82%))"
      });
    }
  });
})();
