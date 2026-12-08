import type { Question } from '../types/skd';
import { TKP_BANK_EXTRA } from './tkpBankPart2';
import { TKP_BANK_EXTREME } from './tkpBankPart3';

const TKP_BANK_BASE: Question[] = [
  // PELAYANAN PUBLIK (8)
  {
    id: 'tkp-01',
    subtest: 'TKP',
    topic: 'Pelayanan Publik',
    tutorStyle: 'Alfaiz',
    regimeTag: 'ALL',
    prompt:
      'Lima menit sebelum waktu istirahat, seorang warga lanjut usia dari desa terpencil tiba di loket Anda untuk mengurus surat keterangan mendesak, namun satu lembar fotokopi KTP tertinggal di rumah. Di sisi lain, Anda memiliki jadwal rapat evaluasi internal pukul 13.00 dan masih ada dua pemohon lain yang berkasnya sudah lengkap di belakangnya. Sikap terbaik Anda adalah...',
    options: [
      {
        letter: 'A',
        text: 'Menjelaskan dengan ramah bahwa loket tetap memprioritaskan dua pemohon yang berkasnya lengkap terlebih dahulu, lalu sebelum beristirahat membantu memfotokopikan KTP lansia dari foto resmi di ponselnya atau mengarahkan ke fasilitas cetak cepat kantor agar tetap diproses hari itu.',
        tkpScore: 5,
      },
      {
        letter: 'B',
        text: 'Mendahulukan lansia tersebut untuk langsung diproses tanpa fotokopi KTP dengan janji susulan besok supaya ia tidak perlu jauh-jauh kembali.',
        tkpScore: 1,
      },
      {
        letter: 'C',
        text: 'Menyelesaikan dua antrean lengkap terlebih dahulu lalu meminta lansia tersebut mencari tempat fotokopi di luar kantor dan kembali pukul 13.30 setelah rapat selesai.',
        tkpScore: 4,
      },
      {
        letter: 'D',
        text: 'Menitipkan berkas lansia tersebut kepada petugas keamanan untuk dibantu setelah jam istirahat selesai karena Anda harus mempersiapkan bahan rapat.',
        tkpScore: 3,
      },
      {
        letter: 'E',
        text: 'Menutup antrean tepat waktu jam istirahat dan menyarankan lansia tersebut datang lebih pagi esok hari dengan berkas lengkap.',
        tkpScore: 2,
      },
    ],
    explanation:
      'Opsi A (skor 5) menyeimbangkan keadilan antrean bagi pemohon yang sudah lengkap, kepatuhan SOP (tidak meloloskan berkas tanpa syarat seperti opsi B), dan empati nyata terhadap kelompok rentan tanpa menelantarkan jadwal rapat. Opsi C (skor 4) tertib dan sopan, namun kurang inisiatif memberi solusi cepat di lokasi.',
    tutorTrick:
      'TKP HOTS Al Faiz: opsi skor 4 sering tampak sangat tertib/sopan, tetapi opsi skor 5 menambahkan SOLUSI KONKRET tanpa melanggar SOP maupun merugikan antrean lain!',
  },
  {
    id: 'tkp-02',
    subtest: 'TKP',
    topic: 'Pelayanan Publik',
    tutorStyle: 'Viracun',
    regimeTag: 'ALL',
    prompt:
      'Sistem antrean elektronik di ruang tunggu Anda mengalami gangguan jaringan pusat sehingga layar panggilan padam selama 20 menit. Beberapa warga mulai emosi, merekam suasana dengan ponsel, dan menuding petugas sengaja memperlambat layanan. Langkah paling tepat Anda sebagai koordinator loket adalah...',
    options: [
      {
        letter: 'A',
        text: 'Meminta petugas keamanan mengimbau warga berhenti merekam demi ketertiban ruang pelayanan sambil menunggu tim IT memperbaiki jaringan.',
        tkpScore: 2,
      },
      {
        letter: 'B',
        text: 'Menjelaskan kepada warga secara tenang bahwa gangguan berasal dari server kementerian pusat sehingga kantor daerah tidak bisa berbuat apa-apa hingga normal kembali.',
        tkpScore: 3,
      },
      {
        letter: 'C',
        text: 'Segera menyampaikan permintaan maaf secara terbuka di ruang tunggu, menjelaskan situasi secara jujur, mengalihkan pencatatan antrean manual sementara agar berkas tetap masuk, dan berkoordinasi dengan tim IT untuk pemulihan.',
        tkpScore: 5,
      },
      {
        letter: 'D',
        text: 'Meminta maaf secara pribadi kepada warga yang paling keras suaranya dan mengajaknya ke ruang konsultasi khusus agar suasana ruang tunggu kembali kondusif.',
        tkpScore: 4,
      },
      {
        letter: 'E',
        text: 'Menghentikan sementara seluruh loket pendaftaran selama gangguan berlangsung agar tidak terjadi selisih urutan antrean manual dan digital.',
        tkpScore: 1,
      },
    ],
    explanation:
      'Saat krisis layanan, masyarakat butuh transparansi, empati kolektif, dan kontinuitas layanan (solusi darurat manual) sembari memulihkan sistem. Opsi D (skor 4) meredam konflik secara personal, sedangkan opsi C (skor 5) menenangkan seluruh publik dan memastikan layanan tidak berhenti.',
    tutorTrick:
      'Gangguan sistem -> jangan melempar salah ke pusat (skor 3) atau hanya meredam satu orang (skor 4); pilih komunikasi terbuka + solusi darurat agar layanan jalan terus!',
  },
  {
    id: 'tkp-03',
    subtest: 'TKP',
    topic: 'Pelayanan Publik',
    tutorStyle: 'Sang Tutor',
    regimeTag: 'ALL',
    prompt:
      'Seorang penyandang disabilitas tunanetra datang seorang diri dan kebingungan memahami alur pengurusan layanan yang di kantor Anda baru tersedia dalam bentuk poster cetak serta formulir web tanpa pembaca layar. Sikap paling komprehensif Anda adalah...',
    options: [
      {
        letter: 'A',
        text: 'Segera menghampiri, menawarkan bantuan dengan sopan terlebih dahulu, membacakan serta memandu pengisian berkas hingga tuntas, lalu mengusulkan penyediaan panduan audio/braille dan aksesibilitas web kepada pimpinan.',
        tkpScore: 5,
      },
      {
        letter: 'B',
        text: 'Langsung mengisikan seluruh formulirnya agar cepat selesai lalu mengarahkannya ke loket pengambilan tanpa perlu merepotkannya membaca alur.',
        tkpScore: 3,
      },
      {
        letter: 'C',
        text: 'Mendampingi warga tersebut membacakan poster alur dan membantu pengisian formulir sampai seluruh proses permohonannya selesai hari itu.',
        tkpScore: 4,
      },
      {
        letter: 'D',
        text: 'Meminta petugas satpam di pintu masuk untuk menuntunnya menuju loket prioritas dan menunggu hingga dipanggil.',
        tkpScore: 2,
      },
      {
        letter: 'E',
        text: 'Menyarankannya datang kembali bersama pendamping keluarga agar proses verifikasi tanda tangan lebih mudah dipertanggungjawabkan.',
        tkpScore: 1,
      },
    ],
    explanation:
      'Opsi C (skor 4) sudah sangat membantu secara individual, sedangkan Opsi A (skor 5) menambahkan etika layanan inklusif (meminta persetujuan sebelum menuntun) DAN inisiatif perbaikan sistem jangka panjang (panduan audio/aksesibilitas web).',
    tutorTrick:
      'Pembeda klasik skor 4 vs 5: skor 4 menolong di tempat saja; skor 5 menolong di tempat DENGAN etika tepat + memperbaiki sistem layanan untuk ke depannya.',
  },
  {
    id: 'tkp-04',
    subtest: 'TKP',
    topic: 'Pelayanan Publik',
    tutorStyle: 'BKN Resmi',
    regimeTag: 'ALL',
    prompt:
      'Antrean loket sangat padat karena dua rekan Anda mendadak dipanggil mengikuti rapat pimpinan, sementara batas waktu loket tinggal satu jam lagi. Beberapa pemohon mulai mengeluh lamanya waktu tunggu. Agar mutu layanan tetap terjaga, tindakan terbaik Anda adalah...',
    options: [
      {
        letter: 'A',
        text: 'Melayani dengan ritme cepat sambil melakukan verifikasi awal berkas di awal antrean untuk memilah kekurangan dokumen, tetap teliti pada validasi inti, dan menyampaikan estimasi waktu secara transparan kepada pemohon.',
        tkpScore: 5,
      },
      {
        letter: 'B',
        text: 'Tetap melayani satu per satu sesuai ritme standar normal agar tidak ada risiko kesalahan input data meskipun antrean selesai melewati jam operasional.',
        tkpScore: 4,
      },
      {
        letter: 'C',
        text: 'Mempercepat proses dengan memeriksa dokumen inti saja lalu melengkapi input detail setelah loket tutup.',
        tkpScore: 3,
      },
      {
        letter: 'D',
        text: 'Menghubungi pimpinan agar salah satu rekan diizinkan keluar rapat dan kembali menjaga loket.',
        tkpScore: 2,
      },
      {
        letter: 'E',
        text: 'Membatasi penerimaan nomor antrean baru setengah jam lebih awal agar pemohon yang sudah masuk bisa tertangani.',
        tkpScore: 1,
      },
    ],
    explanation:
      'Opsi A (skor 5) menggunakan strategi triase/verifikasi awal untuk memangkas waktu tunggu tanpa mengorbankan ketelitian SOP maupun menutup layanan lebih awal. Opsi B (skor 4) aman dan teliti, tetapi pasif mengelola kecemasan antrean.',
    tutorTrick:
      'Saat beban antrean tinggi, pilih opsi yang menerapkan STRATEGI EFISIENSI (triase berkas + informasi estimasi) tanpa memotong SOP ketelitian.',
  },
  {
    id: 'tkp-05',
    subtest: 'TKP',
    topic: 'Pelayanan Publik',
    tutorStyle: 'Alfaiz',
    regimeTag: 'ALL',
    prompt:
      'Seorang teman kuliah yang kini menjadi pengusaha lokal datang ke loket Anda dan meminta berkas izin usahanya didahulukan karena ia memiliki jadwal penerbangan satu jam lagi. Ia menegaskan semua syaratnya sudah lengkap dan tidak meminta perubahan hasil. Sikap Anda...',
    options: [
      {
        letter: 'A',
        text: 'Menolak permintaannya dengan sopan namun tegas, menjelaskan prinsip kesetaraan antrean bagi seluruh warga, menginformasikan perkiraan giliran, serta mengecek kelengkapan awal agar saat gilirannya proses berjalan cepat.',
        tkpScore: 5,
      },
      {
        letter: 'B',
        text: 'Menolak permintaannya dengan sopan dan memintanya menunggu sesuai nomor antrean seperti pemohon lain.',
        tkpScore: 4,
      },
      {
        letter: 'C',
        text: 'Menyarankannya mengurus lewat layanan perizinan daring dari bandara apabila ia tidak sempat menunggu giliran fisik.',
        tkpScore: 3,
      },
      {
        letter: 'D',
        text: 'Meminta izin kepada pemohon di urutan depan apakah mereka berkenan memberikan gilirannya kepada teman Anda.',
        tkpScore: 2,
      },
      {
        letter: 'E',
        text: 'Memproses berkasnya di sela waktu antar-antrean agar tidak terlihat mencolok oleh warga lain.',
        tkpScore: 1,
      },
    ],
    explanation:
      'Opsi B (skor 4) sudah jujur dan adil, namun Opsi A (skor 5) lebih unggul karena mengomunikasikan alasan keadilan publik secara empatik sekaligus tetap memberikan pelayanan informatif (estimasi waktu & pra-cek kelengkapan) tanpa melanggar antrean.',
    tutorTrick:
      'Menolak titipan/serobot antrean: jangan hanya "menolak dan menyuruh antre" (skor 4)—tambahkan edukasi santun + bantuan info estimasi/jalur sesuai aturan (skor 5).',
  },
  {
    id: 'tkp-06',
    subtest: 'TKP',
    topic: 'Pelayanan Publik',
    tutorStyle: 'Viracun',
    regimeTag: 'ALL',
    prompt:
      'Hasil survei kepuasan masyarakat menunjukkan banyak warga mengaku membayar "biaya fotokopi dan bantuan pengisian" kepada oknum luar kantor karena tidak tahu bahwa seluruh layanan instansi Anda gratis dan formulir tersedia bebas. Sebagai staf pelayanan publik, usulan paling berdampak yang Anda ajukan adalah...',
    options: [
      {
        letter: 'A',
        text: 'Memasang papan tarif resmi nol rupiah berukuran jelas di lobi, menyediakan QR kode panduan syarat di kanal digital resmi, serta mengusulkan meja pendampingan pengisian formulir gratis di pintu masuk.',
        tkpScore: 5,
      },
      {
        letter: 'B',
        text: 'Memasang pengumuman tertulis di meja loket bahwa seluruh pelayanan tidak dipungut biaya di luar ketentuan resmi.',
        tkpScore: 4,
      },
      {
        letter: 'C',
        text: 'Mengingatkan setiap pemohon secara lisan saat mereka menyerahkan berkas di loket agar lain kali tidak memakai jasa pihak luar.',
        tkpScore: 3,
      },
      {
        letter: 'D',
        text: 'Meminta petugas keamanan menertibkan oknum di luar pagar kantor setiap pagi.',
        tkpScore: 2,
      },
      {
        letter: 'E',
        text: 'Mencatat temuan survei tersebut sebagai bahan laporan evaluasi tahunan kepada pimpinan unit.',
        tkpScore: 1,
      },
    ],
    explanation:
      'Warga memakai calo karena informasi tidak jelas dan kesulitan mengisi formulir. Opsi A (skor 5) memutus akar masalah secara tuntas (transparansi visual + digital + solusi meja pendampingan gratis), lebih komprehensif dibanding Opsi B (skor 4) yang hanya memasang pengumuman.',
    tutorTrick:
      'Soal perbaikan layanan publik: pilih yang menyelesaikan AKAR MASALAH secara preventif dan terstruktur, bukan sekadar imbauan pasif.',
  },
  {
    id: 'tkp-07',
    subtest: 'TKP',
    topic: 'Pelayanan Publik',
    tutorStyle: 'Sang Tutor',
    regimeTag: 'ALL',
    prompt:
      'Seorang warga dari wilayah pedalaman hanya fasih berbahasa daerah setempat dan tampak canggung saat berkonsultasi mengenai syarat dokumen bantuan sosial, sementara Anda baru sebulan bertugas dan hanya memahami sedikit kosakata daerah tersebut. Tindakan terbaik Anda adalah...',
    options: [
      {
        letter: 'A',
        text: 'Menyambutnya dengan ramah, berkomunikasi dengan bahasa Indonesia sederhana dan isyarat sopan, serta meminta bantuan rekan kerja yang fasih berbahasa daerah setempat untuk mendampingi proses konsultasi hingga tuntas.',
        tkpScore: 5,
      },
      {
        letter: 'B',
        text: 'Berbicara pelan-pelan menggunakan bahasa Indonesia sederhana dan menuliskan poin syarat di kertas agar mudah dibaca ulang.',
        tkpScore: 4,
      },
      {
        letter: 'C',
        text: 'Menggunakan aplikasi penerjemah di ponsel pribadi agar bisa langsung menjelaskan tanpa mengganggu pekerjaan rekan lain.',
        tkpScore: 3,
      },
      {
        letter: 'D',
        text: 'Memintanya memanggil anggota keluarga atau tetangga yang fasih berbahasa Indonesia agar tidak terjadi salah paham.',
        tkpScore: 1,
      },
      {
        letter: 'E',
        text: 'Mengalihkan warga tersebut untuk mengantre ulang di loket rekan Anda yang merupakan putra daerah.',
        tkpScore: 2,
      },
    ],
    explanation:
      'Opsi A (skor 5) memastikan akurasi informasi layanan melalui kolaborasi internal yang tetap ramah dan tidak melempar warga mengantre ulang (berbeda dengan opsi E yang menyuruh antre ulang, atau B/C yang berisiko miskomunikasi istilah administratif).',
    tutorTrick:
      'Hambatan bahasa saat melayani = ramah + libatkan rekan penerjemah di tempat (kolaborasi) TANPA menyuruh pemohon pulang atau antre ulang!',
  },
  {
    id: 'tkp-08',
    subtest: 'TKP',
    topic: 'Pelayanan Publik',
    tutorStyle: 'BKN Resmi',
    regimeTag: 'ALL',
    prompt:
      'Karena permohonan izin darurat keluarga petani berhasil Anda proses tepat waktu sesuai SOP tanpa kendala, perwakilan mereka keesokan harinya datang membawa keranjang hasil kebun ke ruang kerja Anda sebagai tanda syukur tulus, dan suasana ruangan sedang ramai oleh pemohon lain. Sikap yang paling bijak adalah...',
    options: [
      {
        letter: 'A',
        text: 'Mengucapkan terima kasih atas niat baiknya lalu menolak dengan sangat santun sambil menjelaskan komitmen layanan bebas gratifikasi, serta mengajak mereka mengisi survei kepuasan layanan resmi sebagai bentuk apresiasi yang dibolehkan.',
        tkpScore: 5,
      },
      {
        letter: 'B',
        text: 'Menolak dengan halus sambil menjelaskan bahwa pegawai negeri dilarang menerima hadiah apa pun terkait tugas kedinasan.',
        tkpScore: 4,
      },
      {
        letter: 'C',
        text: 'Mengajaknya ke sudut ruangan agar tidak merasa dipermalukan di depan umum lalu mengembalikan bingkisan tersebut.',
        tkpScore: 3,
      },
      {
        letter: 'D',
        text: 'Menerima sementara agar tidak menyinggung perasaan warga lalu segera melaporkannya ke Unit Pengendalian Gratifikasi (UPG).',
        tkpScore: 2,
      },
      {
        letter: 'E',
        text: 'Menerima hasil kebun tersebut lalu membagikannya kepada seluruh warga yang sedang menunggu di ruang tunggu.',
        tkpScore: 1,
      },
    ],
    explanation:
      'Opsi A (skor 5) menolak gratifikasi dengan sangat menjaga perasaan warga, memberi edukasi aturan, sekaligus mengarahkan rasa terima kasih mereka ke saluran resmi (survei kepuasan) yang justru bermanfaat bagi evaluasi kinerja unit.',
    tutorTrick:
      'Menolak pemberian tulus warga: jaga kehormatan mereka dengan santun + edukasi aturan + arahkan ke kanal apresiasi resmi (survei/kotak saran)!',
  },

  // JEJARING KERJA (7)
  {
    id: 'tkp-09',
    subtest: 'TKP',
    topic: 'Jejaring Kerja',
    tutorStyle: 'Alfaiz',
    regimeTag: 'ALL',
    prompt:
      'Anda ditunjuk mewakili unit kerja dalam tim lintas tiga dinas untuk menyusun dasbor data kemiskinan terpadu. Pada rapat perdana, perwakilan dua dinas lain saling berkeras memakai format tabel dan definisi indikator versi dinas masing-masing karena sudah terlanjur diinput di sistem mereka, sehingga rapat menemui jalan buntu. Sikap Anda...',
    options: [
      {
        letter: 'A',
        text: 'Mengajak seluruh perwakilan memetakan terlebih dahulu kebutuhan indikator utama bagi pengguna akhir, lalu mengusulkan skema pemetaan jembatan (mapping) agar masing-masing sistem tetap terakomodasi dalam satu standar keluaran bersama.',
        tkpScore: 5,
      },
      {
        letter: 'B',
        text: 'Menjadi penengah dengan mencatat kelebihan serta kekurangan kedua format tersebut lalu mengajak peserta rapat melakukan pemungutan suara.',
        tkpScore: 4,
      },
      {
        letter: 'C',
        text: 'Menawarkan diri mengolah ulang kedua format berbeda secara manual di unit Anda agar proyek lintas dinas tidak tertunda.',
        tkpScore: 3,
      },
      {
        letter: 'D',
        text: 'Mengusulkan penundaan rapat agar pimpinan masing-masing dinas menentukan format mana yang harus diikuti.',
        tkpScore: 2,
      },
      {
        letter: 'E',
        text: 'Mengajukan format milik dinas Anda sendiri karena merasa struktur datanya lebih mutakhir dan rapi.',
        tkpScore: 1,
      },
    ],
    explanation:
      'Opsi A (skor 5) menunjukkan keterampilan membangun jejaring kerja tingkat lanjut: fokus pada tujuan bersama (kebutuhan pengguna akhir) dan merancang solusi teknis kolaboratif (data mapping) sehingga semua dinas merasa dihargai. Opsi B (skor 4) demokratis, tetapi voting justru bisa meninggalkan rasa kalah pada salah satu instansi.',
    tutorTrick:
      'Konflik ego antarinstansi -> cari WIN-WIN SOLUTION berbasis tujuan bersama, hindari voting menang-kalah jika masih bisa dijembatani!',
  },
  {
    id: 'tkp-10',
    subtest: 'TKP',
    topic: 'Jejaring Kerja',
    tutorStyle: 'Viracun',
    regimeTag: 'ALL',
    prompt:
      'Anda baru dipindahkan ke seksi baru yang seluruh anggotanya jauh lebih senior dan tampak sudah memiliki kelompok kerja yang solid. Selama minggu pertama, Anda belum banyak dilibatkan dalam koordinasi program utama mereka. Langkah paling tepat untuk membangun jejaring kerja yang sehat adalah...',
    options: [
      {
        letter: 'A',
        text: 'Aktif memperkenalkan diri dengan rendah hati, mempelajari alur kerja serta riwayat program tim, menanyakan bagian pekerjaan yang bisa Anda bantu, dan membuka komunikasi hangat saat jam istirahat.',
        tkpScore: 5,
      },
      {
        letter: 'B',
        text: 'Menunjukkan kinerja terbaik pada tugas-tugas kecil yang diberikan agar rekan senior perlahan mengakui kompetensi Anda.',
        tkpScore: 4,
      },
      {
        letter: 'C',
        text: 'Mengusulkan rapat evaluasi pembagian tugas kepada kepala seksi agar Anda segera diberi porsi proyek utama.',
        tkpScore: 2,
      },
      {
        letter: 'D',
        text: 'Mengamati dinamika tim terlebih dahulu selama sebulan penuh sebelum berinisiatif menawarkan bantuan.',
        tkpScore: 3,
      },
      {
        letter: 'E',
        text: 'Tetap akrab dengan teman-teman dari unit lama agar semangat kerja Anda tidak menurun.',
        tkpScore: 1,
      },
    ],
    explanation:
      'Membangun jejaring kerja di lingkungan baru menuntut inisiatif proaktif, kerendahan hati menghormati senior, dan kesediaan berkontribusi nyata (opsi A = 5). Opsi B (skor 4) baik tetapi cenderung pasif dalam membangun kedekatan komunikasi.',
    tutorTrick:
      'Pegawai baru di tim senior: proaktif bersilaturahmi + belajar alur lama + tawarkan bantuan konkret!',
  },
  {
    id: 'tkp-11',
    subtest: 'TKP',
    topic: 'Jejaring Kerja',
    tutorStyle: 'Sang Tutor',
    regimeTag: 'ALL',
    prompt:
      'Dalam tim penyusunan kajian strategis, seorang rekan dari bidang lain sering terlambat mengirim bagian datanya sehingga jadwal Anda ikut tersendat mendekati tenggat. Padahal Anda mengetahui beban kerjanya di bidang asalnya sedang sangat tinggi karena dua staf mereka sedang sakit. Sikap terbaik Anda adalah...',
    options: [
      {
        letter: 'A',
        text: 'Menghubunginya dengan empati, menanyakan kendala spesifik bagian data yang tersendat, menyepakati target pengiriman bertahap (prioritas dulu), serta menawarkan bantuan teknis untuk data yang bisa disinkronkan bersama.',
        tkpScore: 5,
      },
      {
        letter: 'B',
        text: 'Mengingatkannya secara sopan lewat pesan singkat mengenai tenggat tim agar ia tetap memprioritaskan laporan bersama.',
        tkpScore: 4,
      },
      {
        letter: 'C',
        text: 'Mengambil alih seluruh penyusunan bagian datanya tanpa memberi tahu agar tenggat tim tidak meleset.',
        tkpScore: 2,
      },
      {
        letter: 'D',
        text: 'Melaporkan keterlambatan rekan tersebut kepada ketua tim sambil meminta perpanjangan tenggat bagi bagian Anda.',
        tkpScore: 3,
      },
      {
        letter: 'E',
        text: 'Mengirim bagian Anda saja kepada ketua tim dengan catatan bahwa keterlambatan keseluruhan disebabkan bidang rekan tersebut.',
        tkpScore: 1,
      },
    ],
    explanation:
      'Opsi A (skor 5) memadukan empati terhadap kondisi mitra kerja dengan koordinasi taktis (pemecahan target bertahap & dukungan teknis) tanpa mengambil alih sepihak (C) atau menyalahkan di belakang (E).',
    tutorTrick:
      'Rekan kerja kewalahan hingga menghambat tim -> komunikasi empatik + pecah target + tawarkan bantuan teknis, BUKAN langsung melapor/menyalahkan.',
  },
  {
    id: 'tkp-12',
    subtest: 'TKP',
    topic: 'Jejaring Kerja',
    tutorStyle: 'BKN Resmi',
    regimeTag: 'ALL',
    prompt:
      'Saat mempresentasikan ide inovasi alur arsip digital pada rapat tim, seorang rekan kerja langsung memotong paparan Anda dan menilai ide tersebut tidak realistis dengan nada meremehkan di hadapan atasan. Respons Anda yang mencerminkan kecerdasan jejaring kerja adalah...',
    options: [
      {
        letter: 'A',
        text: 'Tetap tenang, menghargai sudut pandangnya sebagai masukan risiko operasional, lalu menjawab dengan data uji coba yang Anda siapkan serta mengajaknya berdiskusi lanjutan untuk menyempurnakan aspek teknis yang ia khawatirkan.',
        tkpScore: 5,
      },
      {
        letter: 'B',
        text: 'Menjawab kritikannya secara objektif berdasarkan data tanpa terpancing emosi, lalu melanjutkan presentasi hingga selesai.',
        tkpScore: 4,
      },
      {
        letter: 'C',
        text: 'Memintanya menunggu hingga sesi tanya jawab agar etika forum rapat tetap terjaga.',
        tkpScore: 3,
      },
      {
        letter: 'D',
        text: 'Menghentikan paparan sejenak dan menyerahkan kepada atasan untuk menilai apakah ide perlu dilanjutkan.',
        tkpScore: 2,
      },
      {
        letter: 'E',
        text: 'Membuktikan langsung kelemahan sistem lama yang selama ini dikelola rekan tersebut agar peserta rapat memahami urgensi inovasi Anda.',
        tkpScore: 1,
      },
    ],
    explanation:
      'Opsi A (skor 5) tidak hanya tenang dan berbasis data (seperti opsi B = 4), melainkan juga mampu mengubah pengkritik menjadi mitra kolaborasi untuk menyempurnakan proyek bersama.',
    tutorTrick:
      'Diserang ide di forum -> tenang + jawab dengan data + rangkul pengkritik menjadi mitra penyempurnaan!',
  },
  {
    id: 'tkp-13',
    subtest: 'TKP',
    topic: 'Jejaring Kerja',
    tutorStyle: 'Alfaiz',
    regimeTag: 'ALL',
    prompt:
      'Instansi Anda akan menggelar sosialisasi layanan baru di tingkat kecamatan yang sebelumnya sering sepi peminat karena informasi hanya disebarkan lewat surat edaran resmi. Agar partisipasi dan kepercayaan warga meningkat signifikan, strategi jejaring kerja paling efektif adalah...',
    options: [
      {
        letter: 'A',
        text: 'Menjalin kemitraan sejak tahap perencanaan bersama tokoh masyarakat, Karang Taruna, kader PKK, dan forum UMKM lokal agar materi sosialisasi relevan serta disebarluaskan melalui komunitas terpercaya.',
        tkpScore: 5,
      },
      {
        letter: 'B',
        text: 'Mengirimkan undangan resmi kepada camat dan kepala desa disertai permohonan agar mereka mengerahkan perwakilan warga.',
        tkpScore: 3,
      },
      {
        letter: 'C',
        text: 'Memperbanyak publikasi lewat media sosial resmi instansi dan memasang spanduk di titik strategis kecamatan.',
        tkpScore: 4,
      },
      {
        letter: 'D',
        text: 'Menyediakan suvenir menarik dan konsumsi gratis agar warga tertarik menghadiri acara sosialisasi.',
        tkpScore: 2,
      },
      {
        letter: 'E',
        text: 'Mengubah format acara menjadi daring penuh agar warga tidak perlu meluangkan waktu datang ke balai kecamatan.',
        tkpScore: 1,
      },
    ],
    explanation:
      'Kekuatan jejaring kerja eksternal adalah pelibatan simpul komunitas lokal sejak perencanaan (ko-kreasi), bukan sekadar publikasi satu arah (C = 4) atau pengerahan birokratis (B = 3).',
    tutorTrick:
      'Jejaring Kerja eksternal: gandeng komunitas/tokoh lokal sejak tahap awal, bukan sekadar sebar brosur atau undangan formal!',
  },
  {
    id: 'tkp-14',
    subtest: 'TKP',
    topic: 'Jejaring Kerja',
    tutorStyle: 'Viracun',
    regimeTag: 'ALL',
    prompt:
      'Seorang rekan dari divisi keuangan meminta Anda membocorkan daftar calon penerima bantuan usaha sebelum pengumuman resmi karena salah satu kerabatnya ingin mengetahui apakah perlu memperbarui dokumen bank. Sikap Anda...',
    options: [
      {
        letter: 'A',
        text: 'Menolak permintaan tersebut dengan sopan karena data belum bersifat publik, namun menginformasikan jadwal resmi pengumuman dan mekanisme pembaruan dokumen yang berlaku umum bagi semua pendaftar.',
        tkpScore: 5,
      },
      {
        letter: 'B',
        text: 'Menolaknya dengan halus dan menjelaskan bahwa Anda terikat aturan kerahasiaan data sebelum penetapan resmi.',
        tkpScore: 4,
      },
      {
        letter: 'C',
        text: 'Memberikan petunjuk umum saja apakah kerabatnya perlu bersiap atau tidak tanpa mengirim dokumen daftar resmi.',
        tkpScore: 2,
      },
      {
        letter: 'D',
        text: 'Mengarahkannya langsung menemui kepala bidang apabila memang memiliki kepentingan dinas atas data tersebut.',
        tkpScore: 3,
      },
      {
        letter: 'E',
        text: 'Membantunya memeriksa satu nama saja demi menjaga hubungan baik antar-divisi keuangan dan pelayanan.',
        tkpScore: 1,
      },
    ],
    explanation:
      'Jejaring kerja yang baik tetap berdiri di atas etika dan kerahasiaan data. Opsi A (skor 5) menjaga kerahasiaan data sekaligus tetap menjaga relasi kolegial dengan memberi info prosedur publik yang sah.',
    tutorTrick:
      'Menjaga jejaring ≠ mengorbankan kerahasiaan data! Tolak akses data privat secara santun + beri informasi prosedur resmi yang terbuka untuk umum.',
  },
  {
    id: 'tkp-15',
    subtest: 'TKP',
    topic: 'Jejaring Kerja',
    tutorStyle: 'Sang Tutor',
    regimeTag: 'ALL',
    prompt:
      'Setelah acara pelatihan bersama tiga instansi mitra selesai sukses, Anda menerima laporan bahwa sebagian data kontak peserta dari instansi mitra belum terhimpun untuk tindak lanjut sertifikat dan forum alumni. Langkah terbaik Anda adalah...',
    options: [
      {
        letter: 'A',
        text: 'Mengirimkan ucapan terima kasih beserta ringkasan hasil kegiatan kepada koordinator tiap instansi mitra, lalu memfasilitasi pemutakhiran kontak untuk tindak lanjut sertifikat dan komunitas praktik berkelanjutan.',
        tkpScore: 5,
      },
      {
        letter: 'B',
        text: 'Menghubungi panitia dari masing-masing instansi mitra untuk meminta kelengkapan daftar hadir agar sertifikat segera terbit.',
        tkpScore: 4,
      },
      {
        letter: 'C',
        text: 'Mengirimkan sertifikat secara kolektif kepada kepala bagian umum masing-masing instansi agar dibagikan sendiri.',
        tkpScore: 3,
      },
      {
        letter: 'D',
        text: 'Menunggu hingga ada peserta mitra yang menghubungi kantor untuk menanyakan sertifikatnya.',
        tkpScore: 1,
      },
      {
        letter: 'E',
        text: 'Mengunggah tautan pengisian data ulang di media sosial resmi instansi Anda tanpa menghubungi koordinator mitra.',
        tkpScore: 2,
      },
    ],
    explanation:
      'Jejaring kerja tidak berhenti saat acara berakhir, melainkan dirawat melalui apresiasi, penyelesaian komitmen (sertifikat), dan pemeliharaan forum kolaborasi berkelanjutan (opsi A = 5).',
    tutorTrick:
      'Prinsip Jejaring Kerja: rawat hubungan PASCA-kegiatan (apresiasi + tindak lanjut berkelanjutan), bukan hanya saat acara berlangsung!',
  },

  // SOSIAL BUDAYA (7)
  {
    id: 'tkp-16',
    subtest: 'TKP',
    topic: 'Sosial Budaya',
    tutorStyle: 'Alfaiz',
    regimeTag: 'ALL',
    prompt:
      'Anda ditempatkan di daerah dengan tradisi gotong royong dan upacara adat yang sering berlangsung pada hari kerja sehingga beberapa staf lokal kerap meminta izin lebih awal, sementara target pelayanan masyarakat tetap harus tercapai. Sebagai pejabat baru di wilayah tersebut, sikap Anda adalah...',
    options: [
      {
        letter: 'A',
        text: 'Menghormati tradisi lokal dan berdialog bersama tim untuk menyusun jadwal piket bergantian serta pengaturan waktu kerja yang tetap memenuhi target jam layanan sesuai regulasi ASN.',
        tkpScore: 5,
      },
      {
        letter: 'B',
        text: 'Mengizinkan staf lokal menghadiri kegiatan adat dengan syarat menyelesaikan seluruh pekerjaan masing-masing lebih awal.',
        tkpScore: 4,
      },
      {
        letter: 'C',
        text: 'Mewajibkan seluruh pegawai mengikuti jam kerja standar nasional secara kaku tanpa pengecualian kegiatan adat.',
        tkpScore: 2,
      },
      {
        letter: 'D',
        text: 'Ikut menghadiri seluruh upacara adat warga sekaligus menutup loket sementara agar kantor dianggap menghormati budaya lokal.',
        tkpScore: 1,
      },
      {
        letter: 'E',
        text: 'Menyerahkan pengaturan izin adat sepenuhnya kepada senior putra daerah agar Anda tidak dianggap ikut campur.',
        tkpScore: 3,
      },
    ],
    explanation:
      'Opsi A (skor 5) memadukan sensitivitas sosial budaya (dialog & penghargaan tradisi) dengan akuntabilitas layanan publik dan aturan kepegawaian (sistem piket bergantian).',
    tutorTrick:
      'Sosial Budaya vs Jam Kerja: hormati kearifan lokal DENGAN sistem piket/koordinasi agar pelayanan publik tidak pernah kosong!',
  },
  {
    id: 'tkp-17',
    subtest: 'TKP',
    topic: 'Sosial Budaya',
    tutorStyle: 'Viracun',
    regimeTag: 'ALL',
    prompt:
      'Di ruang makan kantor, dua rekan kerja mulai memperdebatkan kebiasaan kuliner dan cara berbicara salah satu rekan baru yang berasal dari provinsi lain dengan nada candaan, namun rekan baru tersebut terlihat mulai terdiam dan tidak nyaman. Sebagai rekan yang menyaksikan situasi tersebut, tindakan Anda...',
    options: [
      {
        letter: 'A',
        text: 'Mencairkan suasana secara hangat dengan mengalihkan obrolan ke hal positif yang inklusif, mengajak rekan baru ikut berbagi cerita kebudayaan daerahnya dengan bangga, lalu mengingatkan kedua rekan secara empat mata agar lebih peka.',
        tkpScore: 5,
      },
      {
        letter: 'B',
        text: 'Mengingatkan kedua rekan tersebut di tempat agar tidak menjadikan perbedaan suku dan logat sebagai bahan candaan.',
        tkpScore: 4,
      },
      {
        letter: 'C',
        text: 'Mengajak rekan baru tersebut pindah meja terlebih dahulu untuk menenangkannya.',
        tkpScore: 3,
      },
      {
        letter: 'D',
        text: 'Ikut tersenyum tipis agar suasana kantor tidak menjadi tegang sambil berharap mereka segera selesai makan.',
        tkpScore: 1,
      },
      {
        letter: 'E',
        text: 'Melaporkan kejadian candaan tersebut langsung kepada kepala bagian kepegawaian sebagai dugaan perundungan.',
        tkpScore: 2,
      },
    ],
    explanation:
      'Opsi B (skor 4) tegas namun berisiko memicu defensif di depan umum; Opsi A (skor 5) lebih cerdas secara sosial budaya: melindungi martabat rekan baru di tempat, mencairkan suasana inklusif, dan menegur secara personal agar tidak mempermalukan di muka umum.',
    tutorTrick:
      'Candaan sensitif suku/budaya: selamatkan kenyamanan korban di depan + edukasi pelaku secara personal agar tidak memicu konfrontasi terbuka!',
  },
  {
    id: 'tkp-18',
    subtest: 'TKP',
    topic: 'Sosial Budaya',
    tutorStyle: 'Sang Tutor',
    regimeTag: 'ALL',
    prompt:
      'Dalam program penyuluhan kesehatan ibu dan anak di desa adat, sebagian warga menolak jadwal pemeriksaan medis modern karena menganggap proses tersebut bertentangan dengan pantangan leluhur setempat. Pendekatan terbaik Anda adalah...',
    options: [
      {
        letter: 'A',
        text: 'Berdialog dengan tokoh adat dan dukun/sesepuh setempat untuk memahami kekhawatiran warga, menjelaskan kesesuaian medis dengan nilai menjaga keselamatan jiwa, serta menyepakati tata cara pemeriksaan yang menghormati adab lokal.',
        tkpScore: 5,
      },
      {
        letter: 'B',
        text: 'Menyampaikan materi ilmiah secara berulang-ulang dengan bahasa yang lebih sederhana agar warga yakin terhadap manfaat medis modern.',
        tkpScore: 4,
      },
      {
        letter: 'C',
        text: 'Menggandeng aparat desa untuk mewajibkan warga hadir dalam pemeriksaan medis demi keselamatan ibu dan anak.',
        tkpScore: 2,
      },
      {
        letter: 'D',
        text: 'Mengalihkan fokus program terlebih dahulu ke dusun tetangga yang lebih terbuka sambil menunggu sikap warga berubah.',
        tkpScore: 3,
      },
      {
        letter: 'E',
        text: 'Meminta warga menandatangani surat penolakan medis agar dinas kesehatan terbebas dari tanggung jawab hukum.',
        tkpScore: 1,
      },
    ],
    explanation:
      'Perubahan sosial di masyarakat adat membutuhkan jembatan budaya (melibatkan tokoh adat/sesepuh) dan penyesuaian cara penyampaian tanpa mengorbankan standar kesehatan.',
    tutorTrick:
      'Penolakan program pemerintah berbasis budaya/adat -> gandeng tokoh adat + dialog + adaptasi pendekatan tanpa memaksa!',
  },
  {
    id: 'tkp-19',
    subtest: 'TKP',
    topic: 'Sosial Budaya',
    tutorStyle: 'BKN Resmi',
    regimeTag: 'ALL',
    prompt:
      'Unit kerja Anda menerapkan kebijakan baru rapat tanpa kertas dan tanpa hidangan kemasan plastik sekali pakai. Namun sebagian pegawai senior merasa acara terasa kurang menghormati tamu apabila tidak menyajikan kotak kudapan kemasan seperti biasanya. Sikap Anda sebagai penggagas budaya kerja ramah lingkungan adalah...',
    options: [
      {
        letter: 'A',
        text: 'Menghormati niat baik memuliakan tamu sambil menginisiasi penyajian kudapan menggunakan wadah guna ulang/piring saji lokal sehingga nilai kesantunan tetap terjaga sekaligus mengurangi sampah plastik.',
        tkpScore: 5,
      },
      {
        letter: 'B',
        text: 'Menjelaskan manfaat lingkungan dari pengurangan plastik pada rapat evaluasi dan meminta pegawai senior bersabar menyesuaikan diri.',
        tkpScore: 4,
      },
      {
        letter: 'C',
        text: 'Tetap mengizinkan kotak kemasan plastik khusus apabila yang hadir adalah tamu pimpinan dari luar instansi.',
        tkpScore: 3,
      },
      {
        letter: 'D',
        text: 'Menerapkan aturan nol plastik secara ketat dengan meminta bagian umum meniadakan seluruh kudapan rapat.',
        tkpScore: 2,
      },
      {
        letter: 'E',
        text: 'Membatalkan kebijakan ramah lingkungan sampai seluruh pegawai menyatakan setuju secara tertulis.',
        tkpScore: 1,
      },
    ],
    explanation:
      'Opsi A (skor 5) memadukan budaya keramahtamahan lokal (memuliakan tamu) dengan inovasi berkelanjutan (wadah guna ulang) tanpa membenturkan tradisi dan modernisasi.',
    tutorTrick:
      'Konflik kebiasaan lama vs inovasi baru -> cari jalan tengah yang MEMPERTAHANKAN nilai luhur (hormat tamu) dengan CARA baru!',
  },
  {
    id: 'tkp-20',
    subtest: 'TKP',
    topic: 'Sosial Budaya',
    tutorStyle: 'Alfaiz',
    regimeTag: 'ALL',
    prompt:
      'Menjelang beberapa hari besar keagamaan yang berdekatan di bulan yang sama, pengurus kerohanian kantor mengusulkan penggunaan ruang serbaguna utama dengan jadwal yang beririsan. Bagaimana langkah terbaik Anda sebagai koordinator fasilitas umum?',
    options: [
      {
        letter: 'A',
        text: 'Mengundang seluruh perwakilan pengurus kerohanian duduk bersama, menyusun jadwal pemakaian serta tata kelola ruangan yang adil dan saling mendukung sehingga seluruh perayaan berjalan khidmat.',
        tkpScore: 5,
      },
      {
        letter: 'B',
        text: 'Menggunakan prinsip siapa yang mengajukan surat peminjaman ruang terlebih dahulu untuk ruang utama, dan mencarikan ruang lain untuk yang belakangan.',
        tkpScore: 4,
      },
      {
        letter: 'C',
        text: 'Memberikan prioritas ruang utama kepada kegiatan keagamaan dengan jumlah peserta terbanyak.',
        tkpScore: 3,
      },
      {
        letter: 'D',
        text: 'Menyerahkan keputusan penetapan jadwal langsung kepada kepala kantor tanpa melibatkan pengurus kerohanian.',
        tkpScore: 2,
      },
      {
        letter: 'E',
        text: 'Melarang penggunaan ruang serbaguna untuk kegiatan keagamaan agar kantor tetap netral.',
        tkpScore: 1,
      },
    ],
    explanation:
      'Musyawarah lintas kelompok untuk pengaturan fasilitas bersama menumbuhkan saling pengertian dan kerukunan nyata di lingkungan kerja (opsi A = 5), lebih harmonis daripada aturan mekanis "siapa cepat dia dapat" (opsi B = 4).',
    tutorTrick:
      'Pengaturan hari besar/fasilitas antarumat di kantor -> musyawarahkan bersama secara adil & setara!',
  },
  {
    id: 'tkp-21',
    subtest: 'TKP',
    topic: 'Sosial Budaya',
    tutorStyle: 'Viracun',
    regimeTag: 'ALL',
    prompt:
      'Anda melihat ketegangan kecil antara kelompok pegawai muda yang terbiasa berkomunikasi cepat lewat grup pesan singkat pada malam hari dengan pegawai senior yang merasa waktu istirahat keluarga mereka terganggu oleh pesan kerja non-darurat. Sebagai bagian dari tim, sikap terbaik Anda adalah...',
    options: [
      {
        letter: 'A',
        text: 'Mengusulkan kesepakatan bersama mengenai etika jam komunikasi kerja lintas generasi (kapan pesan rutin dikirim vs situasi darurat) agar saling menghormati batas pribadi dan produktivitas tim tetap terjaga.',
        tkpScore: 5,
      },
      {
        letter: 'B',
        text: 'Menyarankan rekan-rekan muda menjadwalkan pengiriman pesan (schedule send) untuk pagi hari kerja berikutnya agar tidak mengganggu malam pegawai senior.',
        tkpScore: 4,
      },
      {
        letter: 'C',
        text: 'Meminta pegawai senior menonaktifkan notifikasi grup kerja setelah jam pulang kantor.',
        tkpScore: 3,
      },
      {
        letter: 'D',
        text: 'Membuat dua grup terpisah bagi tim lapangan dan tim administrasi agar komunikasi lebih tersegmentasi.',
        tkpScore: 2,
      },
      {
        letter: 'E',
        text: 'Membiarkan saja karena setiap pegawai seharusnya siap dihubungi kapan pun oleh instansi.',
        tkpScore: 1,
      },
    ],
    explanation:
      'Opsi A (skor 5) membangun konsensus budaya kerja antargenerasi secara menyeluruh, sedangkan Opsi B (skor 4) bagus secara taktis pribadi tetapi belum menjadi norma tim bersama.',
    tutorTrick:
      'Gesekan lintas generasi di kantor -> bangun kesepakatan etika kerja bersama yang adil bagi kedua generasi!',
  },
  {
    id: 'tkp-22',
    subtest: 'TKP',
    topic: 'Sosial Budaya',
    tutorStyle: 'Sang Tutor',
    regimeTag: 'ALL',
    prompt:
      'Saat mengikuti kegiatan bakti sosial instansi di permukiman padat, beberapa rekan kerja mengeluh keras mengenai aroma lingkungan dan tampak enggan berinteraksi langsung dengan warga, sehingga warga mulai merasa canggung. Tindakan Anda...',
    options: [
      {
        letter: 'A',
        text: 'Tetap menyapa warga dengan hangat dan ikut membantu di lapangan, sambil mengajak rekan-rekan dengan nada positif untuk berbaur dan berfokus pada empati terhadap kondisi warga.',
        tkpScore: 5,
      },
      {
        letter: 'B',
        text: 'Menjalin interaksi ramah dengan warga seorang diri agar citra instansi di mata masyarakat tetap terjaga.',
        tkpScore: 4,
      },
      {
        letter: 'C',
        text: 'Mengusulkan kepada koordinator acara agar rekan yang kurang nyaman ditugaskan di bagian logistik kendaraan saja.',
        tkpScore: 3,
      },
      {
        letter: 'D',
        text: 'Mempersingkat durasi kegiatan di lokasi agar seluruh tim segera kembali ke kantor sebelum siang.',
        tkpScore: 2,
      },
      {
        letter: 'E',
        text: 'Menegur rekan-rekan Anda dengan nada keras di hadapan warga agar mereka segera bersikap profesional.',
        tkpScore: 1,
      },
    ],
    explanation:
      'Memberi teladan keramahan sekaligus mengajak rekan berempati secara positif memulihkan kehangatan sosial tanpa mempermalukan rekan di hadapan warga.',
    tutorTrick:
      'TKP Sosial Budaya: beri teladan + ajak rekan berbaur penuh empati, hindari menegur keras di depan masyarakat.',
  },

  // TIK (8 - Diperluas Kisi-Kisi 2026: Keamanan Siber, Etika AI, Cloud!)
  {
    id: 'tkp-23',
    subtest: 'TKP',
    topic: 'TIK',
    tutorStyle: 'Alfaiz',
    regimeTag: '2026',
    prompt:
      'Menjelang batas akhir rapat pimpinan, seorang rekan menyarankan mengunggah dokumen draf anggaran yang masih memuat data NIK dan rekening calon penerima bantuan ke layanan chatbot AI publik agar cepat dibuatkan ringkasan eksekutifnya. Sikap Anda...',
    options: [
      {
        letter: 'A',
        text: 'Melarang pengunggahan data sensitif tersebut ke AI publik karena melanggar perlindungan data pribadi, lalu membantu membuat ringkasan memakai fitur AI internal resmi yang terotentikasi atau menyaring/menganonimkan seluruh data pribadi terlebih dahulu sebelum pengolahan.',
        tkpScore: 5,
      },
      {
        letter: 'B',
        text: 'Menolak penggunaan AI publik untuk dokumen tersebut dan menyusun ringkasan secara manual bersama rekan tersebut agar data tetap aman.',
        tkpScore: 4,
      },
      {
        letter: 'C',
        text: 'Menggunakan AI publik hanya untuk meringkas narasi umum sambil memotong bagian tabel NIK dan nomor rekening secara terburu-buru.',
        tkpScore: 3,
      },
      {
        letter: 'D',
        text: 'Mengunggahnya melalui mode penyamaran (incognito) browser agar riwayat percakapan tidak tersimpan di akun kantor.',
        tkpScore: 2,
      },
      {
        letter: 'E',
        text: 'Mengunggah langsung saja asalkan mencentang opsi tidak membagikan percakapan setelahnya agar rapat tidak terlambat.',
        tkpScore: 1,
      },
    ],
    explanation:
      'Dalam kisi-kisi TIK 2026, etika pemanfaatan AI dan UU Perlindungan Data Pribadi (UU PDP) sangat krusial: data sensitif/pribadi dilarang masuk ke layanan AI eksternal publik. Opsi A (skor 5) paling unggul karena menjaga kepatuhan keamanan data sekaligus tetap adaptif teknologi secara aman (anonimisasi/sistem internal). Opsi B (skor 4) aman tetapi kurang adaptif teknologi.',
    tutorTrick:
      'Soal Etika AI & TIK 2026: JANGAN pernah input NIK/data rahasia ke AI publik (mode incognito tetap mengirim data ke server eksternal!). Pilih aman + adaptif.',
  },
  {
    id: 'tkp-24',
    subtest: 'TKP',
    topic: 'TIK',
    tutorStyle: 'Viracun',
    regimeTag: '2026',
    prompt:
      'Anda menerima surel berlogo kementerian yang sangat mirip domain resmi (namun berakhiran `.go-id.info`), berisi instruksi mendesak pemutakhiran kata sandi akun kepegawaian dalam 2 jam agar gaji tidak tertunda. Di grup kantor, seorang staf mengaku baru saja mengklik tautan itu dan memasukkan PIN-nya. Tindakan paling tepat dan cepat Anda adalah...',
    options: [
      {
        letter: 'A',
        text: 'Tidak mengklik tautan itu, segera memandu rekan yang terlanjur mengisi data untuk langsung mengganti kata sandi dan mengaktifkan MFA, lalu melapor ke tim CSIRT/IT serta menyebarkan peringatan resmi agar pegawai lain waspada.',
        tkpScore: 5,
      },
      {
        letter: 'B',
        text: 'Menghapus surel tersebut dan segera mengingatkan seluruh rekan di grup kerja agar tidak membuka surel phising serupa.',
        tkpScore: 4,
      },
      {
        letter: 'C',
        text: 'Menyuruh staf yang terlanjur mengisi data menunggu apakah ada notifikasi perubahan akun sebelum melapor ke tim IT.',
        tkpScore: 2,
      },
      {
        letter: 'D',
        text: 'Membalas surel pengirim untuk memastikan kebenaran alamat domain yang digunakan.',
        tkpScore: 1,
      },
      {
        letter: 'E',
        text: 'Meneruskan surel tersebut ke beberapa rekan IT untuk dianalisis terlebih dahulu tanpa memperingatkan grup kantor agar tidak panik.',
        tkpScore: 3,
      },
    ],
    explanation:
      'Insiden phishing membutuhkan respons berjenjang: penyelamatan segera korban yang sudah terdampak (ganti sandi + aktifkan MFA/2FA), pelaporan ke tim keamanan siber (CSIRT/IT), serta peringatan cepat ke seluruh pegawai (opsi A = 5).',
    tutorTrick:
      'Insiden phishing dengan korban di grup -> Selamatkan akun korban (ganti sandi + MFA) + lapor tim IT + beri peringatan menyeluruh!',
  },
  {
    id: 'tkp-25',
    subtest: 'TKP',
    topic: 'TIK',
    tutorStyle: 'Sang Tutor',
    regimeTag: '2026',
    prompt:
      'Instansi Anda beralih ke sistem kerja kolaborasi berbasis cloud dengan pembatasan hak akses dokumen. Namun beberapa rekan masih menyimpan laporan sensitif di flashdisk pribadi dan membagikan tautan cloud dengan pengaturan "siapa saja yang memiliki tautan dapat mengedit" demi kepraktisan. Sikap Anda...',
    options: [
      {
        letter: 'A',
        text: 'Menggunakan standar hak akses minimum sesuai otorisasi, mengingatkan rekan secara persuasif risiko kebocoran tautan publik serta flashdisk, dan membuatkan panduan ringkas cara berbagi akses cloud yang aman namun tetap praktis.',
        tkpScore: 5,
      },
      {
        letter: 'B',
        text: 'Menerapkan pengaturan izin ketat pada seluruh dokumen yang Anda kelola dan mengingatkan rekan agar tidak menggunakan flashdisk pribadi.',
        tkpScore: 4,
      },
      {
        letter: 'C',
        text: 'Melaporkan kebiasaan berbagi tautan bebas tersebut dalam rapat evaluasi bulanan agar dibuatkan sanksi disiplin.',
        tkpScore: 3,
      },
      {
        letter: 'D',
        text: 'Tetap menggunakan flashdisk hanya saat jaringan internet kantor melambat asalkan segera dihapus keesokan harinya.',
        tkpScore: 2,
      },
      {
        letter: 'E',
        text: 'Mengikuti kebiasaan tim memakai tautan terbuka agar alur pengisian data antarsubbagian berjalan cepat.',
        tkpScore: 1,
      },
    ],
    explanation:
      'Budaya keamanan informasi dibangun lewat teladan kepatuhan (principle of least privilege), edukasi persuasif, serta pembuatan panduan praktis yang menghilangkan alasan "ribet" (opsi A = 5).',
    tutorTrick:
      'Prinsip Cloud TIK: beri akses sesuai kewenangan (need-to-know) + edukasi rekan dengan panduan praktis!',
  },
  {
    id: 'tkp-26',
    subtest: 'TKP',
    topic: 'TIK',
    tutorStyle: 'BKN Resmi',
    regimeTag: '2026',
    prompt:
      'Anda melihat seorang rekan menggunakan perangkat lunak bajakan yang diunduh dari situs tidak resmi pada komputer kerja untuk mengolah grafik laporan, karena aplikasi berlisensi kantor dianggap terlalu rumit. Tindakan terbaik Anda adalah...',
    options: [
      {
        letter: 'A',
        text: 'Menjelaskan risiko malware dan pelanggaran hak cipta di perangkat dinas, merekomendasikan alternatif perangkat lunak sumber terbuka/resmi yang ringan dan aman, serta mengajukan permintaan pelatihan singkat ke tim IT.',
        tkpScore: 5,
      },
      {
        letter: 'B',
        text: 'Mengingatkannya untuk segera menghapus perangkat lunak bajakan tersebut dan memakai aplikasi berlisensi yang sudah disediakan kantor.',
        tkpScore: 4,
      },
      {
        letter: 'C',
        text: 'Memintanya mengolah grafik tersebut di laptop pribadinya saja di rumah supaya komputer kantor tetap aman.',
        tkpScore: 2,
      },
      {
        letter: 'D',
        text: 'Melaporkan komputer rekan tersebut ke tim IT agar dilakukan pemindaian antivirus dan pemblokiran situs.',
        tkpScore: 3,
      },
      {
        letter: 'E',
        text: 'Membiarkannya asalkan antivirus komputer kantor dalam keadaan aktif setiap hari.',
        tkpScore: 1,
      },
    ],
    explanation:
      'Opsi A (skor 5) menjawab keamanan siber, etika HAKI, dan akar masalahnya (kerumitan alat) lewat rekomendasi software resmi/open-source yang aman serta pelatihan.',
    tutorTrick:
      'Software bajakan di PC kantor -> tolak karena risiko malware & legalitas + arahkan ke aplikasi resmi/open-source + bantu pelatihan!',
  },
  {
    id: 'tkp-27',
    subtest: 'TKP',
    topic: 'TIK',
    tutorStyle: 'Alfaiz',
    regimeTag: '2026',
    prompt:
      'Saat mengerjakan proyek dengan alat bantu AI generatif yang diperbolehkan untuk menyusun kerangka naskah kebijakan umum, Anda mendapati AI tersebut mencantumkan kutipan nomor peraturan dan data statistik yang terdengar meyakinkan. Sikap profesional Anda sebelum memasukkannya ke draf resmi adalah...',
    options: [
      {
        letter: 'A',
        text: 'Memverifikasi setiap nomor peraturan, isi pasal, serta angka statistik ke sumber basis data resmi negara (JDIH/BPS) karena AI rentan mengalami halusinasi fakta, lalu menyunting draf sesuai tanggung jawab penulis.',
        tkpScore: 5,
      },
      {
        letter: 'B',
        text: 'Memeriksa ulang bagian angka statistik yang terlihat janggal dan mempertahankan kutipan peraturan yang sudah tampak sesuai konteks.',
        tkpScore: 3,
      },
      {
        letter: 'C',
        text: 'Meminta AI tersebut menampilkan sumber tautan referensi lalu langsung menyalinnya apabila nama lembaganya terlihat kredibel.',
        tkpScore: 2,
      },
      {
        letter: 'D',
        text: 'Menolak menggunakan bantuan AI sama sekali dan menulis seluruh kerangka dari nol meski waktu sangat terbatas.',
        tkpScore: 4,
      },
      {
        letter: 'E',
        text: 'Menggunakan hasil naskah tersebut apa adanya dengan memberi catatan bahwa naskah disusun berbantuan AI.',
        tkpScore: 1,
      },
    ],
    explanation:
      'Kisi-kisi TIK 2026 menguji literasi AI yang kritis: manusia tetap memegang akuntabilitas penuh (human-in-the-loop) dan wajib memverifikasi seluruh klaim faktual/regulasi ke sumber primer resmi (JDIH/BPS). Opsi D (skor 4) aman tetapi kurang memanfaatkan efisiensi teknologi secara bertanggung jawab.',
    tutorTrick:
      'Etika AI di birokrasi: AI hanya alat bantu draf—VERIFIKASI wajib 100% ke sumber resmi (JDIH/BPS) untuk cegah halusinasi!',
  },
  {
    id: 'tkp-28',
    subtest: 'TKP',
    topic: 'TIK',
    tutorStyle: 'Viracun',
    regimeTag: '2026',
    prompt:
      'Instansi Anda meluncurkan aplikasi layanan baru berbasis ponsel, namun selama dua minggu pertama banyak pegawai senior dan warga mengeluh sering salah menekan menu dan mengalami kendala login. Sebagai salah satu tim pengembang/pendamping sistem, respons terbaik Anda adalah...',
    options: [
      {
        letter: 'A',
        text: 'Menghimpun poin kendala terbanyak dari pegawai maupun warga, membuatkan video/panduan langkah bergambar singkat yang mudah diikuti, serta mengusulkan perbaikan antarmuka (UI/UX) kepada tim pengembang.',
        tkpScore: 5,
      },
      {
        letter: 'B',
        text: 'Membantu secara sabar setiap pegawai senior yang bertanya langsung hingga mereka lancar mengoperasikan aplikasi baru tersebut.',
        tkpScore: 4,
      },
      {
        letter: 'C',
        text: 'Menyebarkan buku panduan teknis lengkap berformat PDF berisi puluhan halaman di grup pegawai.',
        tkpScore: 3,
      },
      {
        letter: 'D',
        text: 'Menjelaskan kepada pengeluh bahwa setiap transisi sistem baru memang butuh waktu adaptasi beberapa bulan.',
        tkpScore: 2,
      },
      {
        letter: 'E',
        text: 'Mengusulkan pengembalian sementara ke sistem lama sambil menunggu seluruh pengguna mahir teknologi.',
        tkpScore: 1,
      },
    ],
    explanation:
      'Opsi A (skor 5) menggabungkan pendampingan praktis (panduan visual singkat) dan perbaikan desain produk berbasis umpan balik pengguna, melampaui bantuan satu per satu yang reaktif (opsi B = 4).',
    tutorTrick:
      'Kendala adopsi aplikasi baru -> kumpulkan umpan balik + buat panduan sederhana + perbaiki UX-nya!',
  },
  {
    id: 'tkp-29',
    subtest: 'TKP',
    topic: 'TIK',
    tutorStyle: 'Sang Tutor',
    regimeTag: '2026',
    prompt:
      'Saat sedang bekerja dari ruang publik (kafe/bandara) untuk menyelesaikan laporan mendesak, jaringan Wi-Fi gratis terbuka tersedia tanpa kata sandi, sementara Anda harus mengakses portal intranet kepegawaian. Langkah paling aman dan profesional adalah...',
    options: [
      {
        letter: 'A',
        text: 'Menghindari Wi-Fi publik terbuka, menggunakan tethering jaringan seluler pribadi ditambah VPN resmi instansi sebelum mengakses portal intranet, serta mengaktifkan kunci layar otomatis.',
        tkpScore: 5,
      },
      {
        letter: 'B',
        text: 'Menggunakan hotspot/tethering seluler pribadi saja untuk menyelesaikan pengiriman laporan tanpa menyentuh Wi-Fi publik.',
        tkpScore: 4,
      },
      {
        letter: 'C',
        text: 'Tetap menggunakan Wi-Fi publik asalkan situs portal memakai protokol HTTPS dan memakai mode penyamaran.',
        tkpScore: 3,
      },
      {
        letter: 'D',
        text: 'Mengunduh seluruh data intranet lebih dulu memakai Wi-Fi publik lalu mematikannya saat membaca data.',
        tkpScore: 2,
      },
      {
        letter: 'E',
        text: 'Menggunakan Wi-Fi publik agar hemat kuota pribadi karena pekerjaan tersebut untuk kepentingan dinas.',
        tkpScore: 1,
      },
    ],
    explanation:
      'Wi-Fi publik terbuka rawan penyadapan (Man-in-the-Middle) dan rogue access point. Kombinasi jaringan seluler pribadi + VPN resmi + pengamanan fisik layar merupakan praktik keamanan siber terbaik (opsi A = 5).',
    tutorTrick:
      'Wi-Fi publik terbuka untuk data kerja = BAHAYA! Gunakan hotspot pribadi + VPN resmi instansi.',
  },
  {
    id: 'tkp-30',
    subtest: 'TKP',
    topic: 'TIK',
    tutorStyle: 'BKN Resmi',
    regimeTag: '2026',
    prompt:
      'Pencatatan persediaan logistik di gudang kantor selama ini masih menggunakan buku tulis sehingga tiap bulan terjadi selisih hitung saat audit dan menyulitkan penelusuran stok. Meskipun anggaran pembelian aplikasi berbayar belum tersedia tahun ini, inisiatif TIK terbaik Anda adalah...',
    options: [
      {
        letter: 'A',
        text: 'Merancang templat pencatatan stok otomatis berbasis spreadsheet/cloud gratis milik instansi dengan validasi input serta jejak riwayat ubah, lalu melatih petugas gudang menggunakannya bersama.',
        tkpScore: 5,
      },
      {
        letter: 'B',
        text: 'Mengetik ulang catatan buku tulis ke dalam berkas Excel lokal di komputer setiap akhir minggu agar lebih rapi saat audit.',
        tkpScore: 4,
      },
      {
        letter: 'C',
        text: 'Mengajukan proposal pengadaan sistem aplikasi gudang berbayar untuk dianggarkan pada tahun anggaran berikutnya.',
        tkpScore: 3,
      },
      {
        letter: 'D',
        text: 'Menambah kolom tanda tangan pemeriksa di buku tulis agar lebih teliti sebelum barang keluar.',
        tkpScore: 2,
      },
      {
        letter: 'E',
        text: 'Meminta petugas gudang lebih teliti menulis angka di buku catatan karena keterbatasan anggaran IT.',
        tkpScore: 1,
      },
    ],
    explanation:
      'Pemanfaatan TIK tidak menunggu anggaran besar: solusi kreatif menggunakan alat digital/cloud yang sudah tersedia + jejak audit + pelatihan tim menyelesaikan masalah selisih hitung sejak sekarang (opsi A = 5).',
    tutorTrick:
      'Keterbatasan anggaran IT bukan alasan mandek! Gunakan alat cloud/spreadsheet yang ada + libatkan tim lewat pelatihan.',
  },

  // PROFESIONALISME (8)
  {
    id: 'tkp-31',
    subtest: 'TKP',
    topic: 'Profesionalisme',
    tutorStyle: 'Alfaiz',
    regimeTag: 'ALL',
    prompt:
      'Anda memiliki dua tugas mendesak yang jatuh tempo hari ini: (1) mengunggah laporan realisasi bulanan sebelum sistem pusat tutup pukul 16.00, dan (2) memeriksa kelengkapan berkas warga yang baru tiba pukul 14.30 sesuai target layanan harian. Di saat yang sama, seorang rekan meminta bantuan Anda mereview draf presentasinya untuk lusa. Langkah manajemen prioritas paling profesional adalah...',
    options: [
      {
        letter: 'A',
        text: 'Menyusun urutan eksekusi: memfinalkan dan mengunggah laporan berbatas waktu sistem pukul 16.00, langsung menuntaskan verifikasi berkas layanan warga sebelum jam operasional berakhir, dan menjadwalkan bantuan review draf rekan keesokan harinya dengan penjelasan jujur.',
        tkpScore: 5,
      },
      {
        letter: 'B',
        text: 'Menyelesaikan berkas layanan warga terlebih dahulu karena menyangkut publik langsung, lalu mengebut unggah laporan sistem hingga mendekati pukul 16.00.',
        tkpScore: 4,
      },
      {
        letter: 'C',
        text: 'Mencicil ketiga pekerjaan secara bergantian agar semua pihak merasa tetap diperhatikan tepat waktu.',
        tkpScore: 2,
      },
      {
        letter: 'D',
        text: 'Meminta izin atasan untuk mengalihkan pemeriksaan berkas warga ke rekan lain agar Anda fokus mengunggah laporan dan membantu draf presentasi.',
        tkpScore: 3,
      },
      {
        letter: 'E',
        text: 'Membantu draf rekan lebih dahulu karena paling cepat selesai sehingga pikiran lebih tenang mengerjakan laporan.',
        tkpScore: 1,
      },
    ],
    explanation:
      'Matriks Eisenhower profesional: pisahkan tugas Mendesak-Kritis (tenggat sistem keras + hak layanan harian) dari tugas Non-Mendesak (lusa). Opsi A (skor 5) mengatur urutan rasional berdasarkan batas waktu keras tanpa mengorbankan layanan warga maupun berjanji palsu ke rekan.',
    tutorTrick:
      'Prioritas Profesionalisme: tenggat keras sistem + pelayanan publik harian > permintaan rekan yang masih lusa!',
  },
  {
    id: 'tkp-32',
    subtest: 'TKP',
    topic: 'Profesionalisme',
    tutorStyle: 'Viracun',
    regimeTag: 'ALL',
    prompt:
      'Saat memeriksa ulang laporan hasil kerja Anda yang sudah sempat dikirim ke atasan satu jam lalu, Anda menyadari ada kesalahan rumus penjumlahan pada salah satu tabel lampiran yang memengaruhi kesimpulan kecil di ringkasan eksekutif, padahal atasan belum tentu menyadarinya. Sikap paling profesional adalah...',
    options: [
      {
        letter: 'A',
        text: 'Segera mengakui kekeliruan tersebut kepada atasan secara terbuka, menyampaikan versi revisi yang sudah diperiksa ulang seluruh rumusnya, serta menambahkan langkah pengecekan ganda agar tidak terulang.',
        tkpScore: 5,
      },
      {
        letter: 'B',
        text: 'Mengirimkan file revisi terbaru lewat surel dengan catatan singkat "lampiran versi terbaru" tanpa perlu menonjolkan kesalahannya.',
        tkpScore: 4,
      },
      {
        letter: 'C',
        text: 'Menunggu tanggapan atasan terlebih dahulu; jika atasan menanyakan angka tersebut baru Anda jelaskan dan kirim perbaikannya.',
        tkpScore: 2,
      },
      {
        letter: 'D',
        text: 'Mengoreksi angkanya di file cadangan komputer Anda dan membawanya saat rapat pembahasan bila nanti dibutuhkan.',
        tkpScore: 3,
      },
      {
        letter: 'E',
        text: 'Membiarkannya karena selisihnya kecil dan tidak mengubah arah besar kesimpulan laporan.',
        tkpScore: 1,
      },
    ],
    explanation:
      'Profesionalisme berintegritas berani mengakui kesalahan sendiri secara cepat, langsung membawa solusi perbaikan utuh, dan memperbaiki sistem kerja pribadi (pengecekan ganda)—lebih akuntabel daripada sekadar mengganti file diam-diam (opsi B = 4).',
    tutorTrick:
      'Salah sendiri? Jangan tunggu ketahuan atau sembunyikan! Akui jujur + bawa revisi tuntas + perbaiki SOP pengecekan diri.',
  },
  {
    id: 'tkp-33',
    subtest: 'TKP',
    topic: 'Profesionalisme',
    tutorStyle: 'Sang Tutor',
    regimeTag: 'ALL',
    prompt:
      'Anda mendapat tugas memimpin penyusunan kajian kebijakan dengan menggunakan metode analisis statistik terbaru yang belum pernah Anda kuasai selama kuliah, sementara pimpinan memberi waktu dua minggu. Sikap terbaik Anda adalah...',
    options: [
      {
        letter: 'A',
        text: 'Menerima tanggung jawab itu sebagai peluang pengembangan diri, segera belajar intensif dari panduan resmi dan berkonsultasi dengan analis senior/ahli terkait, lalu menyusun linimasa uji coba hasil analisis sebelum batas waktu.',
        tkpScore: 5,
      },
      {
        letter: 'B',
        text: 'Belajar mandiri secara intensif sepulang jam kerja agar mampu menyelesaikannya tepat waktu tanpa merepotkan rekan lain.',
        tkpScore: 4,
      },
      {
        letter: 'C',
        text: 'Meminta izin pimpinan untuk memakai metode lama yang sudah Anda kuasai agar minim risiko kesalahan hitung.',
        tkpScore: 2,
      },
      {
        letter: 'D',
        text: 'Meminta rekan lain yang lebih mahir statistik mengambil alih bagian perhitungan sementara Anda menyusun narasinya.',
        tkpScore: 3,
      },
      {
        letter: 'E',
        text: 'Menolak penugasan tersebut secara jujur karena latar belakang keilmuan Anda tidak sesuai.',
        tkpScore: 1,
      },
    ],
    explanation:
      'ASN profesional memiliki growth mindset: menerima tantangan, belajar cepat, DAN cerdas memanfaatkan mentoring ahli/senior untuk menjamin akurasi hasil (opsi A = 5), bukan mengisolasi diri belajar sendirian (opsi B = 4) atau menolak tantangan (E = 1).',
    tutorTrick:
      'Tugas baru di luar zona nyaman = Terima + Belajar mandiri + Konsultasi ahli demi kualitas akurat!',
  },
  {
    id: 'tkp-34',
    subtest: 'TKP',
    topic: 'Profesionalisme',
    tutorStyle: 'BKN Resmi',
    regimeTag: 'ALL',
    prompt:
      'Pada Jumat sore pukul 16.45, ketika Anda sudah bersiap pulang menghadiri acara keluarga, datang permohonan klarifikasi data darurat dari inspektorat yang dibutuhkan pimpinan untuk rapat pagi Senin dan seluruh rekan satu bidang sudah meninggalkan kantor. Sikap Anda...',
    options: [
      {
        letter: 'A',
        text: 'Menghubungi keluarga dengan sopan menjelaskan keterlambatan sementara, memastikan data akurat dan mengirimkan klarifikasi darurat tersebut tuntas sesuai kebutuhan audit, baru kemudian pulang.',
        tkpScore: 5,
      },
      {
        letter: 'B',
        text: 'Mengumpulkan data mentahnya terlebih dahulu lalu mengirimkan ringkasan awal malam ini dan berjanji merapikannya pada Minggu malam.',
        tkpScore: 4,
      },
      {
        letter: 'C',
        text: 'Menyiapkan bahan data tersebut pada Sabtu pagi di rumah agar acara keluarga sore itu tetap dapat dihadiri tepat waktu.',
        tkpScore: 3,
      },
      {
        letter: 'D',
        text: 'Menghubungi atasan langsung untuk meminta izin menunda pengiriman data hingga Senin pukul 07.30.',
        tkpScore: 2,
      },
      {
        letter: 'E',
        text: 'Menjelaskan kepada pihak inspektorat bahwa jam kerja sudah berakhir dan memintanya menghubungi pada hari kerja berikutnya.',
        tkpScore: 1,
      },
    ],
    explanation:
      'Profesionalisme menuntut tanggung jawab penuh pada situasi darurat organisasi yang menyangkut kepentingan publik/audit, tetap dikomunikasikan secara santun kepada keluarga tanpa menunda kualitas pekerjaan (opsi A = 5).',
    tutorTrick:
      'Tugas mendesak darurat di akhir jam kerja -> selesaikan tuntas dengan kualitas terjaga, komunikasikan baik-baik ke keluarga.',
  },
  {
    id: 'tkp-35',
    subtest: 'TKP',
    topic: 'Profesionalisme',
    tutorStyle: 'Alfaiz',
    regimeTag: 'ALL',
    prompt:
      'Atasan langsung memberikan arahan lisan untuk mengubah urutan prioritas pencairan bantuan agar mendahulukan usulan wilayah tertentu yang sebenarnya belum melengkapi berita acara verifikasi lapangan. Sebagai pelaksana teknis yang profesional, langkah Anda...',
    options: [
      {
        letter: 'A',
        text: 'Menyampaikan secara santun dan berbasis data bahwa usulan tersebut belum memenuhi syarat berita acara sesuai juknis, sekaligus mengajukan rencana percepatan verifikasi lapangan agar bisa diproses sah tanpa melanggar aturan.',
        tkpScore: 5,
      },
      {
        letter: 'B',
        text: 'Menolak arahan lisan tersebut secara sopan dan meminta surat perintah tertulis apabila atasan tetap menghendaki pencairan didahulukan.',
        tkpScore: 4,
      },
      {
        letter: 'C',
        text: 'Melaksanakan perintah atasan demi loyalitas karena atasan pasti sudah mempertimbangkan kebutuhan mendesak di lapangan.',
        tkpScore: 1,
      },
      {
        letter: 'D',
        text: 'Menunda proses seluruh berkas pencairan sambil menunggu berita acara wilayah tersebut selesai menyusul.',
        tkpScore: 2,
      },
      {
        letter: 'E',
        text: 'Meminta pegawai senior lain yang membawahi bidang pencairan agar menyampaikan penolakan tersebut kepada atasan.',
        tkpScore: 3,
      },
    ],
    explanation:
      'Opsi B (skor 4) berisiko terkesan legalistik-kaku ("surat tertulis untuk melanggar juknis tetap keliru!"). Opsi A (skor 5) paling tepat: menjaga integritas regulasi secara santun sekaligus menawarkan solusi percepatan verifikasi yang sah!',
    tutorTrick:
      'Perintah atasan menabrak SOP? Jangan mau meski ada surat perintah tertulis! Tolak santun berbasis juknis + tawarkan solusi percepatan yang SAH.',
  },
  {
    id: 'tkp-36',
    subtest: 'TKP',
    topic: 'Profesionalisme',
    tutorStyle: 'Viracun',
    regimeTag: 'ALL',
    prompt:
      'Selama dua minggu terakhir Anda sedang menghadapi masalah kesehatan ringan anggota keluarga di rumah, sehingga Anda merasa konsentrasi kerja sedikit menurun. Agar kualitas pelayanan dan target kinerja pribadi tetap terjaga, tindakan paling profesional adalah...',
    options: [
      {
        letter: 'A',
        text: 'Menjaga batas profesional di kantor dengan membuat daftar periksa (checklist) ketat agar terhindar dari salah ketik, mengomunikasikan kondisi secara proporsional kepada atasan jika butuh cuti resmi, dan memanfaatkan waktu istirahat efektif.',
        tkpScore: 5,
      },
      {
        letter: 'B',
        text: 'Bekerja seperti biasa dan berusaha menahan seluruh beban pikiran pribadi agar atasan tidak menganggap Anda kurang tangguh.',
        tkpScore: 4,
      },
      {
        letter: 'C',
        text: 'Meminta rekan kerja memeriksa seluruh pekerjaan Anda setiap sore sampai urusan keluarga selesai.',
        tkpScore: 3,
      },
      {
        letter: 'D',
        text: 'Mengajukan izin tidak masuk tanpa surat resmi selama beberapa hari sampai suasana hati membaik.',
        tkpScore: 1,
      },
      {
        letter: 'E',
        text: 'Mengambil pekerjaan yang paling ringan saja di unit sambil menyerahkan kasus rumit kepada rekan tim.',
        tkpScore: 2,
      },
    ],
    explanation:
      'Profesionalisme menghadapi tekanan pribadi ditunjukkan dengan kesadaran menjaga mutu kerja (checklist kontrol diri) serta memanfaatkan hak cuti resmi secara jujur jika memang diperlukan, bukan diam-diam berisiko membuat error (opsi B = 4).',
    tutorTrick:
      'Masalah pribadi vs kerja -> pasang kontrol kualitas (checklist) + komunikasikan hak cuti resmi bila perlu, bukan menyembunyikan risiko error.',
  },
  {
    id: 'tkp-37',
    subtest: 'TKP',
    topic: 'Profesionalisme',
    tutorStyle: 'Sang Tutor',
    regimeTag: 'ALL',
    prompt:
      'Unit Anda menerima penghargaan kinerja terbaik tahun ini, namun Anda menilai salah satu prosedur verifikasi yang sekarang dipakai sesungguhnya masih menyisakan langkah berulang yang memakan waktu warga 15 menit lebih lama. Sikap Anda...',
    options: [
      {
        letter: 'A',
        text: 'Mengapresiasi capaian tim lalu menyiapkan data pengukuran waktu langkah berulang tersebut sebagai bahan usulan penyederhanaan SOP pada forum evaluasi internal berikutnya.',
        tkpScore: 5,
      },
      {
        letter: 'B',
        text: 'Mencatat temuan tersebut sebagai refleksi pribadi untuk diterapkan lebih cepat di meja kerja Anda sendiri tanpa mengubah SOP tim.',
        tkpScore: 4,
      },
      {
        letter: 'C',
        text: 'Menunda usulan perbaikan beberapa bulan agar euforia penghargaan tim tidak terganggu oleh kritik internal.',
        tkpScore: 3,
      },
      {
        letter: 'D',
        text: 'Langsung memangkas sendiri langkah berulang tersebut saat melayani warga agar lebih cepat tanpa menunggu persetujuan SOP.',
        tkpScore: 1,
      },
      {
        letter: 'E',
        text: 'Membiarkannya karena perolehan penghargaan membuktikan sistem saat ini sudah dinilai memuaskan oleh pimpinan.',
        tkpScore: 2,
      },
    ],
    explanation:
      'Perbaikan berkelanjutan (continuous improvement) berbasis bukti dan tetap melalui persetujuan forum SOP adalah ciri profesionalisme unggul—tidak berpuas diri (E) dan tidak melangkahi SOP sepihak (D).',
    tutorTrick:
      'Sudah dapat penghargaan tapi masih ada celah inefisiensi? Ajukan perbaikan SOP berbasis data secara konstruktif!',
  },
  {
    id: 'tkp-38',
    subtest: 'TKP',
    topic: 'Profesionalisme',
    tutorStyle: 'BKN Resmi',
    regimeTag: 'ALL',
    prompt:
      'Dalam rapat evaluasi triwulan, usulan inovasi efisiensi anggaran yang telah Anda susun berminggu-minggu ditolak mayoritas tim karena dianggap terlalu berisiko bagi pola kerja yang sudah mapan, sementara usulan rekan lain disetujui. Sikap paling profesional adalah...',
    options: [
      {
        letter: 'A',
        text: 'Menerima keputusan forum dengan lapang dada, turut mendukung penuh pelaksanaan usulan rekan yang terpilih agar sukses, dan menjadikan masukan penolakan sebagai bahan penyempurnaan gagasan Anda di kesempatan mendatang.',
        tkpScore: 5,
      },
      {
        letter: 'B',
        text: 'Menerima keputusan rapat dengan tenang dan tetap menjalankan tugas rutin sesuai peran Anda seperti biasa.',
        tkpScore: 4,
      },
      {
        letter: 'C',
        text: 'Meminta waktu tambahan setelah rapat untuk meyakinkan atasan secara pribadi agar usulan Anda dipertimbangkan ulang.',
        tkpScore: 2,
      },
      {
        letter: 'D',
        text: 'Menyampaikan catatan keberatan resmi di notula rapat agar kelak terbukti jika usulan terpilih kurang efektif.',
        tkpScore: 1,
      },
      {
        letter: 'E',
        text: 'Menyimpan kembali konsep Anda dan lebih memilih tidak mengajukan ide baru pada rapat berikutnya agar tidak berdebat.',
        tkpScore: 3,
      },
    ],
    explanation:
      'Profesionalisme dewasa menerima keputusan kolektif, AKTIF mendukung keberhasilan keputusan terpilih (opsi A = 5), dan terus belajar menyempurnakan ide—bukan sekadar pasif menjalankan rutinitas (opsi B = 4).',
    tutorTrick:
      'Ide ditolak di rapat? Terima lapang dada + DUKUNG ide pemenang + perbaiki ide kita berdasarkan kritik!',
  },

  // ANTI-RADIKALISME (7)
  {
    id: 'tkp-39',
    subtest: 'TKP',
    topic: 'Anti-Radikalisme',
    tutorStyle: 'Alfaiz',
    regimeTag: 'ALL',
    prompt:
      'Seorang rekan kerja yang baru Anda kenal dalam proyek lintas unit mulai sering mengirim tautan artikel ke obrolan pribadi yang menyudutkan kelompok warga tertentu, menyebut dasar negara saat ini tidak sah secara moral, serta mengajak Anda mengikuti kajian tertutup yang menolak keterlibatan ASN dalam upacara kebangsaan. Sikap Anda...',
    options: [
      {
        letter: 'A',
        text: 'Menolak ajakan tersebut secara tegas dan santun dengan menegaskan komitmen pada Pancasila dan UUD 1945, tidak ikut menyebarkan tautannya, serta melaporkan indikasi penyebaran paham anti-Pancasila di lingkungan ASN kepada pejabat pembina kepegawaian/APIP secara objektif.',
        tkpScore: 5,
      },
      {
        letter: 'B',
        text: 'Menolak ajakannya dengan sopan, memblokir kiriman tautan tersebut, dan menjaga jarak dari diskusi politik maupun ideologi dengannya.',
        tkpScore: 4,
      },
      {
        letter: 'C',
        text: 'Mengikuti satu kali pertemuan kajiannya untuk memastikan apakah ajarannya benar-benar berbahaya sebelum menyimpulkan.',
        tkpScore: 1,
      },
      {
        letter: 'D',
        text: 'Memperdebatkan isi artikelnya di grup kantor agar seluruh pegawai mengetahui kecenderungan pemikiran rekan tersebut.',
        tkpScore: 3,
      },
      {
        letter: 'E',
        text: 'Mengabaikan pesan-pesan tersebut agar hubungan kerja proyek lintas unit tetap terasa nyaman sampai selesai.',
        tkpScore: 2,
      },
    ],
    explanation:
      'Radikalisme di kalangan ASN tidak cukup dihadapi dengan menghindar pribadi (opsi B = 4), melainkan membutuhkan penolakan tegas dan pelaporan dini lewat saluran pembinaan kepegawaian/APIP agar tidak merekrut ASN lain secara tertutup (opsi A = 5).',
    tutorTrick:
      'Jika ajakan sudah jelas menolak Pancasila/NKRI dan merekrut tertutup di kantor: TOLAK TEGAS + LAPOR resmi ke pimpinan/APIP (bukan hanya diam atau menghindar).',
  },
  {
    id: 'tkp-40',
    subtest: 'TKP',
    topic: 'Anti-Radikalisme',
    tutorStyle: 'Viracun',
    regimeTag: 'ALL',
    prompt:
      'Di media sosial, sebuah unggahan viral memuat informasi hoaks bernuansa kebencian yang menuduh instansi Anda melakukan diskriminasi terhadap kelompok agama tertentu dalam rekrutmen layanan, sehingga beberapa warga mulai terpancing berkomentar provokatif. Tindakan terbaik Anda sebagai ASN yang melek digital adalah...',
    options: [
      {
        letter: 'A',
        text: 'Tidak ikut membagikan ulang, segera berkoordinasi dengan tim humas/pimpinan untuk menerbitkan klarifikasi faktual dan transparan disertai bukti prosedur objektif, serta mengajak warga tetap tenang dan mengutamakan persatuan.',
        tkpScore: 5,
      },
      {
        letter: 'B',
        text: 'Melaporkan unggahan tersebut sebagai ujaran kebencian melalui fitur pelaporan platform sambil menunggu tanggapan resmi atasan.',
        tkpScore: 4,
      },
      {
        letter: 'C',
        text: 'Membalas kolom komentar akun-akun provokatif dengan akun pribadi agar tuduhan tidak berlarut-larut.',
        tkpScore: 2,
      },
      {
        letter: 'D',
        text: 'Menutup kolom komentar akun resmi kantor selama sepekan agar perdebatan mereda dengan sendirinya.',
        tkpScore: 3,
      },
      {
        letter: 'E',
        text: 'Membagikan unggahan tersebut ke grup internal kantor untuk menanyakan siapa yang menjadi penyebab isu itu.',
        tkpScore: 1,
      },
    ],
    explanation:
      'Hoaks kebencian yang menyerang instansi publik harus dijawab dengan respons cepat berbasis fakta resmi dan narasi pemersatu melalui kanal humas resmi (opsi A = 5), tidak memancing debat emosional di akun pribadi (C = 2).',
    tutorTrick:
      'Hoaks provokasi SARA terhadap instansi -> jangan terpancing debat pribadi; aktifkan klarifikasi resmi berbasis fakta + lapor kanal berwenang.',
  },
  {
    id: 'tkp-41',
    subtest: 'TKP',
    topic: 'Anti-Radikalisme',
    tutorStyle: 'Sang Tutor',
    regimeTag: 'ALL',
    prompt:
      'Anda diminta mengisi pembekalan bagi mahasiswa magang atau pegawai baru di instansi mengenai etika digital ASN. Materi pencegahan radikalisme yang paling efektif dan kontekstual untuk menangkal penyebaran ekstremisme siber di kalangan generasi muda adalah...',
    options: [
      {
        letter: 'A',
        text: 'Melatih kemampuan berpikir kritis dan verifikasi fakta terhadap narasi kebencian/ekstremisme daring, menanamkan moderasi dalam keberagaman serta pemahaman utuh nilai Pancasila, dan menjelaskan aturan netralitas serta kode etik ASN.',
        tkpScore: 5,
      },
      {
        letter: 'B',
        text: 'Menekankan daftar sanksi disiplin berat bagi ASN yang terbukti menyukai atau membagikan unggahan organisasi terlarang.',
        tkpScore: 4,
      },
      {
        letter: 'C',
        text: 'Menyarankan peserta magang tidak mengikuti akun berita politik maupun kajian sosial apa pun selama bertugas.',
        tkpScore: 2,
      },
      {
        letter: 'D',
        text: 'Membagikan salinan peraturan perundang-undangan tentang ASN dan meminta mereka mempelajarinya mandiri.',
        tkpScore: 3,
      },
      {
        letter: 'E',
        text: 'Memeriksa satu per satu riwayat akun media sosial seluruh peserta magang sebelum pembekalan dimulai.',
        tkpScore: 1,
      },
    ],
    explanation:
      'Pencegahan radikalisme pada generasi muda efektif dengan membangun daya tangkal kognitif (berpikir kritis & verifikasi informasi), moderasi beragama/kebangsaan, serta kesadaran etika ASN—bukan sekadar menakut-nakuti sanksi (B = 4) atau melarang berliterasi (C = 2).',
    tutorTrick:
      'Edukasi anti-radikalisme -> bangun daya kritis + moderasi + nilai kebangsaan, bukan cuma ancaman sanksi!',
  },
  {
    id: 'tkp-42',
    subtest: 'TKP',
    topic: 'Anti-Radikalisme',
    tutorStyle: 'BKN Resmi',
    regimeTag: 'ALL',
    prompt:
      'Di lingkungan tempat tinggal Anda, seorang tetangga yang dikenal tertutup sering mengumpulkan beberapa remaja pada malam hari dan beredar kabar ia melarang anak-anak tersebut menghormati bendera maupun mengikuti kegiatan karang taruna dengan alasan ajaran tertentu. Sikap warga sekaligus ASN yang paling tepat adalah...',
    options: [
      {
        letter: 'A',
        text: 'Mengedepankan asas kehati-hatian tanpa main hakim sendiri: berkoordinasi dengan ketua RT/RW dan tokoh masyarakat setempat untuk melakukan pendekatan dialogis sekaligus menyampaikan informasi secara faktual kepada aparat/Bhabinkamtibmas.',
        tkpScore: 5,
      },
      {
        letter: 'B',
        text: 'Langsung menyampaikan kecurigaan tersebut kepada ketua RT agar pertemuan malam itu segera dibubarkan malam ini juga.',
        tkpScore: 3,
      },
      {
        letter: 'C',
        text: 'Mengajak warga sekitar memasang spanduk penolakan terhadap paham radikal di gang perumahan sebagai peringatan.',
        tkpScore: 2,
      },
      {
        letter: 'D',
        text: 'Mengawasi aktivitas rumah tersebut bersama beberapa tetangga terlebih dahulu sampai memiliki rekaman bukti pelanggaran hukum.',
        tkpScore: 4,
      },
      {
        letter: 'E',
        text: 'Tidak ikut campur karena kegiatan tersebut berlangsung di dalam rumah pribadi dan belum tentu membahayakan.',
        tkpScore: 1,
      },
    ],
    explanation:
      'Kewaspadaan dini di lingkungan masyarakat dilakukan melalui jalur resmi setempat (RT/RW, tokoh masyarakat, Bhabinkamtibmas) secara terukur dan tanpa main hakim sendiri atau penggerebekan sepihak.',
    tutorTrick:
      'Indikasi radikalisme di lingkungan rumah -> lapor berjenjang (RT/RW + tokoh masyarakat + aparat) + hindari main hakim sendiri!',
  },
  {
    id: 'tkp-43',
    subtest: 'TKP',
    topic: 'Anti-Radikalisme',
    tutorStyle: 'Alfaiz',
    regimeTag: 'ALL',
    prompt:
      'Dalam sebuah diskusi makan siang di kantin, seorang staf muda berpendapat dengan nada emosional bahwa proses demokrasi dan hukum positif saat ini terlalu lambat menyelesaikan ketidakadilan sehingga "perubahan sistem secara paksa di luar konstitusi kadang lebih efektif". Sikap terbaik Anda sebagai seniornya adalah...',
    options: [
      {
        letter: 'A',
        text: 'Mendengarkan keresahannya atas lambatnya birokrasi tanpa membenarkan cara paksa, lalu berdialog secara tenang tentang pentingnya reformasi lewat jalur konstitusional dan peran nyata ASN memperbaiki sistem dari dalam secara berintegritas.',
        tkpScore: 5,
      },
      {
        letter: 'B',
        text: 'Langsung memotong ucapannya dan memperingatkan bahwa ucapan seperti itu bisa masuk kategori pelanggaran sumpah setia ASN.',
        tkpScore: 4,
      },
      {
        letter: 'C',
        text: 'Mengalihkan pembicaraan ke topik pekerjaan agar diskusi di kantin tidak berubah menjadi perdebatan politik.',
        tkpScore: 3,
      },
      {
        letter: 'D',
        text: 'Mengiyakan keluhannya terhadap lambatnya hukum agar ia merasa didengar lalu meninggalkannya.',
        tkpScore: 1,
      },
      {
        letter: 'E',
        text: 'Memotret dirinya diam-diam lalu melaporkannya kepada kepala kantor sebagai pendukung makar.',
        tkpScore: 2,
      },
    ],
    explanation:
      'Keresahan pegawai muda terhadap lambatnya birokrasi kerap menjadi pintu masuk ideologi radikal. Menjawab dengan empati pada keresahan perbaikan layanan namun meluruskan cara perubahan tetap melalui koridor konstitusi (opsi A = 5) jauh lebih mendidik daripada sekadar menghardik (B = 4) atau membiarkan (C = 3).',
    tutorTrick:
      'Pegawai baru mengeluh & tergoda cara non-konstitusional -> validasi semangat perbaikannya secara positif, TAPI luruskan jalurnya harus konstitusional!',
  },
  {
    id: 'tkp-44',
    subtest: 'TKP',
    topic: 'Anti-Radikalisme',
    tutorStyle: 'Viracun',
    regimeTag: 'ALL',
    prompt:
      'Saat menjadi panitia seleksi anggota tim relawan komunitas binaan instansi, ditemukan rekam jejak digital salah satu kandidat terbaik yang dua tahun lalu pernah menulis komentar dukungan terhadap aksi kekerasan terhadap kelompok minoritas, meski secara nilai teknis ia peringkat pertama. Keputusan paling tepat adalah...',
    options: [
      {
        letter: 'A',
        text: 'Melakukan klarifikasi objektif bersama tim seleksi sesuai ketentuan integritas kebangsaan/anti-kekerasan dalam pedoman seleksi, dan bila terbukti menganut/mendukung kekerasan intoleran, menggugurkannya demi keselamatan publik dan nilai Pancasila.',
        tkpScore: 5,
      },
      {
        letter: 'B',
        text: 'Langsung mencoret nama kandidat tersebut dari daftar peserta seleksi tanpa perlu mengonfirmasi konteks unggahannya.',
        tkpScore: 4,
      },
      {
        letter: 'C',
        text: 'Tetap meluluskannya berdasarkan peringkat nilai teknis dengan syarat menandatangani surat pernyataan tidak mengulangi komentar tersebut.',
        tkpScore: 2,
      },
      {
        letter: 'D',
        text: 'Menganggap komentar dua tahun lalu sebagai kesalahan masa muda sehingga cukup diberi pembinaan saat sudah bergabung.',
        tkpScore: 1,
      },
      {
        letter: 'E',
        text: 'Menyerahkan seluruh keputusan kepada pimpinan instansi tanpa memberi rekomendasi tertulis mengenai temuan rekam jejak digitalnya.',
        tkpScore: 3,
      },
    ],
    explanation:
      'Dalam seleksi publik, verifikasi rekam jejak digital dilakukan secara objektif dan berpedoman pada aturan integritas kebangsaan—mendukung kekerasan intoleran tidak dapat ditoleransi demi keselamatan publik, namun tetap diproses lewat klarifikasi tim seleksi yang akuntabel (opsi A = 5).',
    tutorTrick:
      'Temuan rekam jejak intoleran/kekerasan -> verifikasi objektif tim + gugurkan jika terbukti mendukung kekerasan (jangan kompromi atas nama skor teknis!).',
  },
  {
    id: 'tkp-45',
    subtest: 'TKP',
    topic: 'Anti-Radikalisme',
    tutorStyle: 'Sang Tutor',
    regimeTag: 'ALL',
    prompt:
      'Menjelang peringatan hari kemerdekaan di kantor, muncul usulan anonim di kotak saran agar upacara bendera dan menyanyikan lagu kebangsaan ditiadakan karena dianggap sekadar formalitas seremonial dan buang-buang waktu kerja. Sebagai pengurus kegiatan kantor, sikap Anda...',
    options: [
      {
        letter: 'A',
        text: 'Tetap menyelenggarakan upacara bendera sesuai ketentuan resmi dengan kemasan yang tertib, bermakna, dan membumi bagi penguatan nilai kebangsaan ASN tanpa mengganggu jam layanan publik.',
        tkpScore: 5,
      },
      {
        letter: 'B',
        text: 'Menolak usulan penghapusan upacara karena sudah menjadi kewajiban kedinasan dari kementerian.',
        tkpScore: 4,
      },
      {
        letter: 'C',
        text: 'Mengadakan jajak pendapat internal kepada seluruh pegawai apakah upacara perlu diadakan atau diganti diskusi daring.',
        tkpScore: 2,
      },
      {
        letter: 'D',
        text: 'Mempersingkat upacara menjadi hanya pengibaran bendera tanpa lagu kebangsaan atau amanat pembina agar lebih cepat.',
        tkpScore: 3,
      },
      {
        letter: 'E',
        text: 'Melacak tulisan tangan penulis saran anonim tersebut untuk diproses pemeriksaan indisipliner.',
        tkpScore: 1,
      },
    ],
    explanation:
      'Upacara bendera dan simbol negara merupakan kewajiban kenegaraan dan penguat memori kolektif kebangsaan ASN. Opsi A (skor 5) menjawab kritik "sekadar formalitas" dengan menyelenggarakan upacara secara bermakna dan efisien tanpa mengorbankan pelayanan publik.',
    tutorTrick:
      'Simbol kebangsaan/upacara dianggap seremonial -> tetap laksanakan sesuai ketentuan + buat pelaksanaannya lebih bermakna & tertib!',
  },
];

export const TKP_BANK: Question[] = [
  ...TKP_BANK_BASE.map((q) => ({ ...q, difficulty: q.difficulty ?? 'normal' })),
  ...TKP_BANK_EXTRA.map((q) => ({ ...q, difficulty: q.difficulty ?? 'hard' })),
  ...TKP_BANK_EXTREME.map((q) => ({ ...q, difficulty: q.difficulty ?? 'extreme' })),
];
