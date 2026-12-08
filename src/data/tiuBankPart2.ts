import type { Question } from '../types/skd';

export const TIU_BANK_EXTRA: Question[] = [
  // VERBAL - SILOGISME HOTS (+5 -> total 10)
  {
    id: 'tiu-36',
    subtest: 'TIU',
    topic: 'Silogisme',
    tutorStyle: 'Alfaiz',
    regimeTag: '2026',
    prompt:
      'Semua peserta yang berhak mengikuti tahap wawancara wajib lulus seleksi administrasi dan memiliki sertifikat kompetensi.\nSebagian pendaftar formasi analis tidak memiliki sertifikat kompetensi.\nRaka adalah pendaftar formasi analis yang tidak memiliki sertifikat kompetensi.\n\nSimpulan yang PALING TEPAT dan pasti benar adalah...',
    options: [
      { letter: 'A', text: 'Raka tidak lulus seleksi administrasi.' },
      { letter: 'B', text: 'Raka pasti tidak berhak mengikuti tahap wawancara.' },
      { letter: 'C', text: 'Raka boleh mengikuti tahap wawancara asalkan lulus seleksi administrasi.' },
      { letter: 'D', text: 'Semua pendaftar formasi analis tidak berhak mengikuti tahap wawancara.' },
      { letter: 'E', text: 'Sebagian pendaftar yang memiliki sertifikat kompetensi tidak berhak wawancara.' },
    ],
    correctOption: 'B',
    explanation:
      'Syarat wawancara (W) menuntut DUA hal terpenuhi serentak: lulus administrasi (A) DAN memiliki sertifikat (S), yakni W -> (A ∧ S). Kontraposisinya: (¬A ∨ ¬S) -> ¬W. Karena Raka memenuhi ¬S, maka ia pasti tidak berhak mengikuti tahap wawancara.',
    tutorTrick:
      'Syarat "A dan B" jika salah satunya gugur, konsekuensi utamanya langsung gugur (¬A ∨ ¬B -> ¬Kesimpulan), tanpa perlu tahu nasib syarat lainnya!',
  },
  {
    id: 'tiu-37',
    subtest: 'TIU',
    topic: 'Silogisme',
    tutorStyle: 'Viracun',
    regimeTag: 'ALL',
    prompt:
      'Jika anggaran perawatan server ditambah, maka kapasitas akses meningkat atau gangguan jaringan menurun.\nJika kapasitas akses meningkat, maka pengaduan warga berkurang.\nFaktanya saat ini, pengaduan warga tidak berkurang dan gangguan jaringan tidak menurun.\n\nKesimpulan yang sah secara logika adalah...',
    options: [
      { letter: 'A', text: 'Anggaran perawatan server telah ditambah namun tidak merata.' },
      { letter: 'B', text: 'Kapasitas akses meningkat meskipun gangguan jaringan tidak menurun.' },
      { letter: 'C', text: 'Jika anggaran perawatan server ditambah, pengaduan warga tidak berkurang.' },
      { letter: 'D', text: 'Anggaran perawatan server tidak ditambah.' },
      { letter: 'E', text: 'Gangguan jaringan meningkat karena pengaduan warga tidak berkurang.' },
    ],
    correctOption: 'D',
    explanation:
      'Misal T = anggaran ditambah, K = kapasitas meningkat, G = gangguan menurun, B = pengaduan berkurang. P1: T -> (K ∨ G), P2: K -> B. Fakta: ¬B ∧ ¬G. Dari ¬B dan P2 diperoleh ¬K (Modus Tollens). Gabung dengan ¬G didapat ¬K ∧ ¬G ≡ ¬(K ∨ G). Dari P1 (Modus Tollens) disimpulkan ¬T: anggaran perawatan server tidak ditambah.',
    tutorTrick:
      'Gunakan Modus Tollens berantai + hukum De Morgan: ¬(K ∨ G) = ¬K ∧ ¬G, sehingga syarat awalnya (T) pasti tidak terjadi!',
  },
  {
    id: 'tiu-38',
    subtest: 'TIU',
    topic: 'Silogisme',
    tutorStyle: 'Sang Tutor',
    regimeTag: 'ALL',
    prompt:
      'Tidak ada pegawai unit arsip yang boleh membawa pulang dokumen asli tanpa izin tertulis kepala kantor.\nSeluruh pegawai yang bertugas di lantai 3 adalah pegawai unit arsip atau petugas keamanan.\nDina bertugas di lantai 3, bukan petugas keamanan, dan tidak memiliki izin tertulis kepala kantor.\n\nPernyataan yang PASTI BENAR adalah...',
    options: [
      { letter: 'A', text: 'Dina adalah kepala kantor yang berwenang memberi izin.' },
      { letter: 'B', text: 'Dina boleh membawa pulang dokumen asli untuk lembur di rumah.' },
      { letter: 'C', text: 'Dina tidak boleh membawa pulang dokumen asli.' },
      { letter: 'D', text: 'Petugas keamanan boleh membawa pulang dokumen asli tanpa izin.' },
      { letter: 'E', text: 'Sebagian pegawai unit arsip bertugas di lantai 2.' },
    ],
    correctOption: 'C',
    explanation:
      'Dari premis 2 & 3, karena Dina bertugas di lantai 3 dan bukan petugas keamanan, maka Dina adalah pegawai unit arsip (silogisme disjungtif). Karena tidak punya izin tertulis kepala kantor, menurut premis 1 Dina tidak boleh membawa pulang dokumen asli.',
    tutorTrick:
      'Gabungan disjungtif ("A atau B, ternyata bukan B -> pasti A") lalu masuk ke aturan larangan premis pertama!',
  },
  {
    id: 'tiu-39',
    subtest: 'TIU',
    topic: 'Silogisme',
    tutorStyle: 'BKN Resmi',
    regimeTag: '2026',
    prompt:
      'Diberikan pernyataan majemuk:\n"Jika seluruh loket beroperasi penuh dan jaringan stabil, maka antrean selesai sebelum pukul 15.00."\n\nIngkaran (negasi) yang PALING TEPAT dari pernyataan tersebut adalah...',
    options: [
      {
        letter: 'A',
        text: 'Seluruh loket beroperasi penuh dan jaringan stabil, tetapi antrean tidak selesai sebelum pukul 15.00.',
      },
      {
        letter: 'B',
        text: 'Jika seluruh loket tidak beroperasi penuh atau jaringan tidak stabil, maka antrean tidak selesai sebelum pukul 15.00.',
      },
      {
        letter: 'C',
        text: 'Jika antrean selesai sebelum pukul 15.00, maka seluruh loket beroperasi penuh dan jaringan stabil.',
      },
      {
        letter: 'D',
        text: 'Tidak semua loket beroperasi penuh dan jaringan tidak stabil, serta antrean selesai sebelum pukul 15.00.',
      },
      {
        letter: 'E',
        text: 'Antrean tidak selesai sebelum pukul 15.00 jika dan hanya jika jaringan tidak stabil.',
      },
    ],
    correctOption: 'A',
    explanation:
      'Negasi implikasi ~(P -> Q) ekuivalen dengan (P ∧ ~Q), bukan sebuah pernyataan "jika ... maka ..." lagi! Di sini P = "seluruh loket beroperasi penuh dan jaringan stabil", dan ~Q = "antrean tidak selesai sebelum pukul 15.00".',
    tutorTrick:
      'Rumus cepat negasi "Jika P maka Q": HILANGKAN kata "jika-maka", ganti dengan "P DAN TIDAK Q" (atau "tetapi tidak Q")!',
  },
  {
    id: 'tiu-40',
    subtest: 'TIU',
    topic: 'Silogisme',
    tutorStyle: 'Alfaiz',
    regimeTag: 'ALL',
    prompt:
      'Semua auditor senior di inspektorat telah mengikuti pelatihan forensik digital.\nBeberapa pegawai baru yang ditempatkan di inspektorat adalah auditor senior.\nTidak ada peserta pelatihan forensik digital yang belum menandatangani pakta kerahasiaan.\n\nSimpulan yang PASTI BENAR adalah...',
    options: [
      { letter: 'A', text: 'Semua pegawai baru di inspektorat adalah auditor senior.' },
      { letter: 'B', text: 'Semua peserta pelatihan forensik digital adalah pegawai baru.' },
      { letter: 'C', text: 'Tidak ada pegawai baru yang menandatangani pakta kerahasiaan.' },
      { letter: 'D', text: 'Semua pegawai baru di inspektorat telah menandatangani pakta kerahasiaan.' },
      { letter: 'E', text: 'Sebagian pegawai baru di inspektorat telah menandatangani pakta kerahasiaan.' },
    ],
    correctOption: 'E',
    explanation:
      'Sebagian pegawai baru -> auditor senior -> ikut pelatihan forensik digital -> sudah menandatangani pakta kerahasiaan ("tidak ada yang belum menandatangani" = "semua sudah menandatangani"). Karena diawali kuantor eksistensial ("beberapa"), kesimpulannya wajib "sebagian", bukan "semua".',
    tutorTrick:
      'Aturan kuantor wajib Al Faiz: "Semua + Sebagian" selalu menghasilkan "SEBAGIAN" — langsung eliminasi opsi A, B, C, D!',
  },

  // VERBAL - PENALARAN ANALITIS HOTS (+4 -> total 8)
  {
    id: 'tiu-41',
    subtest: 'TIU',
    topic: 'Penalaran Analitis',
    tutorStyle: 'Alfaiz',
    regimeTag: '2026',
    prompt:
      'Enam tim inovasi pelayanan (A, B, C, D, E, F) dijadwalkan presentasi secara bergantian dari urutan ke-1 hingga ke-6 dengan ketentuan:\n• Tim A harus tampil tepat sebelum Tim D, dan Tim D harus tampil tepat sebelum Tim B.\n• Tim C harus tampil tepat sebelum Tim E.\n• Tim F tidak boleh menjadi pembuka pertama (ke-1) maupun penutup terakhir (ke-6).\n• Tim E tampil lebih dahulu daripada Tim D.\n\nUrutan tim yang tampil pada peringkat ke-3 dan ke-4 secara berturut-turut adalah...',
    options: [
      { letter: 'A', text: 'Tim B dan Tim F' },
      { letter: 'B', text: 'Tim E dan Tim F' },
      { letter: 'C', text: 'Tim F dan Tim A' },
      { letter: 'D', text: 'Tim D dan Tim B' },
      { letter: 'E', text: 'Tim F dan Tim C' },
    ],
    correctOption: 'C',
    explanation:
      'Terdapat tiga blok: [A-D-B] (3 posisi), [C-E] (2 posisi), dan [F] (1 posisi). Karena F tidak boleh di ujung (1 atau 6), maka F WAJIB berada di tengah memisahkan kedua blok! Kemungkinannya hanya (C, E, F, A, D, B) atau (A, D, B, F, C, E). Syarat "E lebih dahulu daripada D" menggugurkan susunan kedua (E=6 > D=2), sehingga susunan tunggal yang sah adalah 1:C, 2:E, 3:F, 4:A, 5:D, 6:B. Urutan ke-3 dan ke-4 adalah F dan A.',
    tutorTrick:
      'Ikat blok [ADB] dan [CE]! Karena F haram di posisi 1 dan 6, F otomatis mengapit di tengah, lalu cek E < D untuk mengunci urutan!',
  },
  {
    id: 'tiu-42',
    subtest: 'TIU',
    topic: 'Penalaran Analitis',
    tutorStyle: 'Viracun',
    regimeTag: 'ALL',
    prompt:
      'Enam pegawai (P, Q, R, S, T, U) duduk mengelilingi sebuah meja bundar berkapasitas 6 kursi simetris menghadap ke tengah:\n• P duduk tepat berhadapan dengan S.\n• Q duduk tepat berhadapan dengan U.\n• R duduk bersebelahan langsung dengan P sekaligus bersebelahan langsung dengan Q.\n• T tidak duduk bersebelahan langsung dengan P.\n\nBerdasarkan kondisi tersebut, dua orang yang PASTI duduk tepat mengapit (di kiri dan kanan) S adalah...',
    options: [
      { letter: 'A', text: 'P dan R' },
      { letter: 'B', text: 'Q dan T' },
      { letter: 'C', text: 'R dan U' },
      { letter: 'D', text: 'U dan Q' },
      { letter: 'E', text: 'R dan T' },
    ],
    correctOption: 'B',
    explanation:
      'Tetapkan P di kursi 1, maka S di kursi 4 (berhadapan). Karena R bersebelahan dengan P dan Q, urutan berurutan di satu sisi adalah P-R-Q (misal 1-2-3 atau 1-6-5). Karena U berhadapan dengan Q, posisi U otomatis jatuh ke tetangga P yang satunya lagi (kursi 6 atau 2). Kursi tersisa hanya kursi 5 (atau 3) untuk T, yang tepat tidak bersebelahan dengan P. Dalam kedua posisi cermin tersebut, dua tetangga S selalu Q dan T.',
    tutorTrick:
      'Pada meja bundar tanpa patokan arah kiri/kanan, tetapkan P = kursi 1 lalu susun P-R-Q di satu sisi; sisi seberang otomatis terisi S, T, dan U!',
  },
  {
    id: 'tiu-43',
    subtest: 'TIU',
    topic: 'Penalaran Analitis',
    tutorStyle: 'Sang Tutor',
    regimeTag: 'ALL',
    prompt:
      'Lima peserta ujian kompetensi (A, B, C, D, E) memperoleh nilai akhir yang semuanya berbeda dengan informasi:\n• Nilai E lebih tinggi daripada C, dan nilai C lebih tinggi daripada A.\n• Nilai D lebih tinggi daripada C, tetapi lebih rendah daripada B.\n• Nilai E lebih tinggi daripada B.\n\nPeserta yang menempati peringkat ke-2 tertinggi dan ke-4 tertinggi berturut-turut adalah...',
    options: [
      { letter: 'A', text: 'E dan D' },
      { letter: 'B', text: 'B dan D' },
      { letter: 'C', text: 'B dan C' },
      { letter: 'D', text: 'D dan C' },
      { letter: 'E', text: 'B dan A' },
    ],
    correctOption: 'C',
    explanation:
      'Gabungkan pertidaksamaan: dari syarat kedua dan ketiga diperoleh C < D < B < E. Karena A lebih rendah daripada C (syarat pertama), seluruh urutan nilai dari terendah ke tertinggi menjadi A < C < D < B < E (atau tertinggi ke terendah: 1. E, 2. B, 3. D, 4. C, 5. A). Peringkat ke-2 tertinggi adalah B dan ke-4 tertinggi adalah C.',
    tutorTrick:
      'Rangkai rantai terpanjang dulu: C < D < B < E, lalu tempel A di ujung kiri -> A < C < D < B < E!',
  },
  {
    id: 'tiu-44',
    subtest: 'TIU',
    topic: 'Penalaran Analitis',
    tutorStyle: 'BKN Resmi',
    regimeTag: '2026',
    prompt:
      'Dari 6 pegawai (Ani, Beni, Cici, Dani, Eka, Fajar) akan dibentuk tim audit berisi tepat 4 orang dengan ketentuan:\n• Jika Ani dipilih, maka Beni juga wajib dipilih.\n• Cici dan Dani tidak boleh dipilih bersamaan dalam satu tim.\n• Eka hanya bersedia dipilih apabila Fajar ikut terpilih.\n• Dani dipastikan terpilih masuk tim.\n\nSiapakah seluruh anggota yang PASTI terpilih masuk dalam tim audit tersebut?',
    options: [
      { letter: 'A', text: 'Ani, Beni, dan Dani' },
      { letter: 'B', text: 'Beni, Dani, dan Fajar' },
      { letter: 'C', text: 'Dani, Eka, dan Fajar' },
      { letter: 'D', text: 'Ani, Dani, dan Eka' },
      { letter: 'E', text: 'Beni, Cici, dan Dani' },
    ],
    correctOption: 'B',
    explanation:
      'Karena Dani terpilih, Cici otomatis gugur (tidak boleh bersamaan). Tersisa 4 kandidat {Ani, Beni, Eka, Fajar} untuk mengisi 3 kursi sisa (hanya BOLEH mencoret 1 orang!). Jika Beni dicoret, Ani wajib ikut tercoret sehingga tercoret 2 orang (kursi kurang!). Jika Fajar dicoret, Eka ikut tercoret (kursi kurang!). Jadi Beni dan Fajar TIDAK MUNGKIN dicoret. Anggota yang pasti masuk adalah Beni, Dani, dan Fajar (kursi ke-4 diisi Ani atau Eka).',
    tutorTrick:
      'Trik jumlah kursi: sisa 4 orang berebut 3 kursi = maksimal hanya 1 yang boleh gugur! Siapa yang kalau gugur "mengajak" orang lain ikut gugur, berarti dia WAJIB masuk!',
  },

  // VERBAL - PENALARAN INDUKTIF HOTS (+4 -> total 8)
  {
    id: 'tiu-45',
    subtest: 'TIU',
    topic: 'Penalaran Induktif',
    tutorStyle: 'Alfaiz',
    regimeTag: '2026',
    prompt:
      'Pilihlah pasangan tiga kata yang memiliki pola hubungan konseptual setara dengan:\nDEMOKRASI : PEMILU : KEDAULATAN :: ...',
    options: [
      { letter: 'A', text: 'PENYAKIT : OBAT : APOTEK' },
      { letter: 'B', text: 'PERADILAN : PERSIDANGAN : KEADILAN' },
      { letter: 'C', text: 'SEKOLAH : SERAGAM : KELULUSAN' },
      { letter: 'D', text: 'INDUSTRI : POLUSI : KEUNTUNGAN' },
      { letter: 'E', text: 'MONARKI : PARLEMEN : PEMOGOKAN' },
    ],
    correctOption: 'B',
    explanation:
      'Dalam sistem DEMOKRASI, mekanisme formal pelaksanaannya adalah PEMILU guna mewujudkan nilai tujuan utamanya yaitu KEDAULATAN. Setara dengan sistem PERADILAN, mekanisme formal pelaksanaannya adalah PERSIDANGAN guna mewujudkan nilai tujuan utamanya yaitu KEADILAN.',
    tutorTrick:
      'Buat jembatan kalimat tiga ruang: "Sistem [1] bekerja melalui mekanisme [2] untuk menegakkan tujuan [3]".',
  },
  {
    id: 'tiu-46',
    subtest: 'TIU',
    topic: 'Penalaran Induktif',
    tutorStyle: 'BKN Resmi',
    regimeTag: '2026',
    prompt:
      'Cermati tabel kinerja 4 unit layanan perizinan di bawah ini:\n• Unit P: 5 pegawai | 10 hari kerja -> 250 berkas tuntas\n• Unit Q: 6 pegawai | 8 hari kerja -> 288 berkas tuntas\n• Unit R: 4 pegawai | 12 hari kerja -> 336 berkas tuntas\n• Unit S: 8 pegawai | 10 hari kerja -> 400 berkas tuntas\n\nJika pola produktivitas per pegawai per hari masing-masing unit bersifat tetap, kesimpulan induktif mengenai unit paling produktif dan proyeksi keluaran Unit R jika diperkuat menjadi 6 pegawai selama 15 hari adalah...',
    options: [
      { letter: 'A', text: 'Unit S paling produktif; proyeksi Unit R = 420 berkas' },
      { letter: 'B', text: 'Unit Q paling produktif; proyeksi Unit R = 540 berkas' },
      { letter: 'C', text: 'Unit R paling produktif; proyeksi Unit R = 630 berkas' },
      { letter: 'D', text: 'Unit P paling produktif; proyeksi Unit R = 450 berkas' },
      { letter: 'E', text: 'Unit R dan S sama produktifnya; proyeksi Unit R = 560 berkas' },
    ],
    correctOption: 'C',
    explanation:
      'Hitung laju (berkas / pegawai / hari): Unit P = 250/(5×10) = 5; Unit Q = 288/(6×8) = 6; Unit R = 336/(4×12) = 7; Unit S = 400/(8×10) = 5. Unit R tertinggi (7 berkas/pegawai/hari). Proyeksi 6 pegawai × 15 hari × 7 = 630 berkas.',
    tutorTrick:
      'Jangan tertipu angka total terbesar (400 berkas di Unit S)! Bagi total dengan (pegawai × hari) untuk menemukan laju riil tertinggi (7 di Unit R).',
  },
  {
    id: 'tiu-47',
    subtest: 'TIU',
    topic: 'Penalaran Induktif',
    tutorStyle: 'Viracun',
    regimeTag: '2026',
    prompt:
      'Evaluasi penerapan loket digital di empat kabupaten menghasilkan catatan empiris sebagai berikut:\n• Kab. A: Jaringan stabil & pelatihan operator 2 kali -> waktu tunggu turun 65%.\n• Kab. B: Jaringan stabil & tanpa pelatihan operator -> waktu tunggu turun 10%.\n• Kab. C: Jaringan sering putus & pelatihan operator 2 kali -> waktu tunggu turun 15%.\n• Kab. D: Jaringan stabil & pelatihan operator 3 kali -> waktu tunggu turun 70%.\n\nGeneralisasi induktif yang PALING AKURAT berdasarkan data keempat kabupaten tersebut adalah...',
    options: [
      {
        letter: 'A',
        text: 'Kestabilan jaringan internet saja sudah menjamin pemangkasan waktu tunggu di atas 60%.',
      },
      {
        letter: 'B',
        text: 'Pelatihan operator berulang selalu menurunkan waktu tunggu lebih dari separuh meskipun jaringan sering putus.',
      },
      {
        letter: 'C',
        text: 'Penurunan waktu tunggu secara signifikan hanya terjadi ketika infrastruktur jaringan yang stabil didukung oleh pelatihan operator yang memadai.',
      },
      {
        letter: 'D',
        text: 'Kabupaten C memiliki operator yang paling tidak kompeten dibandingkan tiga kabupaten lainnya.',
      },
      {
        letter: 'E',
        text: 'Menambah pelatihan dari 2 kali menjadi 3 kali selalu menggandakan persentase efisiensi waktu tunggu.',
      },
    ],
    correctOption: 'C',
    explanation:
      'Data Kab. B membuktikan jaringan stabil saja hanya memangkas 10%, sedangkan Kab. C membuktikan pelatihan saja saat jaringan putus hanya memangkas 15%. Hanya ketika KEDUANYA hadir bersamaan (Kab. A & D), penurunan melonjak ke 65%–70%.',
    tutorTrick:
      'Uji faktor tunggal di Kab. B (10%) dan Kab. C (15%): keduanya gagal sendiri! Artinya kedua faktor wajib berkolaborasi.',
  },
  {
    id: 'tiu-48',
    subtest: 'TIU',
    topic: 'Penalaran Induktif',
    tutorStyle: 'Sang Tutor',
    regimeTag: '2026',
    prompt:
      'Pilihlah padanan hubungan tiga konsep yang PALING TEPAT melengkapi analogi berikut:\nVAKSIN : IMUNITAS : WABAH :: ENKRIPSI : ... : ...',
    options: [
      { letter: 'A', text: 'ALGORITMA : INTERNET' },
      { letter: 'B', text: 'KERAHASIAAN : PERETASAN' },
      { letter: 'C', text: 'SANDI : PERANGKAT' },
      { letter: 'D', text: 'KECEPATAN : JARINGAN' },
      { letter: 'E', text: 'KODE : KOMPUTER' },
    ],
    correctOption: 'B',
    explanation:
      'VAKSIN diberikan untuk membangun IMUNITAS guna mencegah dampak buruk WABAH. Sejalan dengan itu, ENKRIPSI diterapkan untuk menjaga KERAHASIAAN data guna mencegah dampak buruk PERETASAN.',
    tutorTrick:
      'Uji arah fungsi: "[Instrumen 1] menciptakan [Proteksi 2] untuk menangkal [Ancaman 3]"!',
  },

  // NUMERIK - BERHITUNG CEPAT HOTS (+4 -> total 8)
  {
    id: 'tiu-49',
    subtest: 'TIU',
    topic: 'Berhitung Cepat',
    tutorStyle: 'Alfaiz',
    regimeTag: 'ALL',
    prompt:
      'Hasil dari (3,75³ + 1,25³) / (3,75² − 3,75 × 1,25 + 1,25²) + (25% × 48) adalah...',
    options: [
      { letter: 'A', text: '14,5' },
      { letter: 'B', text: '15' },
      { letter: 'C', text: '17' },
      { letter: 'D', text: '18,25' },
      { letter: 'E', text: '22' },
    ],
    correctOption: 'C',
    explanation:
      'Ingat identitas jumlah kubik: a³ + b³ = (a + b)(a² − ab + b²). Maka bentuk pecahan langsung menyederhana menjadi a + b = 3,75 + 1,25 = 5! Ditambah 25% × 48 = (1/4) × 48 = 12, sehingga hasil akhirnya = 5 + 12 = 17.',
    tutorTrick:
      'Begitu melihat pola (a³ + b³) / (a² − ab + b²), coret penyebutnya—jawabannya langsung a + b = 3,75 + 1,25 = 5!',
  },
  {
    id: 'tiu-50',
    subtest: 'TIU',
    topic: 'Berhitung Cepat',
    tutorStyle: 'Viracun',
    regimeTag: 'ALL',
    prompt:
      'Nilai dari √(13 + √(7 + √4)) + 62,5% × 32 adalah...',
    options: [
      { letter: 'A', text: '20' },
      { letter: 'B', text: '22' },
      { letter: 'C', text: '24' },
      { letter: 'D', text: '26' },
      { letter: 'E', text: '28' },
    ],
    correctOption: 'C',
    explanation:
      'Hitung akar bersarang dari dalam keluar: √4 = 2 -> √(7 + 2) = √9 = 3 -> √(13 + 3) = √16 = 4. Sementara 62,5% = 5/8, sehingga (5/8) × 32 = 20. Total = 4 + 20 = 24.',
    tutorTrick:
      'Akar bersarang dikupas dari inti terdalam (√4=2 -> √9=3 -> √16=4), dan ingat 62,5% = 5/8!',
  },
  {
    id: 'tiu-51',
    subtest: 'TIU',
    topic: 'Berhitung Cepat',
    tutorStyle: 'Sang Tutor',
    regimeTag: 'ALL',
    prompt:
      'Hasil hitung cepat dari (45% × 240) − (87,5% × 64) + (1,5² × 4) adalah...',
    options: [
      { letter: 'A', text: '52' },
      { letter: 'B', text: '58' },
      { letter: 'C', text: '61' },
      { letter: 'D', text: '65' },
      { letter: 'E', text: '73' },
    ],
    correctOption: 'C',
    explanation:
      'Suku 1: 45% × 240 = (90% × 120) = 108. Suku 2: 87,5% = 7/8 -> (7/8) × 64 = 56. Suku 3: 1,5² × 4 = 2,25 × 4 = 9. Hasil = 108 − 56 + 9 = 61.',
    tutorTrick:
      'Trik kali dua-bagi dua: 45% × 240 = 90% × 120 = 108 dalam hitungan detik; 87,5% langsung ubah jadi 7/8!',
  },
  {
    id: 'tiu-52',
    subtest: 'TIU',
    topic: 'Berhitung Cepat',
    tutorStyle: 'BKN Resmi',
    regimeTag: '2026',
    prompt:
      'Jika diketahui 3^(x + 2) + 3^x = 270 dan 2y − x = 7, berapakah nilai dari x + y?',
    options: [
      { letter: 'A', text: '6' },
      { letter: 'B', text: '7' },
      { letter: 'C', text: '8' },
      { letter: 'D', text: '9' },
      { letter: 'E', text: '10' },
    ],
    correctOption: 'C',
    explanation:
      'Faktorkan 3^x pada persamaan pertama: 3^x · (3² + 1) = 270 -> 3^x · 10 = 270 -> 3^x = 27 = 3³, sehingga x = 3. Substitusikan ke 2y − 3 = 7 -> 2y = 10 -> y = 5. Maka x + y = 3 + 5 = 8.',
    tutorTrick:
      'Jangan bingung eksponen: keluarkan 3^x sehingga muncul faktor (9 + 1) = 10 yang langsung membagi habis 270 menjadi 27!',
  },

  // NUMERIK - DERET ANGKA HOTS (+5 -> total 10)
  {
    id: 'tiu-53',
    subtest: 'TIU',
    topic: 'Deret Angka',
    tutorStyle: 'Alfaiz',
    regimeTag: 'ALL',
    prompt: 'Tentukan suku berikutnya pada deret Fibonacci termodifikasi: 2, 3, 6, 10, 17, 28, ...',
    options: [
      { letter: 'A', text: '42' },
      { letter: 'B', text: '44' },
      { letter: 'C', text: '45' },
      { letter: 'D', text: '46' },
      { letter: 'E', text: '48' },
    ],
    correctOption: 'D',
    explanation:
      'Setiap suku merupakan jumlah dua suku sebelumnya ditambah 1: 2+3+1=6; 3+6+1=10; 6+10+1=17; 10+17+1=28. Maka suku berikutnya = 17 + 28 + 1 = 46.',
    tutorTrick:
      'Kalau hampir Fibonacci (17+28=45) tapi meleset konstan +1 di tiap suku, pastikan pola +1 ikut ditambahkan pada suku terakhir!',
  },
  {
    id: 'tiu-54',
    subtest: 'TIU',
    topic: 'Deret Angka',
    tutorStyle: 'Viracun',
    regimeTag: 'ALL',
    prompt: 'Tentukan dua angka yang melengkapi deret tiga larik berikut: 3, 10, 100, 6, 15, 91, 12, 20, 82, ..., ...',
    options: [
      { letter: 'A', text: '18, 25' },
      { letter: 'B', text: '24, 25' },
      { letter: 'C', text: '24, 73' },
      { letter: 'D', text: '18, 73' },
      { letter: 'E', text: '24, 30' },
    ],
    correctOption: 'B',
    explanation:
      'Deret terdiri atas 3 larik berulang (lompat 3): Larik ke-1 (posisi 1, 4, 7, 10): 3, 6, 12, ... (×2) -> posisi ke-10 = 24. Larik ke-2 (posisi 2, 5, 8, 11): 10, 15, 20, ... (+5) -> posisi ke-11 = 25. (Larik ke-3 bernilai 100, 91, 82 baru muncul di posisi ke-12).',
    tutorTrick:
      'Deret panjang bernilai naik-turun jauh (3 -> 10 -> 100 -> 6)? Langsung kelompokkan 3-3: (3,10,100) | (6,15,91) | (12,20,82) | (24,25,...).',
  },
  {
    id: 'tiu-55',
    subtest: 'TIU',
    topic: 'Deret Angka',
    tutorStyle: 'Sang Tutor',
    regimeTag: 'ALL',
    prompt: 'Berapakah angka selanjutnya pada pola progresif berikut: 3, 4, 10, 33, 136, ...',
    options: [
      { letter: 'A', text: '544' },
      { letter: 'B', text: '548' },
      { letter: 'C', text: '680' },
      { letter: 'D', text: '685' },
      { letter: 'E', text: '690' },
    ],
    correctOption: 'D',
    explanation:
      'Pola pengali dan penambah meningkat berurutan: 3×1+1=4; 4×2+2=10; 10×3+3=33; 33×4+4=136. Maka suku berikutnya adalah 136×5 + 5 = 680 + 5 = 685.',
    tutorTrick:
      'Angka meledak dari 33 ke 136 (sekitar ×4)? Uji pola ×1+1, ×2+2, ×3+3, ×4+4, lalu ×5+5!',
  },
  {
    id: 'tiu-56',
    subtest: 'TIU',
    topic: 'Deret Angka',
    tutorStyle: 'Alfaiz',
    regimeTag: 'ALL',
    prompt: 'Tentukan suku ketujuh pada deret kuadrat selang-seling: 0, 5, 8, 17, 24, 37, ...',
    options: [
      { letter: 'A', text: '46' },
      { letter: 'B', text: '48' },
      { letter: 'C', text: '49' },
      { letter: 'D', text: '50' },
      { letter: 'E', text: '52' },
    ],
    correctOption: 'B',
    explanation:
      'Pola n² ± 1 bergantian: 1²−1=0, 2²+1=5, 3²−1=8, 4²+1=17, 5²−1=24, 6²+1=37. Maka suku ke-7 adalah 7² − 1 = 49 − 1 = 48. (Cek selisih: +5, +3, +9, +7, +13, +11 -> sama-sama menuju 48).',
    tutorTrick:
      'Lihat angka tetangga kuadrat sempurna (0 dekat 1, 5 dekat 4, 8 dekat 9, 17 dekat 16, 24 dekat 25, 37 dekat 36) -> pasti pola n² ± 1!',
  },
  {
    id: 'tiu-57',
    subtest: 'TIU',
    topic: 'Deret Angka',
    tutorStyle: 'BKN Resmi',
    regimeTag: 'ALL',
    prompt: 'Suku berikutnya dari deret menurun: 240, 240, 120, 40, 10, ... adalah...',
    options: [
      { letter: 'A', text: '5' },
      { letter: 'B', text: '2,5' },
      { letter: 'C', text: '2' },
      { letter: 'D', text: '1' },
      { letter: 'E', text: '0' },
    ],
    correctOption: 'C',
    explanation:
      'Pola pembagian berurutan: 240 ÷ 1 = 240; 240 ÷ 2 = 120; 120 ÷ 3 = 40; 40 ÷ 4 = 10. Maka suku berikutnya adalah 10 ÷ 5 = 2.',
    tutorTrick:
      'Ada dua angka kembar di depan pada deret turun cepat (240, 240, 120, 40, 10)? Langsung curiga pembagian ÷1, ÷2, ÷3, ÷4, ÷5!',
  },

  // NUMERIK - PERBANDINGAN KUANTITATIF & KECUKUPAN DATA HOTS (+4 -> total 8)
  {
    id: 'tiu-58',
    subtest: 'TIU',
    topic: 'Perbandingan Kuantitatif',
    tutorStyle: 'Alfaiz',
    regimeTag: '2026',
    prompt:
      'Diketahui persamaan kuadrat:\n• x² − 7x + 12 = 0\n• y² − 5y + 6 = 0\n\nJika P = x dan Q = y, hubungan yang benar antara P dan Q adalah...',
    options: [
      { letter: 'A', text: 'P > Q' },
      { letter: 'B', text: 'P < Q' },
      { letter: 'C', text: 'P = Q' },
      { letter: 'D', text: 'P = 2Q' },
      { letter: 'E', text: 'Hubungan P dan Q tidak dapat ditentukan' },
    ],
    correctOption: 'E',
    explanation:
      'Faktorkan masing-masing persamaan: (x − 3)(x − 4) = 0 -> x ∈ {3, 4}, sedangkan (y − 2)(y − 3) = 0 -> y ∈ {2, 3}. Jika x = 4 dan y = 2 maka P > Q; namun jika x = 3 dan y = 3 maka P = Q. Karena menghasilkan dua hubungan yang berbeda, hubungan P dan Q tidak dapat ditentukan secara tunggal.',
    tutorTrick:
      'Hati-hati persamaan kuadrat! Jangan langsung anggap x ∈ {3,4} selalu lebih besar dari y ∈ {2,3}—uji nilai irisan x = 3 dan y = 3 -> P = Q, sehingga jawabannya E!',
  },
  {
    id: 'tiu-59',
    subtest: 'TIU',
    topic: 'Perbandingan Kuantitatif',
    tutorStyle: 'Sang Tutor',
    regimeTag: 'ALL',
    prompt:
      'Raka berangkat dari kantor pukul 07.00 WIB mengendarai motor berkecepatan tetap 50 km/jam. Dito berangkat menyusul dari titik dan rute yang sama pukul 07.30 WIB dengan kecepatan tetap 70 km/jam.\n• P = Lama waktu (dalam menit) yang ditempuh Dito sejak ia berangkat hingga tepat menyusul Raka\n• Q = 75 menit\n\nManakah pernyataan yang benar?',
    options: [
      { letter: 'A', text: 'P > Q' },
      { letter: 'B', text: 'P < Q' },
      { letter: 'C', text: 'P = Q' },
      { letter: 'D', text: 'P = Q + 15 menit' },
      { letter: 'E', text: 'Hubungan P dan Q tidak dapat ditentukan' },
    ],
    correctOption: 'C',
    explanation:
      'Selisih waktu keberangkatan = 30 menit = 0,5 jam, sehingga jarak duluan Raka = 0,5 × 50 = 25 km. Waktu susul = Selisih Jarak / Selisih Kecepatan = 25 / (70 − 50) = 25 / 20 = 1,25 jam = 75 menit. Maka P = Q.',
    tutorTrick:
      'Rumus wajib susul-menyusul: t_susul = ΔJarak / (v_penyusul − v_terdahulu) = 25 / 20 = 1,25 jam = 75 menit!',
  },
  {
    id: 'tiu-60',
    subtest: 'TIU',
    topic: 'Perbandingan Kuantitatif',
    tutorStyle: 'Viracun',
    regimeTag: 'ALL',
    prompt:
      'Tunjangan kinerja sebuah unit sempat dinaikkan sebesar 20% pada awal tahun, tetapi pada pertengahan tahun dipotong sebesar 20% dari nominal terbarunya karena kebijakan efisiensi.\n• P = Nominal tunjangan akhir setelah mengalami kenaikan dan pemotongan\n• Q = Nominal tunjangan awal mula-mula\n\nHubungan yang tepat antara P dan Q adalah...',
    options: [
      { letter: 'A', text: 'P = Q' },
      { letter: 'B', text: 'P > Q sebesar 4%' },
      { letter: 'C', text: 'P < Q sebesar 4%' },
      { letter: 'D', text: 'P > Q sebesar 2%' },
      { letter: 'E', text: 'P < Q sebesar 2%' },
    ],
    correctOption: 'C',
    explanation:
      'Misalkan tunjangan awal Q = 100. Naik 20% menjadi 120. Lalu dipotong 20% dari 120 (yaitu −24) menjadi P = 96. Jadi P lebih kecil 4% dibandingkan Q (atau pakai rumus cepat −x²/100 % = −20²/100 % = −4%).',
    tutorTrick:
      'Naik x% lalu turun x% tidak pernah kembali impas! Hasil akhirnya PASTI TURUN sebesar (x² / 100)% -> 400/100 = turun 4%!',
  },
  {
    id: 'tiu-61',
    subtest: 'TIU',
    topic: 'Kecukupan Data',
    tutorStyle: 'BKN Resmi',
    regimeTag: '2026',
    prompt:
      'Dalam sebuah ruang kelas terdapat 5 peserta seleksi CAT. Berapakah rata-rata nilai kelima peserta tersebut?\nPutuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan:\n(1) Jumlah nilai dari 3 peserta pertama adalah 240.\n(2) Rata-rata nilai dari 2 peserta terakhir adalah 85.',
    options: [
      { letter: 'A', text: 'Pernyataan (1) SAJA cukup, tetapi pernyataan (2) SAJA tidak cukup.' },
      { letter: 'B', text: 'Pernyataan (2) SAJA cukup, tetapi pernyataan (1) SAJA tidak cukup.' },
      { letter: 'C', text: 'DUA pernyataan BERSAMA-SAMA cukup, tetapi SATU pernyataan saja tidak cukup.' },
      { letter: 'D', text: 'Pernyataan (1) SAJA cukup dan pernyataan (2) SAJA cukup.' },
      { letter: 'E', text: 'Pernyataan (1) dan (2) tidak cukup untuk menjawab pertanyaan.' },
    ],
    correctOption: 'C',
    explanation:
      'Dari (1) saja, nilai 2 peserta sisa tidak diketahui (tidak cukup). Dari (2) saja, nilai 3 peserta awal tidak diketahui (tidak cukup). Jika digabungkan, total nilai 5 peserta = 240 + (2 × 85) = 240 + 170 = 410, sehingga rata-rata = 410 / 5 = 82 tunggal.',
    tutorTrick:
      'Untuk mencari rata-rata total, kita tidak butuh nilai tiap orang satu per satu—cukup jumlah total seluruh kelompok (240 + 170)!',
  },

  // NUMERIK - SOAL CERITA HOTS (+4 -> total 8)
  {
    id: 'tiu-62',
    subtest: 'TIU',
    topic: 'Soal Cerita',
    tutorStyle: 'Alfaiz',
    regimeTag: 'ALL',
    prompt:
      'Sebuah tandon air kosong dapat diisi penuh oleh Pompa A dalam waktu 6 jam, atau oleh Pompa B dalam waktu 4 jam. Sementara itu, keran pembuangan C dapat mengosongkan tandon penuh dalam 12 jam. Jika Pompa A dan Pompa B dinyalakan bersama selama 1 jam terlebih dahulu, kemudian keran C ikut dibuka, berapa total waktu dari awal hingga tandon terisi penuh?',
    options: [
      { letter: 'A', text: '2 jam 15 menit' },
      { letter: 'B', text: '2 jam 30 menit' },
      { letter: 'C', text: '2 jam 45 menit' },
      { letter: 'D', text: '3 jam 00 menit' },
      { letter: 'E', text: '3 jam 15 menit' },
    ],
    correctOption: 'C',
    explanation:
      'Selama 1 jam pertama (A + B): terisi = 1/6 + 1/4 = 5/12 bagian. Sisa yang harus diisi = 7/12 bagian. Setelah C dibuka, laju gabungan = 1/6 + 1/4 − 1/12 = 4/12 = 1/3 per jam. Waktu sisa = (7/12) ÷ (4/12) = 7/4 jam = 1 jam 45 menit. Total waktu = 1 jam + 1 jam 45 menit = 2 jam 45 menit.',
    tutorTrick:
      'Pecah 2 fase: fase 1 (A+B saja selama 1 jam = 5/12), fase 2 sisa 7/12 dibagi laju bersih (4/12 per jam) = 7/4 jam = 1 jam 45 menit!',
  },
  {
    id: 'tiu-63',
    subtest: 'TIU',
    topic: 'Soal Cerita',
    tutorStyle: 'Viracun',
    regimeTag: '2026',
    prompt:
      'Sebanyak 6 pimpinan divisi (termasuk Ketua dan Sekretaris) akan mengikuti rapat koordinasi mengelilingi sebuah meja bundar. Berapa banyak susunan duduk berbeda yang dapat dibentuk apabila Ketua dan Sekretaris HARUS selalu duduk berdampingan?',
    options: [
      { letter: 'A', text: '24 susunan' },
      { letter: 'B', text: '48 susunan' },
      { letter: 'C', text: '120 susunan' },
      { letter: 'D', text: '240 susunan' },
      { letter: 'E', text: '720 susunan' },
    ],
    correctOption: 'B',
    explanation:
      'Ikat Ketua dan Sekretaris sebagai 1 kesatuan sehingga terdapat 5 elemen yang duduk melingkar. Banyak cara permutasi siklis 5 elemen = (5 − 1)! = 4! = 24. Di dalam ikatan, Ketua dan Sekretaris dapat bertukar posisi sebanyak 2! = 2 cara. Total susunan = 24 × 2 = 48.',
    tutorTrick:
      'Rumus cepat siklis berdampingan: gabung 2 orang jadi 1 paket -> (5 − 1)! × 2! = 24 × 2 = 48. Jangan lupa (n−1)! dan jangan lupa × 2!',
  },
  {
    id: 'tiu-64',
    subtest: 'TIU',
    topic: 'Soal Cerita',
    tutorStyle: 'Sang Tutor',
    regimeTag: 'ALL',
    prompt:
      'Nilai rata-rata ujian 18 peserta gelombang pertama adalah 76. Setelah 2 peserta ujian susulan masuk, nilai rata-rata keseluruhan menjadi 77,5. Apabila selisih nilai kedua peserta susulan tersebut adalah 6, berapakah nilai TERTINGGI di antara kedua peserta susulan itu?',
    options: [
      { letter: 'A', text: '88' },
      { letter: 'B', text: '91' },
      { letter: 'C', text: '94' },
      { letter: 'D', text: '96' },
      { letter: 'E', text: '98' },
    ],
    correctOption: 'C',
    explanation:
      'Total awal (18 peserta) = 18 × 76 = 1.368. Total baru (20 peserta) = 20 × 77,5 = 1.550. Jumlah nilai 2 peserta susulan = 1.550 − 1.368 = 182. Jika nilainya a dan b dengan a + b = 182 dan a − b = 6, maka 2a = 188 -> a = 94 (dan b = 88).',
    tutorTrick:
      'Trik cepat Al Faiz rata-rata naik 1,5 untuk 20 orang: 2 peserta susulan menyumbang rata-rata awal (2×76) + tambahan seluruh 20 orang (20×1,5 = 30) = 152 + 30 = 182! Lalu (182 + 6)/2 = 94.',
  },
  {
    id: 'tiu-65',
    subtest: 'TIU',
    topic: 'Soal Cerita',
    tutorStyle: 'BKN Resmi',
    regimeTag: 'ALL',
    prompt:
      'Sebuah bus operasional menempuh perjalanan antarkota sepanjang 240 km. Pada 2 jam pertama bus melaju dengan kecepatan tetap 60 km/jam, kemudian berhenti beristirahat selama 30 menit. Agar tiba di kota tujuan tepat 4 jam sejak waktu keberangkatan awal, berapa kecepatan rata-rata yang harus ditempuh pada sisa perjalanan?',
    options: [
      { letter: 'A', text: '60 km/jam' },
      { letter: 'B', text: '72 km/jam' },
      { letter: 'C', text: '75 km/jam' },
      { letter: 'D', text: '80 km/jam' },
      { letter: 'E', text: '90 km/jam' },
    ],
    correctOption: 'D',
    explanation:
      'Jarak yang sudah ditempuh pada 2 jam pertama = 2 × 60 = 120 km, sehingga sisa jarak = 240 − 120 = 120 km. Waktu yang sudah terpakai termasuk istirahat = 2 jam + 0,5 jam = 2,5 jam. Sisa waktu tersedia = 4 − 2,5 = 1,5 jam. Kecepatan wajib = 120 / 1,5 = 80 km/jam.',
    tutorTrick:
      'Jangan lupa kurangi waktu istirahat (30 menit = 0,5 jam) dari target 4 jam -> sisa waktu tinggal 1,5 jam untuk menempuh 120 km = 80 km/jam!',
  },

  // FIGURAL HOTS (+5 dengan SVG multi-atribut -> total 10)
  {
    id: 'tiu-66',
    subtest: 'TIU',
    topic: 'Figural Serial',
    tutorStyle: 'Alfaiz',
    regimeTag: '2026',
    prompt:
      'Amati rotasi tanda silang, siklus arsiran, perpindahan posisi titik, serta pengurangan jumlah titik untuk menentukan gambar ke-4:',
    figuralVisual: {
      kind: 'serial',
      caption: 'Lacak empat perubahan serentak dari kotak ke-1 hingga ke-3, lalu tentukan kotak ke-4',
      promptCells: [
        { layers: [{ shape: 'cross', rotation: 0, fill: 'none', count: 4, dotPosition: 'top' }] },
        { layers: [{ shape: 'cross', rotation: 45, fill: 'blue', count: 3, dotPosition: 'left' }] },
        { layers: [{ shape: 'cross', rotation: 0, fill: 'striped', count: 2, dotPosition: 'bottom' }] },
      ],
    },
    options: [
      {
        letter: 'A',
        text: 'Tanda silang miring (45°), biru, 1 titik di kanan',
        figural: { layers: [{ shape: 'cross', rotation: 45, fill: 'blue', count: 1, dotPosition: 'right' }] },
      },
      {
        letter: 'B',
        text: 'Tanda silang miring (45°), kosong, 1 titik di kanan',
        figural: { layers: [{ shape: 'cross', rotation: 45, fill: 'none', count: 1, dotPosition: 'right' }] },
      },
      {
        letter: 'C',
        text: 'Tanda silang tegak (0°), kosong, 1 titik di kanan',
        figural: { layers: [{ shape: 'cross', rotation: 0, fill: 'none', count: 1, dotPosition: 'right' }] },
      },
      {
        letter: 'D',
        text: 'Tanda silang miring (45°), kosong, 1 titik di kiri',
        figural: { layers: [{ shape: 'cross', rotation: 45, fill: 'none', count: 1, dotPosition: 'left' }] },
      },
      {
        letter: 'E',
        text: 'Tanda silang miring (45°), bergaris, 2 titik di kanan',
        figural: { layers: [{ shape: 'cross', rotation: 45, fill: 'striped', count: 2, dotPosition: 'right' }] },
      },
    ],
    correctOption: 'B',
    explanation:
      'Empat aturan serentak: (1) Tanda silang bergantian tegak (0°) dan miring (45°) -> ke-4 miring (45°). (2) Arsiran berulang siklus 3 (kosong -> biru -> bergaris -> kosong). (3) Posisi titik bergerak 90° berlawanan arah jarum jam (atas -> kiri -> bawah -> kanan). (4) Jumlah titik berkurang −1 (4 -> 3 -> 2 -> 1).',
    tutorTrick:
      'Titik turun 4-3-2-1 dan bergeser berlawanan jarum jam ke KANAN; arsiran siklus 3 kembali ke Kosong -> langsung kunci B!',
  },
  {
    id: 'tiu-67',
    subtest: 'TIU',
    topic: 'Figural Analogi',
    tutorStyle: 'Viracun',
    regimeTag: 'ALL',
    prompt:
      'Amati pertukaran posisi dan arsiran antara bangun luar dan bangun dalam pada pasangan pertama, lalu terapkan pada pasangan kedua:',
    figuralVisual: {
      kind: 'analogy',
      caption: 'Gambar 1 berubah menjadi Gambar 2. Terapkan transformasi identik pada Gambar 3 -> ?',
      promptCells: [
        {
          layers: [
            { shape: 'square', fill: 'blue', scale: 0.9 },
            { shape: 'star', fill: 'none', scale: 0.42 },
          ],
        },
        {
          layers: [
            { shape: 'star', fill: 'none', scale: 0.9 },
            { shape: 'square', fill: 'blue', scale: 0.42 },
          ],
        },
        {
          layers: [
            { shape: 'hexagon', fill: 'striped', scale: 0.9 },
            { shape: 'triangle', fill: 'solid', scale: 0.38 },
          ],
        },
      ],
    },
    options: [
      {
        letter: 'A',
        text: 'Segitiga hitam di luar dengan segi enam bergaris di dalam',
        figural: {
          layers: [
            { shape: 'triangle', fill: 'solid', scale: 0.9 },
            { shape: 'hexagon', fill: 'striped', scale: 0.36 },
          ],
        },
      },
      {
        letter: 'B',
        text: 'Segitiga bergaris di luar dengan segi enam hitam di dalam',
        figural: {
          layers: [
            { shape: 'triangle', fill: 'striped', scale: 0.9 },
            { shape: 'hexagon', fill: 'solid', scale: 0.36 },
          ],
        },
      },
      {
        letter: 'C',
        text: 'Segitiga kosong di luar dengan segi enam bergaris di dalam',
        figural: {
          layers: [
            { shape: 'triangle', fill: 'none', scale: 0.9 },
            { shape: 'hexagon', fill: 'striped', scale: 0.36 },
          ],
        },
      },
      {
        letter: 'D',
        text: 'Segitiga hitam di luar dengan segi lima bergaris di dalam',
        figural: {
          layers: [
            { shape: 'triangle', fill: 'solid', scale: 0.9 },
            { shape: 'pentagon', fill: 'striped', scale: 0.36 },
          ],
        },
      },
      {
        letter: 'E',
        text: 'Segitiga hitam terbalik (180°) dengan segi enam kosong di dalam',
        figural: {
          layers: [
            { shape: 'triangle', fill: 'solid', scale: 0.9, rotation: 180 },
            { shape: 'hexagon', fill: 'none', scale: 0.36 },
          ],
        },
      },
    ],
    correctOption: 'A',
    explanation:
      'Aturan transformasi: bangun luar dan bangun dalam bertukar ukuran (luar masuk ke dalam, dalam keluar membesar) sambil TETAP mempertahankan arsiran aslinya masing-masing tanpa rotasi. Jadi Segitiga hitam penuh (solid) pindah menjadi bangun luar, dan Segi enam bergaris (striped) masuk menjadi bangun dalam.',
    tutorTrick:
      'Hati-hati jebakan B yang menukar arsirannya saja! Di pasangan contoh (kotak biru & bintang kosong), masing-masing bangun membawa arsirannya ikut berpindah posisi.',
  },
  {
    id: 'tiu-68',
    subtest: 'TIU',
    topic: 'Penalaran Matriks',
    tutorStyle: 'BKN Resmi',
    regimeTag: '2026',
    prompt:
      'Perhatikan pola operasi pengurangan titik antar-kolom, aturan arsiran, dan posisi titik pada matriks 3×3 berikut:',
    figuralVisual: {
      kind: 'matrix3x3',
      caption: 'Hubungkan jumlah titik Kolom 1 dan Kolom 2 untuk menghasilkan Kolom 3 pada setiap baris',
      promptCells: [
        { layers: [{ shape: 'circle', fill: 'none', scale: 0.72, count: 4, dotPosition: 'top' }] },
        { layers: [{ shape: 'circle', fill: 'blue', scale: 0.72, count: 1, dotPosition: 'top' }] },
        { layers: [{ shape: 'circle', fill: 'striped', scale: 0.72, count: 3, dotPosition: 'top' }] },
        { layers: [{ shape: 'star', fill: 'blue', scale: 0.72, count: 4, dotPosition: 'right' }] },
        { layers: [{ shape: 'star', fill: 'striped', scale: 0.72, count: 2, dotPosition: 'right' }] },
        { layers: [{ shape: 'star', fill: 'none', scale: 0.72, count: 2, dotPosition: 'right' }] },
        { layers: [{ shape: 'diamond', fill: 'striped', scale: 0.72, count: 3, dotPosition: 'left' }] },
        { layers: [{ shape: 'diamond', fill: 'none', scale: 0.72, count: 2, dotPosition: 'left' }] },
      ],
    },
    options: [
      {
        letter: 'A',
        text: 'Belah ketupat biru dengan 2 titik di kiri',
        figural: { layers: [{ shape: 'diamond', fill: 'blue', scale: 0.72, count: 2, dotPosition: 'left' }] },
      },
      {
        letter: 'B',
        text: 'Belah ketupat biru dengan 1 titik di kanan',
        figural: { layers: [{ shape: 'diamond', fill: 'blue', scale: 0.72, count: 1, dotPosition: 'right' }] },
      },
      {
        letter: 'C',
        text: 'Belah ketupat bergaris dengan 1 titik di kiri',
        figural: { layers: [{ shape: 'diamond', fill: 'striped', scale: 0.72, count: 1, dotPosition: 'left' }] },
      },
      {
        letter: 'D',
        text: 'Belah ketupat biru dengan 1 titik di kiri',
        figural: { layers: [{ shape: 'diamond', fill: 'blue', scale: 0.72, count: 1, dotPosition: 'left' }] },
      },
      {
        letter: 'E',
        text: 'Bintang biru dengan 1 titik di kiri',
        figural: { layers: [{ shape: 'star', fill: 'blue', scale: 0.72, count: 1, dotPosition: 'left' }] },
      },
    ],
    correctOption: 'D',
    explanation:
      'Tiga aturan matriks: (1) Bangun & posisi titik konsisten tiap baris -> Baris 3 wajib Belah Ketupat dengan titik di kiri. (2) Setiap baris memuat 3 arsiran lengkap {Kosong, Biru, Bergaris} -> Baris 3 kurang Biru. (3) Jumlah titik Kolom 3 = Kolom 1 − Kolom 2 (4−1=3; 4−2=2; maka 3−2 = 1 titik).',
    tutorTrick:
      'Operasi pengurangan titik (3 − 2 = 1 titik di kiri) + arsiran kurang Biru -> langsung opsi D!',
  },
  {
    id: 'tiu-69',
    subtest: 'TIU',
    topic: 'Penalaran Matriks',
    tutorStyle: 'Sang Tutor',
    regimeTag: '2026',
    prompt:
      'Amati rotasi panah, siklus arsiran, dan distribusi jumlah titik pada matriks 3×3 berikut untuk menentukan kotak tanda tanya (?):',
    figuralVisual: {
      kind: 'matrix3x3',
      caption: 'Periksa arah panah, arsiran, dan jumlah titik unik di setiap baris maupun kolom',
      promptCells: [
        { layers: [{ shape: 'arrow', rotation: 0, fill: 'none', count: 1, dotPosition: 'bottom' }] },
        { layers: [{ shape: 'arrow', rotation: 90, fill: 'blue', count: 2, dotPosition: 'bottom' }] },
        { layers: [{ shape: 'arrow', rotation: 180, fill: 'striped', count: 3, dotPosition: 'bottom' }] },
        { layers: [{ shape: 'arrow', rotation: 90, fill: 'blue', count: 3, dotPosition: 'bottom' }] },
        { layers: [{ shape: 'arrow', rotation: 180, fill: 'striped', count: 1, dotPosition: 'bottom' }] },
        { layers: [{ shape: 'arrow', rotation: 270, fill: 'none', count: 2, dotPosition: 'bottom' }] },
        { layers: [{ shape: 'arrow', rotation: 180, fill: 'striped', count: 2, dotPosition: 'bottom' }] },
        { layers: [{ shape: 'arrow', rotation: 270, fill: 'none', count: 3, dotPosition: 'bottom' }] },
      ],
    },
    options: [
      {
        letter: 'A',
        text: 'Panah menghadap atas (0°), biru, dengan 1 titik di bawah',
        figural: { layers: [{ shape: 'arrow', rotation: 0, fill: 'blue', count: 1, dotPosition: 'bottom' }] },
      },
      {
        letter: 'B',
        text: 'Panah menghadap kanan (90°), biru, dengan 1 titik di bawah',
        figural: { layers: [{ shape: 'arrow', rotation: 90, fill: 'blue', count: 1, dotPosition: 'bottom' }] },
      },
      {
        letter: 'C',
        text: 'Panah menghadap atas (0°), biru, dengan 2 titik di bawah',
        figural: { layers: [{ shape: 'arrow', rotation: 0, fill: 'blue', count: 2, dotPosition: 'bottom' }] },
      },
      {
        letter: 'D',
        text: 'Panah menghadap atas (0°), bergaris, dengan 1 titik di bawah',
        figural: { layers: [{ shape: 'arrow', rotation: 0, fill: 'striped', count: 1, dotPosition: 'bottom' }] },
      },
      {
        letter: 'E',
        text: 'Panah menghadap bawah (180°), kosong, dengan 1 titik di bawah',
        figural: { layers: [{ shape: 'arrow', rotation: 180, fill: 'none', count: 1, dotPosition: 'bottom' }] },
      },
    ],
    correctOption: 'A',
    explanation:
      'Setiap geser ke kanan atau ke bawah, panah berputar +90° searah jarum jam (Baris 3: 180° -> 270° -> 360° ≡ 0° ke atas). Selain itu, setiap baris dan kolom wajib berisi ketiga arsiran {Kosong, Biru, Bergaris} dan ketiga jumlah titik {1, 2, 3}. Baris ke-3 kurang arsiran Biru dan 1 titik.',
    tutorTrick:
      'Putar +90° di Baris 3: bawah (180°) -> kiri (270°) -> ATAS (0°), lalu lengkapi Biru & 1 titik -> opsi A!',
  },
  {
    id: 'tiu-70',
    subtest: 'TIU',
    topic: 'Figural Serial',
    tutorStyle: 'Alfaiz',
    regimeTag: 'ALL',
    prompt:
      'Amati pertambahan sisi bangun luar, perputaran panah di dalam, dan penambahan jumlah titik di atas untuk menentukan gambar ke-4:',
    figuralVisual: {
      kind: 'serial',
      caption: 'Lacak 3 perubahan simultan: jumlah sisi bangun luar, arah panah dalam, dan titik atas',
      promptCells: [
        {
          layers: [
            { shape: 'triangle', fill: 'none', scale: 0.84, count: 1, dotPosition: 'top' },
            { shape: 'arrow', fill: 'blue', scale: 0.36, rotation: 0 },
          ],
        },
        {
          layers: [
            { shape: 'square', fill: 'none', scale: 0.84, count: 2, dotPosition: 'top' },
            { shape: 'arrow', fill: 'blue', scale: 0.36, rotation: 90 },
          ],
        },
        {
          layers: [
            { shape: 'pentagon', fill: 'none', scale: 0.84, count: 3, dotPosition: 'top' },
            { shape: 'arrow', fill: 'blue', scale: 0.36, rotation: 180 },
          ],
        },
      ],
    },
    options: [
      {
        letter: 'A',
        text: 'Segi enam berisi panah menghadap kanan (90°) dengan 4 titik di atas',
        figural: {
          layers: [
            { shape: 'hexagon', fill: 'none', scale: 0.84, count: 4, dotPosition: 'top' },
            { shape: 'arrow', fill: 'blue', scale: 0.36, rotation: 90 },
          ],
        },
      },
      {
        letter: 'B',
        text: 'Segi lima berisi panah menghadap kiri (270°) dengan 4 titik di atas',
        figural: {
          layers: [
            { shape: 'pentagon', fill: 'none', scale: 0.84, count: 4, dotPosition: 'top' },
            { shape: 'arrow', fill: 'blue', scale: 0.36, rotation: 270 },
          ],
        },
      },
      {
        letter: 'C',
        text: 'Segi enam berisi panah menghadap kiri (270°) dengan 4 titik di atas',
        figural: {
          layers: [
            { shape: 'hexagon', fill: 'none', scale: 0.84, count: 4, dotPosition: 'top' },
            { shape: 'arrow', fill: 'blue', scale: 0.36, rotation: 270 },
          ],
        },
      },
      {
        letter: 'D',
        text: 'Segi enam berisi panah menghadap kiri (270°) dengan 3 titik di bawah',
        figural: {
          layers: [
            { shape: 'hexagon', fill: 'none', scale: 0.84, count: 3, dotPosition: 'bottom' },
            { shape: 'arrow', fill: 'blue', scale: 0.36, rotation: 270 },
          ],
        },
      },
      {
        letter: 'E',
        text: 'Segi enam berisi panah menghadap atas (0°) dengan 4 titik di atas',
        figural: {
          layers: [
            { shape: 'hexagon', fill: 'none', scale: 0.84, count: 4, dotPosition: 'top' },
            { shape: 'arrow', fill: 'blue', scale: 0.36, rotation: 0 },
          ],
        },
      },
    ],
    correctOption: 'C',
    explanation:
      'Tiga pola serentak: (1) Jumlah sisi bangun luar bertambah +1 tiap langkah (segitiga 3 -> persegi 4 -> segi lima 5 -> segi enam 6). (2) Panah biru di dalam berputar +90° searah jarum jam (atas 0° -> kanan 90° -> bawah 180° -> kiri 270°). (3) Titik di atas bertambah +1 menjadi 4 titik.',
    tutorTrick:
      'Tiga kunci cepat: sisi jadi 6 (segi enam), panah ke kiri (270°), titik di atas ada 4 -> opsi C!',
  },
];
