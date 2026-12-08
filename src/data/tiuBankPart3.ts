import type { Question } from '../types/skd';

export const TIU_BANK_EXTREME: Question[] = [
  // SILOGISME (5) - tiu-71..75
  {
    id: 'tiu-71',
    subtest: 'TIU',
    topic: 'Silogisme',
    tutorStyle: 'Alfaiz',
    regimeTag: 'ALL',
    difficulty: 'extreme',
    prompt:
      'Perhatikan tiga ketentuan penugasan audit berikut:\n(1) Semua peserta yang memperoleh sertifikat kelayakan audit wajib menguasai standar akuntansi publik dan tidak memiliki afiliasi vendor.\n(2) Seorang pegawai dapat ditunjuk menjadi ketua tim pemeriksa HANYA JIKA ia memperoleh sertifikat kelayakan audit atau memiliki pengalaman inspektorat minimal 8 tahun.\n(3) Semua pegawai yang memiliki pengalaman inspektorat minimal 8 tahun pasti menguasai standar akuntansi publik.\n\nDiketahui Pak Budi ditunjuk menjadi ketua tim pemeriksa, namun ia tercatat memiliki afiliasi vendor.\nSimpulan yang PASTI BENAR adalah...',
    options: [
      {
        letter: 'A',
        text: 'Pak Budi memperoleh sertifikat kelayakan audit meskipun memiliki afiliasi vendor.',
      },
      {
        letter: 'B',
        text: 'Pak Budi tidak memperoleh sertifikat kelayakan audit, memiliki pengalaman inspektorat minimal 8 tahun, dan menguasai standar akuntansi publik.',
      },
      {
        letter: 'C',
        text: 'Pak Budi memiliki pengalaman inspektorat minimal 8 tahun, tetapi belum tentu menguasai standar akuntansi publik.',
      },
      {
        letter: 'D',
        text: 'Pak Budi tidak memperoleh sertifikat kelayakan audit dan tidak menguasai standar akuntansi publik.',
      },
      {
        letter: 'E',
        text: 'Penunjukan Pak Budi sebagai ketua tim pemeriksa melanggar seluruh ketentuan penugasan.',
      },
    ],
    correctOption: 'B',
    explanation:
      'Misalkan K = sertifikat kelayakan audit, M = menguasai standar akuntansi publik, V = memiliki afiliasi vendor, P = ketua tim pemeriksa, L = pengalaman inspektorat >= 8 tahun. Dari (1): K -> (M ^ ~V). Karena Budi memiliki afiliasi vendor (V), maka dengan modus tollens diperoleh ~K (tidak punya sertifikat K). Dari (2): P -> (K v L). Karena Budi adalah P dan ~K, maka L harus benar (pengalaman >= 8 tahun). Dari (3): L -> M, sehingga Budi juga pasti menguasai standar akuntansi publik (M).',
    tutorTrick:
      'Langkah cepat 3 baris: "Afiliasi vendor" membatalkan "Sertifikat K" -> syarat "Ketua Tim" tersisa jalur kedua ("Pengalaman 8 tahun") -> jalur kedua memaksa "Standar akuntansi publik" ikut benar!',
  },
  {
    id: 'tiu-72',
    subtest: 'TIU',
    topic: 'Silogisme',
    tutorStyle: 'BKN Resmi',
    regimeTag: 'ALL',
    difficulty: 'extreme',
    prompt:
      'Diketahui empat pernyataan berikut:\n(1) Tidak ada tenaga ahli forensik digital yang tidak memiliki sertifikat forensik jaringan.\n(2) Semua pemilik sertifikat forensik jaringan bukan pegawai kontrak paruh waktu.\n(3) Sebagian pegawai di Divisi Siber adalah tenaga ahli forensik digital.\n(4) Sebagian peserta diklat malam adalah pegawai kontrak paruh waktu.\n\nSimpulan yang PALING SAH dari keempat premis tersebut adalah...',
    options: [
      {
        letter: 'A',
        text: 'Semua pegawai di Divisi Siber bukan pegawai kontrak paruh waktu.',
      },
      {
        letter: 'B',
        text: 'Sebagian peserta diklat malam tidak memiliki sertifikat forensik jaringan dan bukan tenaga ahli forensik digital.',
      },
      {
        letter: 'C',
        text: 'Sebagian tenaga ahli forensik digital adalah peserta diklat malam.',
      },
      {
        letter: 'D',
        text: 'Semua pemilik sertifikat forensik jaringan adalah pegawai di Divisi Siber.',
      },
      {
        letter: 'E',
        text: 'Sebagian pegawai kontrak paruh waktu memiliki sertifikat forensik jaringan.',
      },
    ],
    correctOption: 'B',
    explanation:
      'Terjemahkan premis (1): Forensik Digital (D) -> Sertifikat Jaringan (J). Premis (2): J -> ~Kontrak Paruh Waktu (~K). Kontraposisi berantai: K -> ~J -> ~D. Karena premis (4) menyebut sebagian peserta diklat malam adalah K, maka sebagian peserta diklat malam tersebut pasti ~J dan ~D (tidak memiliki sertifikat forensik jaringan dan bukan tenaga ahli forensik digital). Opsi A keliru karena hanya "sebagian" (bukan "semua") pegawai Divisi Siber yang merupakan D.',
    tutorTrick:
      'Ingat konversi "Tidak ada A yang bukan B" = "Semua A adalah B". Rangkai kontraposisi mundur: K -> ~J -> ~D, lalu gabungkan dengan "Sebagian Diklat adalah K".',
  },
  {
    id: 'tiu-73',
    subtest: 'TIU',
    topic: 'Silogisme',
    tutorStyle: 'Viracun',
    regimeTag: 'ALL',
    difficulty: 'extreme',
    prompt:
      'Jika proyek SPBE tuntas dan anggaran operasional disetujui, maka portal layanan terpadu diluncurkan. Jika portal layanan terpadu diluncurkan, maka pengajuan izin tatap muka dihapus atau waktu antrean berkurang setengahnya.\n\nPada akhir tahun, pengajuan izin tatap muka masih diberlakukan seperti biasa, waktu antrean belum berkurang setengahnya, dan anggaran operasional telah disetujui.\nSimpulan yang PASTI BENAR adalah...',
    options: [
      {
        letter: 'A',
        text: 'Proyek SPBE tuntas, namun portal layanan terpadu sengaja ditunda peluncurannya.',
      },
      {
        letter: 'B',
        text: 'Anggaran operasional tidak disetujui atau waktu antrean berkurang setengahnya.',
      },
      {
        letter: 'C',
        text: 'Proyek SPBE belum tuntas dan portal layanan terpadu belum diluncurkan.',
      },
      {
        letter: 'D',
        text: 'Portal layanan terpadu sudah diluncurkan, tetapi belum dimanfaatkan oleh warga.',
      },
      {
        letter: 'E',
        text: 'Jika proyek SPBE tuntas, maka pengajuan izin tatap muka tidak mungkin dihapus.',
      },
    ],
    correctOption: 'C',
    explanation:
      'Misalkan P = proyek SPBE tuntas, A = anggaran disetujui, L = portal diluncurkan, H = tatap muka dihapus, Q = antrean berkurang setengah. Rangkaian: (P ^ A) -> L -> (H v Q). Fakta memberi ~H ^ ~Q = ~(H v Q), sehingga dengan modus tollens diperoleh ~L, lalu ~(P ^ A) = (~P v ~A). Karena A diketahui benar ("anggaran telah disetujui"), maka ~A salah dan ~P wajib benar (proyek SPBE belum tuntas) serta ~L wajib benar.',
    tutorTrick:
      'Tolak ekor "atau" (~H dan ~Q) merobohkan L -> lalu merobohkan (P DAN A) menjadi (~P ATAU ~A). Karena A nyata terjadi, pelakunya pasti ~P!',
  },
  {
    id: 'tiu-74',
    subtest: 'TIU',
    topic: 'Silogisme',
    tutorStyle: 'Sang Tutor',
    regimeTag: 'ALL',
    difficulty: 'extreme',
    prompt:
      'Seorang pejabat berwenang menandatangani pencairan dana hibah JIKA DAN HANYA JIKA proposal telah lolos verifikasi faktual dan objek hibah bebas dari sengketa lahan. Sementara itu, jika proposal telah lolos verifikasi faktual, maka tim peninjau telah menerbitkan berita acara lapangan.\n\nDiketahui hingga hari pencairan, tim peninjau belum menerbitkan berita acara lapangan atau objek hibah masih dalam sengketa lahan.\nSimpulan yang PALING SAH adalah...',
    options: [
      {
        letter: 'A',
        text: 'Pejabat tersebut tidak berwenang menandatangani pencairan dana hibah.',
      },
      {
        letter: 'B',
        text: 'Proposal belum lolos verifikasi faktual dan objek hibah masih dalam sengketa lahan.',
      },
      {
        letter: 'C',
        text: 'Tim peninjau belum menerbitkan berita acara lapangan karena proposal ditolak.',
      },
      {
        letter: 'D',
        text: 'Pejabat tetap boleh menandatangani pencairan jika salah satu syarat saja terpenuhi.',
      },
      {
        letter: 'E',
        text: 'Proposal sudah lolos verifikasi faktual apabila berita acara terbit bulan depan.',
      },
    ],
    correctOption: 'A',
    explanation:
      'Misalkan T = tanda tangan pencairan, F = lolos verifikasi faktual, B = bebas sengketa, N = terbit berita acara. Diketahui T <-> (F ^ B) dan F -> N. Fakta: ~N v ~B. Dari ~N -> ~F (modus tollens pada F -> N), sehingga fakta berubah menjadi ~F v ~B = ~(F ^ B). Karena T <-> (F ^ B), ingkaran sisi kanan (~(F ^ B)) memastikan ~T: pejabat tidak berwenang menandatangani pencairan dana hibah. Opsi B salah karena konektornya "atau", bukan "dan".',
    tutorTrick:
      'Hati-hati membedakan "dan" vs "atau"! Fakta memberi ~N ATAU ~B, yang langsung memicu ~(F DAN B) -> menggugurkan T!',
  },
  {
    id: 'tiu-75',
    subtest: 'TIU',
    topic: 'Silogisme',
    tutorStyle: 'Alfaiz',
    regimeTag: 'ALL',
    difficulty: 'extreme',
    prompt:
      'Setiap laporan keuangan instansi yang meraih opini Wajar Tanpa Pengecualian (WTP) pasti bebas dari salah saji material dan telah menindaklanjuti seluruh temuan tahun sebelumnya. Diketahui sebagian laporan keuangan instansi daerah pada semester I belum menindaklanjuti seluruh temuan tahun sebelumnya.\n\nSimpulan yang PASTI BENAR adalah...',
    options: [
      {
        letter: 'A',
        text: 'Sebagian laporan keuangan instansi daerah pada semester I tidak bebas dari salah saji material.',
      },
      {
        letter: 'B',
        text: 'Sebagian laporan keuangan instansi daerah pada semester I belum meraih opini WTP.',
      },
      {
        letter: 'C',
        text: 'Semua laporan keuangan instansi daerah yang sudah menindaklanjuti temuan pasti meraih opini WTP.',
      },
      {
        letter: 'D',
        text: 'Tidak ada laporan keuangan instansi daerah pada semester I yang meraih opini WTP.',
      },
      {
        letter: 'E',
        text: 'Semua laporan yang tidak meraih opini WTP pasti mengandung salah saji material.',
      },
    ],
    correctOption: 'B',
    explanation:
      'Premis 1 berbentuk: WTP -> (Bebas Salah Saji ^ Tindak Lanjut Temuan). Dengan kontraposisi De Morgan: (~Bebas Salah Saji v ~Tindak Lanjut) -> ~WTP. Karena sebagian laporan semester I berada pada kondisi ~Tindak Lanjut, maka sebagian laporan tersebut pasti ~WTP (belum meraih opini WTP). Opsi A keliru karena laporan tersebut bisa saja bebas salah saji tetapi gagal WTP hanya karena belum menindaklanjuti temuan.',
    tutorTrick:
      'Jika konsekuen berupa "A DAN B", cukup SATU bagian yang diingkari (~B) untuk membatalkan anteseden (~WTP)—tetapi ~B tidak memaksa ~A!',
  },

  // PENALARAN ANALITIS (4) - tiu-76..79
  {
    id: 'tiu-76',
    subtest: 'TIU',
    topic: 'Penalaran Analitis',
    tutorStyle: 'Alfaiz',
    regimeTag: 'ALL',
    difficulty: 'extreme',
    prompt:
      'Enam peserta rapat (A, B, C, D, E, dan F) duduk melingkar di kursi bernomor 1 sampai 6 secara berurutan searah jarum jam (kursi 1 berhadapan dengan 4, 2 dengan 5, dan 3 dengan 6). Diketahui posisi awal:\n(1) A duduk di kursi nomor 1 dan berhadapan langsung dengan D.\n(2) F tidak duduk bersebelahan dengan D dan F tidak menempati kursi nomor 2.\n(3) B duduk berhadapan langsung dengan E, dan jarak B ke A lebih dekat daripada jarak B ke D.\n(4) C menempati satu kursi yang tersisa.\n\nJika C bertukar kursi dengan F, lalu setelah itu E bertukar kursi dengan A, maka dua orang yang kini duduk tepat di sebelah kiri dan kanan D adalah...',
    options: [
      { letter: 'A', text: 'F dan A' },
      { letter: 'B', text: 'C dan E' },
      { letter: 'C', text: 'B dan F' },
      { letter: 'D', text: 'E dan A' },
      { letter: 'E', text: 'C dan F' },
    ],
    correctOption: 'A',
    explanation:
      'Susunan awal: A = 1, maka dari (1) D = 4. Kursi bersebelahan dengan D(4) adalah 3 dan 5. Dari (2) F tidak di 3 maupun 5 dan bukan 2, sehingga F = 6. Kursi tersisa: 2, 3, 5. Satu-satunya pasangan berhadapan yang tersisa adalah {2, 5}, maka {B, E} = {2, 5}. Karena B lebih dekat ke A(1) daripada D(4), B = 2 dan E = 5. Kursi sisa C = 3. Jadi posisi awal (1–6): A, B, C, D, E, F. Langkah tukar 1 (C <-> F): A, B, F, D, E, C. Langkah tukar 2 (E <-> A): E, B, F, D, A, C. Tetangga D(4) pada susunan akhir adalah kursi 3 (F) dan kursi 5 (A).',
    tutorTrick:
      'Catat urutan lingkaran sebagai array [1..6], selesaikan deduksi awal dulu (A,B,C,D,E,F), baru lakukan dua kali swap secara berurutan!',
  },
  {
    id: 'tiu-77',
    subtest: 'TIU',
    topic: 'Penalaran Analitis',
    tutorStyle: 'BKN Resmi',
    regimeTag: 'ALL',
    difficulty: 'extreme',
    prompt:
      'Lima pegawai (P, Q, R, S, dan T) dijadwalkan piket layanan dari Senin hingga Jumat (masing-masing tepat satu hari) sambil mengawasi satu modul berbeda (A, B, C, D, dan E):\n(1) Q bertugas tepat satu hari sebelum P.\n(2) Pegawai yang bertugas pada hari Rabu mengawasi modul D.\n(3) T bertugas pada hari Jumat atau Senin serta mengawasi modul B.\n(4) R mengawasi modul A dan tidak bertugas pada hari Senin maupun Selasa.\n(5) Pengawas modul E bertugas tepat satu hari setelah pengawas modul C; S tidak mengawasi modul D dan Q tidak bertugas pada hari Senin.\n\nKombinasi hari-pegawai-modul yang PASTI BENAR untuk hari Selasa dan Kamis berturut-turut adalah...',
    options: [
      { letter: 'A', text: 'Selasa: Q (modul E) dan Kamis: R (modul A)' },
      { letter: 'B', text: 'Selasa: S (modul C) dan Kamis: P (modul A)' },
      { letter: 'C', text: 'Selasa: Q (modul C) dan Kamis: R (modul A)' },
      { letter: 'D', text: 'Selasa: P (modul E) dan Kamis: T (modul B)' },
      { letter: 'E', text: 'Selasa: Q (modul E) dan Kamis: T (modul B)' },
    ],
    correctOption: 'A',
    explanation:
      'Rabu = modul D. Dari (4), R(A) hanya mungkin Kamis atau Jumat. Dari (5), modul C dan E harus menempati dua hari berurutan; karena Rabu = D dan Kamis/Jumat terisi R(A), pasangan hari berurutan untuk (C, E) HANYA mungkin Senin = C dan Selasa = E. Akibatnya T(B) yang harus di Senin atau Jumat wajib di Jumat, dan R(A) wajib di Kamis. Tersisa Senin(C), Selasa(E), Rabu(D) untuk P, Q, S. Karena Q tepat 1 hari sebelum P dan Q bukan Senin, maka Q = Selasa(E) dan P = Rabu(D), sehingga S = Senin(C) (sesuai syarat S bukan D). Jadi Selasa = Q (modul E) dan Kamis = R (modul A).',
    tutorTrick:
      'Cari blok berurutan modul (C, E) dulu! Begitu Rabu dikunci D dan Kamis/Jumat dipakai A, blok (C, E) langsung terkunci di Senin-Selasa.',
  },
  {
    id: 'tiu-78',
    subtest: 'TIU',
    topic: 'Penalaran Analitis',
    tutorStyle: 'Viracun',
    regimeTag: 'ALL',
    difficulty: 'extreme',
    prompt:
      'Dari enam analis (L, M, N, O, P, dan Q) akan dibentuk tim audit khusus beranggotakan tepat 4 orang dengan syarat ketat berikut:\n(1) Jika L dipilih, maka M wajib dipilih.\n(2) M dan O tidak boleh dipilih bersamaan.\n(3) Tepat satu di antara P atau Q harus dipilih.\n(4) Jika O tidak dipilih, maka N wajib dipilih.\n(5) Jika N dipilih, maka P tidak boleh dipilih.\n\nBerdasarkan kelima syarat tersebut, komposisi keempat analis yang membentuk tim audit adalah...',
    options: [
      { letter: 'A', text: 'L, M, O, dan Q' },
      { letter: 'B', text: 'M, N, O, dan P' },
      { letter: 'C', text: 'L, M, N, dan Q' },
      { letter: 'D', text: 'L, N, P, dan Q' },
      { letter: 'E', text: 'M, N, P, dan Q' },
    ],
    correctOption: 'C',
    explanation:
      'Uji keberadaan O: Andaikan O dipilih, dari (2) M tidak dipilih, sehingga dari (1) L juga tidak dipilih. Dari (3) hanya tepat satu dari {P, Q} dipilih. Akibatnya maksimal kandidat tersisa hanya {O, N, salah satu P/Q} = 3 orang, tidak mungkin cukup 4 anggota! Maka O PASTI TIDAK dipilih (~O). Dari (4), ~O memaksa N wajib dipilih. Dari (5), N memaksa P tidak dipilih (~P). Dari (3), ~P memaksa Q dipilih. Agar genap 4 anggota dari {L, M, N, Q}, maka L dan M keduanya terpilih (memenuhi L -> M). Jadi tim tunggal yang sah adalah L, M, N, Q.',
    tutorTrick:
      'Jika pilihan terlihat bercabang, cek kuota! Memilih O langsung menggugurkan M dan L sekaligus sehingga kuota 4 orang mustahil tercapai -> O pasti keluar!',
  },
  {
    id: 'tiu-79',
    subtest: 'TIU',
    topic: 'Penalaran Analitis',
    tutorStyle: 'Sang Tutor',
    regimeTag: 'ALL',
    difficulty: 'extreme',
    prompt:
      'Enam peserta ujian SKD (A, B, C, D, E, dan F) memiliki nilai total yang semuanya berbeda dengan urutan peringkat 1 (tertinggi) hingga 6 (terendah):\n(1) Nilai B lebih tinggi daripada E dan A, tetapi lebih rendah daripada F.\n(2) Tepat satu peserta berada di antara peringkat B dan A, yaitu E.\n(3) Selisih posisi peringkat antara F (lebih tinggi) dan A (lebih rendah) adalah 3 peringkat.\n(4) Nilai D lebih tinggi daripada F, sedangkan nilai C lebih rendah daripada A.\n\nApabila nilai A memperoleh penyesuaian poin hingga peringkatnya naik 2 tingkat sementara peserta lain tetap berurutan relatif satu sama lain, maka peserta di peringkat ke-3 dan ke-4 berturut-turut menjadi...',
    options: [
      { letter: 'A', text: 'F dan B' },
      { letter: 'B', text: 'A dan B' },
      { letter: 'C', text: 'B dan E' },
      { letter: 'D', text: 'A dan E' },
      { letter: 'E', text: 'D dan A' },
    ],
    correctOption: 'B',
    explanation:
      'Dari (1) dan (2): B > E > A dan ketiganya berurutan langsung pada peringkat (k, k+1, k+2). Dari (3), peringkat F = (k+2) - 3 = k - 1, sehingga keempatnya berurutan F, B, E, A pada peringkat (k-1, k, k+1, k+2). Karena D > F (butuh minimal 1 tempat di atas k-1, jadi k-1 >= 2 -> k >= 3) dan C < A (butuh minimal 1 tempat di bawah k+2, jadi k+2 <= 5 -> k <= 3), maka k = 3! Urutan awal 1–6: D(1), F(2), B(3), E(4), A(5), C(6). Jika A naik 2 peringkat (dari 5 ke 3), urutan baru menjadi: D(1), F(2), A(3), B(4), E(5), C(6). Maka peringkat ke-3 adalah A dan ke-4 adalah B.',
    tutorTrick:
      'Tuliskan posisi dalam variabel k: F=k-1, B=k, E=k+1, A=k+2. Begitu terjepit oleh D di atas dan C di bawah dalam 6 slot, k otomatis terkunci = 3!',
  },

  // PENALARAN INDUKTIF (4) - tiu-80..83
  {
    id: 'tiu-80',
    subtest: 'TIU',
    topic: 'Penalaran Induktif',
    tutorStyle: 'BKN Resmi',
    regimeTag: '2026',
    difficulty: 'extreme',
    prompt:
      'Sebuah laporan evaluasi tata kelola menunjukkan data berikut:\n• Secara agregat (gabungan seluruh kasus), Unit Layanan A menuntaskan 82% pengaduan tepat waktu, lebih tinggi dibanding Unit Layanan B yang hanya 76%.\n• Namun ketika data dipilah berdasarkan tingkat kerumitan: pada kategori pengaduan ringan, Unit B unggul (95% vs 92%); pada kategori pengaduan berat, Unit B juga unggul (68% vs 60%).\n• Diketahui Unit A menangani 70% kasus ringan dan 30% kasus berat, sedangkan Unit B menangani 25% kasus ringan dan 75% kasus berat.\n\nKesimpulan analitis yang PALING TEPAT menjelaskan anomali data di atas (Paradoks Simpson) adalah...',
    options: [
      {
        letter: 'A',
        text: 'Terjadi kesalahan penjumlahan angka persentase pada laporan Unit A sehingga kinerjanya tampak lebih baik.',
      },
      {
        letter: 'B',
        text: 'Unit A sebenarnya memiliki kinerja lebih unggul pada setiap jenis kasus, hanya kalah jumlah pegawai.',
      },
      {
        letter: 'C',
        text: 'Skor agregat Unit A lebih tinggi semata-mata karena proporsi kasus ringannya jauh lebih dominan, sedangkan pada masing-masing kategori bobot kesulitan, Unit B berkinerja lebih baik.',
      },
      {
        letter: 'D',
        text: 'Tingkat kerumitan kasus tidak memengaruhi persentase ketuntasan pengaduan di kedua unit layanan.',
      },
      {
        letter: 'E',
        text: 'Data terpilah per kategori sebaiknya diabaikan karena keputusan manajerial hanya boleh memakai angka rata-rata gabungan.',
      },
    ],
    correctOption: 'C',
    explanation:
      'Inilah Paradoks Simpson dalam penalaran data: tren pada data gabungan berbalik arah ketika variabel perancu (proporsi komposisi kasus ringan vs berat) dikendalikan. Cek matematisnya: Agregat A = 0,7(92)+0,3(60) = 64,4+18 = 82,4% (~82%); Agregat B = 0,25(95)+0,75(68) = 23,75+51 = 74,75% (~75-76%). Jadi Unit B sebenarnya lebih unggul di kedua kategori, namun terbobot oleh porsi kasus berat yang sangat besar (75%).',
    tutorTrick:
      'Ciri soal Paradoks Simpson di TIU Induktif 2026: agregat A menang, tapi per kategori B menang semua! Penyebabnya selalu distribusi bobot/komposisi sampel yang timpang.',
  },
  {
    id: 'tiu-81',
    subtest: 'TIU',
    topic: 'Penalaran Induktif',
    tutorStyle: 'Alfaiz',
    regimeTag: '2026',
    difficulty: 'extreme',
    prompt:
      'Untuk mengevaluasi dampak program inkubasi UMKM 2020, sebuah dinas melakukan survei terhadap 300 pelaku UMKM yang masih aktif berdagang pada tahun 2026 dan memiliki izin usaha lengkap. Hasilnya menunjukkan 88% responden alumni inkubasi mencatat kenaikan omzet tahunan di atas 30%, sementara peserta non-inkubasi hanya 54%. Kepala bidang menyimpulkan bahwa program inkubasi terbukti menjamin keberhasilan hampir seluruh UMKM peserta.\n\nKelemahan metodologis PALING MENDASAR dari penarikan simpulan induktif tersebut adalah...',
    options: [
      {
        letter: 'A',
        text: 'Ukuran sampel 300 UMKM terlalu kecil secara mutlak untuk dianalisis menggunakan persentase.',
      },
      {
        letter: 'B',
        text: 'Bias penyintas (survivorship bias) karena survei hanya menjaring UMKM yang masih bertahan hidup di 2026 dan mengabaikan peserta inkubasi yang mungkin sudah gulung tikar sebelum 2026.',
      },
      {
        letter: 'C',
        text: 'Selisih antara 88% dan 54% belum cukup signifikan karena kurang dari 50 poin persentase.',
      },
      {
        letter: 'D',
        text: 'Omzet tahunan tidak pernah bisa digunakan untuk mengukur perkembangan sebuah usaha mikro.',
      },
      {
        letter: 'E',
        text: 'Peserta non-inkubasi seharusnya tidak dilibatkan sebagai kelompok pembanding dalam survei.',
      },
    ],
    correctOption: 'B',
    explanation:
      'Dengan hanya menyurvei UMKM yang masih aktif beroperasi pada 2026, peneliti mengabaikan unit usaha yang gagal/tutup di antara 2020–2026 (survivorship bias). Akibatnya tingkat keberhasilan peserta inkubasi tampak terlampau tinggi daripada realitas seluruh kohort awal.',
    tutorTrick:
      'Jika survei hanya memeriksa objek yang "masih aktif/lolos/bertahan" untuk menilai efektivitas program masa lalu -> langsung tembak: Bias Penyintas (Survivorship Bias)!',
  },
  {
    id: 'tiu-82',
    subtest: 'TIU',
    topic: 'Penalaran Induktif',
    tutorStyle: 'Viracun',
    regimeTag: '2026',
    difficulty: 'extreme',
    prompt:
      'Pemerintah kota menerapkan kebijakan tarif parkir progresif tinggi di pusat bisnis mulai 1 November. Data bulan Desember menunjukkan volume kendaraan pribadi di pusat bisnis turun 22%, tetapi volume transaksi belanja ritel di kawasan yang sama justru naik 18%. Seorang pengamat menyimpulkan bahwa mahalnya tarif parkir progresif secara langsung mendorong warga berbelanja lebih banyak.\n\nPernyataan manakah yang PALING MELEMAHKAN simpulan pengamat tersebut?',
    options: [
      {
        letter: 'A',
        text: 'Pada bulan November sebelumnya, beberapa gedung perkantoran di pusat bisnis menaikkan biaya sewa ruang rapat.',
      },
      {
        letter: 'B',
        text: 'Bulan Desember bertepatan dengan masa libur akhir tahun serta festival diskon tahunan kota, sementara warga beralih datang menggunakan angkutan umum massal dan layanan belanja daring.',
      },
      {
        letter: 'C',
        text: 'Sebagian juru parkir di pusat bisnis mengeluhkan penurunan jumlah kendaraan yang membayar parkir tunai.',
      },
      {
        letter: 'D',
        text: 'Kota tetangga yang tidak menerapkan tarif parkir progresif mengalami penurunan kemacetan di jalan tol antarprovinsi.',
      },
      {
        letter: 'E',
        text: 'Mayoritas pengemudi kendaraan pribadi di pusat bisnis menyatakan tarif parkir progresif membuat mereka berpikir ulang membawa mobil.',
      },
    ],
    correctOption: 'B',
    explanation:
      'Untuk melemahkan klaim kausalitas ("tarif parkir tinggi -> belanja naik"), cari faktor perancu/penjelasan alternatif yang bekerja pada periode sama (Desember = puncak musim liburan/diskon akhir tahun + substitusi moda transportasi/kanal daring). Opsi E justru menguatkan efektivitas tarif terhadap penurunan kendaraan, bukan melemahkan klaim hubungan dengan belanja.',
    tutorTrick:
      'Cara terkuat melemahkan klaim sebab-akibat di soal Induktif: hadirkan FAKTOR PERANCU WAKTU YANG SAMA (musim libur/diskon) yang menjadi penyebab sesungguhnya dari naiknya belanja!',
  },
  {
    id: 'tiu-83',
    subtest: 'TIU',
    topic: 'Penalaran Induktif',
    tutorStyle: 'BKN Resmi',
    regimeTag: '2026',
    difficulty: 'extreme',
    prompt:
      'Sebuah tim pengembang menguji antarmuka baru aplikasi layanan pajak daerah terhadap 40 relawan ASN berusia 24–30 tahun di kantor pusat yang setiap hari bekerja menggunakan komputer berkecepatan tinggi. Hasil uji menunjukkan seluruh relawan berhasil menyelesaikan pelaporan pajak dalam waktu rata-rata 3 menit tanpa bantuan buku panduan. Tim kemudian menyimpulkan bahwa antarmuka baru tersebut siap diluncurkan langsung secara nasional tanpa layanan bantuan luring karena pasti mudah dipahami seluruh wajib pajak di semua kecamatan.\n\nPrinsip penalaran induktif yang DILANGGAR oleh tim tersebut adalah...',
    options: [
      {
        letter: 'A',
        text: 'Kegagalan melakukan generalisasi yang representatif karena sampel uji terlalu homogen (muda dan melek digital) sehingga tidak mewakili keragaman usia, literasi digital, serta akses internet masyarakat umum.',
      },
      {
        letter: 'B',
        text: 'Kesalahan logika deduktif akibat mencampurkan kalimat aktif dan kalimat pasif dalam kuesioner.',
      },
      {
        letter: 'C',
        text: 'Penggunaan ukuran waktu rata-rata dalam satuan menit yang seharusnya dinyatakan dalam satuan jam.',
      },
      {
        letter: 'D',
        text: 'Ketidakabsahan uji coba karena seluruh relawan tidak diberi imbalan finansial selama simulasi.',
      },
      {
        letter: 'E',
        text: 'Pengabaian fakta bahwa aplikasi pajak tidak seharusnya bisa diselesaikan dalam waktu di bawah lima menit.',
      },
    ],
    correctOption: 'A',
    explanation:
      'Penalaran induktif yang sah menuntut sampel yang representatif terhadap populasi target. Menggeneralisasi kemudahan pemakaian dari sampel homogen (ASN muda melek teknologi di kantor pusat) ke seluruh warga di berbagai kecamatan (termasuk lansia dan wilayah akses terbatas) merupakan kesalahan generalisasi tergesa-gesa / sampel tidak representatif.',
    tutorTrick:
      'Sampel homogen sempit -> langsung disimpulkan ke seluruh populasi luas = Cacat Representativitas Sampel (Hasty Generalization)!',
  },

  // BERHITUNG CEPAT (4) - tiu-84..87
  {
    id: 'tiu-84',
    subtest: 'TIU',
    topic: 'Berhitung Cepat',
    tutorStyle: 'Alfaiz',
    regimeTag: 'ALL',
    difficulty: 'extreme',
    prompt:
      'Nilai eksak dari perkalian deret pecahan berikut adalah...\n\n(1 - 1/2²) × (1 - 1/3²) × (1 - 1/4²) × ... × (1 - 1/25²)',
    options: [
      { letter: 'A', text: '0,48' },
      { letter: 'B', text: '0,50' },
      { letter: 'C', text: '0,52' },
      { letter: 'D', text: '0,54' },
      { letter: 'E', text: '0,625' },
    ],
    correctOption: 'C',
    explanation:
      'Faktorkan setiap suku dengan identitas selisih kuadrat (1 - 1/k²) = [(k - 1)/k] × [(k + 1)/k]. Untuk k = 2 sampai 25:\n(1/2 × 3/2) × (2/3 × 4/3) × (3/4 × 5/4) × ... × (24/25 × 26/25).\nSuku-suku tengah saling meniadakan (telescoping), menyisakan faktor pertama dan faktor terakhir: (1/2) × (26/25) = 26/50 = 13/25 = 0,52.',
    tutorTrick:
      'Rumus cepat Al Faiz perkalian (1 - 1/k²) dari k = 2 sampai n: langsung saja pakai rumus (n + 1) / (2n)! Untuk n = 25 -> 26 / 50 = 0,52.',
  },
  {
    id: 'tiu-85',
    subtest: 'TIU',
    topic: 'Berhitung Cepat',
    tutorStyle: 'Viracun',
    regimeTag: 'ALL',
    difficulty: 'extreme',
    prompt:
      'Diketahui x = √(12 + √(12 + √(12 + ...))) dan y = ∛(24 + ∛(24 + ∛(24 + ...))) untuk nilai riil positif. Nilai dari x³ - y³ + 2xy adalah...',
    options: [
      { letter: 'A', text: '49' },
      { letter: 'B', text: '55' },
      { letter: 'C', text: '61' },
      { letter: 'D', text: '64' },
      { letter: 'E', text: '73' },
    ],
    correctOption: 'C',
    explanation:
      'Dari definisi berulang tak hingga:\n• x² = 12 + x -> x² - x - 12 = 0 -> (x - 4)(x + 3) = 0 -> x = 4 (karena x > 0).\n• y³ = 24 + y -> y³ - y - 24 = 0. Uji bilangan bulat kecil: untuk y = 3, diperoleh 3³ - 3 - 24 = 27 - 27 = 0, sehingga y = 3 (akar riil tunggal).\nSubstitusikan ke x³ - y³ + 2xy = 4³ - 3³ + 2(4)(3) = 64 - 27 + 24 = 61.',
    tutorTrick:
      'Akar kuadrat tak hingga √(12 + ...) selalu pilih faktor berurutan besar (12 = 4 × 3 -> 4). Akar pangkat tiga tak hingga ∛(24 + ...) cukup uji bilangan bulat dekat ∛24, langsung ketemu 3!',
  },
  {
    id: 'tiu-86',
    subtest: 'TIU',
    topic: 'Berhitung Cepat',
    tutorStyle: 'Sang Tutor',
    regimeTag: 'ALL',
    difficulty: 'extreme',
    prompt:
      'Tanpa menghitung pangkat tiga secara manual, hasil paling sederhana dari bentuk aljabar berikut adalah...\n\n(2026³ - 2023³ - 27) / (2026 × 2023)',
    options: [
      { letter: 'A', text: '3' },
      { letter: 'B', text: '6' },
      { letter: 'C', text: '9' },
      { letter: 'D', text: '12' },
      { letter: 'E', text: '27' },
    ],
    correctOption: 'C',
    explanation:
      'Perhatikan bahwa 27 = 3³, sehingga pembilang dapat ditulis sebagai a³ + b³ + c³ dengan a = 2026, b = -2023, dan c = -3. Karena a + b + c = 2026 - 2023 - 3 = 0, berlaku identitas aljabar a³ + b³ + c³ = 3abc = 3(2026)(-2023)(-3) = 9 × 2026 × 2023. Setelah dibagi penyebut (2026 × 2023), hasilnya tepat 9.',
    tutorTrick:
      'Begitu melihat tiga bilangan berpangkat 3 yang jumlah dasarnya = 0 (2026 - 2023 - 3 = 0), langsung pakai a³ + b³ + c³ = 3abc -> coret 2026×2023 -> sisa 3 × 3 = 9!',
  },
  {
    id: 'tiu-87',
    subtest: 'TIU',
    topic: 'Berhitung Cepat',
    tutorStyle: 'Alfaiz',
    regimeTag: 'ALL',
    difficulty: 'extreme',
    prompt:
      'Diketahui p = 62,5% dari 400 dan q = 3/7 dari 560. Nilai dari √(p² - q²) + 2/7(p + q) adalah...',
    options: [
      { letter: 'A', text: '140' },
      { letter: 'B', text: '175' },
      { letter: 'C', text: '210' },
      { letter: 'D', text: '245' },
      { letter: 'E', text: '280' },
    ],
    correctOption: 'C',
    explanation:
      'Ubah persentase istimewa: 62,5% = 5/8, maka p = (5/8) × 400 = 250. Kemudian q = (3/7) × 560 = 240. Hitung √(p² - q²) menggunakan selisih kuadrat: √[(250 - 240)(250 + 240)] = √(10 × 490) = √4900 = 70. Selanjutnya 2/7(p + q) = 2/7 × 490 = 140. Total = 70 + 140 = 210.',
    tutorTrick:
      'Jangan kuadratkan 250 dan 240! Gunakan p² - q² = (p - q)(p + q) = 10 × 490 = 4900 sehingga akarnya langsung ketemu 70.',
  },

  // DERET ANGKA (5) - tiu-88..92
  {
    id: 'tiu-88',
    subtest: 'TIU',
    topic: 'Deret Angka',
    tutorStyle: 'Alfaiz',
    regimeTag: 'ALL',
    difficulty: 'extreme',
    prompt:
      'Tentukan dua bilangan berikutnya untuk melengkapi barisan berikut:\n4, 6, 11, 21, 38, 64, ..., ...',
    options: [
      { letter: 'A', text: '99, 145' },
      { letter: 'B', text: '101, 149' },
      { letter: 'C', text: '101, 151' },
      { letter: 'D', text: '103, 153' },
      { letter: 'E', text: '104, 156' },
    ],
    correctOption: 'C',
    explanation:
      'Analisis selisih bertingkat:\n• Tingkat 1: +2, +5, +10, +17, +26 (setara n² + 1).\n• Tingkat 2: +3, +5, +7, +9 (bilangan ganjil berurutan, atau tingkat 3 tetap +2).\nMaka selisih berikutnya adalah 26 + 11 = +37 dan 37 + 13 = +50.\nSuku ke-7 = 64 + 37 = 101, dan suku ke-8 = 101 + 50 = 151.',
    tutorTrick:
      'Jika tingkat 1 belum konstan dan tingkat 2 juga belum konstan, turun satu tingkat lagi! Tingkat 2 (+3, +5, +7, +9) langsung membongkar +11 dan +13.',
  },
  {
    id: 'tiu-89',
    subtest: 'TIU',
    topic: 'Deret Angka',
    tutorStyle: 'BKN Resmi',
    regimeTag: 'ALL',
    difficulty: 'extreme',
    prompt:
      'Tentukan dua bilangan berikutnya dari deret berpola ganda berikut:\n5, 3, 7, 7, 11, 19, 19, 55, ..., ...',
    options: [
      { letter: 'A', text: '35, 163' },
      { letter: 'B', text: '35, 165' },
      { letter: 'C', text: '37, 163' },
      { letter: 'D', text: '31, 109' },
      { letter: 'E', text: '35, 111' },
    ],
    correctOption: 'A',
    explanation:
      'Pisahkan menjadi dua sub-deret berselang-seling:\n• Posisi ganjil (1, 3, 5, 7, 9): 5, 7, 11, 19, ... berpola (×2 - 3) atau bertambah +2, +4, +8, +16. Suku berikutnya = 19 × 2 - 3 = 35.\n• Posisi genap (2, 4, 6, 8, 10): 3, 7, 19, 55, ... berpola (×3 - 2) atau bertambah +4, +12, +36, +108. Suku berikutnya = 55 × 3 - 2 = 163.',
    tutorTrick:
      'Angka kembar berdampingan ("7, 7" dan "19, 19") adalah sinyal kuat deret dua larik berselang-seling dengan laju pertumbuhan berbeda!',
  },
  {
    id: 'tiu-90',
    subtest: 'TIU',
    topic: 'Deret Angka',
    tutorStyle: 'Viracun',
    regimeTag: 'ALL',
    difficulty: 'extreme',
    prompt:
      'Lengkapi deret bilangan berikut dengan tepat:\n2, 3, 5, 10, 18, 33, 61, ...',
    options: [
      { letter: 'A', text: '94' },
      { letter: 'B', text: '108' },
      { letter: 'C', text: '112' },
      { letter: 'D', text: '114' },
      { letter: 'E', text: '122' },
    ],
    correctOption: 'C',
    explanation:
      'Deret ini merupakan barisan Tribonacci (setiap suku mulai suku ke-4 merupakan jumlah dari tiga suku tepat sebelumnya):\n• 2 + 3 + 5 = 10\n• 3 + 5 + 10 = 18\n• 5 + 10 + 18 = 33\n• 10 + 18 + 33 = 61\nMaka suku berikutnya adalah 18 + 33 + 61 = 112.',
    tutorTrick:
      'Jangan terkecoh 2 + 3 = 5 (mengira Fibonacci)! Begitu masuk suku ke-4 (10 != 3 + 5), langsung cek penjumlahan TIGA suku sebelumnya (Tribonacci).',
  },
  {
    id: 'tiu-91',
    subtest: 'TIU',
    topic: 'Deret Angka',
    tutorStyle: 'Sang Tutor',
    regimeTag: 'ALL',
    difficulty: 'extreme',
    prompt:
      'Bilangan yang tepat untuk menggantikan tanda tanya pada barisan berikut adalah...\n2, 3, 10, 19, 58, 115, ?',
    options: [
      { letter: 'A', text: '229' },
      { letter: 'B', text: '231' },
      { letter: 'C', text: '344' },
      { letter: 'D', text: '346' },
      { letter: 'E', text: '348' },
    ],
    correctOption: 'D',
    explanation:
      'Perhatikan pola operasi bergantian antara (×2 - 1) dan (×3 + 1):\n• 2 × 2 - 1 = 3\n• 3 × 3 + 1 = 10\n• 10 × 2 - 1 = 19\n• 19 × 3 + 1 = 58\n• 58 × 2 - 1 = 115\nLangkah selanjutnya mengikuti (×3 + 1): 115 × 3 + 1 = 345 + 1 = 346.',
    tutorTrick:
      'Lonjakan rasio ~1,5x lalu ~3x lalu ~2x lalu ~3x menandakan pengali bergantian ×2 dan ×3 dengan penyesuaian konstan (-1, +1).',
  },
  {
    id: 'tiu-92',
    subtest: 'TIU',
    topic: 'Deret Angka',
    tutorStyle: 'Alfaiz',
    regimeTag: 'ALL',
    difficulty: 'extreme',
    prompt:
      'Tentukan bilangan yang tepat untuk melengkapi deret berikut:\n6, 24, 60, 120, 210, ?',
    options: [
      { letter: 'A', text: '300' },
      { letter: 'B', text: '324' },
      { letter: 'C', text: '336' },
      { letter: 'D', text: '342' },
      { letter: 'E', text: '360' },
    ],
    correctOption: 'C',
    explanation:
      'Barisan ini dapat dibaca melalui dua cara yang sama cepat:\n1) Pola pangkat tiga dikurangi basisnya (n³ - n untuk n = 2..7): 2³-2=6, 3³-3=24, 4³-4=60, 5³-5=120, 6³-6=210, maka 7³ - 7 = 343 - 7 = 336.\n2) Perkalian tiga bilangan berurutan: 1×2×3=6, 2×3×4=24, ..., 6×7×8=336.',
    tutorTrick:
      'Hafalkan penanda deret pangkat tiga: 6 (dekat 8), 24 (dekat 27), 60 (dekat 64), 120 (dekat 125), 210 (dekat 216) -> otomatis berikutnya 343 - 7 = 336!',
  },

  // PERBANDINGAN KUANTITATIF (3) & KECUKUPAN DATA (1) - tiu-93..96
  {
    id: 'tiu-93',
    subtest: 'TIU',
    topic: 'Perbandingan Kuantitatif',
    tutorStyle: 'BKN Resmi',
    regimeTag: 'ALL',
    difficulty: 'extreme',
    prompt:
      'Diketahui x dan y adalah bilangan riil yang memenuhi persamaan x² = 16 dan y³ = -64.\n\nManakah pernyataan perbandingan yang tepat antara kuantitas P = x + y dan Q = x × y?',
    options: [
      { letter: 'A', text: 'P > Q' },
      { letter: 'B', text: 'P < Q' },
      { letter: 'C', text: 'P = Q' },
      { letter: 'D', text: '2P = Q' },
      {
        letter: 'E',
        text: 'Hubungan antara P dan Q tidak dapat ditentukan dari informasi yang tersedia.',
      },
    ],
    correctOption: 'E',
    explanation:
      'Dari y³ = -64 (bilangan riil), nilai y tunggal yaitu y = -4. Namun dari x² = 16, terdapat dua kemungkinan nilai riil yaitu x = 4 atau x = -4.\n• Uji x = 4, y = -4 -> P = 4 + (-4) = 0 dan Q = 4 × (-4) = -16, sehingga P > Q.\n• Uji x = -4, y = -4 -> P = -4 + (-4) = -8 dan Q = (-4) × (-4) = 16, sehingga P < Q.\nKarena hasil perbandingan berubah bergantung nilai x, hubungan P dan Q tidak dapat ditentukan.',
    tutorTrick:
      'Pangkat genap (x² = 16) menghasilkan DUA akar (+4 dan -4), sedangkan pangkat ganjil (y³ = -64) hanya SATU akar (-4). Selalu uji keduanya!',
  },
  {
    id: 'tiu-94',
    subtest: 'TIU',
    topic: 'Perbandingan Kuantitatif',
    tutorStyle: 'Alfaiz',
    regimeTag: 'ALL',
    difficulty: 'extreme',
    prompt:
      'Diketahui x, y, dan z adalah bilangan riil tak nol yang memenuhi sistem persamaan:\n1/x + 1/y = 1/3\n1/y + 1/z = 1/4\n1/x + 1/z = 1/6\n\nManakah hubungan yang benar antara P = x + 5y dan Q = (4/3)z?',
    options: [
      { letter: 'A', text: 'P > Q' },
      { letter: 'B', text: 'P < Q' },
      { letter: 'C', text: 'P = Q' },
      { letter: 'D', text: 'P = 2Q' },
      {
        letter: 'E',
        text: 'Hubungan P dan Q tidak dapat ditentukan.',
      },
    ],
    correctOption: 'C',
    explanation:
      'Jumlahkan ketiga persamaan: 2(1/x + 1/y + 1/z) = 1/3 + 1/4 + 1/6 = (4 + 3 + 2)/12 = 9/12 = 3/4, sehingga 1/x + 1/y + 1/z = 3/8.\n• 1/z = 3/8 - 1/3 = 1/24 -> z = 24.\n• 1/x = 3/8 - 1/4 = 1/8 -> x = 8.\n• 1/y = 3/8 - 1/6 = 5/24 -> y = 24/5 = 4,8.\nHitung nilai kedua kuantitas: P = 8 + 5(24/5) = 8 + 24 = 32, sedangkan Q = (4/3)(24) = 32. Maka P = Q.',
    tutorTrick:
      'Sistem pecahan resiprokal (1/x + 1/y) jangan dikali silang! Jumlahkan ketiga persamaan dulu untuk langsung mendapatkan 1/x + 1/y + 1/z.',
  },
  {
    id: 'tiu-95',
    subtest: 'TIU',
    topic: 'Perbandingan Kuantitatif',
    tutorStyle: 'Viracun',
    regimeTag: 'ALL',
    difficulty: 'extreme',
    prompt:
      'Untuk setiap bilangan riil x > 2, diketahui:\nP = (x² - 4)/(x - 2) + (x² - 9)/(x + 3)\nQ = (2x² + x - 3)/(x - 1)\n\nManakah pernyataan perbandingan yang benar antara P dan Q?',
    options: [
      { letter: 'A', text: 'P > Q' },
      { letter: 'B', text: 'P < Q' },
      { letter: 'C', text: 'P = Q' },
      { letter: 'D', text: 'P - Q = 2' },
      { letter: 'E', text: 'Hubungan P dan Q tidak dapat ditentukan.' },
    ],
    correctOption: 'B',
    explanation:
      'Karena x > 2, seluruh penyebut tidak nol (x != 2, x != -3, x != 1). Faktorkan:\n• P = (x - 2)(x + 2)/(x - 2) + (x - 3)(x + 3)/(x + 3) = (x + 2) + (x - 3) = 2x - 1.\n• Q = (2x + 3)(x - 1)/(x - 1) = 2x + 3.\nKarena 2x + 3 selalu lebih besar 4 satuan daripada 2x - 1 untuk semua x > 2, maka P < Q.',
    tutorTrick:
      'Cek syarat penyebut dulu (x > 2 aman dari nol), faktorkan aljabarnya, atau substitusikan cepat satu angka aman misal x = 3 -> P = 5 dan Q = 9!',
  },
  {
    id: 'tiu-96',
    subtest: 'TIU',
    topic: 'Kecukupan Data',
    tutorStyle: 'BKN Resmi',
    regimeTag: '2026',
    difficulty: 'extreme',
    prompt:
      'Apakah bilangan bulat positif n merupakan bilangan prima?\nPutuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut:\n(1) n² memiliki tepat 3 faktor positif berbeda.\n(2) 5 < n < 20 dan n bersisa 1 apabila dibagi 4.',
    options: [
      {
        letter: 'A',
        text: 'Pernyataan (1) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (2) SAJA tidak cukup.',
      },
      {
        letter: 'B',
        text: 'Pernyataan (2) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (1) SAJA tidak cukup.',
      },
      {
        letter: 'C',
        text: 'DUA pernyataan BERSAMA-SAMA cukup untuk menjawab pertanyaan, tetapi SATU pernyataan SAJA tidak cukup.',
      },
      {
        letter: 'D',
        text: 'Pernyataan (1) SAJA cukup untuk menjawab pertanyaan dan pernyataan (2) SAJA cukup.',
      },
      {
        letter: 'E',
        text: 'Pernyataan (1) dan pernyataan (2) tidak cukup untuk menjawab pertanyaan.',
      },
    ],
    correctOption: 'A',
    explanation:
      'Analisis Pernyataan (1): Satu-satunya bilangan bulat positif yang memiliki tepat 3 pembagi positif berbeda adalah kuadrat dari suatu bilangan prima (p², yang faktornya hanya 1, p, dan p²). Karena n² memiliki tepat 3 faktor positif dan n > 0, maka n PASTI bilangan prima (jawaban pasti: YA). Jadi (1) SAJA cukup.\nAnalisis Pernyataan (2): Bilangan bulat antara 5 dan 20 yang bersisa 1 saat dibagi 4 adalah {9, 13, 17}. Nilai 9 bukan prima sedangkan 13 dan 17 prima. Jadi (2) SAJA tidak cukup.',
    tutorTrick:
      'Teorema faktor wajib hafal di TIU 2026: Bilangan yang punya tepat 3 faktor positif PASTI berbentuk p² (kuadrat bilangan prima)!',
  },

  // SOAL CERITA (4) - tiu-97..100
  {
    id: 'tiu-97',
    subtest: 'TIU',
    topic: 'Soal Cerita',
    tutorStyle: 'Alfaiz',
    regimeTag: 'ALL',
    difficulty: 'extreme',
    prompt:
      'Sebuah tim berisi 12 operator ditargetkan menyelesaikan digitalisasi arsip dalam 15 hari. Setelah seluruh operator bekerja selama 5 hari dengan kecepatan standar, pekerjaan terhenti total selama 4 hari akibat pemeliharaan server. Saat pekerjaan dilanjutkan, sistem baru membuat produktivitas setiap operator meningkat 25%. Agar arsip tetap tuntas tepat pada akhir hari ke-15, minimal berapa operator tambahan (dengan produktivitas baru yang sama) yang harus direkrut?',
    options: [
      { letter: 'A', text: '2 orang' },
      { letter: 'B', text: '3 orang' },
      { letter: 'C', text: '4 orang' },
      { letter: 'D', text: '6 orang' },
      { letter: 'E', text: '8 orang' },
    ],
    correctOption: 'C',
    explanation:
      'Total beban kerja = 12 × 15 = 180 satuan kerja (dengan efisiensi awal 1 satuan/orang/hari). Setelah 5 hari selesai 12 × 5 = 60 satuan, sisa beban = 120 satuan kerja. Sisa waktu tersedia = 15 - (5 + 4) = 6 hari. Produktivitas baru per orang = 1,25 = 5/4 satuan/hari. Misalkan jumlah pekerja akhir = N, maka N × 6 × (5/4) = 120 -> (15/2)N = 120 -> N = 16 orang. Tambahan operator = 16 - 12 = 4 orang.',
    tutorTrick:
      'Hitung sisa beban = (12 × 10) = 120 unit; bagi sisa hari (6 hari) -> perlu laju 20 unit/hari. Karena 1 orang baru menghasilkan 1,25 unit/hari, total pekerja = 20 / 1,25 = 16 orang (tambah 4)!',
  },
  {
    id: 'tiu-98',
    subtest: 'TIU',
    topic: 'Soal Cerita',
    tutorStyle: 'Sang Tutor',
    regimeTag: 'ALL',
    difficulty: 'extreme',
    prompt:
      'Kurir A berangkat dari Kantor Pusat menuju Gudang Regional pukul 07.15 dengan kecepatan tetap 48 km/jam. Pukul 07.45, Kurir B menyusul dari titik dan rute yang sama dengan kecepatan tetap 60 km/jam. Tepat pukul 08.45, Kurir A menaikkan kecepatannya menjadi 54 km/jam sementara Kurir B tetap 60 km/jam. Pada pukul berapakah Kurir B tepat menyusul Kurir A?',
    options: [
      { letter: 'A', text: '09.45' },
      { letter: 'B', text: '10.15' },
      { letter: 'C', text: '10.45' },
      { letter: 'D', text: '11.15' },
      { letter: 'E', text: '11.45' },
    ],
    correctOption: 'C',
    explanation:
      'Hitung posisi kedua kurir tepat pada pukul 08.45 (saat kecepatan A berubah):\n• Kurir A sudah berjalan 1,5 jam (07.15–08.45) pada kecepatan 48 km/jam -> jarak A = 1,5 × 48 = 72 km.\n• Kurir B sudah berjalan 1 jam (07.45–08.45) pada kecepatan 60 km/jam -> jarak B = 1 × 60 = 60 km.\nSelisih jarak pukul 08.45 = 72 - 60 = 12 km. Setelah pukul 08.45, kecepatan susul relatif = 60 - 54 = 6 km/jam. Waktu menyusul = 12 / 6 = 2 jam setelah 08.45, yaitu pukul 10.45.',
    tutorTrick:
      'Jika ada perubahan kecepatan di tengah jalan, BEKUKAN posisi kedua kurir tepat di jam perubahan (08.45), hitung selisih jaraknya (12 km), lalu bagi dengan selisih kecepatan baru (6 km/jam)!',
  },
  {
    id: 'tiu-99',
    subtest: 'TIU',
    topic: 'Soal Cerita',
    tutorStyle: 'Viracun',
    regimeTag: 'ALL',
    difficulty: 'extreme',
    prompt:
      'Sebuah tangki laboratorium berisi penuh 100 liter cairan disinfektan dengan kadar alkohol 80%. Sebanyak 20 liter cairan dikeluarkan dari tangki lalu diganti dengan 20 liter air murni hingga tercampur merata. Kemudian, sebanyak 20 liter campuran dikeluarkan kembali dan diganti lagi dengan 20 liter air murni. Berapakah persentase kadar alkohol akhir di dalam tangki tersebut?',
    options: [
      { letter: 'A', text: '40,0%' },
      { letter: 'B', text: '48,0%' },
      { letter: 'C', text: '51,2%' },
      { letter: 'D', text: '56,0%' },
      { letter: 'E', text: '64,0%' },
    ],
    correctOption: 'C',
    explanation:
      'Setiap kali 20 liter dari 100 liter dibuang dan diganti air murni, 1/5 bagian alkohol ikut terbuang sehingga tersisa 4/5 (80%) dari jumlah alkohol sebelumnya.\n• Awal: alkohol = 80 liter.\n• Setelah siklus 1: 80 × (4/5) = 64 liter.\n• Setelah siklus 2: 64 × (4/5) = 51,2 liter.\nKarena total volume tetap 100 liter, kadar alkohol akhir adalah 51,2%.',
    tutorTrick:
      'Rumus cepat pengenceran berulang: Kadar Akhir = Kadar Awal × (1 - V_buang / V_total)^n = 80% × (0,8)² = 80% × 0,64 = 51,2%!',
  },
  {
    id: 'tiu-100',
    subtest: 'TIU',
    topic: 'Soal Cerita',
    tutorStyle: 'BKN Resmi',
    regimeTag: 'ALL',
    difficulty: 'extreme',
    prompt:
      'Sebuah biro beranggotakan 6 pegawai laki-laki dan 4 pegawai perempuan akan memilih 3 orang secara acak untuk menjadi tim delegasi forum nasional. Peluang terpilihnya tim delegasi yang beranggotakan PALING SEDIKIT 2 pegawai perempuan adalah...',
    options: [
      { letter: 'A', text: '3/10' },
      { letter: 'B', text: '1/3' },
      { letter: 'C', text: '2/5' },
      { letter: 'D', text: '5/12' },
      { letter: 'E', text: '1/2' },
    ],
    correctOption: 'B',
    explanation:
      'Total cara memilih 3 dari 10 pegawai = C(10,3) = (10 × 9 × 8)/(3 × 2 × 1) = 120.\nSyarat paling sedikit 2 perempuan mencakup dua kasus:\n• 2 perempuan dan 1 laki-laki: C(4,2) × C(6,1) = 6 × 6 = 36.\n• 3 perempuan dan 0 laki-laki: C(4,3) × C(6,0) = 4 × 1 = 4.\nTotal kombinasi yang memenuhi = 36 + 4 = 40. Peluang = 40/120 = 1/3.',
    tutorTrick:
      'Kata "paling sedikit 2 dari 3" = jumlahkan kasus (2P, 1L) dan (3P, 0L) lalu bagi C(10,3). Hitung cepat C(10,3) = 120 dan 40/120 langsung jadi 1/3!',
  },

  // FIGURAL EXTREME (5) - tiu-101..105
  {
    id: 'tiu-101',
    subtest: 'TIU',
    topic: 'Figural Serial',
    tutorStyle: 'Alfaiz',
    regimeTag: 'ALL',
    difficulty: 'extreme',
    prompt:
      'Cermati empat pola transformasi beruntun pada diagram berikut. Manakah gambar kelima yang paling tepat untuk menggantikan tanda tanya (?)?',
    figuralVisual: {
      kind: 'serial',
      caption: 'Lacak serentak rotasi panah, siklus arsiran, jumlah titik, serta perpindahan posisi titik.',
      promptCells: [
        { layers: [{ shape: 'arrow', rotation: 0, fill: 'none', count: 1, dotPosition: 'top' }] },
        { layers: [{ shape: 'arrow', rotation: 45, fill: 'striped', count: 3, dotPosition: 'left' }] },
        { layers: [{ shape: 'arrow', rotation: 135, fill: 'blue', count: 2, dotPosition: 'bottom' }] },
        { layers: [{ shape: 'arrow', rotation: 270, fill: 'none', count: 4, dotPosition: 'right' }] },
      ],
    },
    options: [
      {
        letter: 'A',
        text: 'Panah menghadap atas (0°), bergaris, 3 titik di atas',
        figural: { layers: [{ shape: 'arrow', rotation: 0, fill: 'striped', count: 3, dotPosition: 'top' }] },
      },
      {
        letter: 'B',
        text: 'Panah menghadap kanan (90°), biru, 3 titik di atas',
        figural: { layers: [{ shape: 'arrow', rotation: 90, fill: 'blue', count: 3, dotPosition: 'top' }] },
      },
      {
        letter: 'C',
        text: 'Panah menghadap kanan (90°), bergaris, 3 titik di atas',
        figural: { layers: [{ shape: 'arrow', rotation: 90, fill: 'striped', count: 3, dotPosition: 'top' }] },
      },
      {
        letter: 'D',
        text: 'Panah menghadap kanan (90°), bergaris, 5 titik di kiri',
        figural: { layers: [{ shape: 'arrow', rotation: 90, fill: 'striped', count: 4, dotPosition: 'left' }] },
      },
      {
        letter: 'E',
        text: 'Panah menghadap kiri (270°), bergaris, 3 titik di bawah',
        figural: { layers: [{ shape: 'arrow', rotation: 270, fill: 'striped', count: 3, dotPosition: 'bottom' }] },
      },
    ],
    correctOption: 'C',
    explanation:
      'Empat aturan bekerja serentak:\n(1) Rotasi panah searah jarum jam dengan sudut bertingkat (+45°, +90°, +135°, +180°): 0° -> 45° -> 135° -> 270° -> 270° + 180° = 450° ≡ 90° (menghadap kanan).\n(2) Arsiran berulang siklus 3: kosong -> bergaris -> biru -> kosong -> bergaris.\n(3) Jumlah titik bergantian +2 lalu -1: 1 -> 3 -> 2 -> 4 -> 3.\n(4) Posisi titik berputar 90° berlawanan arah jarum jam: atas -> kiri -> bawah -> kanan -> atas.',
    tutorTrick:
      'Soal figural extreme selalu memadukan akselerasi rotasi (+45°, +90°, +135°, +180°) dengan dua gerak titik berlawanan arah terhadap rotasi panah!',
  },
  {
    id: 'tiu-102',
    subtest: 'TIU',
    topic: 'Figural Serial',
    tutorStyle: 'BKN Resmi',
    regimeTag: 'ALL',
    difficulty: 'extreme',
    prompt:
      'Perhatikan perubahan bentuk luar, panah di dalam, dan titik biru pada rangkaian gambar berikut. Gambar keempat yang tepat untuk mengisi tanda tanya (?) adalah...',
    figuralVisual: {
      kind: 'serial',
      caption: 'Amati perubahan jumlah sisi bangun luar, arah panah dalam, warna kontras, serta jumlah titik.',
      promptCells: [
        {
          layers: [
            { shape: 'triangle', fill: 'none', scale: 0.92, count: 1, dotPosition: 'bottom' },
            { shape: 'arrow', fill: 'solid', scale: 0.42, rotation: 0 },
          ],
        },
        {
          layers: [
            { shape: 'square', fill: 'blue', scale: 0.92, count: 2, dotPosition: 'bottom' },
            { shape: 'arrow', fill: 'none', scale: 0.42, rotation: 90 },
          ],
        },
        {
          layers: [
            { shape: 'pentagon', fill: 'none', scale: 0.92, count: 3, dotPosition: 'bottom' },
            { shape: 'arrow', fill: 'solid', scale: 0.42, rotation: 180 },
          ],
        },
      ],
    },
    options: [
      {
        letter: 'A',
        text: 'Segienam biru, panah putih ke kiri (270°), 3 titik di bawah',
        figural: {
          layers: [
            { shape: 'hexagon', fill: 'blue', scale: 0.92, count: 3, dotPosition: 'bottom' },
            { shape: 'arrow', fill: 'none', scale: 0.42, rotation: 270 },
          ],
        },
      },
      {
        letter: 'B',
        text: 'Segienam putih, panah hitam ke kiri (270°), 4 titik di bawah',
        figural: {
          layers: [
            { shape: 'hexagon', fill: 'none', scale: 0.92, count: 4, dotPosition: 'bottom' },
            { shape: 'arrow', fill: 'solid', scale: 0.42, rotation: 270 },
          ],
        },
      },
      {
        letter: 'C',
        text: 'Segienam biru, panah putih ke kanan (90°), 4 titik di bawah',
        figural: {
          layers: [
            { shape: 'hexagon', fill: 'blue', scale: 0.92, count: 4, dotPosition: 'bottom' },
            { shape: 'arrow', fill: 'none', scale: 0.42, rotation: 90 },
          ],
        },
      },
      {
        letter: 'D',
        text: 'Segienam biru, panah putih ke kiri (270°), 4 titik di bawah',
        figural: {
          layers: [
            { shape: 'hexagon', fill: 'blue', scale: 0.92, count: 4, dotPosition: 'bottom' },
            { shape: 'arrow', fill: 'none', scale: 0.42, rotation: 270 },
          ],
        },
      },
      {
        letter: 'E',
        text: 'Segilima biru, panah putih ke kiri (270°), 4 titik di bawah',
        figural: {
          layers: [
            { shape: 'pentagon', fill: 'blue', scale: 0.92, count: 4, dotPosition: 'bottom' },
            { shape: 'arrow', fill: 'none', scale: 0.42, rotation: 270 },
          ],
        },
      },
    ],
    correctOption: 'D',
    explanation:
      'Empat perubahan beruntun:\n(1) Jumlah sisi bangun luar bertambah +1: segitiga (3) -> persegi (4) -> segilima (5) -> segienam (6).\n(2) Warna isi bertukar silang: luar putih/dalam hitam -> luar biru/dalam putih -> luar putih/dalam hitam -> luar biru/dalam putih.\n(3) Panah dalam berputar 90° searah jarum jam: 0° -> 90° -> 180° -> 270° (kiri).\n(4) Jumlah titik biru di bawah naik +1: 1 -> 2 -> 3 -> 4.',
    tutorTrick:
      'Cek dulu bentuk luar (segienam) + warna kontras (luar biru, dalam putih) -> tinggal pilih antara panah kanan/kiri dan jumlah titik 4!',
  },
  {
    id: 'tiu-103',
    subtest: 'TIU',
    topic: 'Figural Analogi',
    tutorStyle: 'Viracun',
    regimeTag: 'ALL',
    difficulty: 'extreme',
    prompt:
      'Identifikasi aturan transformasi berlapis dari gambar pertama ke gambar kedua, lalu terapkan aturan yang sama pada gambar ketiga untuk menemukan gambar keempat (?)!',
    figuralVisual: {
      kind: 'analogy',
      caption: 'Perhatikan pertukaran lapisan bangun-warna, rotasi bangun luar baru, jumlah titik, serta pencerminan posisi titik.',
      promptCells: [
        {
          layers: [
            { shape: 'circle', fill: 'blue', scale: 0.92, count: 2, dotPosition: 'top' },
            { shape: 'triangle', fill: 'none', scale: 0.46, rotation: 0 },
          ],
        },
        {
          layers: [
            { shape: 'triangle', fill: 'none', scale: 0.92, rotation: 180, count: 4, dotPosition: 'bottom' },
            { shape: 'circle', fill: 'blue', scale: 0.36 },
          ],
        },
        {
          layers: [
            { shape: 'square', fill: 'blue', scale: 0.92, count: 1, dotPosition: 'left' },
            { shape: 'pentagon', fill: 'none', scale: 0.46, rotation: 0 },
          ],
        },
      ],
    },
    options: [
      {
        letter: 'A',
        text: 'Segilima putih mengarah ke atas (0°), persegi biru di dalam, 2 titik di kanan',
        figural: {
          layers: [
            { shape: 'pentagon', fill: 'none', scale: 0.92, rotation: 0, count: 2, dotPosition: 'right' },
            { shape: 'square', fill: 'blue', scale: 0.38 },
          ],
        },
      },
      {
        letter: 'B',
        text: 'Segilima putih terbalik (180°), persegi biru di dalam, 2 titik di kanan',
        figural: {
          layers: [
            { shape: 'pentagon', fill: 'none', scale: 0.92, rotation: 180, count: 2, dotPosition: 'right' },
            { shape: 'square', fill: 'blue', scale: 0.38 },
          ],
        },
      },
      {
        letter: 'C',
        text: 'Segilima biru terbalik (180°), persegi putih di dalam, 2 titik di kanan',
        figural: {
          layers: [
            { shape: 'pentagon', fill: 'blue', scale: 0.92, rotation: 180, count: 2, dotPosition: 'right' },
            { shape: 'square', fill: 'none', scale: 0.38 },
          ],
        },
      },
      {
        letter: 'D',
        text: 'Segilima putih terbalik (180°), persegi biru di dalam, 2 titik di kiri',
        figural: {
          layers: [
            { shape: 'pentagon', fill: 'none', scale: 0.92, rotation: 180, count: 2, dotPosition: 'left' },
            { shape: 'square', fill: 'blue', scale: 0.38 },
          ],
        },
      },
      {
        letter: 'E',
        text: 'Persegi biru terbalik, segilima putih di dalam, 2 titik di kanan',
        figural: {
          layers: [
            { shape: 'square', fill: 'blue', scale: 0.92, rotation: 180, count: 2, dotPosition: 'right' },
            { shape: 'pentagon', fill: 'none', scale: 0.44 },
          ],
        },
      },
    ],
    correctOption: 'B',
    explanation:
      'Aturan dari gambar 1 -> gambar 2:\n(1) Lapisan luar dan dalam bertukar posisi beserta warnanya: bangun dalam (putih) keluar menjadi bangun luar, dan bangun luar (biru) masuk ke dalam.\n(2) Bangun luar yang baru diputar 180° (terbalik).\n(3) Jumlah titik menjadi dua kali lipat (2 -> 4; sehingga 1 -> 2) dan posisinya berbalik ke sisi berlawanan (atas -> bawah; sehingga kiri -> kanan).\nDengan menerapkan seluruh aturan pada gambar 3, diperoleh segilima putih terbalik (180°) berisi persegi biru di tengah dengan 2 titik biru di sisi kanan.',
    tutorTrick:
      'Periksa bertahap: tukar dalam-keluar beserta warnanya -> putar bangun luar baru 180° -> gandakan titik & cerminkan posisinya (kiri -> kanan)!',
  },
  {
    id: 'tiu-104',
    subtest: 'TIU',
    topic: 'Penalaran Matriks',
    tutorStyle: 'BKN Resmi',
    regimeTag: '2026',
    difficulty: 'extreme',
    prompt:
      'Amati pola baris dan kolom pada matriks 3×3 berikut (bangun, arsiran, rotasi, serta jumlah dan posisi titik). Sel manakah yang tepat untuk mengisi tanda tanya (?) di pojok kanan bawah?',
    figuralVisual: {
      kind: 'matrix3x3',
      caption: 'Lacak 4 atribut sekaligus: jenis bangun, pola arsiran, sudut rotasi antarbaris, dan penjumlahan titik per baris.',
      promptCells: [
        { layers: [{ shape: 'triangle', fill: 'none', rotation: 0, count: 1, dotPosition: 'top' }] },
        { layers: [{ shape: 'pentagon', fill: 'striped', rotation: 0, count: 2, dotPosition: 'top' }] },
        { layers: [{ shape: 'cross', fill: 'blue', rotation: 0, count: 3, dotPosition: 'top' }] },

        { layers: [{ shape: 'pentagon', fill: 'blue', rotation: 90, count: 2, dotPosition: 'right' }] },
        { layers: [{ shape: 'cross', fill: 'none', rotation: 90, count: 2, dotPosition: 'right' }] },
        { layers: [{ shape: 'triangle', fill: 'striped', rotation: 90, count: 4, dotPosition: 'right' }] },

        { layers: [{ shape: 'cross', fill: 'striped', rotation: 180, count: 1, dotPosition: 'bottom' }] },
        { layers: [{ shape: 'triangle', fill: 'blue', rotation: 180, count: 3, dotPosition: 'bottom' }] },
      ],
    },
    options: [
      {
        letter: 'A',
        text: 'Segilima bergaris, rotasi 180°, 4 titik di bawah',
        figural: { layers: [{ shape: 'pentagon', fill: 'striped', rotation: 180, count: 4, dotPosition: 'bottom' }] },
      },
      {
        letter: 'B',
        text: 'Segilima putih, rotasi 0° (tegak), 4 titik di bawah',
        figural: { layers: [{ shape: 'pentagon', fill: 'none', rotation: 0, count: 4, dotPosition: 'bottom' }] },
      },
      {
        letter: 'C',
        text: 'Segilima putih, rotasi 180°, 3 titik di bawah',
        figural: { layers: [{ shape: 'pentagon', fill: 'none', rotation: 180, count: 3, dotPosition: 'bottom' }] },
      },
      {
        letter: 'D',
        text: 'Segilima putih, rotasi 180°, 4 titik di kanan',
        figural: { layers: [{ shape: 'pentagon', fill: 'none', rotation: 180, count: 4, dotPosition: 'right' }] },
      },
      {
        letter: 'E',
        text: 'Segilima putih, rotasi 180°, 4 titik di bawah',
        figural: { layers: [{ shape: 'pentagon', fill: 'none', rotation: 180, count: 4, dotPosition: 'bottom' }] },
      },
    ],
    correctOption: 'E',
    explanation:
      'Empat aturan pada matriks 3×3:\n(1) Bangun membentuk Latin Square {segitiga, segilima, tanda tambah}. Baris 3 baru memiliki tanda tambah dan segitiga, maka sel 9 harus SEGILIMA.\n(2) Arsiran membentuk Latin Square {putih, bergaris, biru}. Baris 3 sudah berisi bergaris dan biru, maka sel 9 harus PUTIH.\n(3) Rotasi seragam per baris (+90° per turun baris): Baris 1 = 0°, Baris 2 = 90°, Baris 3 = 180° (segilima terbalik).\n(4) Titik per baris mengikuti posisi tetap baris (atas -> kanan -> bawah) dengan jumlah sel 1 + sel 2 = sel 3 -> 1 + 3 = 4 titik di bawah.',
    tutorTrick:
      'Pada matriks 3×3 multi-aturan, eliminasi satu per satu: bentuk wajib segilima -> arsiran wajib putih -> arah segilima 180° terbalik -> jumlah titik 1+3 = 4 di bawah!',
  },
  {
    id: 'tiu-105',
    subtest: 'TIU',
    topic: 'Penalaran Matriks',
    tutorStyle: 'Alfaiz',
    regimeTag: '2026',
    difficulty: 'extreme',
    prompt:
      'Temukan sel yang paling tepat untuk melengkapi pojok kanan bawah (?) pada matriks 3×3 berikut:',
    figuralVisual: {
      kind: 'matrix3x3',
      caption: 'Perhatikan kekhususan kolom, pertambahan sudut rotasi per langkah, siklus arsiran, dan distribusi posisi titik.',
      promptCells: [
        { layers: [{ shape: 'triangle', fill: 'none', rotation: 0, count: 1, dotPosition: 'top' }] },
        { layers: [{ shape: 'pentagon', fill: 'striped', rotation: 90, count: 2, dotPosition: 'right' }] },
        { layers: [{ shape: 'arrow', fill: 'solid', rotation: 180, count: 3, dotPosition: 'bottom' }] },

        { layers: [{ shape: 'triangle', fill: 'striped', rotation: 90, count: 2, dotPosition: 'right' }] },
        { layers: [{ shape: 'pentagon', fill: 'solid', rotation: 180, count: 3, dotPosition: 'bottom' }] },
        { layers: [{ shape: 'arrow', fill: 'none', rotation: 270, count: 1, dotPosition: 'top' }] },

        { layers: [{ shape: 'triangle', fill: 'solid', rotation: 180, count: 3, dotPosition: 'bottom' }] },
        { layers: [{ shape: 'pentagon', fill: 'none', rotation: 270, count: 1, dotPosition: 'top' }] },
      ],
    },
    options: [
      {
        letter: 'A',
        text: 'Panah bergaris ke atas (0°), 2 titik di kanan',
        figural: { layers: [{ shape: 'arrow', fill: 'striped', rotation: 0, count: 2, dotPosition: 'right' }] },
      },
      {
        letter: 'B',
        text: 'Panah bergaris ke bawah (180°), 2 titik di kanan',
        figural: { layers: [{ shape: 'arrow', fill: 'striped', rotation: 180, count: 2, dotPosition: 'right' }] },
      },
      {
        letter: 'C',
        text: 'Panah hitam ke atas (0°), 2 titik di kanan',
        figural: { layers: [{ shape: 'arrow', fill: 'solid', rotation: 0, count: 2, dotPosition: 'right' }] },
      },
      {
        letter: 'D',
        text: 'Panah bergaris ke atas (0°), 3 titik di bawah',
        figural: { layers: [{ shape: 'arrow', fill: 'striped', rotation: 0, count: 3, dotPosition: 'bottom' }] },
      },
      {
        letter: 'E',
        text: 'Panah putih ke kanan (90°), 2 titik di atas',
        figural: { layers: [{ shape: 'arrow', fill: 'none', rotation: 90, count: 2, dotPosition: 'top' }] },
      },
    ],
    correctOption: 'A',
    explanation:
      'Empat aturan bekerja konsisten:\n(1) Setiap kolom memiliki jenis bangun tetap: Kolom 1 segitiga, Kolom 2 segilima, Kolom 3 PANAH.\n(2) Setiap langkah ke kanan maupun ke bawah menambah sudut rotasi +90° searah jarum jam: di Baris 3 diperoleh 180° -> 270° -> 360° ≡ 0° (panah menghadap atas).\n(3) Arsiran membentuk Latin Square {putih, bergaris, hitam}: Baris 3 sudah berisi hitam dan putih, sehingga sel 9 wajib BERGARIS.\n(4) Kombinasi posisi & jumlah titik membentuk Latin Square {(1 atas), (2 kanan), (3 bawah)}. Baris 3 sudah punya (3 bawah) dan (1 atas), sehingga sel 9 wajib (2 titik di KANAN).',
    tutorTrick:
      'Kolom ke-3 pasti PANAH, baris ke-3 kurang arsiran BERGARIS, pasangan titik yang belum ada adalah 2 KANAN, dan rotasi 270° + 90° = 0° (atas)!',
  },
];
