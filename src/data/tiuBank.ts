import type { Question } from '../types/skd';
import { TIU_BANK_EXTRA } from './tiuBankPart2';
import { TIU_BANK_EXTREME } from './tiuBankPart3';

const TIU_BANK_BASE: Question[] = [
  // VERBAL - SILOGISME HOTS (5)
  {
    id: 'tiu-01',
    subtest: 'TIU',
    topic: 'Silogisme',
    tutorStyle: 'Alfaiz',
    regimeTag: 'ALL',
    prompt:
      'Diketahui tiga premis berikut:\n(1) Semua analis kebijakan yang lolos masa percobaan wajib mengikuti diklat fungsional.\n(2) Semua pegawai yang memperoleh tunjangan jabatan adalah pegawai yang telah lolos masa percobaan.\n(3) Sebagian pegawai baru di Biro Perencanaan tidak wajib mengikuti diklat fungsional.\n\nSimpulan yang PALING SAH berdasarkan ketiga premis di atas adalah...',
    options: [
      {
        letter: 'A',
        text: 'Semua pegawai baru di Biro Perencanaan belum lolos masa percobaan.',
      },
      {
        letter: 'B',
        text: 'Sebagian pegawai yang wajib mengikuti diklat fungsional bukan penerima tunjangan jabatan.',
      },
      {
        letter: 'C',
        text: 'Sebagian pegawai baru di Biro Perencanaan belum lolos masa percobaan dan tidak memperoleh tunjangan jabatan.',
      },
      {
        letter: 'D',
        text: 'Semua penerima tunjangan jabatan di Biro Perencanaan tidak wajib mengikuti diklat fungsional.',
      },
      {
        letter: 'E',
        text: 'Sebagian penerima tunjangan jabatan tidak mengikuti diklat fungsional.',
      },
    ],
    correctOption: 'C',
    explanation:
      'Dari premis (2) dan (1): Tunjangan jabatan -> Lolos masa percobaan -> Wajib diklat fungsional. Karena sebagian pegawai baru Biro Perencanaan TIDAK wajib diklat (premis 3), dengan modus tollens berantai diperoleh bahwa sebagian pegawai baru tersebut belum lolos masa percobaan sekaligus tidak memperoleh tunjangan jabatan.',
    tutorTrick:
      'Rangkai panah dulu: Tunjangan -> Lolos -> Wajib Diklat. Begitu ada "~Wajib Diklat", otomatis "~Lolos" dan "~Tunjangan"!',
  },
  {
    id: 'tiu-02',
    subtest: 'TIU',
    topic: 'Silogisme',
    tutorStyle: 'Sang Tutor',
    regimeTag: 'ALL',
    prompt:
      'Jika sistem SPBE terintegrasi atau audit internal selesai tepat waktu, maka laporan kinerja instansi memperoleh predikat A. Jika laporan kinerja memperoleh predikat A, maka seluruh unit menerima insentif kinerja. Ternyata unit Pelayanan Terpadu tidak menerima insentif kinerja.\n\nSimpulan yang pasti benar adalah...',
    options: [
      {
        letter: 'A',
        text: 'Sistem SPBE belum terintegrasi atau audit internal belum selesai tepat waktu.',
      },
      {
        letter: 'B',
        text: 'Sistem SPBE belum terintegrasi dan audit internal belum selesai tepat waktu.',
      },
      {
        letter: 'C',
        text: 'Laporan kinerja memperoleh predikat A, tetapi insentif unit Pelayanan Terpadu ditunda.',
      },
      {
        letter: 'D',
        text: 'Sistem SPBE sudah terintegrasi, namun audit internal terlambat diselesaikan.',
      },
      {
        letter: 'E',
        text: 'Hanya unit Pelayanan Terpadu yang gagal mencapai predikat A.',
      },
    ],
    correctOption: 'B',
    explanation:
      'Misalkan P = SPBE terintegrasi, Q = audit selesai, R = predikat A, S = seluruh unit menerima insentif. Rangkaian implikasi: (P v Q) -> R -> S. Karena unit Pelayanan Terpadu tidak menerima insentif (~S), maka ~R, dan dengan hukum De Morgan ~(P v Q) = ~P ^ ~Q: sistem SPBE belum terintegrasi DAN audit internal belum selesai tepat waktu.',
    tutorTrick:
      'Jebakan Al Faiz: opsi A pakai "atau", opsi B pakai "dan". Ingat De Morgan: ingkaran "(P atau Q)" adalah "(~P DAN ~Q)"!',
  },
  {
    id: 'tiu-03',
    subtest: 'TIU',
    topic: 'Silogisme',
    tutorStyle: 'Alfaiz',
    regimeTag: 'ALL',
    prompt:
      'Perhatikan ketentuan penugasan berikut:\n• Seorang auditor dapat ditugaskan ke proyek strategis HANYA JIKA ia memiliki sertifikat kompetensi madya, bebas konflik kepentingan, dan tidak sedang cuti panjang.\n• Seluruh auditor bersertifikat madya dari Divisi A sedang mengambil cuti panjang.\n• Pak Rudi ditugaskan ke proyek strategis.\n\nKesimpulan yang tepat adalah...',
    options: [
      {
        letter: 'A',
        text: 'Pak Rudi adalah auditor dari Divisi A yang membatalkan cuti panjangnya.',
      },
      {
        letter: 'B',
        text: 'Pak Rudi belum tentu memiliki sertifikat kompetensi madya, tetapi bebas konflik kepentingan.',
      },
      {
        letter: 'C',
        text: 'Pak Rudi memiliki sertifikat kompetensi madya, bebas konflik kepentingan, dan bukan berasal dari Divisi A.',
      },
      {
        letter: 'D',
        text: 'Semua auditor di luar Divisi A ditugaskan ke proyek strategis.',
      },
      {
        letter: 'E',
        text: 'Tidak ada auditor dari Divisi A yang memiliki sertifikat kompetensi madya.',
      },
    ],
    correctOption: 'C',
    explanation:
      'Kalimat "X hanya jika Y" bermakna X -> Y. Karena Pak Rudi ditugaskan, maka ia pasti memenuhi ketiga syarat: bersertifikat madya, bebas konflik kepentingan, dan tidak sedang cuti panjang. Karena seluruh auditor madya dari Divisi A sedang cuti panjang, Pak Rudi tidak mungkin berasal dari Divisi A.',
    tutorTrick:
      'Hati-hati kata "HANYA JIKA": A hanya jika B berarti A -> B (semua syarat di B wajib terpenuhi oleh pelaku A).',
  },
  {
    id: 'tiu-04',
    subtest: 'TIU',
    topic: 'Silogisme',
    tutorStyle: 'Viracun',
    regimeTag: 'ALL',
    prompt:
      'Diketahui pernyataan majemuk:\n"Jika anggaran perjalanan dinas dipangkas dan rapat dilakukan secara luring, maka seluruh kegiatan koordinasi daerah berjalan efektif."\n\nIngkaran (negasi) yang tepat dari pernyataan di atas adalah...',
    options: [
      {
        letter: 'A',
        text: 'Jika anggaran perjalanan dinas tidak dipangkas atau rapat tidak dilakukan luring, maka ada kegiatan koordinasi yang tidak efektif.',
      },
      {
        letter: 'B',
        text: 'Anggaran perjalanan dinas tidak dipangkas dan rapat tidak dilakukan luring, maka kegiatan koordinasi daerah tidak efektif.',
      },
      {
        letter: 'C',
        text: 'Anggaran perjalanan dinas dipangkas dan rapat dilakukan secara luring, tetapi ada kegiatan koordinasi daerah yang tidak berjalan efektif.',
      },
      {
        letter: 'D',
        text: 'Jika ada kegiatan koordinasi daerah yang tidak berjalan efektif, maka anggaran perjalanan dinas dipangkas.',
      },
      {
        letter: 'E',
        text: 'Anggaran perjalanan dinas dipangkas atau rapat dilakukan secara luring, dan tidak ada kegiatan koordinasi daerah yang berjalan efektif.',
      },
    ],
    correctOption: 'C',
    explanation:
      'Ingkaran implikasi ~(P -> Q) ekuivalen dengan (P ^ ~Q), bukan berbentuk "jika... maka..." lagi! Di sini P = "anggaran dipangkas dan rapat luring", sedangkan ~Q = ingkaran dari "seluruh kegiatan efektif", yaitu "ada kegiatan koordinasi daerah yang tidak berjalan efektif".',
    tutorTrick:
      'Rumus wajib Al Faiz: Negasi dari "Jika P maka Q" BUKAN "Jika...", melainkan "P TETAPI ~Q"!',
  },
  {
    id: 'tiu-05',
    subtest: 'TIU',
    topic: 'Silogisme',
    tutorStyle: 'BKN Resmi',
    regimeTag: 'ALL',
    prompt:
      'Semua kepala seksi di Dinas Pendidikan adalah lulusan program magister, kecuali pejabat pelaksana tugas (Plt.). Semua lulusan program magister di dinas tersebut menguasai analisis anggaran. Ibu Sinta adalah kepala seksi di Dinas Pendidikan yang bukan lulusan program magister.\n\nManakah pernyataan yang PASTI BENAR?',
    options: [
      {
        letter: 'A',
        text: 'Ibu Sinta pasti tidak menguasai analisis anggaran.',
      },
      {
        letter: 'B',
        text: 'Ibu Sinta adalah pejabat pelaksana tugas (Plt.) kepala seksi di Dinas Pendidikan.',
      },
      {
        letter: 'C',
        text: 'Semua pejabat pelaksana tugas tidak menguasai analisis anggaran.',
      },
      {
        letter: 'D',
        text: 'Ibu Sinta menguasai analisis anggaran meskipun bukan lulusan magister.',
      },
      {
        letter: 'E',
        text: 'Tidak ada lulusan program magister yang menjadi pejabat pelaksana tugas.',
      },
    ],
    correctOption: 'B',
    explanation:
      'Premis 1 menyebut seluruh kepala seksi adalah lulusan magister KECUALI Plt. Karena Ibu Sinta adalah kepala seksi yang bukan lulusan magister, ia wajib termasuk kategori pengecualian tersebut (Plt.). Penguasaan analisis anggaran Ibu Sinta (opsi A dan D) tidak dapat disimpulkan karena syarat "lulusan magister" hanya menjadi syarat cukup, bukan syarat mutlak.',
    tutorTrick:
      'Jangan terkecoh opsi A: "Semua S2 kuasai anggaran" TIDAK berarti "Bukan S2 tidak kuasai anggaran" (sesat invers!). Cek kata "kecuali" -> pasti Plt.',
  },

  // VERBAL - PENALARAN ANALITIS HOTS (4)
  {
    id: 'tiu-06',
    subtest: 'TIU',
    topic: 'Penalaran Analitis',
    tutorStyle: 'Alfaiz',
    regimeTag: 'ALL',
    prompt:
      'Enam peserta seleksi kompetensi (A, B, C, D, E, F) masuk ruang wawancara secara berurutan dari urutan ke-1 sampai ke-6 dengan ketentuan:\n• D masuk tepat sebelum C.\n• D berada pada urutan ke-3.\n• A masuk lebih awal daripada B, dan B lebih awal daripada E.\n• F tidak berada pada urutan ke-1 maupun ke-6.\n• B tidak bersebelahan dengan C.\n\nSiapakah yang masuk pada urutan ke-5?',
    options: [
      { letter: 'A', text: 'A' },
      { letter: 'B', text: 'B' },
      { letter: 'C', text: 'E' },
      { letter: 'D', text: 'F' },
      { letter: 'E', text: 'C' },
    ],
    correctOption: 'D',
    explanation:
      'Diketahui D = 3 dan D tepat sebelum C -> C = 4. Tersisa slot {1, 2, 5, 6} untuk A, B, E, F. Karena F bukan di 1 atau 6, maka F hanya bisa di 2 atau 5. Jika F = 2, maka A < B < E wajib mengisi {1, 5, 6} sehingga B = 5 (melanggar syarat B tidak bersebelahan dengan C = 4). Maka wajib F = 5, sedangkan A = 1, B = 2, dan E = 6. Urutan lengkap: 1:A, 2:B, 3:D, 4:C, 5:F, 6:E.',
    tutorTrick:
      'Kunci posisi pasti dulu (D=3, C=4), lalu uji dua kemungkinan posisi F (2 vs 5) terhadap larangan B bersebelahan dengan C.',
  },
  {
    id: 'tiu-07',
    subtest: 'TIU',
    topic: 'Penalaran Analitis',
    tutorStyle: 'Sang Tutor',
    regimeTag: 'ALL',
    prompt:
      'Enam pejabat (P, Q, R, S, T, U) duduk melingkar pada 6 kursi berjarak sama menghadap ke pusat meja rapat:\n• P duduk berhadapan langsung dengan S.\n• T duduk tepat di sebelah kiri S.\n• R tidak duduk bersebelahan dengan P.\n• Q tidak duduk bersebelahan dengan R.\n\nSiapakah yang duduk tepat di sebelah kanan P?',
    options: [
      { letter: 'A', text: 'Q' },
      { letter: 'B', text: 'R' },
      { letter: 'C', text: 'T' },
      { letter: 'D', text: 'U' },
      { letter: 'E', text: 'Q atau U' },
    ],
    correctOption: 'A',
    explanation:
      'Gunakan posisi jarum jam menghadap pusat: P = jam 6, maka S = jam 12. Kiri S (menghadap pusat dari jam 12) adalah jam 2 = T. Tersisa kursi jam 4, 8, dan 10. Karena R tidak bersebelahan dengan P (jam 4 dan 8), wajib R = jam 10. Karena Q tidak bersebelahan dengan R (jam 12 dan 8), wajib Q = jam 4, dan tersisa U = jam 8. Menghadap pusat dari P (jam 6), sebelah kanannya adalah jam 4, yaitu Q.',
    tutorTrick:
      'Gambar meja bundar seperti jam dinding (12, 2, 4, 6, 8, 10) menghadap pusat: dari jam 6, kanan adalah jam 4; dari jam 12, kiri adalah jam 2!',
  },
  {
    id: 'tiu-08',
    subtest: 'TIU',
    topic: 'Penalaran Analitis',
    tutorStyle: 'Viracun',
    regimeTag: 'ALL',
    prompt:
      'Sebuah instansi akan membentuk tim audit berisi tepat 4 orang dari 6 kandidat (Arman, Bela, Cici, Doni, Eka, Fajar) dengan syarat:\n• Jika Arman terpilih, maka Doni wajib terpilih.\n• Bela dan Cici tidak boleh berada dalam satu tim.\n• Jika Eka tidak terpilih, maka Fajar wajib terpilih.\n• Fajar tidak bersedia bergabung jika Bela terpilih.\n\nApabila Arman dan Bela sama-sama terpilih, dua kandidat lain yang pasti melengkapi tim adalah...',
    options: [
      { letter: 'A', text: 'Cici dan Doni' },
      { letter: 'B', text: 'Doni dan Fajar' },
      { letter: 'C', text: 'Doni dan Eka' },
      { letter: 'D', text: 'Cici dan Eka' },
      { letter: 'E', text: 'Eka dan Fajar' },
    ],
    correctOption: 'C',
    explanation:
      'Arman dan Bela sudah terpilih. (1) Karena Arman terpilih -> Doni wajib terpilih. (2) Karena Bela terpilih -> Cici tidak boleh terpilih, dan Fajar juga tidak bersedia bergabung. (3) Karena Fajar tidak terpilih, kontraposisi syarat "Jika Eka tidak terpilih maka Fajar wajib terpilih" memaksa Eka wajib terpilih. Jadi tim lengkap adalah {Arman, Bela, Doni, Eka}.',
    tutorTrick:
      'Terapkan efek domino syarat bersyarat: A -> D; B -> ~C dan ~F; ~F -> E. Tim langsung terkunci!',
  },
  {
    id: 'tiu-09',
    subtest: 'TIU',
    topic: 'Penalaran Analitis',
    tutorStyle: 'Alfaiz',
    regimeTag: 'ALL',
    prompt:
      'Lima kegiatan sosialisasi (K, L, M, N, O) dijadwalkan dari Senin sampai Jumat (tepat satu kegiatan setiap hari):\n• M dilaksanakan lebih awal daripada N, dan terdapat tepat satu hari kegiatan lain di antara M dan N.\n• L dilaksanakan tepat satu hari sebelum K.\n• O tidak dilaksanakan pada hari Senin maupun hari Jumat.\n\nJika O dilaksanakan pada hari Selasa, kegiatan apakah yang dilaksanakan pada hari Jumat?',
    options: [
      { letter: 'A', text: 'K' },
      { letter: 'B', text: 'L' },
      { letter: 'C', text: 'M' },
      { letter: 'D', text: 'N' },
      { letter: 'E', text: 'K atau N' },
    ],
    correctOption: 'A',
    explanation:
      'Hari Selasa (slot 2) = O. Tersisa slot {1, 3, 4, 5}. Pasangan berjarak selisih 2 hari untuk (M _ N) hanya mungkin menempati (1, 3) atau (3, 5). Jika (M=3, N=5), tersisa slot 1 dan 4 yang terpisah, sehingga blok berdekatan LK tidak bisa masuk. Maka wajib M = 1 (Senin) dan N = 3 (Rabu), sehingga slot 4 dan 5 diisi L (Kamis) dan K (Jumat).',
    tutorTrick:
      'Pasangan berdekatan (LK) tidak boleh terpisah! Saat menguji posisi M _ N, cek apakah tersisa 2 slot bersebelahan untuk LK.',
  },

  // VERBAL - PENALARAN INDUKTIF HOTS (4 - Kisi-kisi 2026!)
  {
    id: 'tiu-10',
    subtest: 'TIU',
    topic: 'Penalaran Induktif',
    tutorStyle: 'Alfaiz',
    regimeTag: '2026',
    prompt:
      'Cermati pola hubungan konseptual tiga kata berikut:\nSTATUTA : KAMPUS : AKADEMIK = QANUN : ... : ...\n\nPasangan yang paling tepat melengkapi analogi berpola induktif tersebut adalah...',
    options: [
      { letter: 'A', text: 'PENGADILAN : PERDATA' },
      { letter: 'B', text: 'ACEH : OTONOMI KHUSUS' },
      { letter: 'C', text: 'PARLEMEN : YUDIKATIF' },
      { letter: 'D', text: 'KOPERASI : ANGGOTA' },
      { letter: 'E', text: 'DESA : ADAT ISTIADAT' },
    ],
    correctOption: 'B',
    explanation:
      'Hubungan: [Nama peraturan khas/khusus] : [Lembaga/wilayah spesifik pemberlakunya] : [Ranah tata kelolanya]. Statuta adalah aturan dasar khas perguruan tinggi/kampus dalam ranah akademik; Qanun adalah peraturan daerah khas Provinsi Aceh dalam kerangka otonomi khusus.',
    tutorTrick:
      'Analogi HOTS sering memadukan istilah hukum/tata negara: pastikan posisi [Aturan] : [Subjek khusus] : [Ranahnya] sejajar!',
  },
  {
    id: 'tiu-11',
    subtest: 'TIU',
    topic: 'Penalaran Induktif',
    tutorStyle: 'BKN Resmi',
    regimeTag: '2026',
    prompt:
      'Sebuah dinas perizinan menguji coba 4 kombinasi layanan selama 4 bulan berbeda:\n• Bulan 1: 4 loket fisik + formulir cetak + antrean manual -> waktu rata-rata 52 menit.\n• Bulan 2: 4 loket fisik + formulir digital + antrean manual -> waktu rata-rata 34 menit.\n• Bulan 3: 4 loket fisik + formulir digital + booking slot jam daring -> waktu rata-rata 16 menit.\n• Bulan 4: 6 loket fisik + formulir cetak + antrean manual -> waktu rata-rata 44 menit.\n\nSimpulan induktif yang PALING KUAT didukung oleh keseluruhan data uji coba adalah...',
    options: [
      {
        letter: 'A',
        text: 'Penambahan jumlah loket fisik tidak memberikan dampak sama sekali terhadap waktu layanan.',
      },
      {
        letter: 'B',
        text: 'Digitalisasi formulir dan penjadwalan slot daring memberikan efisiensi waktu jauh lebih besar daripada sekadar menambah loket fisik.',
      },
      {
        letter: 'C',
        text: 'Jika loket ditambah menjadi 8 tanpa formulir digital, waktu layanan pasti turun di bawah 15 menit.',
      },
      {
        letter: 'D',
        text: 'Booking slot jam daring hanya efektif apabila dilakukan pada bulan ketiga.',
      },
      {
        letter: 'E',
        text: 'Jumlah pemohon izin pada Bulan 4 paling banyak sehingga waktu tunggu tetap di atas 40 menit.',
      },
    ],
    correctOption: 'B',
    explanation:
      'Menambah loket dari 4 ke 6 (Bulan 1 vs Bulan 4) hanya memangkas waktu dari 52 ke 44 menit (hemat 8 menit). Sebaliknya, dengan jumlah loket tetap (4), digitalisasi formulir + booking slot memangkas waktu dari 52 ke 16 menit (hemat 36 menit). Opsi A salah karena ada penurunan 8 menit, C spekulatif, D tidak berdasar, E mengasumsikan data volume pemohon yang tidak disebut.',
    tutorTrick:
      'Bandingkan variabel terkontrol (ceteris paribus): Bulan 1 vs 4 hanya ubah loket (-8 mnt), Bulan 1 vs 3 hanya ubah sistem digital (-36 mnt)!',
  },
  {
    id: 'tiu-12',
    subtest: 'TIU',
    topic: 'Penalaran Induktif',
    tutorStyle: 'Viracun',
    regimeTag: '2026',
    prompt:
      'Cermati data pemantauan proyek infrastruktur di lima daerah:\n• Proyek P: Anggaran cair triwulan I, lelang dini selesai Januari, deviasi jadwal 0%.\n• Proyek Q: Anggaran cair triwulan I, lelang baru mulai Mei, deviasi keterlambatan 18%.\n• Proyek R: Anggaran cair triwulan II, lelang dini selesai Januari, deviasi keterlambatan 14%.\n• Proyek S: Anggaran cair triwulan I, lelang dini selesai Februari, deviasi jadwal 2%.\n\nGeneralisasi induktif yang paling akurat dari data tersebut adalah...',
    options: [
      {
        letter: 'A',
        text: 'Lelang dini saja sudah menjamin nol persen keterlambatan proyek tanpa bergantung pada pencairan anggaran.',
      },
      {
        letter: 'B',
        text: 'Ketepatan jadwal proyek sangat dipengaruhi oleh kombinasi kesiapan pencairan anggaran sejak awal tahun dan pelaksanaan lelang dini.',
      },
      {
        letter: 'C',
        text: 'Proyek yang anggarannya cair pada triwulan II selalu gagal diselesaikan hingga akhir tahun.',
      },
      {
        letter: 'D',
        text: 'Pelaksanaan lelang pada bulan Mei lebih baik daripada bulan Februari asalkan anggaran cair cepat.',
      },
      {
        letter: 'E',
        text: 'Semua proyek di daerah akan mengalami keterlambatan di atas 15% jika diawasi oleh dinas setempat.',
      },
    ],
    correctOption: 'B',
    explanation:
      'Pada Proyek Q (anggaran cepat, lelang lambat -> telat 18%) dan Proyek R (lelang cepat, anggaran lambat -> telat 14%), satu faktor saja tidak cukup. Ketepatan waktu (0%–2%) terjadi saat KEDUANYA berjalan baik (Proyek P dan S).',
    tutorTrick:
      'Cek setiap pengecoh dengan counter-example di data: Proyek R menggugurkan A ("lelang dini saja menjamin"), data R (14%) menggugurkan C ("selalu gagal").',
  },
  {
    id: 'tiu-13',
    subtest: 'TIU',
    topic: 'Penalaran Induktif',
    tutorStyle: 'Sang Tutor',
    regimeTag: '2026',
    prompt:
      'Perhatikan kelompok hubungan kata berikut:\n(1) Klorofil — Fotosintesis — Energi Kimia\n(2) Turbin — Pembangkit Listrik — Energi Listrik\n(3) Fermentasi Ragi — Pembuatan Roti — Karbon Dioksida\n\nManakah pasangan di bawah ini yang mengikuti pola sebab-proses-hasil yang sama persis?',
    options: [
      { letter: 'A', text: 'Kompas — Pelayaran — Arah Utara' },
      { letter: 'B', text: 'Panel Surya — Efek Fotovoltaik — Arus Listrik' },
      { letter: 'C', text: 'Termometer — Pengukuran Demam — Air Raksa' },
      { letter: 'D', text: 'Kamera — Fotografi — Lensa Cembung' },
      { letter: 'E', text: 'Buku — Perpustakaan — Pengetahuan' },
    ],
    correctOption: 'B',
    explanation:
      'Pola di ketiga contoh adalah: [Komponen/Agen Pengubah] — [Proses Kerjanya] — [Produk/Luaran yang Dihasilkan]. Panel surya menjalankan proses efek fotovoltaik yang menghasilkan arus listrik. Pada A, C, dan D, unsur ketiga merupakan komponen/target alat, bukan produk keluaran proses.',
    tutorTrick:
      'Uji kalimat jembatan: "[Kiri] melakukan/mengalami [Tengah] untuk menghasilkan [Kanan]".',
  },

  // NUMERIK - BERHITUNG CEPAT HOTS (4)
  {
    id: 'tiu-14',
    subtest: 'TIU',
    topic: 'Berhitung Cepat',
    tutorStyle: 'Alfaiz',
    regimeTag: 'ALL',
    prompt:
      'Nilai eksak dari (1,25³ + 0,75³) / (1,25² − 1,25 × 0,75 + 0,75²) adalah...',
    options: [
      { letter: 'A', text: '0,5' },
      { letter: 'B', text: '1,5' },
      { letter: 'C', text: '2' },
      { letter: 'D', text: '2,5' },
      { letter: 'E', text: '4' },
    ],
    correctOption: 'C',
    explanation:
      'Gunakan identitas aljabar jumlah kubik: a³ + b³ = (a + b)(a² − ab + b²). Ketika dibagi (a² − ab + b²), tersisa hanya (a + b) = 1,25 + 0,75 = 2.',
    tutorTrick:
      'Trik Al Faiz: lihat pangkat 3 di atas & bentuk kuadrat-selisih di bawah! Langsung (a³ + b³)/(a² − ab + b²) = a + b = 1,25 + 0,75 = 2!',
  },
  {
    id: 'tiu-15',
    subtest: 'TIU',
    topic: 'Berhitung Cepat',
    tutorStyle: 'Viracun',
    regimeTag: 'ALL',
    prompt:
      'Hasil dari (37,5% × 48) + (2/3 × √225) − (0,125 × 64) adalah...',
    options: [
      { letter: 'A', text: '16' },
      { letter: 'B', text: '18' },
      { letter: 'C', text: '20' },
      { letter: 'D', text: '22' },
      { letter: 'E', text: '24' },
    ],
    correctOption: 'C',
    explanation:
      'Konversi pecahan istimewa: 37,5% = 3/8 -> (3/8) × 48 = 18. Akar √225 = 15 -> (2/3) × 15 = 10. Desimal 0,125 = 1/8 -> (1/8) × 64 = 8. Hasil akhir = 18 + 10 − 8 = 20.',
    tutorTrick:
      'Hafalan wajib pecahan desimal TIU: 12,5% = 1/8; 37,5% = 3/8; 62,5% = 5/8; 87,5% = 7/8!',
  },
  {
    id: 'tiu-16',
    subtest: 'TIU',
    topic: 'Berhitung Cepat',
    tutorStyle: 'Sang Tutor',
    regimeTag: 'ALL',
    prompt:
      'Nilai dari √((68² − 32²) / 16) + (3/4 × 24) adalah...',
    options: [
      { letter: 'A', text: '27' },
      { letter: 'B', text: '31' },
      { letter: 'C', text: '33' },
      { letter: 'D', text: '36' },
      { letter: 'E', text: '39' },
    ],
    correctOption: 'C',
    explanation:
      'Gunakan a² − b² = (a − b)(a + b): 68² − 32² = (68 − 32)(68 + 32) = 36 × 100 = 3600. Dibagi 16 menjadi 3600 / 16 = 225, sehingga √225 = 15 (atau langsung akarkan tiap faktor: (6 × 10) / 4 = 15). Ditambah (3/4 × 24) = 18 -> 15 + 18 = 33.',
    tutorTrick:
      'Jangan kuadratkan 68 dan 32! Ubah jadi √(36 × 100 / 16) = (6 × 10)/4 = 15, lalu tambah 18 = 33.',
  },
  {
    id: 'tiu-17',
    subtest: 'TIU',
    topic: 'Berhitung Cepat',
    tutorStyle: 'Alfaiz',
    regimeTag: 'ALL',
    prompt:
      'Jika diketahui 4p − 3q = 19 dan 2p + 5q = 29, berapakah nilai dari 3p + q?',
    options: [
      { letter: 'A', text: '18' },
      { letter: 'B', text: '21' },
      { letter: 'C', text: '24' },
      { letter: 'D', text: '27' },
      { letter: 'E', text: '48' },
    ],
    correctOption: 'C',
    explanation:
      'Jumlahkan kedua persamaan langsung: (4p − 3q) + (2p + 5q) = 19 + 29 -> 6p + 2q = 48. Bagi dua kedua ruas -> 3p + q = 24. (Jika dicari satu per satu: q = 3, p = 7 -> 3(7) + 3 = 24).',
    tutorTrick:
      'Trik Al Faiz SPLDV: jangan selalu cari p dan q dulu! Jumlahkan saja kedua persamaan (6p + 2q = 48) lalu bagi 2 -> 3p + q = 24!',
  },

  // NUMERIK - DERET ANGKA HOTS (5)
  {
    id: 'tiu-18',
    subtest: 'TIU',
    topic: 'Deret Angka',
    tutorStyle: 'Alfaiz',
    regimeTag: 'ALL',
    prompt: 'Tentukan angka selanjutnya pada deret bertingkat berikut: 5, 7, 13, 25, 45, 75, ...',
    options: [
      { letter: 'A', text: '105' },
      { letter: 'B', text: '111' },
      { letter: 'C', text: '115' },
      { letter: 'D', text: '117' },
      { letter: 'E', text: '121' },
    ],
    correctOption: 'D',
    explanation:
      'Selisih tingkat pertama: +2, +6, +12, +20, +30. Selisih tingkat kedua: +4, +6, +8, +10 (bertambah 2 setiap langkah). Maka selisih tingkat kedua berikutnya +12, sehingga selisih tingkat pertama = 30 + 12 = 42. Suku berikutnya = 75 + 42 = 117.',
    tutorTrick:
      'Jika tingkat 1 (+2, +6, +12, +20, +30) belum konstan, langsung turunkan satu tingkat lagi (+4, +6, +8, +10, +12)!',
  },
  {
    id: 'tiu-19',
    subtest: 'TIU',
    topic: 'Deret Angka',
    tutorStyle: 'Viracun',
    regimeTag: 'ALL',
    prompt: 'Lanjutkan pola deret campuran berikut: 2, 5, 9, 19, 37, 75, ...',
    options: [
      { letter: 'A', text: '113' },
      { letter: 'B', text: '147' },
      { letter: 'C', text: '149' },
      { letter: 'D', text: '150' },
      { letter: 'E', text: '151' },
    ],
    correctOption: 'C',
    explanation:
      'Perhatikan tiap suku mendekati dua kali suku sebelumnya: 2×2 + 1 = 5; 5×2 − 1 = 9; 9×2 + 1 = 19; 19×2 − 1 = 37; 37×2 + 1 = 75. Maka langkah berikutnya adalah ×2 − 1 -> 75×2 − 1 = 149.',
    tutorTrick:
      'Angka kira-kira melompat 2× lipat tapi selisihnya ganjil/berubah tanda? Cek pola ×2 + 1, ×2 − 1 bergantian!',
  },
  {
    id: 'tiu-20',
    subtest: 'TIU',
    topic: 'Deret Angka',
    tutorStyle: 'Sang Tutor',
    regimeTag: 'ALL',
    prompt: 'Tentukan dua angka yang tepat melengkapi deret berikut: 7, 10, 14, 15, 28, 25, 49, 40, ..., ...',
    options: [
      { letter: 'A', text: '70, 55' },
      { letter: 'B', text: '77, 60' },
      { letter: 'C', text: '77, 55' },
      { letter: 'D', text: '84, 60' },
      { letter: 'E', text: '98, 65' },
    ],
    correctOption: 'B',
    explanation:
      'Deret 2 larik berselang-seling. Larik ganjil (1,3,5,7,9): 7, 14, 28, 49, ... memiliki selisih +7, +14, +21, maka berikutnya +28 -> 49 + 28 = 77. Larik genap (2,4,6,8,10): 10, 15, 25, 40, ... memiliki selisih +5, +10, +15, maka berikutnya +20 -> 40 + 20 = 60.',
    tutorTrick:
      'Jebakan klasik Al Faiz di larik ganjil: 7, 14, 28 sepintas terlihat ×2, tapi suku berikutnya 49 membuktikan polanya +7, +14, +21, +28!',
  },
  {
    id: 'tiu-21',
    subtest: 'TIU',
    topic: 'Deret Angka',
    tutorStyle: 'BKN Resmi',
    regimeTag: 'ALL',
    prompt: 'Suku berikutnya dari deret 2, 9, 28, 65, 126, ... adalah...',
    options: [
      { letter: 'A', text: '196' },
      { letter: 'B', text: '215' },
      { letter: 'C', text: '216' },
      { letter: 'D', text: '217' },
      { letter: 'E', text: '225' },
    ],
    correctOption: 'D',
    explanation:
      'Pola bilangan pangkat tiga ditambah 1 (n³ + 1): 1³+1=2, 2³+1=9, 3³+1=28, 4³+1=65, 5³+1=126. Maka suku ke-6 adalah 6³ + 1 = 216 + 1 = 217.',
    tutorTrick:
      'Hafalkan bilangan kubik (1, 8, 27, 64, 125, 216) supaya langsung curiga kalau melihat 2, 9, 28, 65, 126!',
  },
  {
    id: 'tiu-22',
    subtest: 'TIU',
    topic: 'Deret Angka',
    tutorStyle: 'Alfaiz',
    regimeTag: 'ALL',
    prompt: 'Tentukan angka selanjutnya pada deret berikut: 5, 7, 10, 15, 22, 33, 46, ...',
    options: [
      { letter: 'A', text: '59' },
      { letter: 'B', text: '60' },
      { letter: 'C', text: '61' },
      { letter: 'D', text: '63' },
      { letter: 'E', text: '65' },
    ],
    correctOption: 'D',
    explanation:
      'Selisih antar suku adalah barisan bilangan PRIMA berurutan: +2, +3, +5, +7, +11, +13 (angka 9 tidak ada karena bukan prima). Maka bilangan prima setelah 13 adalah 17, sehingga 46 + 17 = 63.',
    tutorTrick:
      'Hati-hati jebakan 61! Selisih +2, +3, +5, +7, +11, +13 tidak melewati angka 9, artinya itu pola BILANGAN PRIMA (selanjutnya +17, bukan +15)!',
  },

  // NUMERIK - PERBANDINGAN KUANTITATIF & KECUKUPAN DATA HOTS (4)
  {
    id: 'tiu-23',
    subtest: 'TIU',
    topic: 'Perbandingan Kuantitatif',
    tutorStyle: 'Alfaiz',
    regimeTag: 'ALL',
    prompt:
      'Sebuah mobil dinas menempuh perjalanan dari Kota A ke Kota B dengan kecepatan rata-rata 60 km/jam, lalu langsung kembali dari Kota B ke Kota A melalui rute yang sama dengan kecepatan rata-rata 40 km/jam.\nDiketahui:\n• P = Kecepatan rata-rata seluruh perjalanan pulang-pergi (km/jam)\n• Q = 50 km/jam\n\nManakah pernyataan yang benar?',
    options: [
      { letter: 'A', text: 'P > Q' },
      { letter: 'B', text: 'P < Q' },
      { letter: 'C', text: 'P = Q' },
      { letter: 'D', text: 'P = Q + 2' },
      { letter: 'E', text: 'Hubungan P dan Q tidak dapat ditentukan' },
    ],
    correctOption: 'B',
    explanation:
      'Jebakan klasik: kecepatan rata-rata jarak sama BUKAN (60+40)/2 = 50! Gunakan rata-rata harmonik: v_rata = (2 × v₁ × v₂) / (v₁ + v₂) = (2 × 60 × 40) / (60 + 40) = 4800 / 100 = 48 km/jam. Karena 48 < 50, maka P < Q.',
    tutorTrick:
      'Rumus cepat jarak sama bolak-balik Al Faiz: v = 2·v₁·v₂ / (v₁ + v₂). Nilainya PASTI selalu lebih kecil daripada rata-rata biasa!',
  },
  {
    id: 'tiu-24',
    subtest: 'TIU',
    topic: 'Perbandingan Kuantitatif',
    tutorStyle: 'Viracun',
    regimeTag: 'ALL',
    prompt:
      'Harga awal sebuah perangkat kerja instansi adalah Rp10.000.000.\n• P = Harga akhir setelah mendapat diskon bertingkat 20% lalu ditambah diskon lagi 10% dari harga setelah diskon pertama\n• Q = Harga akhir setelah mendapat diskon tunggal langsung sebesar 30%\n\nHubungan yang tepat antara P dan Q adalah...',
    options: [
      { letter: 'A', text: 'P = Q' },
      { letter: 'B', text: 'P > Q sebesar Rp200.000' },
      { letter: 'C', text: 'P < Q sebesar Rp200.000' },
      { letter: 'D', text: 'P > Q sebesar Rp100.000' },
      { letter: 'E', text: 'P < Q sebesar Rp100.000' },
    ],
    correctOption: 'B',
    explanation:
      'Diskon bertingkat 20% + 10% memiliki diskon total efektif = 20% + 10% − (20%×10%) = 28%, sehingga P = 72% × 10.000.000 = Rp7.200.000. Sementara Q dengan diskon tunggal 30% = 70% × 10.000.000 = Rp7.000.000. Jadi P lebih mahal daripada Q sebesar Rp200.000.',
    tutorTrick:
      'Rumus cepat diskon ganda a% + b%: total diskon = (a + b − a·b/100)%. Di sini 20+10 − 2 = 28%, beda 2% = Rp200.000!',
  },
  {
    id: 'tiu-25',
    subtest: 'TIU',
    topic: 'Perbandingan Kuantitatif',
    tutorStyle: 'BKN Resmi',
    regimeTag: '2026',
    prompt:
      'Diketahui sistem persamaan 2x + 3y = 31 dan x − y = 3.\nTerdapat tiga besaran berikut:\n• P = x² − y²\n• Q = 4x + 5y\n• R = 50\n\nUrutan dari nilai TERBESAR ke TERKECIL adalah...',
    options: [
      { letter: 'A', text: 'P > Q > R' },
      { letter: 'B', text: 'Q > P > R' },
      { letter: 'C', text: 'Q > R > P' },
      { letter: 'D', text: 'R > Q > P' },
      { letter: 'E', text: 'R > P > Q' },
    ],
    correctOption: 'C',
    explanation:
      'Substitusi x = y + 3 ke 2x + 3y = 31: 2(y + 3) + 3y = 31 -> 5y = 25 -> y = 5, sehingga x = 8. Hitung masing-masing besaran: P = 8² − 5² = 64 − 25 = 39; Q = 4(8) + 5(5) = 32 + 25 = 57; R = 50. Urutan menurun: Q (57) > R (50) > P (39).',
    tutorTrick:
      'Untuk P = x² − y² ingat (x − y)(x + y) = 3 × 13 = 39 tanpa perlu menghitung kuadratnya!',
  },
  {
    id: 'tiu-26',
    subtest: 'TIU',
    topic: 'Kecukupan Data',
    tutorStyle: 'Sang Tutor',
    regimeTag: '2026',
    prompt:
      'Jika x dan y adalah bilangan bulat, berapakah nilai dari x + y?\nPutuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut:\n(1) x² = 25 dan y = 4\n(2) x < 0 dan x + 2y = 3',
    options: [
      { letter: 'A', text: 'Pernyataan (1) SAJA cukup, tetapi pernyataan (2) SAJA tidak cukup.' },
      { letter: 'B', text: 'Pernyataan (2) SAJA cukup, tetapi pernyataan (1) SAJA tidak cukup.' },
      { letter: 'C', text: 'DUA pernyataan BERSAMA-SAMA cukup, tetapi SATU pernyataan saja tidak cukup.' },
      { letter: 'D', text: 'Pernyataan (1) SAJA cukup dan pernyataan (2) SAJA cukup.' },
      { letter: 'E', text: 'Pernyataan (1) dan (2) tidak cukup untuk menjawab pertanyaan.' },
    ],
    correctOption: 'C',
    explanation:
      'Uji (1) saja: x² = 25 menghasilkan DUA nilai x = +5 atau x = −5, sehingga x + y bisa 9 atau −1 (TIDAK cukup!). Uji (2) saja: x + 2y = 3 dengan x < 0 memiliki tak hingga pasangan bulat (mis. x=−1, y=2 -> jumlah 1; x=−3, y=3 -> jumlah 0) sehingga TIDAK cukup. Gabungan (1) dan (2): x < 0 mengunci x = −5 (konsisten dengan −5 + 2(4) = 3), sehingga x + y = −5 + 4 = −1 tunggal!',
    tutorTrick:
      'Jebakan klasik Kecukupan Data: persamaan kuadrat x² = 25 punya DUA akar (±5), jangan pernah langsung menganggap (1) saja sudah cukup!',
  },

  // NUMERIK - SOAL CERITA HOTS (4)
  {
    id: 'tiu-27',
    subtest: 'TIU',
    topic: 'Soal Cerita',
    tutorStyle: 'Alfaiz',
    regimeTag: 'ALL',
    prompt:
      'Suatu proyek pembangunan gedung arsip ditargetkan selesai tepat waktu dalam 30 hari oleh 18 pekerja. Setelah bekerja selama 10 hari, proyek dihentikan selama 5 hari akibat cuaca ekstrem. Selain itu, saat pekerjaan akan dilanjutkan, 3 orang pekerja mengundurkan diri. Agar proyek tetap selesai sesuai target 30 hari, berapa banyak pekerja BARU yang harus didatangkan?',
    options: [
      { letter: 'A', text: '3 orang' },
      { letter: 'B', text: '6 orang' },
      { letter: 'C', text: '8 orang' },
      { letter: 'D', text: '9 orang' },
      { letter: 'E', text: '12 orang' },
    ],
    correctOption: 'D',
    explanation:
      'Sisa beban kerja setelah 10 hari = 18 × (30 − 10) = 18 × 20 = 360 orang-hari. Sisa waktu tersedia = 30 − 10 − 5 = 15 hari. Total pekerja aktif yang dibutuhkan = 360 / 15 = 24 pekerja. Karena 3 orang keluar, pekerja yang tersisa tinggal 18 − 3 = 15 orang. Jadi pekerja baru yang harus didatangkan = 24 − 15 = 9 orang.',
    tutorTrick:
      'Hati-hati jebakan 6 orang (24 − 18)! Ada 3 pekerja yang mengundurkan diri (18 − 3 = 15), jadi yang harus didatangkan 24 − 15 = 9 orang!',
  },
  {
    id: 'tiu-28',
    subtest: 'TIU',
    topic: 'Soal Cerita',
    tutorStyle: 'Viracun',
    regimeTag: 'ALL',
    prompt:
      'Lima tahun yang lalu, perbandingan usia Andi dan Budi adalah 3 : 5. Lima tahun yang akan datang, perbandingan usia mereka berubah menjadi 2 : 3. Berapakah jumlah usia mereka saat ini?',
    options: [
      { letter: 'A', text: '80 tahun' },
      { letter: 'B', text: '85 tahun' },
      { letter: 'C', text: '90 tahun' },
      { letter: 'D', text: '95 tahun' },
      { letter: 'E', text: '100 tahun' },
    ],
    correctOption: 'C',
    explanation:
      'Misalkan usia 5 tahun lalu = 3k dan 5k. Selisih waktu dari 5 tahun lalu ke 5 tahun yang akan datang adalah 10 tahun, maka (3k + 10) / (5k + 10) = 2 / 3 -> 3(3k + 10) = 2(5k + 10) -> 9k + 30 = 10k + 20 -> k = 10. Usia 5 tahun lalu = 30 dan 50 (jumlah 80). Usia saat ini masing-masing +5 -> 35 + 55 = 90 tahun.',
    tutorTrick:
      'Jarak dari "5 tahun lalu" ke "5 tahun lagi" adalah 10 tahun! Setelah ketemu jumlah usia masa lalu (80), jangan lupa +2×5 = 90.',
  },
  {
    id: 'tiu-29',
    subtest: 'TIU',
    topic: 'Soal Cerita',
    tutorStyle: 'Sang Tutor',
    regimeTag: 'ALL',
    prompt:
      'Koperasi pegawai membeli 2 karung beras dengan bruto masing-masing 50 kg dan tara 4% seharga total Rp1.152.000. Seluruh beras bersihnya kemudian dijual eceran dengan harga Rp15.000 per kg. Berapakah persentase keuntungan yang diperoleh koperasi tersebut?',
    options: [
      { letter: 'A', text: '20%' },
      { letter: 'B', text: '22,5%' },
      { letter: 'C', text: '24%' },
      { letter: 'D', text: '25%' },
      { letter: 'E', text: '30%' },
    ],
    correctOption: 'D',
    explanation:
      'Bruto total = 2 × 50 = 100 kg. Tara = 4% × 100 = 4 kg. Netto = 100 − 4 = 96 kg. Harga jual total = 96 × Rp15.000 = Rp1.440.000 (atau harga beli per kg netto = 1.152.000 / 96 = Rp12.000). Keuntungan = Rp3.000/kg -> % Untung = (3.000 / 12.000) × 100% = 25%.',
    tutorTrick:
      'Hitung harga beli per kg NETTO dulu (1.152.000 / 96 = 12.000), langsung bandingkan dengan harga jual 15.000 -> untung 3.000/12.000 = 1/4 = 25%!',
  },
  {
    id: 'tiu-30',
    subtest: 'TIU',
    topic: 'Soal Cerita',
    tutorStyle: 'BKN Resmi',
    regimeTag: 'ALL',
    prompt:
      'Dalam sebuah tim terdapat 5 pegawai pria dan 4 pegawai wanita. Akan dipilih 3 orang sekaligus secara acak untuk menjadi tim verifikasi lapangan. Berapakah peluang terpilihnya MINIMAL 1 pegawai wanita dalam tim tersebut?',
    options: [
      { letter: 'A', text: '5/42' },
      { letter: 'B', text: '25/42' },
      { letter: 'C', text: '32/42' },
      { letter: 'D', text: '37/42' },
      { letter: 'E', text: '39/42' },
    ],
    correctOption: 'D',
    explanation:
      'Total cara memilih 3 dari 9 orang = C(9,3) = (9×8×7)/(3×2×1) = 84. Gunakan komplemen (semuanya pria / 0 wanita) = C(5,3) = 10. Peluang semua pria = 10/84 = 5/42. Maka peluang minimal 1 wanita = 1 − 5/42 = 37/42.',
    tutorTrick:
      'Rumus cepat Al Faiz peluang "MINIMAL 1": hitung kebalikannya dulu (1 − Peluang Semua Pria) = 1 − C(5,3)/C(9,3) = 1 − 5/42 = 37/42!',
  },

  // FIGURAL HOTS (5 dengan SVG Visual multi-atribut!)
  {
    id: 'tiu-31',
    subtest: 'TIU',
    topic: 'Figural Serial',
    tutorStyle: 'Alfaiz',
    regimeTag: 'ALL',
    prompt:
      'Amati tiga perubahan serentak (arah panah, posisi titik, dan jumlah titik) untuk menentukan gambar ke-4:',
    figuralVisual: {
      kind: 'serial',
      caption: 'Lacak sudut rotasi panah, perpindahan posisi titik, serta penambahan jumlah titik',
      promptCells: [
        { layers: [{ shape: 'arrow', rotation: 0, fill: 'blue', count: 1, dotPosition: 'top' }] },
        { layers: [{ shape: 'arrow', rotation: 135, fill: 'blue', count: 2, dotPosition: 'right' }] },
        { layers: [{ shape: 'arrow', rotation: 270, fill: 'blue', count: 3, dotPosition: 'bottom' }] },
      ],
    },
    options: [
      {
        letter: 'A',
        text: 'Panah serong kanan-atas (45°) dengan 4 titik di sebelah kiri',
        figural: { layers: [{ shape: 'arrow', rotation: 45, fill: 'blue', count: 4, dotPosition: 'left' }] },
      },
      {
        letter: 'B',
        text: 'Panah serong kanan-atas (45°) dengan 4 titik di sebelah kanan',
        figural: { layers: [{ shape: 'arrow', rotation: 45, fill: 'blue', count: 4, dotPosition: 'right' }] },
      },
      {
        letter: 'C',
        text: 'Panah serong kiri-atas (315°) dengan 4 titik di sebelah kiri',
        figural: { layers: [{ shape: 'arrow', rotation: 315, fill: 'blue', count: 4, dotPosition: 'left' }] },
      },
      {
        letter: 'D',
        text: 'Panah serong kanan-atas (45°) dengan 3 titik di sebelah kiri',
        figural: { layers: [{ shape: 'arrow', rotation: 45, fill: 'blue', count: 3, dotPosition: 'left' }] },
      },
      {
        letter: 'E',
        text: 'Panah menghadap kanan (90°) dengan 4 titik di bawah',
        figural: { layers: [{ shape: 'arrow', rotation: 90, fill: 'blue', count: 4, dotPosition: 'bottom' }] },
      },
    ],
    correctOption: 'A',
    explanation:
      'Tiga aturan berjalan serentak: (1) Panah berputar 135° searah jarum jam setiap langkah (0° -> 135° -> 270° -> 405° ≡ 45°). (2) Posisi kelompok titik berpindah 90° searah jarum jam (atas -> kanan -> bawah -> kiri). (3) Jumlah titik bertambah +1 (1 -> 2 -> 3 -> 4).',
    tutorTrick:
      'Hitung sudut putar 135° (90° + 45°): 270° + 135° = 405° = 45° (serong kanan atas). Lalu eliminasi B dan D lewat posisi titik kiri & jumlah 4.',
  },
  {
    id: 'tiu-32',
    subtest: 'TIU',
    topic: 'Figural Analogi',
    tutorStyle: 'Viracun',
    regimeTag: 'ALL',
    prompt: 'Amati perubahan orientasi, arsiran, dan ukuran bangun luar–dalam pada pasangan pertama untuk menentukan pasangan kedua:',
    figuralVisual: {
      kind: 'analogy',
      caption: 'Gambar 1 berubah menjadi Gambar 2 dengan tiga transformasi serentak. Terapkan pada Gambar 3 -> ?',
      promptCells: [
        {
          layers: [
            { shape: 'triangle', fill: 'none', scale: 0.9, rotation: 0 },
            { shape: 'circle', fill: 'solid', scale: 0.34 },
          ],
        },
        {
          layers: [
            { shape: 'triangle', fill: 'striped', scale: 0.9, rotation: 180 },
            { shape: 'circle', fill: 'none', scale: 0.45 },
          ],
        },
        {
          layers: [
            { shape: 'pentagon', fill: 'none', scale: 0.9, rotation: 0 },
            { shape: 'diamond', fill: 'solid', scale: 0.34 },
          ],
        },
      ],
    },
    options: [
      {
        letter: 'A',
        text: 'Segi lima bergaris tegak (0°) berisi belah ketupat kosong',
        figural: {
          layers: [
            { shape: 'pentagon', fill: 'striped', scale: 0.9, rotation: 0 },
            { shape: 'diamond', fill: 'none', scale: 0.45 },
          ],
        },
      },
      {
        letter: 'B',
        text: 'Segi lima bergaris terbalik (180°) berisi belah ketupat kosong lebih besar',
        figural: {
          layers: [
            { shape: 'pentagon', fill: 'striped', scale: 0.9, rotation: 180 },
            { shape: 'diamond', fill: 'none', scale: 0.45 },
          ],
        },
      },
      {
        letter: 'C',
        text: 'Segi lima biru terbalik (180°) berisi belah ketupat kosong',
        figural: {
          layers: [
            { shape: 'pentagon', fill: 'blue', scale: 0.9, rotation: 180 },
            { shape: 'diamond', fill: 'none', scale: 0.45 },
          ],
        },
      },
      {
        letter: 'D',
        text: 'Segi lima bergaris terbalik (180°) berisi belah ketupat hitam penuh',
        figural: {
          layers: [
            { shape: 'pentagon', fill: 'striped', scale: 0.9, rotation: 180 },
            { shape: 'diamond', fill: 'solid', scale: 0.45 },
          ],
        },
      },
      {
        letter: 'E',
        text: 'Segi enam bergaris terbalik (180°) berisi belah ketupat kosong',
        figural: {
          layers: [
            { shape: 'hexagon', fill: 'striped', scale: 0.9, rotation: 180 },
            { shape: 'diamond', fill: 'none', scale: 0.45 },
          ],
        },
      },
    ],
    correctOption: 'B',
    explanation:
      'Aturan transformasi: (1) Bangun luar diputar 180° dan arsirannya berubah dari kosong menjadi bergaris (striped). (2) Bangun dalam tidak berubah jenisnya, hanya membesar sedikit dan isiannya berbalik dari hitam penuh menjadi kosong.',
    tutorTrick:
      'Cek ketiga kunci: bangun luar berbalik 180° + bergaris, bangun dalam menjadi kosong. Opsi A jebakan lupa diputar 180°!',
  },
  {
    id: 'tiu-33',
    subtest: 'TIU',
    topic: 'Penalaran Matriks',
    tutorStyle: 'BKN Resmi',
    regimeTag: '2026',
    prompt: 'Perhatikan matriks 3×3 berikut yang memadukan bentuk bangun, arsiran, dan posisi titik. Tentukan isi kotak tanda tanya (?):',
    figuralVisual: {
      kind: 'matrix3x3',
      caption: 'Terapkan aturan unik baris dan kolom pada tiga atribut sekaligus',
      promptCells: [
        { layers: [{ shape: 'circle', fill: 'none', scale: 0.72, count: 1, dotPosition: 'top' }] },
        { layers: [{ shape: 'triangle', fill: 'blue', scale: 0.72, count: 1, dotPosition: 'bottom' }] },
        { layers: [{ shape: 'square', fill: 'striped', scale: 0.72, count: 1, dotPosition: 'left' }] },
        { layers: [{ shape: 'triangle', fill: 'striped', scale: 0.72, count: 1, dotPosition: 'bottom' }] },
        { layers: [{ shape: 'square', fill: 'none', scale: 0.72, count: 1, dotPosition: 'left' }] },
        { layers: [{ shape: 'circle', fill: 'blue', scale: 0.72, count: 1, dotPosition: 'top' }] },
        { layers: [{ shape: 'square', fill: 'blue', scale: 0.72, count: 1, dotPosition: 'left' }] },
        { layers: [{ shape: 'circle', fill: 'striped', scale: 0.72, count: 1, dotPosition: 'top' }] },
      ],
    },
    options: [
      {
        letter: 'A',
        text: 'Segitiga kosong dengan titik di bawah',
        figural: { layers: [{ shape: 'triangle', fill: 'none', scale: 0.72, count: 1, dotPosition: 'bottom' }] },
      },
      {
        letter: 'B',
        text: 'Segitiga kosong dengan titik di atas',
        figural: { layers: [{ shape: 'triangle', fill: 'none', scale: 0.72, count: 1, dotPosition: 'top' }] },
      },
      {
        letter: 'C',
        text: 'Segitiga bergaris dengan titik di bawah',
        figural: { layers: [{ shape: 'triangle', fill: 'striped', scale: 0.72, count: 1, dotPosition: 'bottom' }] },
      },
      {
        letter: 'D',
        text: 'Persegi kosong dengan titik di bawah',
        figural: { layers: [{ shape: 'square', fill: 'none', scale: 0.72, count: 1, dotPosition: 'bottom' }] },
      },
      {
        letter: 'E',
        text: 'Segitiga biru dengan titik di kiri',
        figural: { layers: [{ shape: 'triangle', fill: 'blue', scale: 0.72, count: 1, dotPosition: 'left' }] },
      },
    ],
    correctOption: 'A',
    explanation:
      'Setiap baris dan kolom wajib berisi tepat satu dari himpunan Bentuk {Lingkaran, Segitiga, Persegi}, Arsiran {Kosong, Biru, Bergaris}, dan Posisi Titik {Atas, Bawah, Kiri}. Baris ke-3 sudah memiliki Persegi (Biru, Kiri) dan Lingkaran (Bergaris, Atas), sehingga kotak (?) wajib berisi Segitiga Kosong dengan titik di Bawah.',
    tutorTrick:
      'Periksa 3 atribut satu per satu di baris ke-3: Bentuk kurang Segitiga, Arsiran kurang Kosong, Posisi Titik kurang Bawah -> opsi A!',
  },
  {
    id: 'tiu-34',
    subtest: 'TIU',
    topic: 'Penalaran Matriks',
    tutorStyle: 'Sang Tutor',
    regimeTag: '2026',
    prompt: 'Perhatikan pola operasi jumlah titik antar-kolom serta aturan arsiran pada matriks 3×3 berikut:',
    figuralVisual: {
      kind: 'matrix3x3',
      caption: 'Hubungkan jumlah titik Kolom 1 dan Kolom 2 terhadap Kolom 3, lalu cek pola arsiran dan bangun tiap baris',
      promptCells: [
        { layers: [{ shape: 'hexagon', fill: 'none', scale: 0.75, count: 1, dotPosition: 'top' }] },
        { layers: [{ shape: 'hexagon', fill: 'blue', scale: 0.75, count: 2, dotPosition: 'top' }] },
        { layers: [{ shape: 'hexagon', fill: 'striped', scale: 0.75, count: 3, dotPosition: 'top' }] },
        { layers: [{ shape: 'diamond', fill: 'blue', scale: 0.75, count: 2, dotPosition: 'bottom' }] },
        { layers: [{ shape: 'diamond', fill: 'striped', scale: 0.75, count: 1, dotPosition: 'bottom' }] },
        { layers: [{ shape: 'diamond', fill: 'none', scale: 0.75, count: 3, dotPosition: 'bottom' }] },
        { layers: [{ shape: 'pentagon', fill: 'striped', scale: 0.75, count: 1, dotPosition: 'bottom' }] },
        { layers: [{ shape: 'pentagon', fill: 'none', scale: 0.75, count: 3, dotPosition: 'bottom' }] },
      ],
    },
    options: [
      {
        letter: 'A',
        text: 'Segi lima biru dengan 2 titik di bawah',
        figural: { layers: [{ shape: 'pentagon', fill: 'blue', scale: 0.75, count: 2, dotPosition: 'bottom' }] },
      },
      {
        letter: 'B',
        text: 'Segi lima bergaris dengan 4 titik di bawah',
        figural: { layers: [{ shape: 'pentagon', fill: 'striped', scale: 0.75, count: 4, dotPosition: 'bottom' }] },
      },
      {
        letter: 'C',
        text: 'Segi lima biru dengan 4 titik di bawah',
        figural: { layers: [{ shape: 'pentagon', fill: 'blue', scale: 0.75, count: 4, dotPosition: 'bottom' }] },
      },
      {
        letter: 'D',
        text: 'Segi lima biru dengan 4 titik di atas',
        figural: { layers: [{ shape: 'pentagon', fill: 'blue', scale: 0.75, count: 4, dotPosition: 'top' }] },
      },
      {
        letter: 'E',
        text: 'Segi enam biru dengan 4 titik di bawah',
        figural: { layers: [{ shape: 'hexagon', fill: 'blue', scale: 0.75, count: 4, dotPosition: 'bottom' }] },
      },
    ],
    correctOption: 'C',
    explanation:
      'Tiga aturan matriks: (1) Setiap baris memakai jenis bangun & posisi titik tetap -> Baris 3 wajib Segi Lima dengan titik di bawah. (2) Jumlah titik Kolom 3 = Kolom 1 + Kolom 2 (1+2=3; 2+1=3; maka 1+3=4 titik). (3) Setiap baris memiliki arsiran lengkap {Kosong, Biru, Bergaris} -> Baris 3 kurang Biru.',
    tutorTrick:
      'Matriks aritmetika figural: jumlah titik Kolom 1 + Kolom 2 = Kolom 3 (1+3 = 4 titik)! Lalu cek arsiran kurang Biru -> C!',
  },
  {
    id: 'tiu-35',
    subtest: 'TIU',
    topic: 'Figural Serial',
    tutorStyle: 'Alfaiz',
    regimeTag: 'ALL',
    prompt: 'Tentukan gambar ke-4 yang melanjutkan perputaran berlawanan arah, perubahan arsiran, dan posisi titik berikut:',
    figuralVisual: {
      kind: 'serial',
      caption: 'Panah berputar berlawanan jarum jam sementara titik bergerak searah jarum jam',
      promptCells: [
        { layers: [{ shape: 'arrow', rotation: 0, fill: 'blue', count: 1, dotPosition: 'top' }] },
        { layers: [{ shape: 'arrow', rotation: 270, fill: 'striped', count: 2, dotPosition: 'right' }] },
        { layers: [{ shape: 'arrow', rotation: 180, fill: 'none', count: 3, dotPosition: 'bottom' }] },
      ],
    },
    options: [
      {
        letter: 'A',
        text: 'Panah menghadap kanan (90°), bergaris, 4 titik di kiri',
        figural: { layers: [{ shape: 'arrow', rotation: 90, fill: 'striped', count: 4, dotPosition: 'left' }] },
      },
      {
        letter: 'B',
        text: 'Panah menghadap kanan (90°), biru, 4 titik di kiri',
        figural: { layers: [{ shape: 'arrow', rotation: 90, fill: 'blue', count: 4, dotPosition: 'left' }] },
      },
      {
        letter: 'C',
        text: 'Panah menghadap kiri (270°), biru, 4 titik di kiri',
        figural: { layers: [{ shape: 'arrow', rotation: 270, fill: 'blue', count: 4, dotPosition: 'left' }] },
      },
      {
        letter: 'D',
        text: 'Panah menghadap kanan (90°), biru, 4 titik di kanan',
        figural: { layers: [{ shape: 'arrow', rotation: 90, fill: 'blue', count: 4, dotPosition: 'right' }] },
      },
      {
        letter: 'E',
        text: 'Panah menghadap atas (0°), kosong, 4 titik di kiri',
        figural: { layers: [{ shape: 'arrow', rotation: 0, fill: 'none', count: 4, dotPosition: 'left' }] },
      },
    ],
    correctOption: 'B',
    explanation:
      'Empat aturan serentak: (1) Panah berputar 90° berlawanan arah jarum jam: atas (0°) -> kiri (270°) -> bawah (180°) -> kanan (90°). (2) Arsiran berulang siklus 3: biru -> bergaris -> kosong -> biru. (3) Jumlah titik naik +1 menjadi 4. (4) Posisi titik bergerak 90° searah jarum jam: atas -> kanan -> bawah -> kiri.',
    tutorTrick:
      'Dua arah berlawanan sering mengecoh: panah ke kiri (CCW -> jadi ke kanan 90°), titik ke kanan (CW -> jadi di kiri), arsiran kembali ke Biru!',
  },
];

export const TIU_BANK: Question[] = [
  ...TIU_BANK_BASE.map((q) => ({ ...q, difficulty: q.difficulty ?? 'normal' })),
  ...TIU_BANK_EXTRA.map((q) => ({ ...q, difficulty: q.difficulty ?? 'hard' })),
  ...TIU_BANK_EXTREME.map((q) => ({ ...q, difficulty: q.difficulty ?? 'extreme' })),
];
