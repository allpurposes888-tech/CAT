import type { Question } from '../types/skd';

export const TKP_BANK_EXTRA: Question[] = [
  // PELAYANAN PUBLIK HOTS (+8 -> total 16)
  {
    id: 'tkp-46',
    subtest: 'TKP',
    topic: 'Pelayanan Publik',
    tutorStyle: 'Alfaiz',
    regimeTag: '2026',
    prompt:
      'Seorang pemohon izin usaha datang jauh-jauh dari luar kota setelah mengambil cuti kerja, tetapi sistem antrean daring sedang mengalami gangguan sejak pagi sehingga nomor antreannya tidak tercatat di layar loket. Pemohon tersebut mulai meninggikan suara di ruang tunggu. Sikap Anda yang paling tepat adalah...',
    options: [
      {
        letter: 'A',
        text: 'Meminta pemohon kembali besok setelah sistem daring pulih normal karena petugas tidak berwenang memproses tanpa nomor antrean digital.',
        tkpScore: 2,
      },
      {
        letter: 'B',
        text: 'Menenangkan pemohon dengan empati, memverifikasi bukti tangkapan layar pendaftarannya, memproses layanan melalui pencatatan manual tervalidasi, dan berkoordinasi dengan tim TI agar antrean segera pulih.',
        tkpScore: 5,
      },
      {
        letter: 'C',
        text: 'Meminta petugas keamanan membawa pemohon ke luar ruangan supaya tidak memancing kegaduhan pengunjung lain.',
        tkpScore: 1,
      },
      {
        letter: 'D',
        text: 'Meminta maaf atas gangguan sistem lalu mengarahkan pemohon mengambil nomor antrean baru di loket manual paling belakang.',
        tkpScore: 3,
      },
      {
        letter: 'E',
        text: 'Menjelaskan dengan sopan bahwa gangguan berasal dari server pusat sembari meminta pemohon menunggu hingga jaringan tersambung kembali.',
        tkpScore: 4,
      },
    ],
    explanation:
      'Opsi B (poin 5) menyeimbangkan empati pelayanan prima, solusi cepat tanpa melanggar validasi (manual log + bukti daftar), serta eskalasi teknis untuk memulihkan sistem.',
    tutorTrick:
      'Jebakan poin 4 (E): hanya sopan menjelaskan & menyuruh menunggu pasif tanpa solusi langsung! Cari yang menenangkan + beri solusi layanan nyata + lapor teknis.',
  },
  {
    id: 'tkp-47',
    subtest: 'TKP',
    topic: 'Pelayanan Publik',
    tutorStyle: 'BKN Resmi',
    regimeTag: '2026',
    prompt:
      'Seorang warga tunarungu datang seorang diri untuk mengurus pembaruan data kependudukan, sementara petugas khusus pendamping disabilitas pada hari itu sedang izin sakit. Beberapa pengunjung di belakangnya terlihat mulai tidak sabar. Langkah Anda sebagai petugas loket adalah...',
    options: [
      {
        letter: 'A',
        text: 'Menyarankan pemohon pulang dahulu dan datang kembali besok bersama anggota keluarga yang bisa menerjemahkan.',
        tkpScore: 2,
      },
      {
        letter: 'B',
        text: 'Melayani dengan sabar menggunakan komunikasi tertulis atau aplikasi transkripsi teks yang jelas tanpa mengurangi ketelitian verifikasi data, sekaligus menginformasikan estimasi waktu kepada antrean berikutnya.',
        tkpScore: 5,
      },
      {
        letter: 'C',
        text: 'Melayani pemohon menggunakan bahasa isyarat seadanya dengan cepat supaya antrean belakang tidak terusik.',
        tkpScore: 3,
      },
      {
        letter: 'D',
        text: 'Meminta pemohon menunggu di pojok ruangan hingga seluruh antrean reguler selesai dilayani terlebih dahulu.',
        tkpScore: 1,
      },
      {
        letter: 'E',
        text: 'Mengambil alih berkasnya terlebih dahulu untuk diperiksa diam-diam sambil meminta kepala seksi mencari pengganti petugas khusus.',
        tkpScore: 4,
      },
    ],
    explanation:
      'Pelayanan publik inklusif menuntut ASN tetap melayani kelompok rentan/disabilitas secara setara dengan menyesuaikan media komunikasi (tertulis/digital) tanpa menunda atau mendiskriminasi hak mereka.',
    tutorTrick:
      'Layanan disabilitas tanpa petugas khusus? Jangan ditolak/disuruh tunggu di akhir (poin 1-2)! Gunakan komunikasi tertulis/transkrip langsung dengan ramah.',
  },
  {
    id: 'tkp-48',
    subtest: 'TKP',
    topic: 'Pelayanan Publik',
    tutorStyle: 'Viracun',
    regimeTag: 'ALL',
    prompt:
      'Saat memeriksa kelengkapan berkas bantuan pendidikan, seorang ibu membawa surat pengantar yang masa berlaku fisiknya baru berakhir dua hari lalu karena ia sempat dirawat di rumah sakit, namun instansi penerbit sebenarnya sudah menyediakan layanan verifikasi kode QR keabsahan secara waktu nyata. Tindakan terbaik Anda adalah...',
    options: [
      {
        letter: 'A',
        text: 'Menolak berkas secara mutlak demi menjaga kedisiplinan aturan tanggal tercetak di atas kertas.',
        tkpScore: 2,
      },
      {
        letter: 'B',
        text: 'Langsung meloloskan berkas tanpa verifikasi apa pun karena merasa iba dengan kondisi kesehatannya.',
        tkpScore: 1,
      },
      {
        letter: 'C',
        text: 'Menyarankan pemohon mengurus surat baru terlebih dahulu sebelum mengajukan berkas minggu depan.',
        tkpScore: 3,
      },
      {
        letter: 'D',
        text: 'Mengecek apakah SOP mengizinkan pemutakhiran data lewat verifikasi QR, dan apabila masih meragukan, menyerahkan sepenuhnya kepada pemohon untuk memilih mengurus ulang.',
        tkpScore: 4,
      },
      {
        letter: 'E',
        text: 'Berkoordinasi dengan atasan/penyelia sesuai koridor SOP darurat, memverifikasi keabsahan data melalui sistem QR resmi, atau membantu memandu pembaruan daring di loket agar hak warga tetap terpenuhi secara sah.',
        tkpScore: 5,
      },
    ],
    explanation:
      'Opsi E (poin 5) menunjukkan empati pelayanan yang tetap taat hukum dan proaktif membantu warga memanfaatkan verifikasi resmi tanpa melangkahi wewenang aturan.',
    tutorTrick:
      'Kombinasi emas TKP Pelayanan Publik: Taat aturan (koordinasi penyelia/verifikasi resmi) + solutif membantu pemohon langsung.',
  },
  {
    id: 'tkp-49',
    subtest: 'TKP',
    topic: 'Pelayanan Publik',
    tutorStyle: 'Sang Tutor',
    regimeTag: 'ALL',
    prompt:
      'Lima menit sebelum jam operasional loket tutup pukul 16.00, tiga orang warga baru tiba dengan terengah-engah karena jalan utama sempat ditutup akibat kecelakaan, dan mereka sangat membutuhkan pengesahan berkas untuk batas akhir pendaftaran esok pagi. Sementara itu, komputer loket sudah mulai bersiap Anda matikan. Sikap Anda adalah...',
    options: [
      {
        letter: 'A',
        text: 'Menolak melayani karena jam pelayanan sudah hampir habis dan batas waktu tutup adalah aturan baku.',
        tkpScore: 2,
      },
      {
        letter: 'B',
        text: 'Meminta mereka memasukkan berkas ke kotak surat saja tanpa jaminan kapan akan diproses.',
        tkpScore: 1,
      },
      {
        letter: 'C',
        text: 'Tetap melayani pemeriksaan berkas mereka dengan tuntas dan ramah karena mereka hadir sebelum pukul 16.00, serta memastikan prosedur pengesahan selesai dengan tertib.',
        tkpScore: 5,
      },
      {
        letter: 'D',
        text: 'Menerima berkasnya saja dahulu lalu menjanjikan akan diproses keesokan paginya pada pukul 08.00.',
        tkpScore: 4,
      },
      {
        letter: 'E',
        text: 'Melayani satu orang terdepan saja sebagai kompromi dan meminta dua warga lain kembali besok pagi.',
        tkpScore: 3,
      },
    ],
    explanation:
      'Warga tiba sebelum jam pelayanan berakhir (15.55 < 16.00). ASN berorientasi pelayanan wajib menuntaskan hak masyarakat yang datang tepat dalam jam layanan secara adil dan tuntas (C = poin 5).',
    tutorTrick:
      'Selama pemohon hadir sebelum jam tutup resmi, layani sampai tuntas saat itu juga (poin 5), bukan sekadar titip berkas untuk besok (poin 4)!',
  },
  {
    id: 'tkp-50',
    subtest: 'TKP',
    topic: 'Pelayanan Publik',
    tutorStyle: 'Alfaiz',
    regimeTag: '2026',
    prompt:
      'Saat antrean loket sedang padat, seorang kenalan dekat kepala dinas menghampiri meja Anda dan berbisik meminta berkas keluarganya diproses lebih dahulu tanpa mengantre karena "sudah direkomendasikan pimpinan". Sikap paling tepat yang mencerminkan keadilan pelayanan publik adalah...',
    options: [
      {
        letter: 'A',
        text: 'Menolak dengan nada tegas dan keras agar seluruh pengunjung mendengar bahwa kantor bebas kolusi.',
        tkpScore: 3,
      },
      {
        letter: 'B',
        text: 'Menuruti permintaannya secara diam-diam agar hubungan baik dengan pimpinan tetap terjaga.',
        tkpScore: 1,
      },
      {
        letter: 'C',
        text: 'Memintanya menunggu sebentar di ruang tunggu khusus lalu memprosesnya setelah lima pengantre berikutnya.',
        tkpScore: 2,
      },
      {
        letter: 'D',
        text: 'Menyampaikan permohonan maaf dengan ramah dan mempersilakannya mengambil nomor antrean reguler kecuali ada kondisi prioritas resmi (lansia, ibu hamil, disabilitas), sembari siap mengonfirmasi ke pimpinan apabila dibutuhkan.',
        tkpScore: 5,
      },
      {
        letter: 'E',
        text: 'Meminta ia menghubungi kepala dinas terlebih dahulu untuk mengirim pesan tertulis ke ponsel Anda.',
        tkpScore: 4,
      },
    ],
    explanation:
      'Keadilan layanan menolak privilege pribadi (titipan) dengan bahasa santun sekaligus merujuk pada aturan prioritas resmi yang transparan.',
    tutorTrick:
      'Jangan menolak dengan kasar (D lebih baik daripada A!), tapi tolak titipan antrean dengan santun dan arahkan ke jalur antrean sah (D = 5).',
  },
  {
    id: 'tkp-51',
    subtest: 'TKP',
    topic: 'Pelayanan Publik',
    tutorStyle: 'BKN Resmi',
    regimeTag: '2026',
    prompt:
      'Anda menerima keluhan berulang dari tiga warga dalam satu pagi karena persyaratan layanan di papan pengumuman lobi kantor ternyata berbeda dengan persyaratan terbaru yang tercantum di situs web resmi instansi. Kebetulan tugas pembaruan papan pengumuman dipegang oleh subbagian umum. Langkah Anda adalah...',
    options: [
      {
        letter: 'A',
        text: 'Menyalahkan warga karena tidak membaca pembaruan informasi di situs web resmi sebelum datang.',
        tkpScore: 1,
      },
      {
        letter: 'B',
        text: 'Mengingatkan warga di loket bahwa syarat yang berlaku adalah versi situs web, tanpa melaporkan ketidaksinkronan ke subbagian umum.',
        tkpScore: 3,
      },
      {
        letter: 'C',
        text: 'Membantu warga menyesuaikan kekurangan syarat sebisa mungkin saat itu juga, dan langsung berkoordinasi dengan subbagian umum serta pengelola web untuk menyelaraskan papan informasi hari itu juga.',
        tkpScore: 5,
      },
      {
        letter: 'D',
        text: 'Mencabut papan pengumuman lobi secara sepihak agar warga tidak lagi bingung.',
        tkpScore: 2,
      },
      {
        letter: 'E',
        text: 'Mencatat keluhan warga untuk disampaikan pada rapat evaluasi triwulanan bulan depan.',
        tkpScore: 4,
      },
    ],
    explanation:
      'Opsi C (poin 5) tidak berhenti pada menenangkan keluhan sesaat, tetapi langsung membereskan akar masalah lintas unit hari itu juga demi mencegah korban kebingungan berikutnya.',
    tutorTrick:
      'Pilih solusi ganda: selamatkan warga yang sudah telanjur datang + perbaiki sumber informasi hari itu juga!',
  },
  {
    id: 'tkp-52',
    subtest: 'TKP',
    topic: 'Pelayanan Publik',
    tutorStyle: 'Viracun',
    regimeTag: '2026',
    prompt:
      'Instansi Anda baru mewajibkan pengisian formulir permohonan lewat anjungan layar sentuh mandiri. Seorang warga lanjut usia kebingungan mengoperasikan layar tersebut, sementara di belakangnya antrean mulai memanjang dan seorang pemuda menegur petugas karena merasa terhambat. Sikap paling tepat adalah...',
    options: [
      {
        letter: 'A',
        text: 'Meminta warga lansia tersebut minggir dan meminta pemuda di belakangnya maju lebih dulu tanpa menawarkan bantuan.',
        tkpScore: 2,
      },
      {
        letter: 'B',
        text: 'Menghampiri dengan ramah untuk memandu pengisian warga lansia secara cepat dan meminta petugas cadangan/pendamping membantu alur antrean di belakangnya agar tetap lancar.',
        tkpScore: 5,
      },
      {
        letter: 'C',
        text: 'Meminta warga lansia membawa pulang formulir cetak saja karena sistem digital belum cocok untuknya.',
        tkpScore: 1,
      },
      {
        letter: 'D',
        text: 'Menegur pemuda yang mengeluh agar lebih sabar menghormati orang tua lalu melanjutkan pendampingan secara perlahan.',
        tkpScore: 3,
      },
      {
        letter: 'E',
        text: 'Meminta pemuda di belakangnya bersedia membantu mengisikan data milik warga lansia tersebut.',
        tkpScore: 4,
      },
    ],
    explanation:
      'Layanan inklusif + manajemen antrean: petugas mendampingi kelompok rentan (lansia) sambil mengatur dukungan petugas pendamping dan menjaga kerahasiaan data pribadi warga (bukan diserahkan ke pengunjung lain!).',
    tutorTrick:
      'Waspada jebakan E! Menyerahkan pengisian data pribadi warga kepada pengantre asing berisiko bocornya data pribadi—petugas sendirilah yang wajib memandu!',
  },
  {
    id: 'tkp-53',
    subtest: 'TKP',
    topic: 'Pelayanan Publik',
    tutorStyle: 'Sang Tutor',
    regimeTag: 'ALL',
    prompt:
      'Unit pelayanan tempat Anda bertugas mendapat ulasan bintang satu yang cukup ramai di kanal pengaduan publik daring karena dianggap lambat merespons pesan WhatsApp resmi kantor dan petugasnya terkesan ketus. Sebagai koordinator layanan harian, respons pertama Anda adalah...',
    options: [
      {
        letter: 'A',
        text: 'Menghapus atau melaporkan ulasan tersebut sebagai pencemaran nama baik agar nilai indeks kepuasan tidak turun.',
        tkpScore: 1,
      },
      {
        letter: 'B',
        text: 'Menyampaikan tanggapan klarifikasi bernada pembelaan bahwa staf kekurangan personel.',
        tkpScore: 2,
      },
      {
        letter: 'C',
        text: 'Menyampaikan permohonan maaf secara terbuka dengan santun, menelusuri riwayat pesan untuk menindaklanjuti keluhan pelapor secara langsung, serta menyusun jadwal piket respons cepat bersama tim.',
        tkpScore: 5,
      },
      {
        letter: 'D',
        text: 'Menggelar rapat teguran internal terlebih dahulu tanpa perlu membalas ulasan masyarakat di kanal pengaduan.',
        tkpScore: 3,
      },
      {
        letter: 'E',
        text: 'Membalas ulasan dengan ucapan terima kasih atas masukan dan berjanji memperbaikinya di periode evaluasi berikutnya.',
        tkpScore: 4,
      },
    ],
    explanation:
      'Respons publik terbaik (poin 5) menerima kritik dengan rendah hati, menyelesaikan kasus pelapor nyata secara tuntas, dan membenahi mekanisme piket tim agar tidak terulang.',
    tutorTrick:
      'Beda poin 4 (E) vs poin 5 (C): E hanya basa-basi berterima kasih di komentar; C benar-benar menelusuri & menuntaskan keluhan warga + benahi jadwal respons.',
  },

  // JEJARING KERJA HOTS (+7 -> total 14)
  {
    id: 'tkp-54',
    subtest: 'TKP',
    topic: 'Jejaring Kerja',
    tutorStyle: 'Alfaiz',
    regimeTag: '2026',
    prompt:
      'Program sinkronisasi data bantuan sosial melibatkan tiga instansi berbeda, tetapi sudah dua minggu progresnya macet karena masing-masing perwakilan saling melempar tanggung jawab soal format kolom data yang tidak seragam. Anda berperan sebagai perwakilan salah satu unit teknis. Sikap paling kolaboratif adalah...',
    options: [
      {
        letter: 'A',
        text: 'Menunggu surat teguran resmi dari pimpinan proyek agar pihak yang salah mau mengalah.',
        tkpScore: 2,
      },
      {
        letter: 'B',
        text: 'Menegaskan bahwa format milik unit Anda sudah paling benar sesuai aturan internal sehingga unit lain wajib mengikuti.',
        tkpScore: 1,
      },
      {
        letter: 'C',
        text: 'Mengirimkan draf skema pemetaan (mapping) data netral yang menjembatani format ketiga instansi dan mengundang perwakilan teknis terkait untuk rapat penyelarasan singkat hari ini.',
        tkpScore: 5,
      },
      {
        letter: 'D',
        text: 'Menyelesaikan bagian pekerjaan unit Anda saja sesuai format sendiri dan melaporkannya kepada atasan.',
        tkpScore: 3,
      },
      {
        letter: 'E',
        text: 'Mengusulkan dalam grup koordinasi agar ditunjuk konsultan luar untuk menyatukan format seluruh instansi.',
        tkpScore: 4,
      },
    ],
    explanation:
      'Jejaring kerja tingkat tinggi (poin 5) tidak ikut berdebat menyalahkan, melainkan mengambil inisiatif jembatan teknis konkret agar seluruh mitra lintas instansi bisa langsung bergerak maju.',
    tutorTrick:
      'Jejaring kerja macet karena ego sektoral? Jangan ikut bertahan atau pasif menunggu—buat inisiatif jembatan solusi konkret dan ajak koordinasi langsung!',
  },
  {
    id: 'tkp-55',
    subtest: 'TKP',
    topic: 'Jejaring Kerja',
    tutorStyle: 'Viracun',
    regimeTag: 'ALL',
    prompt:
      'Seorang rekan kerja baru hasil mutasi dari unit lain tampak canggung, jarang berbicara dalam rapat, dan lambat menyelesaikan format laporan karena belum terbiasa dengan alur kerja cepat di tim Anda. Sebagian rekan mulai enggan satu kelompok dengannya. Sikap Anda adalah...',
    options: [
      {
        letter: 'A',
        text: 'Membiarkannya beradaptasi secara alami karena semua pegawai baru memang harus melewati masa penyesuaian sendiri.',
        tkpScore: 2,
      },
      {
        letter: 'B',
        text: 'Mengambil alih seluruh tugas beratnya sementara waktu supaya target tim tidak terganggu.',
        tkpScore: 3,
      },
      {
        letter: 'C',
        text: 'Menghindari berpasangan dengannya saat pembagian tugas agar nilai kinerja pribadi Anda tetap aman.',
        tkpScore: 1,
      },
      {
        letter: 'D',
        text: 'Mengajaknya berdiskusi santai, membagikan panduan ringkas alur kerja tim, serta melibatkan dia secara bertahap pada tugas kolaboratif agar kepercayaan dirinya tumbuh.',
        tkpScore: 5,
      },
      {
        letter: 'E',
        text: 'Melaporkan kepada ketua tim agar pegawai mutasi tersebut dikirim mengikuti diklat dasar terlebih dahulu.',
        tkpScore: 4,
      },
    ],
    explanation:
      'Mendampingi rekan baru lewat berbagi pengetahuan dan pelibatan bertahap memperkuat soliditas tim dan membina jejaring kerja yang suportif (D = poin 5).',
    tutorTrick:
      'Beda poin 3 (ambil alih semua tugas -> bikin rekan makin tidak mandiri) vs poin 5 (bimbing alur kerja + libatkan bertahap)!',
  },
  {
    id: 'tkp-56',
    subtest: 'TKP',
    topic: 'Jejaring Kerja',
    tutorStyle: 'BKN Resmi',
    regimeTag: '2026',
    prompt:
      'Mitra vendor penyedia aplikasi tiba-tiba memajukan jadwal uji coba sistem dua hari lebih awal tanpa kesepakatan awal dengan tim Anda, sehingga rekan-rekan teknis merasa tersinggung dan berniat memboikot rapat uji coba tersebut. Sebagai penghubung kemitraan, tindakan Anda adalah...',
    options: [
      {
        letter: 'A',
        text: 'Mendukung keputusan rekan-rekan untuk tidak hadir agar vendor sadar pentingnya menghormati birokrasi.',
        tkpScore: 1,
      },
      {
        letter: 'B',
        text: 'Memaksa seluruh anggota tim tetap hadir tanpa membahas ketidakteraturan jadwal pihak vendor.',
        tkpScore: 2,
      },
      {
        letter: 'C',
        text: 'Menyampaikan keberatan secara profesional kepada vendor untuk menyepakati ulang jadwal yang realistis, sekaligus menenangkan tim internal agar komunikasi kemitraan tetap produktif.',
        tkpScore: 5,
      },
      {
        letter: 'D',
        text: 'Menghadiri uji coba seorang diri saja agar mitra vendor tetap mendapat perwakilan dari instansi.',
        tkpScore: 4,
      },
      {
        letter: 'E',
        text: 'Mengirimkan surat teguran administratif secara resmi dan membatalkan uji coba bulan ini.',
        tkpScore: 3,
      },
    ],
    explanation:
      'Penghubung kemitraan yang unggul menjaga ketegasan tata kelola jadwal sekaligus meredam konflik emosional agar proyek bersama tetap terlaksana baik.',
    tutorTrick:
      'Konflik dengan mitra eksternal: jangan boikot (poin 1) dan jangan mengalah diam-diam (poin 2)—negosiasi ulang secara asertif + jaga hubungan harmonis!',
  },
  {
    id: 'tkp-57',
    subtest: 'TKP',
    topic: 'Jejaring Kerja',
    tutorStyle: 'Sang Tutor',
    regimeTag: 'ALL',
    prompt:
      'Dua pegawai senior dalam panitia penyusunan kajian strategis berselisih paham mengenai metode analisis data hingga enggan saling menyapa dan menghentikan diskusi selama tiga hari, padahal tenggat laporan tinggal sepekan. Anda berada dalam tim tersebut sebagai analis muda. Langkah paling konstruktif adalah...',
    options: [
      {
        letter: 'A',
        text: 'Memilih berpihak pada salah satu senior yang metodenya paling mendekati selera pimpinan.',
        tkpScore: 2,
      },
      {
        letter: 'B',
        text: 'Menjembatani keduanya dengan menyusun tabel perbandingan kelebihan masing-masing metode berbasis tujuan kajian, lalu mengajak diskusi singkat fokus pada solusi teknis.',
        tkpScore: 5,
      },
      {
        letter: 'C',
        text: 'Tetap bekerja diam-diam mengerjakan bagian pribadi agar tidak terseret konflik para senior.',
        tkpScore: 1,
      },
      {
        letter: 'D',
        text: 'Meminta ketua panitia membubarkan rapat dan mengambil alih keputusan sepihak.',
        tkpScore: 3,
      },
      {
        letter: 'E',
        text: 'Mengingatkan keduanya secara personal bahwa tenggat waktu sudah sangat dekat sehingga perbedaan pendapat sebaiknya ditunda.',
        tkpScore: 4,
      },
    ],
    explanation:
      'Mengubah konflik personal menjadi perbandingan objektif berbasis data membuat kedua senior merasa dihargai pendapatnya sekaligus membuka kebuntuan tim.',
    tutorTrick:
      'Mediasi konflik antar-rekan: pakai data objektif ("tabel perbandingan kelebihan kedua metode"), jangan memihak dan jangan pasif!',
  },
  {
    id: 'tkp-58',
    subtest: 'TKP',
    topic: 'Jejaring Kerja',
    tutorStyle: 'Alfaiz',
    regimeTag: 'ALL',
    prompt:
      'Anda ditunjuk sebagai ketua gugus tugas inovasi pelayanan yang anggotanya sebagian besar lebih senior secara usia dan masa kerja. Pada rapat perdana, beberapa anggota tampak meragukan kapasitas Anda dan memotong paparan Anda dengan pengalaman masa lalu mereka. Sikap kepemimpinan jejaring yang tepat adalah...',
    options: [
      {
        letter: 'A',
        text: 'Menegaskan surat keputusan penunjukan agar para senior menyadari siapa pimpinan rapat secara struktural.',
        tkpScore: 2,
      },
      {
        letter: 'B',
        text: 'Meminta atasan mengganti anggota tim dengan pegawai muda yang lebih mudah diarahkan.',
        tkpScore: 1,
      },
      {
        letter: 'C',
        text: 'Mendengarkan pengalaman berharga mereka dengan penuh hormat, merangkum poin relevan untuk memperkuat target proyek, dan membagi peran sesuai keunggulan masing-masing secara transparan.',
        tkpScore: 5,
      },
      {
        letter: 'D',
        text: 'Mengikuti seluruh arahan para senior saja supaya suasana rapat tidak canggung.',
        tkpScore: 3,
      },
      {
        letter: 'E',
        text: 'Menahan diri hingga rapat selesai lalu mengirimkan pembagian tugas secara tertulis lewat pesan grup.',
        tkpScore: 4,
      },
    ],
    explanation:
      'Menghargai pengalaman senior sembari tetap mengarahkan tim secara terstruktur membangun otoritas kolaboratif tanpa benturan ego jabatan.',
    tutorTrick:
      'Memimpin tim yang lebih senior: kombinasi rendah hati + hormati pengalaman mereka + arahkan peran secara objektif!',
  },
  {
    id: 'tkp-59',
    subtest: 'TKP',
    topic: 'Jejaring Kerja',
    tutorStyle: 'Viracun',
    regimeTag: 'ALL',
    prompt:
      'Unit Anda membutuhkan data realisasi belanja semesteran dalam dua hari untuk laporan kementerian, namun staf bagian keuangan sedang sangat kewalahan menghadapi tutup buku dan tampak tertekan saat Anda meminta data tersebut. Langkah paling efektif agar data tetap diperoleh tanpa merusak hubungan kerja adalah...',
    options: [
      {
        letter: 'A',
        text: 'Mengirimkan surat nota dinas berhuruf tebal dengan tenggat waktu ketat agar mereka langsung memprioritaskannya.',
        tkpScore: 2,
      },
      {
        letter: 'B',
        text: 'Menggunakan angka perkiraan sendiri dulu daripada mengganggu bagian keuangan.',
        tkpScore: 1,
      },
      {
        letter: 'C',
        text: 'Mengerti beban kerja mereka dengan berkomunikasi secara empatik, menanyakan bagian data mentah mana yang bisa Anda bantu olah atau pilah bersama supaya mempercepat pekerjaan mereka.',
        tkpScore: 5,
      },
      {
        letter: 'D',
        text: 'Menunggu dengan sabar hingga bagian keuangan selesai tutup buku meskipun laporan unit Anda berisiko terlambat.',
        tkpScore: 3,
      },
      {
        letter: 'E',
        text: 'Menemui kepala bagian keuangan agar memerintahkan stafnya lembur menyelesaikan permintaan unit Anda.',
        tkpScore: 4,
      },
    ],
    explanation:
      'Empati kolaboratif lintas unit ("apa yang bisa saya bantu pilah/olah bersama") mempercepat penyelesaian target bersama tanpa menambah gesekan.',
    tutorTrick:
      'Saat unit mitra sibuk berat, tawarkan bantuan konkret ("kasih data mentahnya biar kami bantu rapikan")—itu inti poin 5 jejaring kerja!',
  },
  {
    id: 'tkp-60',
    subtest: 'TKP',
    topic: 'Jejaring Kerja',
    tutorStyle: 'BKN Resmi',
    regimeTag: '2026',
    prompt:
      'Sebuah universitas negeri dan komunitas pemerhati transportasi mengajak dinas Anda berkolaborasi menyusun kajian bebas biaya mengenai kemacetan kawasan pasar. Sebagian rekan satu divisi menolak karena khawatir rapat tambahan akan menyita waktu kerja rutin. Pendapat dan tindakan Anda adalah...',
    options: [
      {
        letter: 'A',
        text: 'Menolak ajakan eksternal karena pemerintah tidak perlu bergantung pada kajian pihak kampus maupun komunitas.',
        tkpScore: 1,
      },
      {
        letter: 'B',
        text: 'Menyarankan pihak universitas mengirimkan dokumen kajiannya saja nanti jika sudah jadi tanpa perlu melibatkan pegawai dinas.',
        tkpScore: 3,
      },
      {
        letter: 'C',
        text: 'Menyetujui kekhawatiran rekan lalu menyepakati penundaan kerja sama hingga tahun anggaran berikutnya.',
        tkpScore: 2,
      },
      {
        letter: 'D',
        text: 'Menyambut peluang kolaborasi pentahelix tersebut dan mengusulkan pengaturan jadwal rapat terstruktur serta pembagian tugas ringan agar pekerjaan rutin tetap terjaga.',
        tkpScore: 5,
      },
      {
        letter: 'E',
        text: 'Mengikuti kerja sama tersebut secara diam-diam di luar jam dinas tanpa perlu membahasnya dengan tim.',
        tkpScore: 4,
      },
    ],
    explanation:
      'ASN modern mendorong kolaborasi multipihak (akademisi, komunitas, pemerintah) dengan manajemen waktu terukur sehingga sinergi berjalan tanpa mengorbankan tugas pokok.',
    tutorTrick:
      'Prinsip kolaborasi pentahelix di TKP: sambut sinergi eksternal + atur pembagian kerja & jadwal rapi!',
  },

  // SOSIAL BUDAYA HOTS (+7 -> total 14)
  {
    id: 'tkp-61',
    subtest: 'TKP',
    topic: 'Sosial Budaya',
    tutorStyle: 'Alfaiz',
    regimeTag: 'ALL',
    prompt:
      'Anda baru ditempatkan di kantor kecamatan wilayah baru yang warga dan mayoritas pegawainya memakai intonasi bicara cukup keras sebagai kebiasaan budaya setempat, sehingga pada hari-hari awal Anda merasa tersinggung dan mengira sedang dimarahi. Sikap adaptasi sosial budaya yang paling tepat adalah...',
    options: [
      {
        letter: 'A',
        text: 'Meminta kepala kantor memindahkan Anda ke daerah yang gaya komunikasinya lebih halus dan sesuai asal Anda.',
        tkpScore: 1,
      },
      {
        letter: 'B',
        text: 'Menegur warga dan rekan lokal agar mengubah intonasi bicaranya menjadi pelan saat berbicara dengan Anda.',
        tkpScore: 2,
      },
      {
        letter: 'C',
        text: 'Menahan diri dan membatasi pergaulan dengan warga sekitar kantor agar tidak sering merasa sakit hati.',
        tkpScore: 3,
      },
      {
        letter: 'D',
        text: 'Memahami bahwa intonasi tersebut merupakan ekspresi budaya setempat tanpa niat buruk, sambil mulai mempelajari kosakata sapaan lokal untuk membangun kedekatan hangat.',
        tkpScore: 5,
      },
      {
        letter: 'E',
        text: 'Tetap bersikap profesional dan hanya berkomunikasi dengan warga menggunakan formulir tertulis.',
        tkpScore: 4,
      },
    ],
    explanation:
      'Kecerdasan budaya (cultural intelligence) tampak dari kemampuan memahami konteks norma komunikasi lokal tanpa prasangka serta beradaptasi aktif membangun keakraban.',
    tutorTrick:
      'Jangan menilai nada suara budaya lain memakai standar daerah sendiri—pahami konteksnya dan pelajari sapaan lokal!',
  },
  {
    id: 'tkp-62',
    subtest: 'TKP',
    topic: 'Sosial Budaya',
    tutorStyle: 'Viracun',
    regimeTag: 'ALL',
    prompt:
      'Jadwal sosialisasi program sertifikasi tanah gratis dari kantor Anda ternyata berbenturan dengan hari pelaksanaan upacara adat panen tahunan yang sangat sakral bagi masyarakat desa setempat. Apabila tetap dipaksakan, warga dipastikan tidak akan hadir. Keputusan terbaik Anda adalah...',
    options: [
      {
        letter: 'A',
        text: 'Tetap menjalankan sosialisasi sesuai jadwal undangan resmi karena program negara harus didahulukan di atas acara adat.',
        tkpScore: 1,
      },
      {
        letter: 'B',
        text: 'Membatalkan sosialisasi di desa tersebut dan mengalihkan kuota seluruhnya ke desa tetangga.',
        tkpScore: 2,
      },
      {
        letter: 'C',
        text: 'Menghormati upacara adat tersebut dengan berkoordinasi bersama tokoh adat dan kepala desa untuk menjadwal ulang sosialisasi di hari terdekat saat warga siap berkumpul.',
        tkpScore: 5,
      },
      {
        letter: 'D',
        text: 'Menitipkan brosur program kepada perangkat desa saja tanpa perlu menjadwalkan tatap muka ulang.',
        tkpScore: 3,
      },
      {
        letter: 'E',
        text: 'Menyelenggarakan sosialisasi di balai desa meski hanya dihadiri segelintir perangkat desa agar dokumentasi kegiatan tetap ada.',
        tkpScore: 4,
      },
    ],
    explanation:
      'Menghormati ritme tradisi masyarakat melalui dialog dengan tokoh setempat membuat program pemerintah diterima hangat sekaligus mencapai sasaran peserta secara efektif.',
    tutorTrick:
      'Benturan jadwal program vs tradisi adat sakral: hormati adat + dialog tokoh desa + jadwalkan ulang agar program sukses!',
  },
  {
    id: 'tkp-63',
    subtest: 'TKP',
    topic: 'Sosial Budaya',
    tutorStyle: 'BKN Resmi',
    regimeTag: '2026',
    prompt:
      'Di lingkungan kantor yang multikultural, Anda mengamati kebiasaan makan siang dan kegiatan santai mulai terpecah ke dalam kelompok-kelompok berdasarkan kesamaan suku atau almamater kuliah, sehingga pegawai dari daerah lain terlihat canggung dan terisolasi. Peran Anda untuk menjaga kohesi sosial adalah...',
    options: [
      {
        letter: 'A',
        text: 'Tetap bergabung di kelompok asal daerah sendiri karena obrolan terasa lebih akrab dan nyaman.',
        tkpScore: 2,
      },
      {
        letter: 'B',
        text: 'Menginisiasi kegiatan kebersamaan lintas divisi secara santai dan aktif mengajak pegawai yang tampak tersisih untuk berbaur bersama.',
        tkpScore: 5,
      },
      {
        letter: 'C',
        text: 'Melarang pegawai berbicara menggunakan bahasa daerah di jam istirahat melalui surat edaran resmi.',
        tkpScore: 1,
      },
      {
        letter: 'D',
        text: 'Menegur kelompok yang eksklusif tersebut dalam rapat kerja resmi agar menghentikan kebiasaan berkumpul.',
        tkpScore: 3,
      },
      {
        letter: 'E',
        text: 'Menyapa pegawai pendatang tersebut sekadarnya ketika berpapasan di koridor kantor.',
        tkpScore: 4,
      },
    ],
    explanation:
      'Menjadi perekat dan pemersatu bangsa dimulai dari ruang kerja dengan merangkul keberagaman secara organik melalui kegiatan bersama yang inklusif.',
    tutorTrick:
      'ASN sebagai perekat pemersatu bangsa: cairkan sekat primordial dengan inisiatif interaksi lintas kelompok yang hangat!',
  },
  {
    id: 'tkp-64',
    subtest: 'TKP',
    topic: 'Sosial Budaya',
    tutorStyle: 'Sang Tutor',
    regimeTag: 'ALL',
    prompt:
      'Masyarakat di sebuah dusun sempat menolak rencana pembangunan instalasi air bersih di lereng bukit karena lokasi titik bor awal dianggap area keramat oleh tetua adat setempat, padahal akses air bersih sangat mendesak. Pendekatan sosial budaya yang paling bijak adalah...',
    options: [
      {
        letter: 'A',
        text: 'Mengerahkan petugas ketertiban agar proyek tetap berjalan demi kepentingan kesehatan umum.',
        tkpScore: 1,
      },
      {
        letter: 'B',
        text: 'Menggandeng tetua adat dan warga dalam musyawarah terbuka untuk memahami batasan area adat sekaligus meninjau alternatif titik pengeboran lain yang secara teknis tetap layak.',
        tkpScore: 5,
      },
      {
        letter: 'C',
        text: 'Menarik seluruh anggaran proyek dan membiarkan warga tetap kesulitan air bersih sebagai konsekuensi penolakan.',
        tkpScore: 2,
      },
      {
        letter: 'D',
        text: 'Membujuk diam-diam beberapa pemuda desa untuk menyetujui titik awal tanpa sepengetahuan tetua adat.',
        tkpScore: 3,
      },
      {
        letter: 'E',
        text: 'Mengirimkan surat penjelasan teknis geologi kepada tetua adat agar mereka memahami pentingnya titik bor awal.',
        tkpScore: 4,
      },
    ],
    explanation:
      'Musyawarah inklusif yang menghargai kearifan lokal sambil mencari solusi teknis alternatif mencerminkan kebijaksanaan sosial budaya sekaligus menuntaskan layanan infrastruktur dasar.',
    tutorTrick:
      'Hindari pemaksaan proyek maupun pembatalan sepihak—kombinasikan musyawarah tokoh adat + alternatif teknis!',
  },
  {
    id: 'tkp-65',
    subtest: 'TKP',
    topic: 'Sosial Budaya',
    tutorStyle: 'Alfaiz',
    regimeTag: '2026',
    prompt:
      'Rekan kerja satu loket yang berbeda agama sedang mengajukan izin untuk merayakan hari besar keagamaannya pada hari kerja yang diprediksi padat pengunjung, dan atasan menanyakan kesediaan Anda menggantikan sementara tugas mendesak milik rekan tersebut. Sikap Anda adalah...',
    options: [
      {
        letter: 'A',
        text: 'Menolak karena hak libur hari besar tidak boleh membebani pekerjaan rekan yang berbeda keyakinan.',
        tkpScore: 1,
      },
      {
        letter: 'B',
        text: 'Menerima tugas penggantian sementara dengan tulus sebagai bentuk toleransi beragama dan solidaritas kerja tim, serta berkoordinasi menata prioritas layanan hari itu.',
        tkpScore: 5,
      },
      {
        letter: 'C',
        text: 'Bersedia membantu hanya jika dijanjikan kompensasi lembur atau imbalan tambahan dari rekan tersebut.',
        tkpScore: 2,
      },
      {
        letter: 'D',
        text: 'Menerima tugas dengan berat hati sambil berharap pimpinan membagi bebannya kepada pegawai lain saja.',
        tkpScore: 3,
      },
      {
        letter: 'E',
        text: 'Bersedia membantu khusus untuk pekerjaan administrasi belakang layar saja tanpa mau menangani loketnya.',
        tkpScore: 4,
      },
    ],
    explanation:
      'Toleransi aktif di tempat kerja berarti mendukung rekan menjalankan ibadah hari besarnya dengan ikhlas saling mem-backup tugas agar pelayanan masyarakat tetap optimal.',
    tutorTrick:
      'Toleransi sejati + kerja sama tim = ikhlas membantu menopang tugas rekan saat hari besar agamanya tanpa pamrih!',
  },
  {
    id: 'tkp-66',
    subtest: 'TKP',
    topic: 'Sosial Budaya',
    tutorStyle: 'Viracun',
    regimeTag: 'ALL',
    prompt:
      'Di ruang tunggu kantor, seorang pegawai magang tertawa kecil menirukan logat bicara seorang warga dari daerah luar pulau setelah warga tersebut beranjak pergi. Beberapa pengunjung lain sempat menoleh mendengar candaan tersebut. Sikap Anda yang melihat langsung kejadian itu adalah...',
    options: [
      {
        letter: 'A',
        text: 'Ikut tersenyum tipis agar tidak dianggap terlalu kaku dalam pergaulan kantor.',
        tkpScore: 1,
      },
      {
        letter: 'B',
        text: 'Menegurnya secara terbuka di depan pengunjung dengan suara tinggi agar memberi efek jera.',
        tkpScore: 2,
      },
      {
        letter: 'C',
        text: 'Mengingatkan pegawai magang tersebut secara personal di tempat tenang agar menghormati keberagaman logat dan budaya setiap warga, serta memastikan hal serupa tidak terulang.',
        tkpScore: 5,
      },
      {
        letter: 'D',
        text: 'Mengabaikannya karena pegawai magang hanya bercanda dan warga bersangkutan sudah telanjur keluar ruangan.',
        tkpScore: 3,
      },
      {
        letter: 'E',
        text: 'Langsung mengusulkan pemutusan program magangnya kepada bagian kepegawaian tanpa memberi pembinaan terlebih dahulu.',
        tkpScore: 4,
      },
    ],
    explanation:
      'Pembinaan etika anti-diskriminasi dilakukan secara persuasif, menjaga martabat orang yang diingatkan (tidak mempermalukan di depan publik), dan menanamkan empati multikultural.',
    tutorTrick:
      'Menegur kekeliruan etika rekan/anak magang: panggil secara empat mata/tenang (poin 5), bukan dipermalukan di ruang tunggu atau dibiarkan!',
  },
  {
    id: 'tkp-67',
    subtest: 'TKP',
    topic: 'Sosial Budaya',
    tutorStyle: 'BKN Resmi',
    regimeTag: 'ALL',
    prompt:
      'Anda baru saja pindah menempati rumah dinas di lingkungan rukun tetangga (RT) yang warga aslinya memiliki tradisi ronda dan kerja bakti rutin pada Minggu pagi. Karena jadwal kerja Anda sering padat, beberapa tetangga mulai menganggap pegawai dinas cenderung tertutup dan enggan membaur. Sikap Anda adalah...',
    options: [
      {
        letter: 'A',
        text: 'Mengirimkan uang iuran rutin lewat pesan singkat setiap bulan tanpa perlu hadir di kegiatan warga.',
        tkpScore: 3,
      },
      {
        letter: 'B',
        text: 'Menjelaskan bahwa status ASN memiliki kesibukan tinggi sehingga warga seharusnya memaklumi ketidakhadiran Anda.',
        tkpScore: 1,
      },
      {
        letter: 'C',
        text: 'Meluangkan waktu mengikuti kerja bakti dan memperkenalkan diri secara ramah kepada pengurus RT serta tetangga, serta berterus terang dengan sopan apabila suatu waktu berhalangan karena tugas.',
        tkpScore: 5,
      },
      {
        letter: 'D',
        text: 'Hanya menyapa tetangga sebelah kiri dan kanan rumah agar tidak terlalu banyak kegiatan sosial.',
        tkpScore: 2,
      },
      {
        letter: 'E',
        text: 'Hadir sesekali saja saat ada acara besar seperti peringatan hari kemerdekaan agar tidak dianggap menutup diri.',
        tkpScore: 4,
      },
    ],
    explanation:
      'Partisipasi aktif dalam kehidupan bermasyarakat sekaligus komunikasi terbuka bila berhalangan bertugas mencerminkan kerendahan hati sosial ASN di tengah warga.',
    tutorTrick:
      'ASN di lingkungan tempat tinggal: hadir & membaur nyata dalam kerja bakti warga, jangan hanya diwakili transfer uang!',
  },

  // TIK HOTS (+8 -> total 16)
  {
    id: 'tkp-68',
    subtest: 'TKP',
    topic: 'TIK',
    tutorStyle: 'Alfaiz',
    regimeTag: '2026',
    prompt:
      'Sebuah tim kerja kewalahan merangkum ratusan berkas pengaduan masyarakat yang berisi nama lengkap, NIK, alamat rumah, dan riwayat keluhan kesehatan warga. Seorang rekan mengusulkan mengunggah seluruh dokumen tersebut ke situs aplikasi AI gratis pihak ketiga yang tidak terikat kontrak kerahasiaan instansi agar cepat dirangkum. Sikap Anda yang melek TIK dan UU Perlindungan Data Pribadi adalah...',
    options: [
      {
        letter: 'A',
        text: 'Setuju langsung mengunggah seluruh berkas karena efisiensi waktu jauh lebih penting daripada kekhawatiran teknis.',
        tkpScore: 1,
      },
      {
        letter: 'B',
        text: 'Melarang penggunaan alat digital sama sekali dan menyuruh tim membaca seluruh berkas secara manual satu per satu.',
        tkpScore: 2,
      },
      {
        letter: 'C',
        text: 'Mengingatkan tim untuk TIDAK mengunggah data pribadi mentah warga ke layanan AI publik, lalu mengusulkan penggunaan alat bantu pengolah data internal atau menyamarkan/menghapus seluruh identitas pribadi (anonimisasi) terlebih dahulu apabila memakai sistem resmi yang disetujui instansi.',
        tkpScore: 5,
      },
      {
        letter: 'D',
        text: 'Mengizinkan pengunggahan berkas ke AI publik asalkan memakai akun email pribadi agar tidak terlacak memakai akun dinas.',
        tkpScore: 3,
      },
      {
        letter: 'E',
        text: 'Meminta izin tertulis kepada pimpinan tanpa perlu memikirkan aspek anonimisasi data warga.',
        tkpScore: 4,
      },
    ],
    explanation:
      'Kisi-kisi TKP TIK 2026 menekankan etika penggunaan AI dan perlindungan data pribadi (UU PDP). Data sensitif warga haram diunggah ke AI publik pihak ketiga; solusi profesionalnya memakai infrastruktur internal aman atau anonimisasi ketat.',
    tutorTrick:
      'Kata kunci TIK 2026 (AI + Data Pribadi): JANGAN unggah NIK/data warga ke AI gratis publik; gunakan sistem internal resmi atau anonimisasi data!',
  },
  {
    id: 'tkp-69',
    subtest: 'TKP',
    topic: 'TIK',
    tutorStyle: 'Viracun',
    regimeTag: '2026',
    prompt:
      'Di tengah jam pelayanan pagi, muncul notifikasi pembaruan keamanan kritis (critical security patch) pada komputer pelayanan dan pengingat dari unit keamanan siber agar segera dipasang sebelum akhir hari guna menutup celah ransomware. Langkah paling bijak yang Anda lakukan adalah...',
    options: [
      {
        letter: 'A',
        text: 'Langsung menekan tombol restart untuk memperbarui di detik itu juga meski antrean loket sedang penuh.',
        tkpScore: 2,
      },
      {
        letter: 'B',
        text: 'Menonaktifkan fitur pembaruan otomatis selamanya supaya komputer tidak pernah mengganggu jam pelayanan.',
        tkpScore: 1,
      },
      {
        letter: 'C',
        text: 'Mengabaikan notifikasi tersebut selama beberapa minggu sampai komputer terasa melambat.',
        tkpScore: 3,
      },
      {
        letter: 'D',
        text: 'Menyelesaikan antrean warga saat itu tanpa gangguan, lalu menjadwalkan pemasangan patch secara bergiliran saat jam istirahat/usai layanan sesuai panduan tim keamanan siber.',
        tkpScore: 5,
      },
      {
        letter: 'E',
        text: 'Menunggu hingga petugas TI datang langsung ke meja untuk memasangnya minggu depan.',
        tkpScore: 4,
      },
    ],
    explanation:
      'Kesadaran keamanan siber perlu diimbangi manajemen kelangsungan layanan (service continuity): patch kritis wajib dipasang hari itu juga, dijadwalkan rapi saat jeda istirahat atau bergiliran.',
    tutorTrick:
      'Security patch wajib dijalankan cepat tanpa mematikan loket secara mendadak—atur jadwal jeda istirahat/bergilir hari itu juga!',
  },
  {
    id: 'tkp-70',
    subtest: 'TKP',
    topic: 'TIK',
    tutorStyle: 'BKN Resmi',
    regimeTag: '2026',
    prompt:
      'Agar praktis saat pergantian shift layanan, beberapa staf di bagian Anda memakai satu username dan password akun administrator bersama untuk menyetujui transaksi permohonan di sistem aplikasi kantor. Sebagai pegawai baru yang memahami tata kelola keamanan TI, tindakan Anda adalah...',
    options: [
      {
        letter: 'A',
        text: 'Ikut memakai akun bersama tersebut demi mempercepat adaptasi dan menjaga kekompakan tim.',
        tkpScore: 1,
      },
      {
        letter: 'B',
        text: 'Menolak login ke aplikasi sama sekali sehingga pekerjaan persetujuan menumpuk di meja rekan lain.',
        tkpScore: 2,
      },
      {
        letter: 'C',
        text: 'Menjelaskan risiko audit dan jejak rekam (audit trail) bila terjadi kesalahan akses, lalu meminta pembuatan akun pribadi berbasis peran (RBAC) kepada administrator sistem untuk masing-masing petugas.',
        tkpScore: 5,
      },
      {
        letter: 'D',
        text: 'Mengubah sendiri password akun bersama tersebut secara sepihak agar tidak semua orang bisa memakainya.',
        tkpScore: 3,
      },
      {
        letter: 'E',
        text: 'Menggunakan akun bersama tersebut hanya untuk mengecek data tanpa menekan tombol persetujuan apa pun.',
        tkpScore: 4,
      },
    ],
    explanation:
      'Akun bersama (shared credential) menghilangkan akuntabilitas jejak audit (audit trail) apabila terjadi kebocoran atau kesalahan data. Setiap petugas wajib memiliki kredensial pribadi dengan hak akses terukur.',
    tutorTrick:
      'Prinsip dasar keamanan TI pemerintahan: satu pengguna = satu akun pribadi demi audit trail, haram berbagi password!',
  },
  {
    id: 'tkp-71',
    subtest: 'TKP',
    topic: 'TIK',
    tutorStyle: 'Sang Tutor',
    regimeTag: '2026',
    prompt:
      'Saat mencari referensi laporan daerah di mesin pencari internet, Anda tidak sengaja menemukan tautan dasbor internal instansi lain yang menampilkan daftar nomor telepon dan alamat warga tanpa halaman login. Tindakan yang paling bertanggung jawab secara etika digital adalah...',
    options: [
      {
        letter: 'A',
        text: 'Mengunduh data tersebut untuk dijadikan bahan penelitian pribadi atau perbandingan wilayah.',
        tkpScore: 1,
      },
      {
        letter: 'B',
        text: 'Mengunggah tangkapan layar kebocoran tersebut ke media sosial agar instansi tersebut cepat malu dan memperbaikinya.',
        tkpScore: 2,
      },
      {
        letter: 'C',
        text: 'Menutup halaman tanpa menyebarkan isinya, mencatat tautan masalah, lalu melaporkannya melalui jalur resmi tim CSIRT/keamanan siber instansi terkait secara tertutup agar segera diamankan.',
        tkpScore: 5,
      },
      {
        letter: 'D',
        text: 'Mengabaikan dan langsung menutup tab peramban karena itu bukan sistem milik instansi Anda.',
        tkpScore: 3,
      },
      {
        letter: 'E',
        text: 'Membagikan tautan tersebut di grup diskusi komunitas TI supaya banyak orang ikut mengujinya.',
        tkpScore: 4,
      },
    ],
    explanation:
      'Etika keamanan siber (responsible disclosure): jangan mengunduh apalagi memviralkan celah data pribadi warga; segera laporkan secara tertutup lewat kanal CSIRT/pengelola sistem agar segera ditutup.',
    tutorTrick:
      'Menemukan kebocoran data terbuka? Responsible disclosure: JANGAN sebarkan di sosmed, laporkan tertutup ke CSIRT/admin resmi!',
  },
  {
    id: 'tkp-72',
    subtest: 'TKP',
    topic: 'TIK',
    tutorStyle: 'Alfaiz',
    regimeTag: '2026',
    prompt:
      'Instansi Anda mulai menerapkan Tanda Tangan Elektronik (TTE) tersertifikasi untuk surat dinas guna memangkas waktu tunggu dari 3 hari menjadi hitungan menit. Namun, dua pejabat senior menolak beralih karena merasa surat tanpa tanda tangan tinta basah dan stempel fisik "kurang sah secara psikologis". Peran Anda sebagai tim penggerak transformasi digital adalah...',
    options: [
      {
        letter: 'A',
        text: 'Mengeluhkan sikap kolot pejabat senior di grup pegawai muda agar segera diganti pejabat baru.',
        tkpScore: 1,
      },
      {
        letter: 'B',
        text: 'Membatalkan penerapan TTE dan kembali memakai surat kertas basah demi menghormati senioritas.',
        tkpScore: 2,
      },
      {
        letter: 'C',
        text: 'Menunjukkan dasar hukum keabsahan TTE (UU ITE) secara santun, mendampingi langsung praktik penandatanganan digital langkah demi langkah, dan mendemonstrasikan cara verifikasi keasliannya lewat kode QR.',
        tkpScore: 5,
      },
      {
        letter: 'D',
        text: 'Tetap mengirim surat PDF lewat sistem tanpa menjelaskan cara memverifikasinya kepada pejabat senior.',
        tkpScore: 3,
      },
      {
        letter: 'E',
        text: 'Meminta atasan tertinggi menerbitkan surat ancaman sanksi bagi pejabat yang belum memakai TTE minggu depan.',
        tkpScore: 4,
      },
    ],
    explanation:
      'Adopsi teknologi di birokrasi sering terhambat faktor kepercayaan (trust) dan literasi. Pendekatan edukatif yang sabar, disertai bukti dasar hukum dan demonstrasi langsung, efektif melancarkan transformasi digital.',
    tutorTrick:
      'Resistensi senior terhadap TTE/digitalisasi: jangan paksa atau pasrah kembali ke kertas—edukasi dasar hukum + dampingi praktik langsung!',
  },
  {
    id: 'tkp-73',
    subtest: 'TKP',
    topic: 'TIK',
    tutorStyle: 'Viracun',
    regimeTag: '2026',
    prompt:
      'Ketika sedang dinas luar kota dan menunggu jadwal penerbangan di bandara, Anda diminta atasan segera mengirim ulang dokumen evaluasi anggaran internal yang tersimpan di laptop dinas. Di tempat tersebut hanya tersedia jaringan Wi-Fi publik gratis tanpa kata sandi. Tindakan paling aman secara TIK adalah...',
    options: [
      {
        letter: 'A',
        text: 'Langsung terhubung ke Wi-Fi publik gratis bandara dan mengirim dokumen melalui aplikasi chat pribadi secepatnya.',
        tkpScore: 1,
      },
      {
        letter: 'B',
        text: 'Menunda pengiriman hingga tiba di kantor besok meskipun jadwal rapat pimpinan terlewat.',
        tkpScore: 2,
      },
      {
        letter: 'C',
        text: 'Menggunakan tethering internet seluler pribadi (atau hotspot resmi) yang terenkripsi serta mengaktifkan VPN resmi instansi sebelum mengirim dokumen melalui kanal dinas terenkripsi.',
        tkpScore: 5,
      },
      {
        letter: 'D',
        text: 'Menggunakan Wi-Fi publik bandara dengan mode penyamaran (Incognito) di peramban agar tidak terlacak.',
        tkpScore: 3,
      },
      {
        letter: 'E',
        text: 'Menggunakan Wi-Fi publik bandara tetapi berkasnya dipecah menjadi beberapa bagian terpisah.',
        tkpScore: 4,
      },
    ],
    explanation:
      'Mode penyamaran (Incognito) TIDAK mengenkripsi lalu lintas jaringan di Wi-Fi publik terbuka terhadap serangan penyadapan (MITM). Solusi aman adalah memakai tethering pribadi + VPN resmi instansi.',
    tutorTrick:
      'Jebakan klasik TIK: Mode Incognito hanya menyembunyikan riwayat lokal, TIDAK mengamankan Wi-Fi publik! Pakai hotspot pribadi + VPN resmi.',
  },
  {
    id: 'tkp-74',
    subtest: 'TKP',
    topic: 'TIK',
    tutorStyle: 'BKN Resmi',
    regimeTag: 'ALL',
    prompt:
      'Seorang pemohon meminta Anda mencolokkan flashdisk pribadinya ke komputer utama operator pelayanan dengan alasan tidak memiliki kuota internet untuk mengirim berkas melalui email atau portal unggahan resmi. Sikap Anda yang mengutamakan keamanan sistem layanan adalah...',
    options: [
      {
        letter: 'A',
        text: 'Langsung mencolokkan flashdisk tersebut ke komputer operator demi pelayanan cepat dan ramah.',
        tkpScore: 1,
      },
      {
        letter: 'B',
        text: 'Menolak keras dan menyuruh pemohon mencari warung internet sendiri di luar gedung.',
        tkpScore: 2,
      },
      {
        letter: 'C',
        text: 'Menjelaskan dengan sopan larangan penggunaan media eksternal asing di komputer operasional demi mencegah malware, lalu memfasilitasi pemindaian di perangkat karantina/Wi-Fi tamu resmi atau membantu pemindaian langsung dokumen fisik memakai scanner kantor.',
        tkpScore: 5,
      },
      {
        letter: 'D',
        text: 'Mencolokkan flashdisk ke komputer operator sebentar asal langsung mencabutnya setelah file disalin.',
        tkpScore: 3,
      },
      {
        letter: 'E',
        text: 'Menyarankan pemohon menitipkan flashdisk ke komputer staf keamanan terlebih dahulu sebelum masuk loket.',
        tkpScore: 4,
      },
    ],
    explanation:
      'Media USB asing adalah jalur utama penyebaran ransomware/malware di loket pelayanan. Solusi aman sekaligus solutif adalah memakai scanner fisik kantor atau jalur unggahan resmi via jaringan tamu terpisah.',
    tutorTrick:
      'USB asing ke komputer server/operator = terlarang! Tolak dengan ramah + tawarkan alternatif aman (scan dokumen fisik langsung / fasilitas unggah resmi).',
  },
  {
    id: 'tkp-75',
    subtest: 'TKP',
    topic: 'TIK',
    tutorStyle: 'Alfaiz',
    regimeTag: '2026',
    prompt:
      'Anda membuat skrip otomasi pengolah data sederhana di komputer kantor yang berhasil memangkas waktu rekap laporan harian tim dari 4 jam menjadi hanya 10 menit. Namun, beberapa rekan malah cemas dan khawatir keterampilan otomasi ini akan membuat pimpinan menilai posisi mereka tidak lagi dibutuhkan. Langkah terbaik Anda adalah...',
    options: [
      {
        letter: 'A',
        text: 'Menghapus alat otomasi tersebut dan kembali mengerjakan rekap secara manual demi menjaga perasaan tim.',
        tkpScore: 1,
      },
      {
        letter: 'B',
        text: 'Menggunakan alat otomasi itu diam-diam untuk pekerjaan pribadi saja agar nilai kinerja Anda terlihat paling menonjol.',
        tkpScore: 2,
      },
      {
        letter: 'C',
        text: 'Melaporkan rekan-rekan yang menolak otomasi sebagai pegawai yang antikemajuan teknologi.',
        tkpScore: 3,
      },
      {
        letter: 'D',
        text: 'Membagikan dan melatih rekan tim cara memakai alat otomasi tersebut agar mereka terbebas dari pekerjaan repetitif dan dapat mengalihkan waktu ke tugas analisis strategis bernilai tambah.',
        tkpScore: 5,
      },
      {
        letter: 'E',
        text: 'Menyimpan dokumentasi alat tersebut di folder bersama tanpa perlu mengajak rekan memakainya secara aktif.',
        tkpScore: 4,
      },
    ],
    explanation:
      'Inovasi TIK yang sejati memberdayakan seluruh tim (knowledge sharing), menghilangkan kerja rutin yang melelahkan agar rekan bisa berfokus pada kualitas analisis dan pelayanan.',
    tutorTrick:
      'Punya inovasi TIK pribadi? Bagikan + latih tim (D = 5), bukan disimpan sendiri (poin 2) dan bukan ditinggalkan (poin 1)!',
  },

  // PROFESIONALISME HOTS (+8 -> total 16)
  {
    id: 'tkp-76',
    subtest: 'TKP',
    topic: 'Profesionalisme',
    tutorStyle: 'Alfaiz',
    regimeTag: 'ALL',
    prompt:
      'Saat Anda sedang merampungkan laporan kinerja bulanan yang tenggatnya jatuh pukul 16.00 sore ini, pimpinan memanggil dan menugaskan Anda menyiapkan bahan paparan mendadak untuk rapat lintas kementerian pukul 14.00. Sikap kerja profesional Anda adalah...',
    options: [
      {
        letter: 'A',
        text: 'Menolak tugas paparan mendadak dengan alasan sedang fokus mengejar laporan bulanan.',
        tkpScore: 2,
      },
      {
        letter: 'B',
        text: 'Meninggalkan laporan bulanan begitu saja sehingga terlewat tenggat tanpa memberi tahu siapa pun.',
        tkpScore: 1,
      },
      {
        letter: 'C',
        text: 'Mengerjakan kedua tugas secara acak mana yang sempat selesai lebih dulu hingga sore.',
        tkpScore: 3,
      },
      {
        letter: 'D',
        text: 'Mencatat prioritas tenggat, segera berkoordinasi dengan pimpinan mengenai urutan penyelesaian atau pembagian bantuan tim pada data pendukung, lalu menuntaskan bahan paparan pukul 14.00 dan laporan bulanan sebelum pukul 16.00 secara terukur.',
        tkpScore: 5,
      },
      {
        letter: 'E',
        text: 'Meminta rekan lain mengerjakan penuh laporan bulanan Anda tanpa berkoordinasi dengan atasan terlebih dahulu.',
        tkpScore: 4,
      },
    ],
    explanation:
      'Profesionalisme menghadapi tabrakan tenggat adalah melakukan manajemen prioritas berbasis urgensi, mengomunikasikan kebutuhan dukungan secara jelas ke atasan, dan menuntaskan keduanya tanpa mengorbankan kualitas.',
    tutorTrick:
      'Dua tugas penting bersamaan? Susun prioritas waktu + komunikasi terbuka dengan atasan + tuntaskan keduanya!',
  },
  {
    id: 'tkp-77',
    subtest: 'TKP',
    topic: 'Profesionalisme',
    tutorStyle: 'Viracun',
    regimeTag: 'ALL',
    prompt:
      'Lima belas menit setelah Anda mengirimkan file kajian kebijakan kepada sekretaris pimpinan untuk bahan rapat sore nanti, Anda baru menyadari terdapat kesalahan rumus pada salah satu tabel yang memengaruhi angka proyeksi anggaran sebesar 12%. Rapat belum dimulai. Tindakan yang paling profesional adalah...',
    options: [
      {
        letter: 'A',
        text: 'Berharap peserta rapat tidak terlalu memperhatikan rincian angka pada tabel tersebut.',
        tkpScore: 1,
      },
      {
        letter: 'B',
        text: 'Menyalahkan staf pengumpul data awal ketika kesalahan itu nanti dipertanyakan dalam rapat.',
        tkpScore: 2,
      },
      {
        letter: 'C',
        text: 'Segera memperbaiki rumus pada tabel, mengirimkan revisi dokumen dengan penandaan bagian yang diperbarui sebelum rapat dimulai, serta menyampaikan permohonan maaf secara jujur dan bertanggung jawab.',
        tkpScore: 5,
      },
      {
        letter: 'D',
        text: 'Memperbaiki file di komputer pribadi dan hanya menggantinya setelah rapat selesai jika diminta.',
        tkpScore: 3,
      },
      {
        letter: 'E',
        text: 'Mengirimkan file revisi diam-diam lewat email tanpa memberi keterangan perubahan maupun permohonan maaf.',
        tkpScore: 4,
      },
    ],
    explanation:
      'Akuntabilitas profesional menuntut keberanian mengakui kekeliruan sesegera mungkin sebelum menimbulkan keputusan yang salah, lengkap dengan revisi akurat dan transparan.',
    tutorTrick:
      'Sadar berbuat salah sebelum fatal? Segera koreksi terbuka + tandai perubahannya + akui dengan tanggung jawab (bukan diam atau perbaiki diam-diam)!',
  },
  {
    id: 'tkp-78',
    subtest: 'TKP',
    topic: 'Profesionalisme',
    tutorStyle: 'BKN Resmi',
    regimeTag: '2026',
    prompt:
      'Setelah satu tahun menjalankan tugas rutin verifikasi berkas yang polanya nyaris sama setiap hari, muncul informasi program pelatihan daring analisis data kebijakan secara gratis pada akhir pekan. Rekan kerja menyarankan Anda beristirahat saja karena tunjangan kinerja tidak langsung naik. Sikap Anda adalah...',
    options: [
      {
        letter: 'A',
        text: 'Mengikuti saran rekan untuk bersantai saja karena pelatihan tidak langsung menambah nominal gaji bulanan.',
        tkpScore: 1,
      },
      {
        letter: 'B',
        text: 'Mendaftar pelatihan sekadar untuk memperoleh sertifikat elektronik tanpa berniat mempraktikkan materinya.',
        tkpScore: 2,
      },
      {
        letter: 'C',
        text: 'Mendaftar dan mengikuti pelatihan dengan antusias untuk meningkatkan kompetensi diri, lalu mencoba menerapkan teknik analisisnya guna mempermudah pekerjaan di unit kerja.',
        tkpScore: 5,
      },
      {
        letter: 'D',
        text: 'Menunggu hingga kantor mewajibkan pelatihan serupa di hari kerja agar mendapatkan uang harian diklat.',
        tkpScore: 3,
      },
      {
        letter: 'E',
        text: 'Membaca sekilas silabus pelatihannya saja tanpa mendaftar karena jadwalnya jatuh di akhir pekan.',
        tkpScore: 4,
      },
    ],
    explanation:
      'ASN berorientasi pengembangan diri (continuous learning) proaktif memanfaatkan peluang belajar untuk meningkatkan mutu kinerja organisasi tanpa pamrih insentif jangka pendek.',
    tutorTrick:
      'Jangan hanya cari sertifikat (poin 2) atau tunggu wajib jam kantor (poin 3)—ikuti aktif dan terapkan ilmunya di kantor (poin 5)!',
  },
  {
    id: 'tkp-79',
    subtest: 'TKP',
    topic: 'Profesionalisme',
    tutorStyle: 'Sang Tutor',
    regimeTag: 'ALL',
    prompt:
      'Sehari sebelum presentasi penentuan anggaran proyek tim di hadapan dewan pengawas, rekan satu tim yang bertugas memaparkan bagian analisis biaya mendadak harus dirawat di rumah sakit. Ia hanya sempat mengirimkan catatan mentah melalui pesan singkat. Langkah profesional Anda adalah...',
    options: [
      {
        letter: 'A',
        text: 'Menyatakan kepada dewan pengawas bahwa bagian analisis biaya dikosongkan karena pematerinya sedang sakit.',
        tkpScore: 1,
      },
      {
        letter: 'B',
        text: 'Menyerahkan catatan mentah itu kepada peserta rapat untuk dibaca sendiri-sendiri.',
        tkpScore: 2,
      },
      {
        letter: 'C',
        text: 'Segera mempelajari catatan mentahnya, mengonfirmasi poin-poin krusial secara singkat tanpa membebani kesehatannya, merapikan salindia bersama anggota tim lain, dan mengambil alih paparan demi keberhasilan bersama.',
        tkpScore: 5,
      },
      {
        letter: 'D',
        text: 'Meminta penundaan jadwal presentasi selama seminggu hingga rekan tersebut sembuh total.',
        tkpScore: 3,
      },
      {
        letter: 'E',
        text: 'Membacakan catatan mentah apa adanya saat presentasi berlangsung tanpa menyunting alurnya terlebih dahulu.',
        tkpScore: 4,
      },
    ],
    explanation:
      'Komitmen pada hasil tim (ownership) tampak dari kesiapan mengambil alih tanggung jawab darurat secara terencana tanpa menyalahkan situasi maupun mengorbankan kualitas paparan.',
    tutorTrick:
      'Rekan sakit H-1 presentasi penting? Jangan minta tunda atau baca mentah—kuasai materinya dan pastikan presentasi tim tetap prima!',
  },
  {
    id: 'tkp-80',
    subtest: 'TKP',
    topic: 'Profesionalisme',
    tutorStyle: 'Alfaiz',
    regimeTag: 'ALL',
    prompt:
      'Dalam rapat evaluasi kinerja triwulanan, atasan menyampaikan kritik terbuka yang cukup tajam mengenai ketidaktelitian Anda menyusun daftar lampiran surat hingga memperlambat proses pencairan kegiatan. Beberapa rekan terlihat memperhatikan reaksi Anda. Sikap paling matang secara profesional adalah...',
    options: [
      {
        letter: 'A',
        text: 'Langsung membantah dengan nada emosional bahwa kesalahan itu sebenarnya disebabkan sempitnya waktu dari bagian lain.',
        tkpScore: 1,
      },
      {
        letter: 'B',
        text: 'Tersenyum sinis dan memutuskan tidak lagi mau membantu tugas-tugas tambahan tim setelah rapat.',
        tkpScore: 2,
      },
      {
        letter: 'C',
        text: 'Mendengarkan masukan secara tenang tanpa defensif, mengakui kekurangan dengan lapang dada, mencatat poin perbaikan, serta membuat daftar periksa (checklist) verifikasi pribadi untuk periode berikutnya.',
        tkpScore: 5,
      },
      {
        letter: 'D',
        text: 'Diam seribu bahasa selama rapat lalu menulis curahan kekecewaan di status media sosial sepulang kerja.',
        tkpScore: 3,
      },
      {
        letter: 'E',
        text: 'Mengucapkan terima kasih atas kritik tersebut meski di dalam hati merasa penilaian pimpinan terlalu berlebihan.',
        tkpScore: 4,
      },
    ],
    explanation:
      'Kematangan emosional dan orientasi perbaikan berkelanjutan tampak dari kemampuan menerima umpan balik secara objektif lalu menerjemahkannya menjadi sistem pencegahan nyata (checklist).',
    tutorTrick:
      'Dikritik tajam atasan di rapat? Tenang + akui + buat perbaikan sistemik (checklist), bukan membela diri atau curhat di media sosial!',
  },
  {
    id: 'tkp-81',
    subtest: 'TKP',
    topic: 'Profesionalisme',
    tutorStyle: 'Viracun',
    regimeTag: 'ALL',
    prompt:
      'Saat pimpinan unit sedang tugas dinas luar kota selama tiga hari, beberapa rekan di ruangan Anda sepakat pulang lebih awal 25 menit sebelum jam kerja berakhir dan mengajak Anda ikut mengemas tas supaya tidak terlihat kaku. Sikap Anda adalah...',
    options: [
      {
        letter: 'A',
        text: 'Ikut pulang lebih awal selama tiga hari tersebut karena pekerjaan harian kebetulan sudah selesai.',
        tkpScore: 1,
      },
      {
        letter: 'B',
        text: 'Mengikuti ajakan pulang cepat sekali saja pada hari terakhir demi menjaga kekompakan ruangan.',
        tkpScore: 2,
      },
      {
        letter: 'C',
        text: 'Menolak dengan kalimat santun tanpa menghakimi, tetap bertahan menyelesaikan tugas atau merapikan arsip hingga jam kerja resmi berakhir, sekaligus mengajak rekan tetap menaati ketentuan jam pulang.',
        tkpScore: 5,
      },
      {
        letter: 'D',
        text: 'Tetap duduk di meja kerja hingga jam pulang dengan wajah cemberut dan tidak bertegur sapa dengan mereka.',
        tkpScore: 3,
      },
      {
        letter: 'E',
        text: 'Diam-diam memfoto meja kosong rekan-rekan Anda untuk langsung dikirim ke atasan tanpa mengingatkan mereka terlebih dahulu.',
        tkpScore: 4,
      },
    ],
    explanation:
      'Disiplin waktu tidak bergantung pada ada atau tidaknya pengawasan atasan langsung. Menjaga kepatuhan aturan dengan cara sopan sekaligus mengingatkan secara persuasif menunjukkan profesionalisme sejati.',
    tutorTrick:
      'Integritas waktu tanpa pengawasan: tolak ajakan pulang cepat dengan santun + manfaatkan sisa waktu hingga jam resmi selesai!',
  },
  {
    id: 'tkp-82',
    subtest: 'TKP',
    topic: 'Profesionalisme',
    tutorStyle: 'BKN Resmi',
    regimeTag: '2026',
    prompt:
      'Usulan inovasi alur persuratan ringkas yang telah Anda rancang berhari-hari ditolak oleh forum penilai anggaran karena dianggap belum cukup berdampak dan membutuhkan biaya penyesuaian aplikasi. Reaksi profesional yang paling mencerminkan daya juang (resiliensi) adalah...',
    options: [
      {
        letter: 'A',
        text: 'Berhenti menyumbangkan gagasan apa pun di kantor karena merasa ide bawahan selalu tidak dihargai.',
        tkpScore: 1,
      },
      {
        letter: 'B',
        text: 'Menganggap penilai anggaran tidak memahami kebutuhan lapangan sehingga ide tidak perlu diubah.',
        tkpScore: 2,
      },
      {
        letter: 'C',
        text: 'Meminta rincian catatan evaluasi dari forum penilai, menyempurnakan rancangan dengan skema tanpa biaya tambahan (zero-cost pilot), dan mengajukan kembali uji coba skala kecil.',
        tkpScore: 5,
      },
      {
        letter: 'D',
        text: 'Menyimpan ide tersebut untuk proyek pribadi di tempat kerja baru nanti.',
        tkpScore: 3,
      },
      {
        letter: 'E',
        text: 'Menerima penolakan dengan lapang dada lalu langsung melupakan usulan tersebut agar fokus kembali ke rutinitas.',
        tkpScore: 4,
      },
    ],
    explanation:
      'Pegawai profesional tidak patah semangat ketika idenya ditolak; ia menggali umpan balik, memperbaiki sisi pembiayaan dan dampaknya, lalu mengajukan versi yang jauh lebih siap.',
    tutorTrick:
      'Ide ditolak? Beda poin 4 (pasrah & lupakan) vs poin 5 (gali evaluasi + perbaiki versi hemat/pilot + ajukan lagi)!',
  },
  {
    id: 'tkp-83',
    subtest: 'TKP',
    topic: 'Profesionalisme',
    tutorStyle: 'Sang Tutor',
    regimeTag: 'ALL',
    prompt:
      'Pada pukul 09.30 besok pagi, Anda menerima dua undangan rapat di waktu bersamaan: pertama rapat evaluasi rutin mingguan di divisi Anda, dan kedua rapat teknis lintas kementerian yang membahas pencairan anggaran proyek strategis yang menjadi tanggung jawab utama Anda. Langkah paling profesional adalah...',
    options: [
      {
        letter: 'A',
        text: 'Hanya menghadiri rapat rutin divisi dan membiarkan rapat lintas kementerian berjalan tanpa wakil dari unit Anda.',
        tkpScore: 1,
      },
      {
        letter: 'B',
        text: 'Berpindah-pindah di tengah kedua rapat secara bolak-balik sehingga inti pembahasan kedua forum terputus.',
        tkpScore: 3,
      },
      {
        letter: 'C',
        text: 'Langsung menghadiri rapat lintas kementerian tanpa memberi kabar izin kepada pimpinan rapat rutin divisi.',
        tkpScore: 2,
      },
      {
        letter: 'D',
        text: 'Mengirimkan bahan tertulis ke kedua rapat dan memilih izin tidak menghadiri keduanya.',
        tkpScore: 4,
      },
      {
        letter: 'E',
        text: 'Melaporkan bentrok jadwal kepada atasan, meminta izin fokus menghadiri rapat strategis lintas kementerian, serta mengirim ringkasan progres proyek dan menunjuk/berkoordinasi dengan rekan delegasi untuk rapat rutin divisi.',
        tkpScore: 5,
      },
    ],
    explanation:
      'Penetapan prioritas strategis disertai koordinasi izin atasan dan delegasi informasi rapat rutin menjaga kedua forum tetap terwakili secara utuh.',
    tutorTrick:
      'Dua rapat bentrok? Pilih yang berisiko strategis tinggi + izin atasan + pastikan rapat lainnya tetap menerima progres/wakil!',
  },

  // ANTI-RADIKALISME HOTS (+7 -> total 14)
  {
    id: 'tkp-84',
    subtest: 'TKP',
    topic: 'Anti-Radikalisme',
    tutorStyle: 'Alfaiz',
    regimeTag: '2026',
    prompt:
      'Anda menjadi pembimbing lapangan bagi mahasiswa magang di instansi pemerintah. Tanpa sengaja Anda mendapati salah satu peserta magang membagikan tautan artikel terselubung di grup alumni kampus yang mempertanyakan kelayakan Pancasila sebagai dasar negara dan mengajak menggantinya dengan sistem ideologi tunggal tertentu. Sikap Anda yang paling tepat adalah...',
    options: [
      {
        letter: 'A',
        text: 'Membiarkannya karena itu hak kebebasan berpendapat akademik mahasiswa di luar jam pelayanan loket.',
        tkpScore: 1,
      },
      {
        letter: 'B',
        text: 'Mendebatnya dengan kata-kata keras di grup alumni hingga membuat kegaduhan umum.',
        tkpScore: 2,
      },
      {
        letter: 'C',
        text: 'Mengajaknya berdialog secara persuasif dan edukatif mengenai konsensus kebangsaan Pancasila dalam bingkai kebinekaan, sekaligus melakukan pembinaan dan melaporkan pemantauan ini secara berjenjang ke pimpinan/koordinator magang.',
        tkpScore: 5,
      },
      {
        letter: 'D',
        text: 'Langsung mengeluarkan mahasiswa tersebut dari grup tanpa penjelasan maupun pembinaan.',
        tkpScore: 3,
      },
      {
        letter: 'E',
        text: 'Menulis status sindiran tentang bahaya paham radikal tanpa menegur mahasiswa yang bersangkutan secara langsung.',
        tkpScore: 4,
      },
    ],
    explanation:
      'Penanganan indikasi paham anti-Pancasila pada generasi muda/magang memadukan ketegasan prinsip ideologi negara, dialog pembinaan persuasif, serta pelaporan koordinatif berjenjang.',
    tutorTrick:
      'Prinsip Anti-Radikalisme ASN: jangan dibiarkan (poin 1), jangan main hakim sendiri/debat kasar—dialog edukatif + lapor berjenjang ke pembina/pimpinan!',
  },
  {
    id: 'tkp-85',
    subtest: 'TKP',
    topic: 'Anti-Radikalisme',
    tutorStyle: 'Viracun',
    regimeTag: 'ALL',
    prompt:
      'Dalam diskusi makan siang, seorang rekan kerja melontarkan pernyataan bahwa aturan perundang-undangan nasional bersifat buatan manusia sehingga boleh dilanggar diam-diam apabila dirasa kurang selaras dengan tafsir kelompoknya. Rekan lain tampak bingung menanggapi pernyataan tersebut. Sikap Anda adalah...',
    options: [
      {
        letter: 'A',
        text: 'Mengangguk setuju demi menghindari perdebatan sensitif di meja makan siang.',
        tkpScore: 1,
      },
      {
        letter: 'B',
        text: 'Menyampaikan secara tenang dan asertif bahwa seluruh ASN terikat sumpah setia kepada Pancasila, UUD 1945, dan hukum negara demi menjamin keadilan bagi seluruh rakyat majemuk.',
        tkpScore: 5,
      },
      {
        letter: 'C',
        text: 'Langsung meninggalkan meja makan siang sambil membanting sendok sebagai tanda protes keras.',
        tkpScore: 2,
      },
      {
        letter: 'D',
        text: 'Mendiamkan ucapannya tetapi mulai memboikot seluruh kerja sama pekerjaan dengannya mulai hari itu.',
        tkpScore: 3,
      },
      {
        letter: 'E',
        text: 'Menyerahkan urusan tersebut kepada petugas keamanan kantor apabila suatu saat ia benar-benar melanggar.',
        tkpScore: 4,
      },
    ],
    explanation:
      'Paham anti-negara hukum (mengajak mengabaikan konstitusi) harus diluruskan secara asertif, elegan, dan berlandaskan sumpah ASN serta konsensus kebangsaan.',
    tutorTrick:
      'Rekan meremehkan hukum negara & Pancasila? Luruskan secara tenang & tegas merujuk sumpah ASN + tetap jaga ketertiban komunikasi!',
  },
  {
    id: 'tkp-86',
    subtest: 'TKP',
    topic: 'Anti-Radikalisme',
    tutorStyle: 'BKN Resmi',
    regimeTag: '2026',
    prompt:
      'Anda diundang menjadi narasumber sosialisasi layanan publik di tingkat kecamatan. Sehari sebelum acara, Anda memperoleh informasi terverifikasi bahwa panitia pelaksana ternyata terafiliasi dengan kelompok yang berencana menyisipkan agenda penolakan terhadap keberagaman dan memprovokasi kebencian kepada kelompok warga minoritas di sesi penutup. Tindakan Anda yang paling berintegritas kebangsaan adalah...',
    options: [
      {
        letter: 'A',
        text: 'Tetap hadir menyampaikan materi teknis dan pura-pura tidak tahu agenda provokatif pada sesi penutup.',
        tkpScore: 2,
      },
      {
        letter: 'B',
        text: 'Ikut mendukung agenda panitia tersebut selama materi yang Anda bawakan tetap soal layanan publik.',
        tkpScore: 1,
      },
      {
        letter: 'C',
        text: 'Mengonfirmasi ulang susunan acara resmi kepada pimpinan instansi dan penyelenggara; menolak memfasilitasi forum apabila muatan intoleran tetap dijalankan, serta melaporkan temuan tersebut kepada pihak berwenang.',
        tkpScore: 5,
      },
      {
        letter: 'D',
        text: 'Membatalkan kehadiran secara sepihak lewat pesan singkat tanpa memberi tahu pimpinan instansi maupun pihak kecamatan.',
        tkpScore: 3,
      },
      {
        letter: 'E',
        text: 'Menghadiri acara hingga selesai baru kemudian membicarakannya secara informal bersama rekan kantor.',
        tkpScore: 4,
      },
    ],
    explanation:
      'ASN wajib menjaga agar jabatan dan nama instansinya tidak dimanfaatkan sebagai panggung legitimasi bagi gerakan intoleran/radikal, sekaligus menempuh langkah koordinatif bersama pimpinan.',
    tutorTrick:
      'Undangan disusupi agenda intoleran: konfirmasi & tolak memfasilitasi agenda terlarang + koordinasikan laporan ke pimpinan/aparat!',
  },
  {
    id: 'tkp-87',
    subtest: 'TKP',
    topic: 'Anti-Radikalisme',
    tutorStyle: 'Sang Tutor',
    regimeTag: '2026',
    prompt:
      'Sebagai pengurus pembinaan kerohanian kantor, seorang anggota mengusulkan mengundang penceramah luar yang populer di media sosial, namun setelah Anda telusuri rekam jejak digitalnya ternyata sering membenturkan ajaran agama dengan NKRI serta merendahkan pemeluk agama lain. Langkah terbaik Anda adalah...',
    options: [
      {
        letter: 'A',
        text: 'Tetap mengundangnya karena jumlah pengikut media sosialnya tinggi sehingga acara kantor pasti ramai.',
        tkpScore: 1,
      },
      {
        letter: 'B',
        text: 'Membatalkan seluruh kegiatan pembinaan rohani di kantor selamanya demi mencegah penyusupan paham ekstrem.',
        tkpScore: 2,
      },
      {
        letter: 'C',
        text: 'Menjelaskan temuan rekam jejak secara objektif dalam rapat pengurus dan merekomendasikan penggantian dengan penceramah berwawasan moderasi beragama yang menyejukkan dan menumbuhkan persatuan.',
        tkpScore: 5,
      },
      {
        letter: 'D',
        text: 'Membiarkan penceramah itu tetap hadir sambil berharap ia tidak membicarakan topik sensitif saat di kantor.',
        tkpScore: 3,
      },
      {
        letter: 'E',
        text: 'Mengirimkan penolakan pribadi tanpa menyertakan alternatif calon narasumber yang tepat.',
        tkpScore: 4,
      },
    ],
    explanation:
      'Pencegahan radikalisme di lingkungan instansi dilakukan melalui kurasi narasumber yang menjunjung moderasi beragama dan kebinekaan tanpa mematikan kegiatan keagamaan positif pegawai.',
    tutorTrick:
      'Penceramah punya rekam jejak pemecah belah? Ganti secara objektif dengan narasumber berwawasan moderasi beragama—bukan dibiarkan atau bubarkan acaranya!',
  },
  {
    id: 'tkp-88',
    subtest: 'TKP',
    topic: 'Anti-Radikalisme',
    tutorStyle: 'Alfaiz',
    regimeTag: 'ALL',
    prompt:
      'Seorang tetangga yang baru bekerja sebagai pegawai kontrak di lingkungan sekitar rumah mulai bersikap sangat eksklusif, melarang anaknya mengikuti upacara bendera maupun berteman dengan tetangga berbeda agama, serta sering menuduh warga sekitar berpandangan sesat. Sebagai warga sekaligus ASN, pendekatan awal yang tepat adalah...',
    options: [
      {
        letter: 'A',
        text: 'Mengajak warga mengucilkan keluarga tersebut dan mengusirnya dari lingkungan RT.',
        tkpScore: 1,
      },
      {
        letter: 'B',
        text: 'Membiarkan saja karena setiap keluarga berhak mendidik anaknya sesuka hati meskipun bertentangan dengan nilai kebangsaan.',
        tkpScore: 2,
      },
      {
        letter: 'C',
        text: 'Berkoordinasi dengan pengurus RT/tokoh masyarakat setempat untuk menjalin komunikasi sosial yang humanis guna merangkul dan meluruskan pemahaman kebangsaan, serta memantau bila ada indikasi jaringan ekstrem membahayakan.',
        tkpScore: 5,
      },
      {
        letter: 'D',
        text: 'Langsung melaporkannya ke media massa agar seluruh kampung mewaspadai keluarganya.',
        tkpScore: 3,
      },
      {
        letter: 'E',
        text: 'Menegur anaknya langsung di jalan tanpa melibatkan orang tua maupun pengurus RT setempat.',
        tkpScore: 4,
      },
    ],
    explanation:
      'Pendekatan deradikalisasi awal di masyarakat tidak dengan persekusi atau pengucilan (yang justru memperkuat eksklusivisme), melainkan rangkulan sosial humanis bersama pengurus RT/tokoh serta pemantauan berjenjang.',
    tutorTrick:
      'Jangan kucilkan atau persekusi! Pengucilan justru menyuburkan radikalisme—rangkul lewat pengurus RT/tokoh lokal + pantau terukur.',
  },
  {
    id: 'tkp-89',
    subtest: 'TKP',
    topic: 'Anti-Radikalisme',
    tutorStyle: 'Viracun',
    regimeTag: '2026',
    prompt:
      'Di grup percakapan warga kecamatan, muncul selebaran provokatif yang mengajak massa memblokade pembangunan rumah ibadah sebuah kelompok agama meskipun seluruh izin resmi dari pemerintah daerah dan Forum Kerukunan Umat Beragama (FKUB) telah lengkap. Sikap Anda adalah...',
    options: [
      {
        letter: 'A',
        text: 'Ikut menyebarkan selebaran tersebut untuk menanyakan kebenarannya ke grup warga lain.',
        tkpScore: 1,
      },
      {
        letter: 'B',
        text: 'Mengamankan diri dengan mematikan notifikasi grup dan bersikap seolah tidak pernah membaca ajakan tersebut.',
        tkpScore: 2,
      },
      {
        letter: 'C',
        text: 'Menyampaikan informasi faktual yang menyejukkan tentang kelengkapan izin sah sesuai hukum dan jaminan konstitusi Pasal 29 UUD 1945, sekaligus melaporkan potensi gangguan keamanan kepada aparat serta FKUB setempat.',
        tkpScore: 5,
      },
      {
        letter: 'D',
        text: 'Membalas grup dengan makian keras kepada penyebar selebaran tanpa memberi penjelasan hukum.',
        tkpScore: 3,
      },
      {
        letter: 'E',
        text: 'Mengusulkan pembangunan rumah ibadah ditunda saja selama beberapa tahun agar warga tidak ribut.',
        tkpScore: 4,
      },
    ],
    explanation:
      'Melindungi hak konstitusional warga beribadah sesuai aturan yang sah menuntut keberanian memberi klarifikasi faktual penyejuk serta koordinasi cepat ke FKUB dan aparat keamanan.',
    tutorTrick:
      'Ajakan persekusi rumah ibadah berizin sah: luruskan fakta izin & UUD 1945 + laporkan potensi konflik ke FKUB/aparat!',
  },
  {
    id: 'tkp-90',
    subtest: 'TKP',
    topic: 'Anti-Radikalisme',
    tutorStyle: 'BKN Resmi',
    regimeTag: 'ALL',
    prompt:
      'Seorang rekan ASN mengunggah ulang di akun media sosial pribadinya sebuah poster propaganda milik organisasi yang telah resmi dilarang negara karena ingin mengganti bentuk NKRI. Saat diingatkan, ia berkilah bahwa unggahan tersebut "sekadar arsip diskusi dan tidak bermaksud mendukung". Sikap Anda adalah...',
    options: [
      {
        letter: 'A',
        text: 'Memaklumi alasannya dan menyarankan cukup menambahkan tagar netral agar tidak dicurigai.',
        tkpScore: 1,
      },
      {
        letter: 'B',
        text: 'Mengingatkan secara tegas dan santun bahwa sebagai ASN, menyebarluaskan propaganda organisasi terlarang melanggar kode etik, disiplin netralitas ideologi, dan berisiko memperkuat penyebaran paham radikal, lalu meminta ia segera menghapus unggahan serta berkonsultasi ke pembina kepegawaian bila diperlukan.',
        tkpScore: 5,
      },
      {
        letter: 'C',
        text: 'Ikut membagikan ulang poster tersebut untuk menanyakan pendapat pengikut akun Anda sendiri.',
        tkpScore: 2,
      },
      {
        letter: 'D',
        text: 'Memblokir akun media sosial rekan tersebut agar tidak muncul di lini masa Anda lagi.',
        tkpScore: 3,
      },
      {
        letter: 'E',
        text: 'Membiarkannya dulu selama rekan tersebut tidak membawa atribut organisasi terlarang ke dalam ruang kantor.',
        tkpScore: 4,
      },
    ],
    explanation:
      'ASN melekat dengan sumpah setia kepada Pancasila dan NKRI baik di ruang luring maupun ruang digital pribadi. Menyebarkan propaganda organisasi terlarang dengan dalih "sekadar diskusi" tetap mengamplifikasi paham anti-NKRI.',
    tutorTrick:
      'Etika digital ASN: tidak ada "sekadar repost" propaganda anti-NKRI di medsos pribadi—minta hapus tegas-santun + ingatkan disiplin ASN!',
  },
];
