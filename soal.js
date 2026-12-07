window.getUniqueAssessmentQuestions = function(grade) {
  var m = grade === "Kelas 10" ? 1 : (grade === "Kelas 11" ? 2 : 3);
  var tag = "[" + grade + "] ";

  var numerasi = [
    {
      domain: "Numerasi",
      question: tag + "Sebuah panel surya di atap sekolah menghasilkan " + (4 * m) + " kWh listrik setiap jam cerah. Jika dalam sehari terdapat 5 jam cerah dan sekolah membutuhkan " + (25 * m) + " kWh, berapa kekurangan listrik yang harus dipasok PLN?",
      options: [(3 * m) + " kWh", (5 * m) + " kWh", (8 * m) + " kWh", (10 * m) + " kWh"],
      correctIndex: 1,
      explanation: "Produksi panel = 5 x " + (4 * m) + " = " + (20 * m) + " kWh. Kekurangan = " + (25 * m) + " - " + (20 * m) + " = " + (5 * m) + " kWh."
    },
    {
      domain: "Numerasi",
      question: tag + "Perbandingan peserta lomba KTI dan Debat di suatu kabupaten adalah 3 : 5. Jika selisih peserta kedua lomba tersebut adalah " + (16 * m) + " siswa, berapakah jumlah peserta lomba Debat?",
      options: [(24 * m) + " siswa", (32 * m) + " siswa", (40 * m) + " siswa", (48 * m) + " siswa"],
      correctIndex: 2,
      explanation: "Selisih rasio = 5 - 3 = 2 bagian = " + (16 * m) + ", maka 1 bagian = " + (8 * m) + ". Peserta Debat = 5 x " + (8 * m) + " = " + (40 * m) + " siswa."
    },
    {
      domain: "Numerasi",
      question: tag + "Harga buku panduan olimpiade adalah Rp" + (80 * m) + ".000,00. Toko memberikan diskon 15% untuk pembelian pelajar. Berapa harga yang harus dibayar?",
      options: ["Rp" + (64 * m) + ".000,00", "Rp" + (68 * m) + ".000,00", "Rp" + (70 * m) + ".000,00", "Rp" + (72 * m) + ".000,00"],
      correctIndex: 1,
      explanation: "Diskon 15% x Rp" + (80 * m) + ".000 = Rp" + (12 * m) + ".000. Harga bayar = Rp" + (68 * m) + ".000,00."
    },
    {
      domain: "Numerasi",
      question: tag + "Nilai rata-rata 4 kali simulasi OSN Matematika Raka adalah 82. Agar rata-ratanya menjadi 85 setelah simulasi ke-5, berapa nilai minimal yang harus diraih pada simulasi ke-5?",
      options: ["91", "94", "97", "99"],
      correctIndex: 2,
      explanation: "Total 5 simulasi = 5 x 85 = 425. Total 4 simulasi = 4 x 82 = 328. Nilai ke-5 = 425 - 328 = 97."
    }
  ];
  var numerasi2 = [
    {
      domain: "Numerasi",
      question: tag + "Sebuah kolam riset biologi berbentuk balok berukuran panjang " + (3 * m) + " m, lebar 2 m, dan kedalaman 1,5 m akan diisi air hingga 80% penuh. Berapa liter air yang dibutuhkan?",
      options: [(6000 * m) + " liter", (7200 * m) + " liter", (8400 * m) + " liter", (9000 * m) + " liter"],
      correctIndex: 1,
      explanation: "Volume total = " + (3 * m) + " x 2 x 1,5 = " + (9 * m) + " m3 = " + (9000 * m) + " liter. 80% x " + (9000 * m) + " = " + (7200 * m) + " liter."
    },
    {
      domain: "Numerasi",
      question: tag + "Dalam kotak undian nomor tampil lomba pidato terdapat bola bernomor 1 sampai 20. Peluang terambilnya nomor kelipatan 4 secara acak adalah...",
      options: ["1/5", "1/4", "3/10", "2/5"],
      correctIndex: 1,
      explanation: "Kelipatan 4 antara 1-20 ada 5 angka (4, 8, 12, 16, 20). Peluang = 5/20 = 1/4."
    },
    {
      domain: "Numerasi",
      question: tag + "Kecepatan rata-rata bus rombongan lomba menuju gedung kompetisi yang berjarak 60 km adalah 40 km/jam. Jika lomba dimulai pukul 08.30, pukul berapa paling lambat bus harus berangkat?",
      options: ["Pukul 06.30", "Pukul 07.00", "Pukul 07.15", "Pukul 07.30"],
      correctIndex: 1,
      explanation: "Waktu tempuh = 60/40 = 1,5 jam. Berangkat 08.30 - 1 jam 30 menit = 07.00."
    },
    {
      domain: "Numerasi",
      question: tag + "Barisan kursi di aula debat disusun membentuk deret aritmetika: baris pertama 12 kursi, baris kedua 16 kursi, baris ketiga 20 kursi. Banyak kursi pada baris ke-10 adalah...",
      options: ["44 kursi", "48 kursi", "52 kursi", "56 kursi"],
      correctIndex: 1,
      explanation: "a = 12, b = 4. U10 = 12 + (10 - 1) x 4 = 12 + 36 = 48 kursi."
    }
  ];
  var numerasi3 = [
    {
      domain: "Numerasi",
      question: tag + "Sebuah proyek aplikasi karya siswa membutuhkan 12 hari jika dikerjakan oleh 4 anggota tim. Jika ditambah 2 anggota lagi dengan kecepatan kerja sama, berapa hari proyek selesai?",
      options: ["6 hari", "8 hari", "9 hari", "10 hari"],
      correctIndex: 1,
      explanation: "Perbandingan berbalik nilai: (4 x 12) / (4 + 2) = 48 / 6 = 8 hari."
    },
    {
      domain: "Numerasi",
      question: tag + "Dari 40 siswa peserta seleksi lomba sains, 24 siswa menyukai Fisika, 18 siswa menyukai Kimia, dan 6 siswa tidak menyukai keduanya. Banyak siswa yang menyukai keduanya adalah...",
      options: ["6 siswa", "8 siswa", "10 siswa", "12 siswa"],
      correctIndex: 1,
      explanation: "Total = (24 + 18 - x) + 6 = 40 -> 48 - x = 40 -> x = 8 siswa."
    },
    {
      domain: "Numerasi",
      question: tag + "Sebuah poster lomba berbentuk persegi panjang memiliki keliling " + (40 * m) + " cm. Jika panjangnya " + (12 * m) + " cm, berapakah luas poster tersebut?",
      options: [(72 * m * m) + " cm2", (96 * m * m) + " cm2", (108 * m * m) + " cm2", (120 * m * m) + " cm2"],
      correctIndex: 1,
      explanation: "Lebar = (" + (40 * m) + "/2) - " + (12 * m) + " = " + (8 * m) + " cm. Luas = " + (12 * m) + " x " + (8 * m) + " = " + (96 * m * m) + " cm2."
    },
    {
      domain: "Numerasi",
      question: tag + "Bakteri pada cawan petri penelitian membelah diri menjadi 2 setiap 30 menit. Jika mula-mula terdapat 50 bakteri, berapa jumlah bakteri setelah 2 jam?",
      options: ["200 bakteri", "400 bakteri", "800 bakteri", "1.600 bakteri"],
      correctIndex: 2,
      explanation: "2 jam = 4 kali pembelahan (120 / 30). Jumlah = 50 x 2^4 = 50 x 16 = 800 bakteri."
    },
    {
      domain: "Numerasi",
      question: tag + "Modal usaha kewirausahaan siswa sebesar Rp" + (200 * m) + ".000,00 menghasilkan omzet penjualan Rp" + (260 * m) + ".000,00. Berapa persentase keuntungan yang diperoleh?",
      options: ["20%", "25%", "30%", "35%"],
      correctIndex: 2,
      explanation: "Untung = Rp" + (60 * m) + ".000. Persentase = (60 / 200) x 100% = 30%."
    },
    {
      domain: "Numerasi",
      question: tag + "Tiga lampu indikator robot menyala berkala setiap 4 detik, 6 detik, dan 8 detik. Jika ketiganya menyala bersamaan pada detik ke-0, pada detik ke berapa ketiganya menyala bersamaan lagi?",
      options: ["Detik ke-12", "Detik ke-18", "Detik ke-24", "Detik ke-48"],
      correctIndex: 2,
      explanation: "KPK dari 4, 6, dan 8 adalah 24."
    },
    {
      domain: "Numerasi",
      question: tag + "Skala denah stan pameran inovasi adalah 1 : 200. Jika panjang stan pada denah adalah " + (4 * m) + " cm, berapa meter panjang stan sebenarnya?",
      options: [(4 * m) + " meter", (6 * m) + " meter", (8 * m) + " meter", (10 * m) + " meter"],
      correctIndex: 2,
      explanation: "Panjang asli = " + (4 * m) + " x 200 cm = " + (800 * m) + " cm = " + (8 * m) + " meter."
    }
  ];
  var literasi1 = [
    {
      domain: "Literasi",
      question: tag + "Bacalah teks berikut: 'Pemanfaatan kecerdasan buatan di ruang kelas bukan bertujuan menggantikan peran guru, melainkan membebaskan pendidik dari tugas administratif berulang sehingga bimbingan karakter dapat lebih intensif.' Gagasan utama paragraf tersebut adalah...",
      options: [
        "AI membantu guru fokus membimbing karakter siswa.",
        "AI akan menggantikan seluruh tugas guru di kelas.",
        "Tugas administratif tidak lagi diperlukan di sekolah.",
        "Siswa lebih menyukai belajar tanpa kehadiran guru."
      ],
      correctIndex: 0,
      explanation: "Kalimat utama menegaskan fungsi AI sebagai alat bantu agar guru lebih fokus pada pembinaan karakter."
    },
    {
      domain: "Literasi",
      question: tag + "Cermati kutipan: 'Hutan mangrove di pesisir utara Jawa tidak hanya menahan laju abrasi ombak, tetapi juga menjadi habitat pemijahan ikan yang menopang ekonomi nelayan setempat.' Simpulan yang paling tepat adalah...",
      options: [
        "Ekosistem mangrove memiliki fungsi ekologis sekaligus ekonomis.",
        "Nelayan pesisir utara tidak lagi bergantung pada tangkapan ikan.",
        "Abrasi pantai hanya dapat dicegah dengan tanggul beton.",
        "Hutan mangrove menghambat aktivitas melaut nelayan."
      ],
      correctIndex: 0,
      explanation: "Teks menyebutkan dua manfaat utama: menahan abrasi (ekologis) dan menopang penghasilan nelayan (ekonomis)."
    },
    {
      domain: "Literasi",
      question: tag + "Perhatikan kalimat berikut: 'Meskipun anggaran riset terbatas, tim karya ilmiah SMA tersebut berhasil menciptakan filter air berbasis arang aktif tempurung kelapa yang efektif menjernihkan air keruh.' Sikap yang tercermin dari tim tersebut adalah...",
      options: [
        "Kreatif dan solutif memanfaatkan bahan lokal.",
        "Menyerah karena keterbatasan biaya penelitian.",
        "Bergantung sepenuhnya pada peralatan laboratorium mahal.",
        "Mengabaikan efektivitas hasil penjernihan air."
      ],
      correctIndex: 0,
      explanation: "Tim mampu menemukan solusi efektif memakai tempurung kelapa di tengah keterbatasan anggaran."
    },
    {
      domain: "Literasi",
      question: tag + "Bacalah kutipan: 'Literasi keuangan sejak bangku SMA membantu remaja membedakan antara kebutuhan pokok dan keinginan impulsif akibat tren media sosial.' Makna kata 'impulsif' pada konteks kalimat tersebut adalah...",
      options: [
        "Tindakan membeli secara spontan tanpa perencanaan matang.",
        "Keputusan menabung secara rutin setiap bulan.",
        "Perhitungan anggaran belanja secara terperinci.",
        "Kebiasaan membandingkan harga sebelum membeli."
      ],
      correctIndex: 0,
      explanation: "Impulsif berarti bersifat cepat bertindak secara tiba-tiba menurut gerak hati tanpa pertimbangan matang."
    }
  ];
  var literasi1b = [
    {
      domain: "Literasi",
      question: tag + "Cermati pernyataan: 'Data menunjukkan 68% pelajar yang rutin membaca buku nonfiksi minimal 30 menit per hari memiliki kemampuan menyusun argumen debat yang lebih terstruktur.' Hubungan sebab-akibat yang sesuai adalah...",
      options: [
        "Kebiasaan membaca nonfiksi berkontribusi pada struktur argumen yang baik.",
        "Semua peserta debat pasti membaca buku selama berjam-jam.",
        "Buku fiksi tidak bermanfaat bagi kemampuan berbicara siswa.",
        "Struktur argumen tidak dipengaruhi oleh kebiasaan membaca."
      ],
      correctIndex: 0,
      explanation: "Teks menunjukkan korelasi positif antara kebiasaan membaca nonfiksi 30 menit sehari dengan keteraturan argumen."
    },
    {
      domain: "Literasi",
      question: tag + "Perhatikan teks: 'Ekonomi sirkular mendorong produk dirancang agar dapat diperbaiki, digunakan ulang, dan didaur ulang sehingga volume limbah industri berkurang drastis.' Tujuan utama ekonomi sirkular berdasarkan teks adalah...",
      options: [
        "Meminimalkan limbah melalui siklus pakai ulang dan daur ulang.",
        "Meningkatkan produksi barang sekali pakai yang murah.",
        "Menghentikan seluruh kegiatan manufaktur modern.",
        "Membatasi konsumen untuk memperbaiki barang rusak."
      ],
      correctIndex: 0,
      explanation: "Ekonomi sirkular berfokus pada perbaikan, penggunaan ulang, dan daur ulang guna menekan limbah."
    },
    {
      domain: "Literasi",
      question: tag + "Bacalah kutipan: 'Seseorang yang memiliki pola pikir bertumbuh (growth mindset) memandang kegagalan dalam kompetisi bukan sebagai batas kemampuan, melainkan umpan balik untuk memperbaiki strategi.' Pernyataan yang selaras adalah...",
      options: [
        "Kegagalan dijadikan bahan evaluasi untuk meningkatkan kemampuan.",
        "Kekalahan berarti seseorang tidak memiliki bakat di bidang itu.",
        "Pola pikir bertumbuh membuat seseorang menghindari lomba sulit.",
        "Strategi kompetisi tidak perlu diubah setelah mengalami kekalahan."
      ],
      correctIndex: 0,
      explanation: "Growth mindset memaknai kegagalan sebagai informasi umpan balik untuk perbaikan."
    },
    {
      domain: "Literasi",
      question: tag + "Cermati kalimat: 'Verifikasi sumber informasi sebelum membagikan berita di grup daring merupakan langkah krusial untuk memutus rantai penyebaran hoaks.' Kata 'krusial' bersinonim dengan...",
      options: [
        "Sangat penting",
        "Kurang relevan",
        "Bersifat opsional",
        "Terlalu rumit"
      ],
      correctIndex: 0,
      explanation: "Krusial berarti gawat, genting, atau sangat penting."
    }
  ];
  var literasi2 = [
    {
      domain: "Literasi",
      question: tag + "Pertanian vertikal hidroponik di lahan sempit perkotaan mampu menghemat air hingga 70% dibanding pertanian konvensional. Keunggulan utama sistem ini adalah...",
      options: ["Efisiensi penggunaan air di lahan terbatas.", "Membutuhkan lahan sawah luas.", "Menghabiskan banyak air bersih.", "Hanya cocok di pegunungan."],
      correctIndex: 0,
      explanation: "Teks menyoroti kemampuan menghemat air 70% di lahan sempit."
    },
    {
      domain: "Literasi",
      question: tag + "Pelestarian bahasa daerah di kalangan remaja akan lebih efektif bila dikemas lewat media kreatif seperti musik, komik digital, dan siniar. Gagasan pendukungnya adalah...",
      options: ["Media populer menarik minat remaja pada bahasa daerah.", "Bahasa daerah hanya diajarkan lewat kamus.", "Remaja tidak peduli budaya lokal.", "Musik merusak bahasa daerah."],
      correctIndex: 0,
      explanation: "Pengemasan lewat musik, komik digital, dan siniar efektif menjangkau remaja."
    },
    {
      domain: "Literasi",
      question: tag + "Kualitas tidur cukup selama 7-8 jam setiap malam berperan vital dalam konsolidasi memori jangka panjang pelajar. Simpulan yang tepat adalah...",
      options: ["Tidur cukup memperkuat daya ingat pelajar.", "Begadang meningkatkan konsentrasi ujian.", "Tidur tidak memengaruhi ingatan.", "Pelajar sebaiknya tidur kurang dari 4 jam."],
      correctIndex: 0,
      explanation: "Tidur 7-8 jam berperan penting dalam penguatan memori jangka panjang."
    },
    {
      domain: "Literasi",
      question: tag + "Transparansi dan akuntabilitas dalam pengelolaan organisasi siswa melatih integritas calon pemimpin sejak dini. Makna kata akuntabilitas adalah...",
      options: ["Tanggung jawab yang dapat dipertanggungjawabkan secara terbuka.", "Kewenangan tanpa laporan.", "Kebebasan tanpa pencatatan.", "Keputusan tanpa musyawarah."],
      correctIndex: 0,
      explanation: "Akuntabilitas berarti keadaan dapat dimintai pertanggungjawaban secara terbuka."
    },
    {
      domain: "Literasi",
      question: tag + "Penggunaan transportasi umum dan sepeda ke sekolah mengurangi kemacetan lalu lintas sekaligus menekan emisi karbon harian. Dampak positifnya adalah...",
      options: ["Penurunan kemacetan serta emisi gas karbon.", "Peningkatan bahan bakar fosil.", "Bertambahnya kendaraan pribadi.", "Waktu tempuh menjadi lambat."],
      correctIndex: 0,
      explanation: "Teks menyebut dua dampak positif: mengurangi kemacetan dan menekan emisi karbon."
    },
    {
      domain: "Literasi",
      question: tag + "Kolaborasi lintas disiplin antara siswa IPA, IPS, dan Bahasa dalam satu tim riset melahirkan solusi yang komprehensif. Kata komprehensif bermakna...",
      options: ["Menyeluruh dan mencakup berbagai aspek.", "Sempit pada satu sudut pandang.", "Sementara dan belum teruji.", "Sederhana tanpa analisis."],
      correctIndex: 0,
      explanation: "Komprehensif berarti meliputi secara luas dan menyeluruh."
    },
    {
      domain: "Literasi",
      question: tag + "Teknik Pomodoro—fokus belajar 25 menit diselingi istirahat 5 menit—terbukti menjaga konsentrasi dan mencegah kelelahan mental. Tujuan teknik tersebut adalah...",
      options: ["Menjaga fokus belajar sekaligus mencegah kejenuhan otak.", "Belajar tanpa henti berjam-jam.", "Mengurangi waktu belajar jadi 5 menit.", "Menghilangkan waktu istirahat."],
      correctIndex: 0,
      explanation: "Jeda istirahat 5 menit menjaga konsentrasi dan mencegah kelelahan mental."
    }
  ];

  var all = numerasi.concat(numerasi2, numerasi3, literasi1, literasi1b, literasi2);
  for (var i = all.length - 1; i > 0; i--) {
    var j = Math.floor(Math.random() * (i + 1));
    var tmp = all[i];
    all[i] = all[j];
    all[j] = tmp;
  }
  return all;
};
