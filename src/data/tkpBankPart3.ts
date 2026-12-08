import type { Question } from '../types/skd';

export const TKP_BANK_EXTREME: Question[] = [
  // PELAYANAN PUBLIK (8) - tkp-91..98
  {
    id: 'tkp-91',
    subtest: 'TKP',
    topic: 'Pelayanan Publik',
    tutorStyle: 'BKN Resmi',
    regimeTag: 'ALL',
    difficulty: 'extreme',
    prompt:
      'Anda bertugas sebagai koordinator loket layanan terpadu yang sedang padat. Seorang pemohon VIP kerabat pejabat daerah datang tanpa antrean meminta surat izin dipercepat hari itu juga, sementara di ruang tunggu terdapat seorang ibu hamil berisiko tinggi yang sudah mengantre dua jam sesuai nomor urut. Pada saat bersamaan, sistem penerbitan surat hanya memiliki satu akun verifikator aktif yaitu milik Anda. Sikap paling tepat yang Anda ambil adalah...',
    options: [
      {
        letter: 'A',
        text: 'Tetap memproses antrean sesuai urutan normal secara kaku dan meminta ibu hamil maupun kerabat pejabat menunggu giliran masing-masing tanpa perbedaan perlakuan sedikit pun.',
        tkpScore: 4,
      },
      {
        letter: 'B',
        text: 'Menolak dengan sopan permintaan jalur khusus kerabat pejabat agar tetap mematuhi antrean resmi, sambil mengarahkan ibu hamil ke jalur prioritas kelompok rentan yang sah sesuai standar layanan publik.',
        tkpScore: 5,
      },
      {
        letter: 'C',
        text: 'Menyelesaikan berkas kerabat pejabat lebih dulu selama lima menit secara diam-diam agar situasi cepat reda, baru kemudian memanggil ibu hamil sebagai antrean prioritas.',
        tkpScore: 1,
      },
      {
        letter: 'D',
        text: 'Meminta staf honorer mencatat data keduanya terlebih dahulu lalu menjanjikan keputusan penerbitan setelah jam layanan loket berakhir.',
        tkpScore: 2,
      },
      {
        letter: 'E',
        text: 'Meminta atasan langsung mengambil alih verifikasi kerabat pejabat tersebut supaya Anda tidak menanggung risiko konflik antarpejabat.',
        tkpScore: 3,
      },
    ],
    explanation:
      'Standar pelayanan publik mengamanatkan dua prinsip sekaligus: menolak keistimewaan berbasis kekerabatan/jabatan (anti-nepotisme) sekaligus memberikan afirmasi jalur prioritas yang sah bagi kelompok rentan (ibu hamil/lansia/difabel). Opsi A (skor 4) adil menolak VIP, tetapi kaku mengabaikan standar layanan kelompok rentan.',
    tutorTrick:
      'TKP Extreme membedakan "sama rata kaku" (skor 4) dengan "adil berstandar + jalur prioritas resmi kelompok rentan" (skor 5)!',
  },
  {
    id: 'tkp-92',
    subtest: 'TKP',
    topic: 'Pelayanan Publik',
    tutorStyle: 'Alfaiz',
    regimeTag: 'ALL',
    difficulty: 'extreme',
    prompt:
      'Peraturan menteri yang baru terbit kemarin sore mengubah format surat pengantar layanan perizinan secara mendadak, namun sosialisasi resmi ke masyarakat baru dijadwalkan minggu depan. Pagi ini, dua puluh warga dari kecamatan jauh sudah mengantre membawa format lama. Apabila ditolak mentah-mentah, mereka harus menempuh perjalanan pulang-pergi empat jam lagi. Langkah paling solutif yang Anda lakukan adalah...',
    options: [
      {
        letter: 'A',
        text: 'Menerima format lama langsung tanpa penyesuaian apa pun dan menandatangani surat terbit seolah aturan baru belum berlaku.',
        tkpScore: 1,
      },
      {
        letter: 'B',
        text: 'Meminta maaf atas perubahan mendadak sambil membagikan selebaran format baru agar mereka memperbaikinya di rumah dan kembali pekan depan.',
        tkpScore: 3,
      },
      {
        letter: 'C',
        text: 'Melayani tetap secara cepat dengan menyediakan formulir transisi/pencetakan ulang gratis di meja bantu kantor sambil mendata berkas yang sudah sah secara substansi, serta mengusulkan masa transisi tertulis ke pimpinan.',
        tkpScore: 5,
      },
      {
        letter: 'D',
        text: 'Menjelaskan dengan sabar dasar hukum aturan baru dan memberi nomor kontak layanan daring agar warga tidak perlu datang sebelum berkas baru selesai diurus di desa.',
        tkpScore: 4,
      },
      {
        letter: 'E',
        text: 'Menunda pembukaan loket selama dua jam sampai pimpinan mengeluarkan surat edaran teknis penundaan aturan baru.',
        tkpScore: 2,
      },
    ],
    explanation:
      'Saat masa transisi regulasi tanpa sosialisasi memadai, ASN berorientasi pelayanan tidak memulangkan warga dengan tangan hampa (opsi B/D) dan tidak melanggar aturan (opsi A). Membantu konversi formulir di tempat + melaporkan kebutuhan masa transisi sistemik adalah solusi poin 5.',
    tutorTrick:
      'Warga terlanjur datang jauh saat aturan baru belum tersosialisasi -> jangan disuruh pulang (skor 3–4); fasilitasi konversi di tempat + usulkan aturan transisi ke pimpinan (skor 5)!',
  },
  {
    id: 'tkp-93',
    subtest: 'TKP',
    topic: 'Pelayanan Publik',
    tutorStyle: 'Viracun',
    regimeTag: 'ALL',
    difficulty: 'extreme',
    prompt:
      'Seorang pemohon menuliskan ulasan bintang satu disertai tuduhan kasar yang tidak benar di kanal pengaduan publik resmi SP4N-LAPOR! setelah permohonannya ditolak karena dokumen tanahnya memang tumpang tindih sengketa pengadilan. Rekan kerja menyarankan agar laporan itu ditandai selesai sepihak atau dibalas tegas agar citra kantor terjaga. Tindakan Anda sebagai admin pengaduan adalah...',
    options: [
      {
        letter: 'A',
        text: 'Membalas di kolom publik dengan bukti kesalahan pemohon secara lengkap termasuk nomor perkaranya agar masyarakat tahu pihak kantor tidak bersalah.',
        tkpScore: 2,
      },
      {
        letter: 'B',
        text: 'Menyusun jawaban resmi yang santun, netral, dan berbasis regulasi tanpa membuka data pribadi sensitif, sambil menawarkan sesi konsultasi klarifikasi alur penyelesaian syarat yang masih kurang.',
        tkpScore: 5,
      },
      {
        letter: 'C',
        text: 'Menjawab singkat bahwa berkas ditolak sesuai SOP dan menutup tiket pengaduan agar antrean tindak lanjut laporan segera bersih.',
        tkpScore: 3,
      },
      {
        letter: 'D',
        text: 'Meminta atasan menghubungi pelapor secara pribadi di luar sistem agar bersedia menghapus ulasan bintang satu tersebut.',
        tkpScore: 1,
      },
      {
        letter: 'E',
        text: 'Memberikan penjelasan normatif yang sopan sesuai prosedur pada balasan sistem tanpa perlu menawarkan tindak lanjut konsultasi karena sengketa berada di luar wewenang instansi.',
        tkpScore: 4,
      },
    ],
    explanation:
      'Balasan pengaduan publik wajib menjaga kerahasiaan data pribadi (opsi A melanggar privasi), empatik, objektif, dan tetap membuka ruang bimbingan penyelesaian (poin 5). Opsi E baik dan patuh regulasi, tetapi kurang nilai tambah pendampingan layanan.',
    tutorTrick:
      'Komplain kasar di kanal publik -> balas santun & objektif + JAGA PRIVASI data sensitif + tawarkan konsultasi alur perbaikan!',
  },
  {
    id: 'tkp-94',
    subtest: 'TKP',
    topic: 'Pelayanan Publik',
    tutorStyle: 'Sang Tutor',
    regimeTag: 'ALL',
    difficulty: 'extreme',
    prompt:
      'Kantor Anda meluncurkan layanan perizinan satu hari selesai berbasis aplikasi, namun setelah dievaluasi 35% warga lansia dan pelaku usaha kecil di pinggiran kota justru menggunakan jasa calo berbayar di luar pagar kantor karena bingung mengunggah dokumen lewat ponsel. Sebagai penanggung jawab mutu layanan, langkah paling efektif yang Anda gagas adalah...',
    options: [
      {
        letter: 'A',
        text: 'Memasang spanduk larangan menggunakan jasa calo di pagar kantor dan mengimbau warga belajar aplikasi secara mandiri dari video tutorial.',
        tkpScore: 3,
      },
      {
        letter: 'B',
        text: 'Mengganti kembali seluruh layanan daring menjadi berkas kertas manual agar lansia tidak perlu mengunduh aplikasi.',
        tkpScore: 1,
      },
      {
        letter: 'C',
        text: 'Menyediakan gerai pojok pendampingan digital gratis (assistive desk) di kantor serta menyederhanakan alur aplikasi sambil bekerja sama dengan kelurahan untuk layanan jemput bola.',
        tkpScore: 5,
      },
      {
        letter: 'D',
        text: 'Menyerahkan daftar calo di luar pagar kepada satuan pengamanan agar diusir setiap jam operasional pelayanan berlangsung.',
        tkpScore: 2,
      },
      {
        letter: 'E',
        text: 'Membuka jam konsultasi tatap muka khusus seminggu sekali untuk membantu kelompok lansia yang belum bisa mengoperasikan aplikasi.',
        tkpScore: 4,
      },
    ],
    explanation:
      'Munculnya calo akibat kesenjangan literasi digital bukan diselesaikan dengan membuang digitalisasi (opsi B) atau sekadar spanduk larangan (opsi A). Pojok pendampingan gratis harian + penyederhanaan UX + jemput bola kelurahan (poin 5) menutup celah percaloan secara menyeluruh.',
    tutorTrick:
      'Digitalisasi memicu calo -> jangan mundur ke manual; hadirkan POJOK PENDAMPINGAN GRATIS harian + sederhanakan sistem!',
  },
  {
    id: 'tkp-95',
    subtest: 'TKP',
    topic: 'Pelayanan Publik',
    tutorStyle: 'BKN Resmi',
    regimeTag: 'ALL',
    difficulty: 'extreme',
    prompt:
      'Pada jam istirahat siang, Anda mendapati seorang pemohon tunarungu yang tampak cemas karena berkas bantuan sosialnya akan ditutup hari itu pukul 15.00, sementara petugas juru bahasa isyarat khusus sedang cuti sakit dan rekan loket Anda menyarankan pemohon pulang membawa surat pengantar besok saja. Langkah paling tepat Anda adalah...',
    options: [
      {
        letter: 'A',
        text: 'Menghampiri dengan sikap tenang, berkomunikasi menggunakan tulisan jelas atau aplikasi teks-ke-suara/bahasa sederhana, memverifikasi kelengkapan berkas saat itu juga, serta merekomendasikan pelatihan komunikasi inklusif dasar bagi petugas loket.',
        tkpScore: 5,
      },
      {
        letter: 'B',
        text: 'Menghubungi pemohon lewat pesan singkat setelah jam istirahat dan menyarankan ia mengajak anggota keluarga yang dapat mendengar esok hari.',
        tkpScore: 3,
      },
      {
        letter: 'C',
        text: 'Meminta petugas keamanan menemani pemohon hingga juru bahasa isyarat pengganti didatangkan dari dinas sosial keesokan harinya.',
        tkpScore: 2,
      },
      {
        letter: 'D',
        text: 'Membantu memeriksa berkas secara tertulis dengan ramah setelah jam istirahat selesai agar hak bantuannya tetap masuk sebelum batas pukul 15.00.',
        tkpScore: 4,
      },
      {
        letter: 'E',
        text: 'Langsung memasukkan data pemohon ke sistem tanpa klarifikasi syarat tambahan agar ia tidak tertinggal tenggat waktu.',
        tkpScore: 1,
      },
    ],
    explanation:
      'Pelayanan inklusif membutuhkan inisiatif langsung memakai media komunikasi alternatif (tulisan/aplikasi teks) agar pemohon tidak kehilangan hak batas waktu pukul 15.00, ditambah gagasan perbaikan sistemik berupa pelatihan dasar komunikasi inklusif bagi seluruh petugas loket (poin 5).',
    tutorTrick:
      'Disabilitas + batas waktu hari ini -> selesaikan komunikasi alternatif HARI INI (poin 4) + usulkan peningkatan kapasitas inklusif tim (poin 5)!',
  },
  {
    id: 'tkp-96',
    subtest: 'TKP',
    topic: 'Pelayanan Publik',
    tutorStyle: 'Alfaiz',
    regimeTag: 'ALL',
    difficulty: 'extreme',
    prompt:
      'Dalam survei kepuasan masyarakat triwulan ini, indeks keramahan petugas di unit Anda mendapat nilai sangat tinggi (94), tetapi indeks kejelasan biaya dan ketepatan waktu penyelesaian berkas justru anjlok ke angka terendah. Atasan menganggap unit sudah cukup baik karena rata-rata indeks masih di kategori B. Respon profesional Anda adalah...',
    options: [
      {
        letter: 'A',
        text: 'Mempertahankan pola layanan yang sudah ada karena nilai kepuasan total masih memenuhi kategori minimal instansi.',
        tkpScore: 2,
      },
      {
        letter: 'B',
        text: 'Mempresentasikan peta celah kedua indikator yang anjlok, menyusun papan tarif dan SLA transparan di loket maupun aplikasi, serta mengusulkan sistem pelacakan berkas real-time.',
        tkpScore: 5,
      },
      {
        letter: 'C',
        text: 'Mengusulkan perbaikan desain kuesioner survei agar warga lebih banyak menilai aspek fasilitas ruang tunggu.',
        tkpScore: 1,
      },
      {
        letter: 'D',
        text: 'Mengadakan rapat evaluasi internal untuk mengingatkan staf loket agar mempercepat input data dan menjelaskan tarif secara lisan lebih rinci.',
        tkpScore: 4,
      },
      {
        letter: 'E',
        text: 'Menunggu arahan inspektorat atau tim reformasi birokrasi pusat sebelum mengubah standar waktu pelayanan tertulis.',
        tkpScore: 3,
      },
    ],
    explanation:
      'Pelayanan publik yang baik tidak cukup ramah secara personal bila transparansi biaya dan kepastian waktu (SLA) buruk. Opsi B (skor 5) membongkar akar masalah berbasis data survei dan menghadirkan instrumen transparansi permanen (papan SLA & pelacakan real-time).',
    tutorTrick:
      'Rata-rata bagus tapi indikator kepastian biaya/waktu anjlok -> buat TRANSPARANSI SISTEM (papan biaya/SLA + tracking real-time), bukan sekadar imbauan lisan!',
  },
  {
    id: 'tkp-97',
    subtest: 'TKP',
    topic: 'Pelayanan Publik',
    tutorStyle: 'Viracun',
    regimeTag: 'ALL',
    difficulty: 'extreme',
    prompt:
      'Seorang pengusaha mikro datang membawa surat keterangan domisili usaha yang ternyata memiliki kesalahan ketik satu huruf pada nama jalannya akibat kekeliruan penginputan staf di kelurahan asal. Menurut SOP loket Anda, data harus identik dengan basis data kependudukan sebelum izin diproses. Pengusaha itu memohon agar tetap diproses hari ini karena tenggat pengajuan kredit bank miliknya jatuh besok pagi. Tindakan terbaik Anda adalah...',
    options: [
      {
        letter: 'A',
        text: 'Mengubah langsung data nama jalan pada sistem izin agar cocok dengan berkas kelurahan sehingga kredit banknya tidak hangus.',
        tkpScore: 1,
      },
      {
        letter: 'B',
        text: 'Menjelaskan dengan empati bahwa perubahan data lintas dokumen harus dibenarkan oleh kelurahan asal, lalu membantu menerbitkan surat pengantar percepatan koreksi serta berkoordinasi via saluran resmi dengan operator kelurahan agar perbaikan selesai hari itu juga.',
        tkpScore: 5,
      },
      {
        letter: 'C',
        text: 'Menolak pengajuan dengan bahasa sopan dan meminta pengusaha kembali ke kelurahan untuk memperbaiki surat terlebih dahulu.',
        tkpScore: 3,
      },
      {
        letter: 'D',
        text: 'Menyarankan pengusaha meminta surat keterangan sementara dari bank sambil mengurus revisi berkas ke kelurahan selama tiga hari.',
        tkpScore: 2,
      },
      {
        letter: 'E',
        text: 'Mengarahkan pemohon mengurus koreksi di kelurahan hari itu juga dan memberi jaminan berkasnya akan diproses tanpa antre ulang begitu ia kembali dengan dokumen benar.',
        tkpScore: 4,
      },
    ],
    explanation:
      'Mengubah paksa data (opsi A) melanggar integritas data. Meminta pulang saja (opsi C/E) berisiko membuat tenggat besok pagi gagal bila kelurahan lambat merespons. Koordinasi antarinstansi resmi + jalur percepatan koreksi hari itu juga (poin 5) menjaga hukum sekaligus menolong warga.',
    tutorTrick:
      'Kendala ada di instansi hulu + tenggat mepet -> JANGAN ubah data sepihak dan JANGAN lepas tangan; bantu koordinasi resmi antarunit agar tuntas hari ini!',
  },
  {
    id: 'tkp-98',
    subtest: 'TKP',
    topic: 'Pelayanan Publik',
    tutorStyle: 'BKN Resmi',
    regimeTag: 'ALL',
    difficulty: 'extreme',
    prompt:
      'Di unit layanan gawat administrasi kependudukan daerah bencana banjir, Anda diminta membuka posko darurat dengan pasokan listrik terbatas. Banyak warga kehilangan seluruh dokumen fisik termasuk KTP dan KK sehingga kesulitan mendaftar bantuan logistik yang mensyaratkan bukti identitas. Kebijakan pelayanan darurat terbaik yang Anda usulkan kepada komandan posko adalah...',
    options: [
      {
        letter: 'A',
        text: 'Menunda pendataan bantuan hingga warga mengurus surat kehilangan dari kepolisian dan rekam ulang foto fisik di kantor kecamatan.',
        tkpScore: 2,
      },
      {
        letter: 'B',
        text: 'Membagikan bantuan secara bebas tanpa pencatatan identitas sama sekali supaya cepat habis sebelum malam.',
        tkpScore: 1,
      },
      {
        letter: 'C',
        text: 'Mengaktifkan layanan verifikasi biometrik/NIK melalui basis data daring dengan perangkat baterai cadangan, menerbitkan surat identitas darurat sah di posko, dan melakukan jemput data ke tenda pengungsian.',
        tkpScore: 5,
      },
      {
        letter: 'D',
        text: 'Mengumpulkan daftar nama manual berdasarkan pengakuan ketua RT setempat sambil menunggu listrik gedung dinas kembali menyala penuh.',
        tkpScore: 4,
      },
      {
        letter: 'E',
        text: 'Memprioritaskan warga yang masih memegang salinan foto dokumen di ponsel dan meminta lainnya menunggu hari ketiga.',
        tkpScore: 3,
      },
    ],
    explanation:
      'Pada kondisi darurat bencana, layanan publik harus adaptif, akurat, dan proaktif (jemput bola). Verifikasi biometrik/basis data terintegrasi dengan perangkat portabel memungkinkan penerbitan identitas darurat yang sah sekaligus mencegah penyalahgunaan bantuan (poin 5).',
    tutorTrick:
      'Layanan publik situasi bencana -> pakai jalur darurat SAH berbasis basis data/biometrik + JEMPUT BOLA ke tenda pengungsian!',
  },

  // JEJARING KERJA (7) - tkp-99..105
  {
    id: 'tkp-99',
    subtest: 'TKP',
    topic: 'Jejaring Kerja',
    tutorStyle: 'Alfaiz',
    regimeTag: 'ALL',
    difficulty: 'extreme',
    prompt:
      'Anda ditunjuk sebagai penghubung proyek lintas tiga instansi (Kementerian Keuangan daerah, Dinas Kesehatan, dan Pemerintah Kabupaten) untuk integrasi data stunting. Di bulan kedua, Dinas Kesehatan dan Pemerintah Kabupaten saling menyalahkan karena perbedaan format standar pelaporan sehingga proyek terancam gagal sebelum rapat evaluasi nasional minggu depan. Langkah kolaboratif paling efektif dari Anda adalah...',
    options: [
      {
        letter: 'A',
        text: 'Membuat laporan resmi kepada pimpinan pusat bahwa hambatan berasal dari ketidaksiapan Dinas Kesehatan dan Pemerintah Kabupaten.',
        tkpScore: 2,
      },
      {
        letter: 'B',
        text: 'Menyelenggarakan rapat rekonsiliasi teknis bersama perwakilan ketiga pihak untuk memetakan irisan format yang kompatibel, menyiapkan jembatan pemetaan data sementara, dan menyepakati jadwal finalisasi bersama.',
        tkpScore: 5,
      },
      {
        letter: 'C',
        text: 'Menyarankan masing-masing instansi tetap mengirim laporan sesuai format internal mereka agar tidak ada pihak yang merasa dipaksa.',
        tkpScore: 1,
      },
      {
        letter: 'D',
        text: 'Menghubungi pejabat pengambil keputusan di satu instansi yang paling kooperatif agar mereka mau mengubah seluruh formatnya mengikuti pihak lain.',
        tkpScore: 3,
      },
      {
        letter: 'E',
        text: 'Meminta kedua instansi yang berselisih membuat nota kesepahaman ulang sebelum melanjutkan pertukaran data teknis minggu depan.',
        tkpScore: 4,
      },
    ],
    explanation:
      'Peran penghubung lintas instansi menuntut kemampuan memfasilitasi dialog teknis yang adil dan membangun jembatan solusi (data mapping/harmonisasi) tanpa menyalahkan mitra (opsi A) maupun menunda tenggat kritis (opsi E).',
    tutorTrick:
      'Konflik format lintas instansi -> jadi JEMBATAN TEKNIS melalui forum rekonsiliasi + solusi transisi kompatibel, bukan cari pihak yang salah!',
  },
  {
    id: 'tkp-100',
    subtest: 'TKP',
    topic: 'Jejaring Kerja',
    tutorStyle: 'BKN Resmi',
    regimeTag: 'ALL',
    difficulty: 'extreme',
    prompt:
      'Salah satu rekan satu tim lintas divisi memiliki gaya komunikasi yang sangat langsung dan kerap memotong presentasi rekan lain dengan kritik tajam, sehingga dua anggota muda tim menjadi pasif dan enggan menyumbangkan ide penting padahal kompetensi teknis rekan kritis tersebut sangat dibutuhkan proyek. Sikap membangun jejaring kerja yang paling bijak adalah...',
    options: [
      {
        letter: 'A',
        text: 'Mengeluarkan rekan yang vokal tersebut dari grup inti penyusunan konsep supaya anggota muda kembali berani berbicara.',
        tkpScore: 1,
      },
      {
        letter: 'B',
        text: 'Mendekati rekan tersebut secara empat mata untuk mengapresiasi ketajaman analisisnya sekaligus menyepakati etika giliran bicara, serta membuka ruang masukan tertulis sebelum rapat bagi anggota muda.',
        tkpScore: 5,
      },
      {
        letter: 'C',
        text: 'Menegur rekan yang vokal tersebut secara terbuka di depan forum rapat berikutnya agar suasana rapat langsung menjadi seimbang.',
        tkpScore: 2,
      },
      {
        letter: 'D',
        text: 'Memotivasi anggota muda secara terpisah agar tidak mudah tersinggung dalam dunia kerja profesional.',
        tkpScore: 4,
      },
      {
        letter: 'E',
        text: 'Membiarkan dinamika rapat berjalan alami karena perdebatan keras memang wajar dalam tim berkinerja tinggi.',
        tkpScore: 3,
      },
    ],
    explanation:
      'Kolaborasi sehat menjaga kontribusi kedua belah pihak: tidak membuang ahli teknis dan tidak membungkam anggota muda. Pendekatan persuasif empat mata kepada rekan vokal + mekanisme partisipasi inklusif bagi seluruh anggota adalah kepemimpinan jejaring poin 5.',
    tutorTrick:
      'Rekan pintar tapi dominan bikin anggota lain diam -> dekati empat mata (apresiasi + tata cara diskusi) + buka kanal kontribusi merata!',
  },
  {
    id: 'tkp-101',
    subtest: 'TKP',
    topic: 'Jejaring Kerja',
    tutorStyle: 'Viracun',
    regimeTag: 'ALL',
    difficulty: 'extreme',
    prompt:
      'Setelah mutasi jabatan ke instansi baru di provinsi lain, seluruh pejabat penting di unit baru memiliki kebiasaan berkoordinasi informal secara cepat, sedangkan Anda belum mengenal budaya kerja mereka dan harus segera menyinkronkan target kinerja triwulan. Strategi membangun jejaring paling efektif dalam minggu pertama Anda adalah...',
    options: [
      {
        letter: 'A',
        text: 'Hanya menggunakan surat dinas formal tertulis dalam setiap koordinasi agar tidak terjadi kesalahpahaman prosedural di tempat baru.',
        tkpScore: 2,
      },
      {
        letter: 'B',
        text: 'Menghabiskan dua minggu pertama hanya mengamati pola kerja dari meja kerja sebelum mulai berinisiatif menyapa rekan unit lain.',
        tkpScore: 1,
      },
      {
        letter: 'C',
        text: 'Memperkenalkan diri secara proaktif kepada pemangku kepentingan utama lintas unit, memetakan kebutuhan serta alur komunikasi mereka, lalu menyelaraskan koordinasi informal yang hangat dengan dokumentasi kerja resmi.',
        tkpScore: 5,
      },
      {
        letter: 'D',
        text: 'Mengikuti seluruh ajakan diskusi santai rekan baru tanpa perlu mencatat hasil kesepakatan kerja agar segera dianggap akrab.',
        tkpScore: 3,
      },
      {
        letter: 'E',
        text: 'Meminta atasan mengenalkan Anda dalam rapat bulanan resmi agar seluruh pimpinan unit mengetahui kewenangan baru Anda.',
        tkpScore: 4,
      },
    ],
    explanation:
      'Adaptasi jejaring kerja cepat memadukan keaktifan menjemput relasi (memetakan pemangku kepentingan lintas unit) dengan keseimbangan komunikasi interpersonal dan akuntabilitas dokumentasi dinas (poin 5).',
    tutorTrick:
      'Mutasi ke lingkungan baru -> proaktif petakan stakeholder + padukan kehangatan komunikasi dengan tertib dokumentasi!',
  },
  {
    id: 'tkp-102',
    subtest: 'TKP',
    topic: 'Jejaring Kerja',
    tutorStyle: 'Sang Tutor',
    regimeTag: 'ALL',
    difficulty: 'extreme',
    prompt:
      'Mitra kerja dari lembaga non-pemerintah (NGO) yang membantu sosialisasi program kesehatan ibu dan anak tiba-tiba membatalkan kehadiran narasumber utamanya H-1 sebelum acara di tiga desa terpencil karena konflik internal organisasi mereka. Warga sudah diundang oleh kepala desa. Langkah koordinatif terbaik Anda adalah...',
    options: [
      {
        letter: 'A',
        text: 'Membatalkan seluruh acara H-1 malam melalui pesan singkat kepada kepala desa dan meminta NGO menanggung tuntutan ganti rugi.',
        tkpScore: 1,
      },
      {
        letter: 'B',
        text: 'Menghubungi pimpinan NGO untuk konfirmasi cepat, mengaktifkan cadangan narasumber internal dinas/puskesmas atau jejaring akademisi lokal agar acara tetap bermutu sesuai jadwal, serta menyusun evaluasi perjanjian kerja sama untuk kegiatan berikutnya.',
        tkpScore: 5,
      },
      {
        letter: 'C',
        text: 'Tetap datang sendiri ke tiga desa untuk meminta maaf kepada warga lalu menjadwalkan ulang kegiatan bulan depan.',
        tkpScore: 3,
      },
      {
        letter: 'D',
        text: 'Meminta bidan desa setempat menggantikan peran narasumber secara mendadak tanpa membekali materi presentasi yang terstruktur.',
        tkpScore: 2,
      },
      {
        letter: 'E',
        text: 'Menggantikan narasumber tersebut bersama satu staf dinas menggunakan materi standar yang sudah tersedia agar acara tidak batal.',
        tkpScore: 4,
      },
    ],
    explanation:
      'Jejaring kerja tangguh memiliki rencana cadangan lintas mitra (puskesmas/akademisi) sehingga komitmen kepada masyarakat tidak gugur akibat krisis internal mitra, sembari memperbaiki tata kelola perjanjian kerja sama agar risiko berulang tidak terjadi (poin 5).',
    tutorTrick:
      'Mitra eksternal batal H-1 -> amankan acara untuk warga via jejaring cadangan (poin 4–5) + evaluasi tata kelola kemitraan!',
  },
  {
    id: 'tkp-103',
    subtest: 'TKP',
    topic: 'Jejaring Kerja',
    tutorStyle: 'BKN Resmi',
    regimeTag: 'ALL',
    difficulty: 'extreme',
    prompt:
      'Anda tergabung dalam gugus tugas antarinstansi di mana instansi lain kerap terlambat mengirim data sehingga tim Anda selalu menjadi pihak yang bekerja lembur di hari terakhir untuk merapikan draf laporan gabungan. Bagaimana Anda menata ulang mekanisme kerja jejaring tersebut tanpa merusak hubungan baik antarinstansi?',
    options: [
      {
        letter: 'A',
        text: 'Tetap mengerjakan lembur di hari terakhir tanpa membahas keterlambatan mereka demi menjaga harmoni antarinstansi.',
        tkpScore: 2,
      },
      {
        letter: 'B',
        text: 'Menolak menerima data apa pun yang masuk lewat dari tenggat dan mengosongkan bagian laporan instansi tersebut pada rapat pimpinan.',
        tkpScore: 1,
      },
      {
        letter: 'C',
        text: 'Mengajak tim mitra menyepakati linimasa pencicilan data (milestone mingguan), menyediakan templat otomatis yang mudah diisi, serta menetapkan pengingat berkala secara kolaboratif.',
        tkpScore: 5,
      },
      {
        letter: 'D',
        text: 'Mengirimkan surat teguran administratif setiap kali tenggat mingguan terlampaui oleh koordinator instansi mitra.',
        tkpScore: 3,
      },
      {
        letter: 'E',
        text: 'Menetapkan batas akhir pengumpulan data lebih maju tiga hari dari jadwal asli agar tim Anda punya ruang cadangan jika mereka terlambat lagi.',
        tkpScore: 4,
      },
    ],
    explanation:
      'Memajukan tenggat (opsi E) membantu sementara, tetapi memperbaiki proses kerja bersama lewat milestone berkala + alat bantu templat yang memudahkan mitra (opsi C) menyelesaikan akar keterlambatan sambil memelihara kemitraan jangka panjang.',
    tutorTrick:
      'Mitra sering telat kirim data -> jangan pasrah lembur atau langsung sabotase; bangun sistem MILESTONE BERTAHAP + templat mudah diisi!',
  },
  {
    id: 'tkp-104',
    subtest: 'TKP',
    topic: 'Jejaring Kerja',
    tutorStyle: 'Alfaiz',
    regimeTag: 'ALL',
    difficulty: 'extreme',
    prompt:
      'Dalam forum koordinasi inovasi daerah, usulan proyek percontohan dari tim Anda mendapat penolakan keras dari kepala bagian keuangan karena dianggap membebani pos belanja operasional tahun berjalan, padahal proyek tersebut berpotensi menghemat anggaran dua tahun ke depan. Pendekatan jejaring internal terbaik yang Anda lakukan adalah...',
    options: [
      {
        letter: 'A',
        text: 'Meminta dukungan langsung kepada kepala daerah agar kepala bagian keuangan mau menyetujui anggaran proyek Anda.',
        tkpScore: 2,
      },
      {
        letter: 'B',
        text: 'Menghentikan seluruh gagasan proyek percontohan dan menyimpannya hingga terjadi pergantian pejabat bagian keuangan.',
        tkpScore: 1,
      },
      {
        letter: 'C',
        text: 'Berdiskusi konstruktif dengan bagian keuangan guna memahami kekhawatiran fiskal mereka, lalu menyusun simulasi proyek percontohan skala kecil (low-cost pilot) beserta proyeksi efisiensi biaya yang terukur.',
        tkpScore: 5,
      },
      {
        letter: 'D',
        text: 'Menegaskan kembali dalam rapat bahwa inovasi memang selalu membutuhkan investasi awal sehingga bagian keuangan seharusnya tidak kaku.',
        tkpScore: 3,
      },
      {
        letter: 'E',
        text: 'Mengajukan ulang proposal yang sama pada pembahasan anggaran perubahan dengan tambahan data manfaat kualitatif.',
        tkpScore: 4,
      },
    ],
    explanation:
      'Membangun jejaring kerja bukan memaksakan kehendak lewat atasan (opsi A), melainkan menyelaraskan sudut pandang mitra (kekhawatiran fiskal bagian keuangan) dan menawarkan solusi bertahap (low-cost pilot + hitungan efisiensi) agar semua pihak nyaman melangkah bersama.',
    tutorTrick:
      'Unit lain menolak usulan karena beban sumber daya -> pahami perspektif/risiko mereka + tawarkan PILOT BERBIAYA RENDAH dengan data terukur!',
  },
  {
    id: 'tkp-105',
    subtest: 'TKP',
    topic: 'Jejaring Kerja',
    tutorStyle: 'Viracun',
    regimeTag: 'ALL',
    difficulty: 'extreme',
    prompt:
      'Saat menjadi ketua panitia kegiatan bakti layanan masyarakat lintas kantor, dua sponsor mitra CSR swasta meminta logo merek dagang komersial mereka ditempatkan lebih dominan daripada logo instansi pemerintah pada seluruh spanduk layanan resmi serta ruang pendaftaran warga. Sikap jejaring kemitraan yang berintegritas adalah...',
    options: [
      {
        letter: 'A',
        text: 'Mengabulkan permintaan tersebut karena seluruh biaya tenda serta konsumsi warga ditanggung oleh kedua sponsor.',
        tkpScore: 1,
      },
      {
        letter: 'B',
        text: 'Menolak dengan santun dominasi merek komersial pada atribut resmi layanan pemerintah sambil menjelaskan aturan netralitas publik, lalu menawarkan ruang apresiasi mitra yang proporsional di sudut daftar pendukung kegiatan.',
        tkpScore: 5,
      },
      {
        letter: 'C',
        text: 'Membatalkan kerja sama sponsor saat itu juga tanpa memberikan opsi alternatif penghargaan apa pun.',
        tkpScore: 3,
      },
      {
        letter: 'D',
        text: 'Membuat dua jenis spanduk berbeda: spanduk berlogo pemerintah di dalam ruangan dan spanduk iklan komersial penuh di meja pendaftaran.',
        tkpScore: 2,
      },
      {
        letter: 'E',
        text: 'Menghilangkan seluruh logo sponsor dari spanduk kegiatan tetapi tetap menyebut nama perusahaan saat sambutan penutupan sebagai kompromi.',
        tkpScore: 4,
      },
    ],
    explanation:
      'Kemitraan publik-swasta tetap wajib menjaga netralitas dan kewibawaan simbol negara tanpa memutus hubungan baik secara kasar. Menjelaskan aturan secara elegan dan menyediakan slot apresiasi proporsional meraih skor 5.',
    tutorTrick:
      'Kemitraan CSR minta panggung berlebihan -> jaga netralitas/simbol instansi + berikan bentuk apresiasi mitra yang proporsional & bermartabat!',
  },

  // SOSIAL BUDAYA (7) - tkp-106..112
  {
    id: 'tkp-106',
    subtest: 'TKP',
    topic: 'Sosial Budaya',
    tutorStyle: 'BKN Resmi',
    regimeTag: 'ALL',
    difficulty: 'extreme',
    prompt:
      'Anda ditempatkan memimpin program kesehatan masyarakat di daerah pedalaman yang masyarakatnya lebih memercayai tabib adat dan ritual penyembuhan lokal daripada tenaga medis klinik, sehingga angka imunisasi dan pemeriksaan kehamilan sangat rendah. Pendekatan sosial budaya yang paling efektif dan menghormati martabat lokal adalah...',
    options: [
      {
        letter: 'A',
        text: 'Memerintahkan penghentian praktik tabib adat melalui peraturan desa dan mewajibkan warga datang ke klinik sebelum menerima bantuan sosial.',
        tkpScore: 1,
      },
      {
        letter: 'B',
        text: 'Menghormati penuh kepercayaan masyarakat dengan tidak melakukan intervensi kesehatan ke wilayah adat hingga mereka meminta sendiri.',
        tkpScore: 2,
      },
      {
        letter: 'C',
        text: 'Menggelar penyuluhan medis satu arah di balai desa setiap bulan sambil membagikan brosur ilmiah dalam bahasa Indonesia baku.',
        tkpScore: 3,
      },
      {
        letter: 'D',
        text: 'Menjalin dialog setara dengan tokoh adat serta tabib setempat, menjelaskan manfaat medis melalui bahasa dan metafora budaya lokal yang tidak bertentangan dengan nilai mereka, serta merancang pendampingan kolaboratif yang menghormati tradisi non-berbahaya.',
        tkpScore: 5,
      },
      {
        letter: 'E',
        text: 'Memberikan insentif sembako langsung kepada warga yang bersedia datang diam-diam ke klinik tanpa sepengetahuan tokoh adat.',
        tkpScore: 4,
      },
    ],
    explanation:
      'Kompetensi sosial budaya ASN menuntut kepekaan kultural tanpa melepaskan tujuan keselamatan publik. Merangkul tokoh adat/tabib sebagai mitra dialog dan menyelaraskan pesan kesehatan dengan kearifan lokal jauh lebih berkelanjutan daripada pemaksaan (opsi A) atau memutus relasi adat (opsi E).',
    tutorTrick:
      'Program pemerintah berbenturan kepercayaan adat -> rangkul TOKOH ADAT sebagai mitra jembatan + edukasi berbasis bahasa/kearifan lokal!',
  },
  {
    id: 'tkp-107',
    subtest: 'TKP',
    topic: 'Sosial Budaya',
    tutorStyle: 'Alfaiz',
    regimeTag: 'ALL',
    difficulty: 'extreme',
    prompt:
      'Dalam tim kerja lintas wilayah di kantor pusat, muncul guyonan bernada stereotip terhadap aksen bicara dan kebiasaan makan seorang rekan asal daerah tertentu. Rekan tersebut tampak tersenyum canggung namun mulai menjaga jarak dari kegiatan makan siang bersama tim. Sikap terbaik Anda sebagai rekan senior adalah...',
    options: [
      {
        letter: 'A',
        text: 'Menegur keras pelaku guyonan di tengah jam makan siang agar seluruh ruangan mengerti bahwa candaan stereotip tidak dapat ditoleransi.',
        tkpScore: 3,
      },
      {
        letter: 'B',
        text: 'Meminta rekan korban stereotip tidak terlalu memasukkan guyonan ke hati karena suasana kerja kantor memang santai.',
        tkpScore: 1,
      },
      {
        letter: 'C',
        text: 'Mengalihkan pembicaraan dengan merangkul rekan yang menjadi sasaran, lalu secara pribadi mengingatkan pelaku guyonan bahwa candaan berbasis stereotip budaya menyakitkan, sekaligus membangun tradisi saling mengenal keragaman tim secara positif.',
        tkpScore: 5,
      },
      {
        letter: 'D',
        text: 'Mengajak rekan yang tersisih makan siang berdua di ruang terpisah agar tidak lagi mendengar candaan kelompok utama.',
        tkpScore: 4,
      },
      {
        letter: 'E',
        text: 'Ikut diam dan tersenyum netral supaya tidak memperpanjang ketegangan antarrekan satu ruangan.',
        tkpScore: 2,
      },
    ],
    explanation:
      'Mengisolasi korban di ruang terpisah (opsi D) tidak memperbaiki budaya tim. Memotong situasi secara elegan, mengedukasi pelaku empat mata agar empati tumbuh, dan merangkul kembali kebersamaan tim (poin 5) melindungi korban sekaligus memulihkan kohesi sosial.',
    tutorTrick:
      'Stereotip berkedok candaan -> jangan suruh korban mengalah (skor 1) dan jangan biarkan terisolasi (skor 4); edukasi pelaku secara santun + pulihkan inklusi tim!',
  },
  {
    id: 'tkp-108',
    subtest: 'TKP',
    topic: 'Sosial Budaya',
    tutorStyle: 'Viracun',
    regimeTag: 'ALL',
    difficulty: 'extreme',
    prompt:
      'Menjelang peringatan hari besar keagamaan yang berbeda dari mayoritas warga setempat, muncul penolakan sebagian oknum warga terhadap penggunaan fasilitas lapangan umum desa untuk kegiatan sosial lintas agama yang sebenarnya sudah memperoleh izin resmi. Anda bertugas sebagai perwakilan pemerintah kecamatan dalam mediasi. Langkah paling tepat adalah...',
    options: [
      {
        letter: 'A',
        text: 'Membatalkan izin kegiatan tersebut secara sepihak demi menghindari potensi keributan warga.',
        tkpScore: 1,
      },
      {
        letter: 'B',
        text: 'Mempertemukan tokoh masyarakat, pemrakarsa acara, serta aparat keamanan dalam forum musyawarah yang adil, menegaskan jaminan kesetaraan hak warga di ruang publik berdasarkan hukum, serta menyepakati tata tertib bersama agar acara berjalan aman.',
        tkpScore: 5,
      },
      {
        letter: 'C',
        text: 'Memindahkan paksa acara ke halaman kantor kecamatan tanpa mengundang kelompok penolak agar proses berlangsung cepat.',
        tkpScore: 3,
      },
      {
        letter: 'D',
        text: 'Meminta panitia acara menunda kegiatan hingga kelompok penolak berubah sikap di tahun mendatang.',
        tkpScore: 2,
      },
      {
        letter: 'E',
        text: 'Memerintahkan acara tetap jalan dengan pengamanan ketat tanpa perlu dialog musyawarah dengan tokoh masyarakat sekitar.',
        tkpScore: 4,
      },
    ],
    explanation:
      'Membatalkan izin sah karena tekanan intoleran (opsi A) mencederai konstitusi, sedangkan pengamanan tanpa dialog (opsi E) berisiko menyisakan ketegangan sosial. Mediasi bermartabat yang menjamin hak konstitusional + tata tertib aman bersama (poin 5) menyeimbangkan hukum dan harmoni sosial.',
    tutorTrick:
      'Konflik ruang publik lintas agama -> JANGAN batalkan hak warga yang sah (skor 1); padukan penegasan hukum konstitusional + DIALOG MUSYAWARAH!',
  },
  {
    id: 'tkp-109',
    subtest: 'TKP',
    topic: 'Sosial Budaya',
    tutorStyle: 'Sang Tutor',
    regimeTag: 'ALL',
    difficulty: 'extreme',
    prompt:
      'Sebuah desa wisata binaan instansi Anda mengalami lonjakan wisatawan mancanegara, tetapi muncul gesekan budaya antara kaum muda desa yang meniru gaya hidup permisif tanpa batas dengan sesepuh adat yang menuntut akses wisatawan ditutup total dari kampung adat. Sebagai pendamping program pemerintah daerah, solusi sosial budaya terbaik adalah...',
    options: [
      {
        letter: 'A',
        text: 'Mendukung penuh penutupan desa wisata agar keaslian tradisi lokal tidak tercampur pengaruh asing.',
        tkpScore: 2,
      },
      {
        letter: 'B',
        text: 'Menjelaskan kepada sesepuh bahwa wisatawan adalah sumber ekonomi utama sehingga seluruh norma adat lama harus dilonggarkan.',
        tkpScore: 1,
      },
      {
        letter: 'C',
        text: 'Memfasilitasi dialog antargenerasi (pemuda dan sesepuh adat) untuk menyusun kode etik wisata budaya bersama, zona batas ruang sakral, dan edukasi etika berpakaian/perilaku bagi wisatawan.',
        tkpScore: 5,
      },
      {
        letter: 'D',
        text: 'Memasang papan larangan umum dalam bahasa Inggris di gerbang desa tanpa melibatkan pemuda maupun sesepuh dalam penyusunannya.',
        tkpScore: 3,
      },
      {
        letter: 'E',
        text: 'Mengusulkan pembinaan kesadaran budaya khusus bagi kelompok pemuda desa melalui karang taruna.',
        tkpScore: 4,
      },
    ],
    explanation:
      'Mengelola akulturasi budaya memerlukan kesepakatan internal lintas generasi (pemuda dan sesepuh) berupa zona sakral dan kode etik bersama bagi wisatawan (poin 5), bukan menutup ekonomi desa maupun mengorbankan nilai adat.',
    tutorTrick:
      'Benturan modernisasi wisata vs tradisi -> dialog LINTAS GENERASI + kode etik & zonasi budaya agar ekonomi tumbuh sekaligus adat terjaga!',
  },
  {
    id: 'tkp-110',
    subtest: 'TKP',
    topic: 'Sosial Budaya',
    tutorStyle: 'BKN Resmi',
    regimeTag: 'ALL',
    difficulty: 'extreme',
    prompt:
      'Dalam penyusunan jadwal rapat kerja penting instansi yang beranggotakan pegawai dari berbagai latar belakang keyakinan, seorang rekan mengusulkan agar rapat strategis tahunan tetap digelar penuh di hari raya keagamaan kelompok minoritas karena anggota mayoritas hadir lengkap dan mengejar target akhir tahun. Sikap inklusif Anda adalah...',
    options: [
      {
        letter: 'A',
        text: 'Menyetujui jadwal tersebut dengan catatan rekan yang merayakan hari raya dapat menyusul membaca notulensi keesokan harinya.',
        tkpScore: 3,
      },
      {
        letter: 'B',
        text: 'Mengusulkan pergeseran jadwal ke hari kerja efektif sebelum atau sesudah hari raya tersebut agar seluruh anggota tim memiliki hak yang setara untuk beribadah sekaligus terlibat penuh dalam keputusan strategis.',
        tkpScore: 5,
      },
      {
        letter: 'C',
        text: 'Meminta rekan minoritas tersebut mengajukan cuti tahunan pribadi dan menyerahkan hak suaranya kepada pimpinan rapat.',
        tkpScore: 2,
      },
      {
        letter: 'D',
        text: 'Melaksanakan rapat tetap sesuai jadwal agar target instansi tidak terganggu oleh kepentingan ibadah perorangan.',
        tkpScore: 1,
      },
      {
        letter: 'E',
        text: 'Tetap mengadakan rapat di tanggal tersebut tetapi menyediakan tautan konferensi video daring bagi yang sedang berhari raya di rumah.',
        tkpScore: 4,
      },
    ],
    explanation:
      'Keputusan strategis menuntut keterlibatan setara seluruh anggota sekaligus penghormatan atas hari raya keagamaan semua kelompok (termasuk minoritas). Menggeser jadwal ke hari kerja efektif bersama (poin 5) paling adil daripada memaksa hadir daring saat hari raya (poin 4).',
    tutorTrick:
      'Rapat penting di hari besar agama minoritas -> geser ke hari kerja efektif agar hak ibadah & hak partisipasi strategis sama-sama penuh!',
  },
  {
    id: 'tkp-111',
    subtest: 'TKP',
    topic: 'Sosial Budaya',
    tutorStyle: 'Alfaiz',
    regimeTag: 'ALL',
    difficulty: 'extreme',
    prompt:
      'Warga baru di perumahan dinas berasal dari wilayah dengan kebiasaan gotong royong yang berbeda dan belum memahami aturan pengelolaan sampah terpilah lingkungan setempat, sehingga menimbulkan kasak-kusuk di grup warga bahwa keluarga baru tersebut "tidak peduli kebersihan". Sebagai ASN penghuni lama sekaligus pengurus RT, sikap paling perekat sosial adalah...',
    options: [
      {
        letter: 'A',
        text: 'Mengirimkan teguran keras langsung di grup percakapan umum disertai foto tempat sampah depan rumah warga baru tersebut.',
        tkpScore: 1,
      },
      {
        letter: 'B',
        text: 'Mendiamkan kasak-kusuk tersebut sambil berharap warga baru membaca papan aturan di pos satpam dengan sendirinya.',
        tkpScore: 2,
      },
      {
        letter: 'C',
        text: 'Berkunjung secara ramah menyambut warga baru, menjelaskan tata kelola sampah lingkungan secara santun, serta meredam gosip di grup dengan mengajak warga saling membantu saat kerja bakti akhir pekan.',
        tkpScore: 5,
      },
      {
        letter: 'D',
        text: 'Mengingatkan warga di grup agar tidak bergosip dan menugaskan petugas kebersihan memberikan brosur tata tertib RT ke rumah warga baru.',
        tkpScore: 4,
      },
      {
        letter: 'E',
        text: 'Menyarankan pengurus RT menerapkan denda uang sejak minggu pertama bagi siapa pun yang salah memilah sampah.',
        tkpScore: 3,
      },
    ],
    explanation:
      'Kompetensi sosial budaya mencakup peran ASN sebagai perekat sosial: tidak mempermalukan di grup (opsi A), tetapi menyambung komunikasi hangat empat mata ke pendatang baru sekaligus meredam prasangka warga lama lewat aksi gotong royong bersama (poin 5).',
    tutorTrick:
      'Salah paham budaya bertetangga -> JANGAN permalukan di grup atau langsung denda; sambut hangat personal + ajak gotong royong!',
  },
  {
    id: 'tkp-112',
    subtest: 'TKP',
    topic: 'Sosial Budaya',
    tutorStyle: 'Viracun',
    regimeTag: 'ALL',
    difficulty: 'extreme',
    prompt:
      'Anda ditugaskan menyusun materi kampanye publik mengenai kesetaraan akses pendidikan anak di wilayah dengan tingkat perkawinan anak masih tinggi karena alasan tradisi ekonomi keluarga. Beberapa tokoh lokal sensitif apabila istilah "tradisi" dikritik secara konfrontatif. Strategi komunikasi sosial budaya yang paling bijaksana adalah...',
    options: [
      {
        letter: 'A',
        text: 'Mengganti seluruh materi kampanye menjadi narasi hukuman pidana yang mengancam orang tua di baliho kecamatan.',
        tkpScore: 2,
      },
      {
        letter: 'B',
        text: 'Menyusun pesan kampanye yang menekankan cita-cita luhur keluarga terhadap masa depan anak dan kemandirian ekonomi jangka panjang, melibatkan tokoh panutan lokal serta ibu-ibu kader yang berhasil menyekolahkan anaknya.',
        tkpScore: 5,
      },
      {
        letter: 'C',
        text: 'Menghindari pembahasan perkawinan anak sama sekali dan hanya membagikan buku tulis gratis di sekolah dasar.',
        tkpScore: 1,
      },
      {
        letter: 'D',
        text: 'Mengadakan seminar formal di ibu kota kabupaten yang mengundang seluruh kepala desa tanpa menghadirkan warga di tingkat dusun.',
        tkpScore: 3,
      },
      {
        letter: 'E',
        text: 'Menyebarkan video testimoni dampak buruk putus sekolah melalui media sosial kabupaten tanpa pendampingan tokoh masyarakat.',
        tkpScore: 4,
      },
    ],
    explanation:
      'Komunikasi perubahan perilaku pada isu sosial sensitif paling berhasil melalui pendekatan empatik berbasis aspirasi keluarga dan keteladanan figur panutan lokal (poin 5), bukan ancaman konfrontatif (opsi A) atau penghindaran masalah (opsi C).',
    tutorTrick:
      'Isu sosial sensitif berakar tradisi -> ganti nada konfrontatif menjadi ASPIRASI MASA DEPAN + TELADAN PANUTAN LOKAL!',
  },

  // TIK (8) - tkp-113..120
  {
    id: 'tkp-113',
    subtest: 'TKP',
    topic: 'TIK',
    tutorStyle: 'BKN Resmi',
    regimeTag: '2026',
    difficulty: 'extreme',
    prompt:
      'Seorang rekan tim meminta Anda menggunakan layanan AI generatif gratisan versi publik di internet untuk meringkas ratusan dokumen rahasia berisi NIK, alamat rumah, serta riwayat medis penerima bantuan sosial agar laporan selesai dua jam lebih cepat sebelum rapat pimpinan. Sikap profesional Anda di era TIK 2026 adalah...',
    options: [
      {
        letter: 'A',
        text: 'Mengunggah dokumen tersebut ke layanan AI publik karena akun yang dipakai bersifat pribadi dan hasilnya akan segera dihapus setelah disalin.',
        tkpScore: 1,
      },
      {
        letter: 'B',
        text: 'Menolak tegas mengunggah data pribadi sensitif ke platform AI publik guna mematuhi perlindungan data pribadi dan keamanan informasi, lalu menawarkan pengolahan cepat melalui skrip/perangkat lunak lokal offline atau anonimisasi data terlebih dahulu jika memakai sistem resmi instansi.',
        tkpScore: 5,
      },
      {
        letter: 'C',
        text: 'Menolak penggunaan alat digital sama sekali dan menyarankan seluruh tim menyusun ringkasan secara manual meski terlambat menyerahkan ke pimpinan.',
        tkpScore: 3,
      },
      {
        letter: 'D',
        text: 'Menghapus kolom nama lengkap saja sebelum mengunggah berkas ke AI publik sambil tetap membiarkan kolom NIK dan alamat.',
        tkpScore: 2,
      },
      {
        letter: 'E',
        text: 'Menolak ajakan rekan tersebut karena melanggar keamanan data, lalu mengerjakan ringkasan menggunakan fungsi olah spreadsheet standar di komputer kantor walaupun memakan waktu lebih lama.',
        tkpScore: 4,
      },
    ],
    explanation:
      'Kisi-kisi TIK 2026 menekankan etika AI & UU Perlindungan Data Pribadi (UU PDP). Mengunggah NIK/data medis ke AI publik (opsi A) maupun hanya menghapus nama tapi membiarkan NIK (opsi D) melanggar kerahasiaan data. Opsi B (skor 5) melindungi data sekaligus menghadirkan solusi teknologi aman (offline/anonimisasi penuh + sistem resmi).',
    tutorTrick:
      'AI Generatif + Data Pribadi/Rahasia -> JANGAN unggah ke cloud AI publik (skor 1–2)! Tolak unggah + tawarkan olah LOKAL/OFFLINE atau ANONIMISASI total di sistem resmi (skor 5)!',
  },
  {
    id: 'tkp-114',
    subtest: 'TKP',
    topic: 'TIK',
    tutorStyle: 'Alfaiz',
    regimeTag: '2026',
    difficulty: 'extreme',
    prompt:
      'Anda menerima pesan WhatsApp mengatasnamakan Kepala Biro SDM yang tampak persis (memakai foto profil dan gaya bahasa beliau) disertai tautan formulir pemutakhiran data kepegawaian berdomain mirip situs resmi (.com alih-alih .go.id) serta perintah segera memasukkan OTP login SSO kantor dalam 15 menit. Tindakan keamanan siber paling tepat adalah...',
    options: [
      {
        letter: 'A',
        text: 'Segera mengisi formulir karena pengirim menggunakan foto resmi atasan dan tenggat waktu sangat singkat.',
        tkpScore: 1,
      },
      {
        letter: 'B',
        text: 'Tidak mengeklik tautan maupun membagikan OTP, melakukan verifikasi langsung ke saluran resmi Kepegawaian/Kepala Biro, melaporkan indikasi phishing ke tim CSIRT/IT instansi, dan memperingatkan rekan grup kerja.',
        tkpScore: 5,
      },
      {
        letter: 'C',
        text: 'Mengabaikan dan menghapus pesan tersebut secara diam-diam tanpa melapor ke mana pun karena Anda sudah yakin itu penipuan.',
        tkpScore: 4,
      },
      {
        letter: 'D',
        text: 'Mengeklik tautan menggunakan mode penyamaran peramban terlebih dahulu untuk mengecek apakah halaman login tampak asli.',
        tkpScore: 2,
      },
      {
        letter: 'E',
        text: 'Meneruskan tautan tersebut ke grup kantor sambil menanyakan apakah ada rekan yang sudah mencoba mengisi.',
        tkpScore: 3,
      },
    ],
    explanation:
      'Serangan social engineering/phishing dengan domain tiruan dan permintaan OTP wajib ditolak tanpa mengeklik tautan (opsi D berisiko). Sekadar menghapus diam-diam (skor 4) membuat rekan lain berisiko menjadi korban; melaporkan ke tim keamanan siber (CSIRT/IT) + memperingatkan tim meraih skor 5.',
    tutorTrick:
      'Phishing/OTP palsu -> JANGAN klik (walau incognito!), verifikasi saluran resmi + lapor ke IT/CSIRT + beri peringatan ke rekan kerja!',
  },
  {
    id: 'tkp-115',
    subtest: 'TKP',
    topic: 'TIK',
    tutorStyle: 'Viracun',
    regimeTag: '2026',
    difficulty: 'extreme',
    prompt:
      'Tim Anda terbiasa menyimpan seluruh berkas kerja penting di satu akun penyimpanan cloud gratis pribadi milik seorang pegawai kontrak. Minggu depan kontrak pegawai tersebut berakhir dan ia akan pindah kerja ke luar kota, sementara instansi sudah menyediakan ruang kolaborasi awan resmi yang belum pernah dimanfaatkan tim karena dianggap kurang praktis. Langkah strategis Anda adalah...',
    options: [
      {
        letter: 'A',
        text: 'Meminta pegawai kontrak tersebut menuliskan kata sandi akun pribadinya di kertas lalu menitipkannya ke kepala subbagian.',
        tkpScore: 2,
      },
      {
        letter: 'B',
        text: 'Membiarkan arsip tetap di akun pribadi pegawai tersebut selama ia berjanji masih bisa dihubungi lewat pesan singkat.',
        tkpScore: 1,
      },
      {
        letter: 'C',
        text: 'Segera memigrasikan seluruh dokumen dinas ke ruang awan resmi instansi dengan struktur izin akses berbasis peran, mendampingi rekan tim membiasakan alur barunya, dan memastikan salinan dinas di akun pribadi dibersihkan sesuai serah terima.',
        tkpScore: 5,
      },
      {
        letter: 'D',
        text: 'Menyalin seluruh isi cloud tersebut ke flashdisk pribadi Anda sendiri sebagai cadangan sementara sebelum pegawai kontrak pergi.',
        tkpScore: 3,
      },
      {
        letter: 'E',
        text: 'Mengunduh seluruh file lalu mengirimkannya secara bertahap lewat lampiran surel ke beberapa anggota tim tetap agar tidak hilang.',
        tkpScore: 4,
      },
    ],
    explanation:
      'Aset data dinas tidak boleh bergantung pada akun pribadi atau disalin ke perangkat pribadi (flashdisk/email terfragmentasi). Migrasi ke repositori resmi instansi + pengaturan kontrol akses berbasis peran + adopsi tim meraih skor 5.',
    tutorTrick:
      'Arsip dinas di akun pribadi yang mau resign -> migrasikan ke INFRASTRUKTUR RESMI INSTANSI + atur hak akses + latih tim!',
  },
  {
    id: 'tkp-116',
    subtest: 'TKP',
    topic: 'TIK',
    tutorStyle: 'Sang Tutor',
    regimeTag: '2026',
    difficulty: 'extreme',
    prompt:
      'Instansi Anda baru meluncurkan dasbor visualisasi kinerja otomatis, namun sebagian pegawai senior tetap mengetik ulang data secara manual ke formulir terpisah karena takut salah klik dan khawatir kesalahan angka di sistem baru langsung terekam sebagai kinerja buruk pribadi. Upaya adopsi TIK paling manusiawi dan efektif yang Anda inisiasi adalah...',
    options: [
      {
        letter: 'A',
        text: 'Mewajibkan penggunaan dasbor mulai Senin depan dengan sanksi pemotongan tunjangan bagi siapa pun yang masih memakai berkas manual.',
        tkpScore: 2,
      },
      {
        letter: 'B',
        text: 'Membentuk lingkungan latihan aman (sandbox) tanpa risiko merusak data produksi, mendampingi pegawai senior secara sabar lewat panduan ringkas langkah demi langkah, serta menyediakan saluran tanya cepat selama masa adaptasi.',
        tkpScore: 5,
      },
      {
        letter: 'C',
        text: 'Mengambil alih seluruh pekerjaan penginputan data dasbor milik pegawai senior agar mereka cukup mengerjakan tugas non-digital saja.',
        tkpScore: 1,
      },
      {
        letter: 'D',
        text: 'Mengirimkan buku manual PDF setebal 90 halaman ke grup surel pegawai untuk dipelajari secara mandiri di rumah.',
        tkpScore: 3,
      },
      {
        letter: 'E',
        text: 'Mengadakan satu kali sesi webinar demonstrasi penggunaan dasbor untuk seluruh pegawai lalu mengevaluasi pemakaiannya sebulan kemudian.',
        tkpScore: 4,
      },
    ],
    explanation:
      'Hambatan utama pegawai senior bukan niat buruk, melainkan ketakutan merusak data produksi. Lingkungan latihan (sandbox) + pendampingan ramah + panduan ringkas langsung menyasar akar psikologisnya sehingga literasi digital seluruh tim naik permanen (poin 5).',
    tutorTrick:
      'Pegawai senior takut salah di aplikasi baru -> jangan hukum (skor 2) atau ambil alih pekerjaannya (skor 1); sediakan SANDBOX latihan aman + pendampingan bertahap!',
  },
  {
    id: 'tkp-117',
    subtest: 'TKP',
    topic: 'TIK',
    tutorStyle: 'BKN Resmi',
    regimeTag: '2026',
    difficulty: 'extreme',
    prompt:
      'Anda menemukan bahwa kode QR di aplikasi presensi maupun tautan publikasi resmi dinas masih menggunakan jasa pemendek tautan (shortlink) pihak ketiga gratis yang dapat kedaluwarsa atau diambil alih pihak luar kapan saja, padahal cetakan kode QR tersebut sudah menempel di ribuan brosur publik. Tindakan TIK proaktif terbaik adalah...',
    options: [
      {
        letter: 'A',
        text: 'Membiarkannya saja karena saat ini tautannya masih dapat dibuka dengan normal.',
        tkpScore: 2,
      },
      {
        letter: 'B',
        text: 'Mencabut seluruh brosur secara sepihak tanpa memberi tahu pimpinan supaya tidak menimbulkan kepanikan.',
        tkpScore: 1,
      },
      {
        letter: 'C',
        text: 'Membuat laporan risiko keamanan & kontinuitas layanan ke unit IT/humas, mengusulkan migrasi ke pemendek tautan internal berdomain resmi (.go.id), dan menyiapkan penarikan/pembaruan bertahap QR lama sebelum masa berlaku habis.',
        tkpScore: 5,
      },
      {
        letter: 'D',
        text: 'Mengganti brosur di meja loket Anda saja dengan tautan panjang resmi tanpa menyentuh brosur di tempat lain.',
        tkpScore: 3,
      },
      {
        letter: 'E',
        text: 'Mengusulkan pada rapat evaluasi triwulan depan agar tahun anggaran baru memakai domain resmi untuk materi cetak baru.',
        tkpScore: 4,
      },
    ],
    explanation:
      'Ketergantungan materi publik pemerintah pada shortlink komersial gratis berisiko link-hijacking. Melaporkan risiko secara terstruktur, mendorong solusi domain resmi .go.id, dan merencanakan transisi QR sebelum kedaluwarsa (poin 5) menjaga keamanan siber sekaligus keberlanjutan informasi.',
    tutorTrick:
      'Celah keamanan infrastruktur publik digital -> tangani segera melalui jalur IT resmi + migrasi ke domain .go.id + rencana transisi menyeluruh!',
  },
  {
    id: 'tkp-118',
    subtest: 'TKP',
    topic: 'TIK',
    tutorStyle: 'Alfaiz',
    regimeTag: '2026',
    difficulty: 'extreme',
    prompt:
      'Saat bekerja dari lokasi dinas luar menggunakan Wi-Fi publik terbuka di ruang tunggu bandara, Anda menerima permintaan mendadak dari pimpinan untuk mengunduh dan merevisi rancangan anggaran rahasia di portal intranet instansi dalam 20 menit. Langkah teknis paling aman Anda adalah...',
    options: [
      {
        letter: 'A',
        text: 'Langsung terhubung ke Wi-Fi gratis bandara agar cepat selesai tanpa membuang kuota pribadi.',
        tkpScore: 1,
      },
      {
        letter: 'B',
        text: 'Menolak mengerjakan hingga tiba di hotel malam hari meski melewati tenggat waktu 20 menit pimpinan.',
        tkpScore: 2,
      },
      {
        letter: 'C',
        text: 'Menghindari Wi-Fi publik terbuka, menggunakan hotspot/tethering seluler pribadi yang terenkripsi disertai VPN resmi instansi saat mengakses portal intranet, lalu membersihkan file sementara setelah mengunggah hasil revisi.',
        tkpScore: 5,
      },
      {
        letter: 'D',
        text: 'Tetap memakai Wi-Fi publik bandara tetapi menyalakan fitur hemat data dan menutup aplikasi lain yang berjalan.',
        tkpScore: 3,
      },
      {
        letter: 'E',
        text: 'Menggunakan hotspot seluler pribadi untuk mengakses intranet resmi dan segera mengirim revisi lewat surel dinas.',
        tkpScore: 4,
      },
    ],
    explanation:
      'Mengakses dokumen anggaran rahasia melalui Wi-Fi publik terbuka berisiko penyadapan (Man-in-the-Middle). Mengombinasikan tethering terenkripsi pribadi + VPN resmi instansi + kebersihan file lokal (poin 5) memenuhi tenggat kerja sekaligus standar keamanan informasi tingkat tinggi.',
    tutorTrick:
      'Tugas rahasia mendadak di ruang publik -> JANGAN pakai Wi-Fi gratis terbuka; pakai tethering seluler + VPN resmi instansi + hapus cache/temp!',
  },
  {
    id: 'tkp-119',
    subtest: 'TKP',
    topic: 'TIK',
    tutorStyle: 'Viracun',
    regimeTag: '2026',
    difficulty: 'extreme',
    prompt:
      'Dalam proyek otomatisasi pengolahan laporan bulanan, Anda membuat makro/skrip otomatisasi yang memangkas waktu kerja tim dari 3 hari menjadi 15 menit. Namun, hanya Anda yang memahami cara kerja skrip tersebut, sehingga setiap kali Anda cuti tim kembali panik dan salah rumus. Sikap literasi TIK dan kolaborasi tim terbaik adalah...',
    options: [
      {
        letter: 'A',
        text: 'Menjaga kerahasiaan kode skrip sebagai keunggulan kompetensi pribadi agar posisi Anda tetap dibutuhkan unit.',
        tkpScore: 1,
      },
      {
        letter: 'B',
        text: 'Mendokumentasikan logika, panduan pemecahan masalah, serta menyimpan skrip di repositori tim dengan pengaman input yang jelas, lalu melatih minimal dua rekan cadangan agar tim tetap mandiri saat Anda berhalangan.',
        tkpScore: 5,
      },
      {
        letter: 'C',
        text: 'Mengirimkan file skrip mentah di grup WhatsApp tim tanpa penjelasan supaya siapa saja bisa mengunduhnya.',
        tkpScore: 3,
      },
      {
        letter: 'D',
        text: 'Tetap bersedia dihubungi kapan saja selama masa cuti apabila rekan tim mengalami error saat menjalankan skrip.',
        tkpScore: 4,
      },
      {
        letter: 'E',
        text: 'Menghapus otomatisasi dan kembali ke pengerjaan manual agar seluruh anggota tim setara kemampuannya.',
        tkpScore: 2,
      },
    ],
    explanation:
      'Inovasi digital dalam birokrasi harus bersifat berkelanjutan dan tidak menciptakan ketergantungan pada satu individu (single point of failure). Dokumentasi + transfer pengetahuan ke rekan cadangan (poin 5) mengubah inovasi pribadi menjadi kapabilitas organisasi.',
    tutorTrick:
      'Inovasi TIK pribadi -> ubah menjadi ASET TIM dengan dokumentasi rapi + validasi input + kaderisasi rekan cadangan!',
  },
  {
    id: 'tkp-120',
    subtest: 'TKP',
    topic: 'TIK',
    tutorStyle: 'Sang Tutor',
    regimeTag: '2026',
    difficulty: 'extreme',
    prompt:
      'Anda melihat seorang peserta rapat tanpa sengaja membagikan layar (screen share) saat rapat daring lintas instansi yang memperlihatkan daftar kata sandi bersama dan tangkapan layar percakapan internal sensitif selama hampir sepuluh detik, padahal rapat tersebut juga sedang direkam. Tindakan cepat dan tepat yang Anda lakukan adalah...',
    options: [
      {
        letter: 'A',
        text: 'Tertawa kecil di kolom chat agar suasana tidak canggung lalu membiarkan rekaman tetap tersimpan sebagai arsip lengkap.',
        tkpScore: 1,
      },
      {
        letter: 'B',
        text: 'Segera mengingatkan peserta secara sopan agar menghentikan share screen, berkoordinasi dengan host rapat untuk memotong/mengamankan segmen rekaman yang sensitif sebelum dibagikan, serta segera mendorong penggantian kata sandi yang sempat terekspos.',
        tkpScore: 5,
      },
      {
        letter: 'C',
        text: 'Langsung mengeluarkan peserta tersebut dari ruang rapat daring tanpa pemberitahuan apa pun.',
        tkpScore: 2,
      },
      {
        letter: 'D',
        text: 'Mengirim pesan pribadi kepadanya agar menutup jendela tersebut tanpa perlu mengurus rekaman rapat maupun kata sandi.',
        tkpScore: 3,
      },
      {
        letter: 'E',
        text: 'Meminta host menghentikan share screen saat itu juga lalu menyarankan peserta tersebut berhati-hati pada rapat selanjutnya.',
        tkpScore: 4,
      },
    ],
    explanation:
      'Eksposur kredensial dalam rapat yang direkam membutuhkan tiga tindakan pemulihan lengkap: hentikan paparan segera dengan sopan, sanitasi rekaman sebelum distribusi, dan rotasi kata sandi yang sudah terlanjur terlihat (poin 5).',
    tutorTrick:
      'Kebocoran password di rekaman rapat -> hentikan paparan + potong segmen rekaman + WAJIB GANTI PASSWORD yang terekspos!',
  },

  // PROFESIONALISME (8) - tkp-121..128
  {
    id: 'tkp-121',
    subtest: 'TKP',
    topic: 'Profesionalisme',
    tutorStyle: 'Alfaiz',
    regimeTag: 'ALL',
    difficulty: 'extreme',
    prompt:
      'Pada Jumat sore pukul 16.30, tepat 30 menit sebelum Anda harus berangkat menjemput anggota keluarga yang baru selesai menjalani operasi di rumah sakit luar kota, atasan menelepon meminta laporan evaluasi mendadak untuk bahan rapat menteri Senin pagi pukul 08.00. Pekerjaan itu diperkirakan butuh waktu 4 jam teliti. Keputusan profesional paling seimbang adalah...',
    options: [
      {
        letter: 'A',
        text: 'Menolak langsung perintah atasan karena di luar jam kerja dan menyuruhnya menugaskan pegawai lain yang tidak ada urusan keluarga.',
        tkpScore: 2,
      },
      {
        letter: 'B',
        text: 'Menyanggupi lalu mengerjakan terburu-buru dalam 30 menit seadanya dengan banyak perkiraan agar cepat pulang ke rumah sakit.',
        tkpScore: 1,
      },
      {
        letter: 'C',
        text: 'Mengomunikasikan situasi darurat keluarga secara jujur kepada atasan sekaligus menawarkan solusi konkret: menyiapkan kerangka data utama saat itu juga selama 30 menit, lalu menuntaskan analisis final secara fokus pada malam/akhir pekan sebelum tenggat Senin pagi (atau berkoordinasi pembagian porsi dengan rekan cadangan).',
        tkpScore: 5,
      },
      {
        letter: 'D',
        text: 'Menunda menjemput keluarga di rumah sakit sampai pukul 21.00 demi menyelesaikan seluruh laporan di meja kantor hari itu juga.',
        tkpScore: 4,
      },
      {
        letter: 'E',
        text: 'Meminta atasan mengundur rapat menteri ke hari Selasa agar seluruh tim dapat mengerjakan laporan sesuai jam kerja Senin.',
        tkpScore: 3,
      },
    ],
    explanation:
      'Profesionalisme tangguh bukan mengorbankan tanggung jawab kemanusiaan keluarga secara buta (opsi D) maupun menurunkan mutu kerja (opsi B), melainkan mengelola tenggat kritis (Senin 08.00) dengan komunikasi transparan, komitmen tenggat terukur, dan kerja cerdas (poin 5).',
    tutorTrick:
      'Tugas mendesak Senin pagi bentrok urusan keluarga mendadak -> komunikasikan jujur + amankan fondasi sekarang + selesaikan tepat sebelum tenggat tanpa menurunkan kualitas!',
  },
  {
    id: 'tkp-122',
    subtest: 'TKP',
    topic: 'Profesionalisme',
    tutorStyle: 'BKN Resmi',
    regimeTag: 'ALL',
    difficulty: 'extreme',
    prompt:
      'Setelah laporan kajian kebijakan tahunan yang Anda susun bersama tim dipresentasikan ke publik, Anda baru menemukan kekeliruan kecil pada salah satu angka proyeksi di lampiran tabel halaman 42—kesalahan itu tidak mengubah kesimpulan utama, belum disadari oleh pimpinan maupun media, dan rekan tim menyarankan untuk diam saja supaya kredibilitas tim tidak jatuh. Sikap profesional Anda adalah...',
    options: [
      {
        letter: 'A',
        text: 'Mengikuti saran tim untuk diam karena kesimpulan utama tidak berubah dan hampir tidak ada pembaca yang memeriksa halaman 42.',
        tkpScore: 1,
      },
      {
        letter: 'B',
        text: 'Mengganti diam-diam file PDF di situs web kantor tanpa mencatat ralat atau memberi tahu pimpinan agar tidak memalukan.',
        tkpScore: 2,
      },
      {
        letter: 'C',
        text: 'Segera melapor secara terbuka kepada pimpinan dan ketua tim dengan menyertakan lembar ralat (errata) serta file revisi yang telah diverifikasi ulang untuk pembaruan resmi.',
        tkpScore: 5,
      },
      {
        letter: 'D',
        text: 'Memperbaiki angka tersebut dalam draf arsip komputer Anda pribadi agar baru dipakai bila suatu saat ada yang bertanya.',
        tkpScore: 3,
      },
      {
        letter: 'E',
        text: 'Memberi tahu atasan secara lisan saja bahwa ada salah ketik kecil, tetapi tidak perlu menerbitkan revisi dokumen karena pengaruhnya kecil.',
        tkpScore: 4,
      },
    ],
    explanation:
      'Akuntabilitas dan profesionalisme menuntut kejujuran ilmiah atas data publik meskipun kesalahan tersebut belum ditemukan pihak lain. Mengakui kekeliruan secara proaktif disertai draf ralat resmi (errata) menjaga marwah instansi jauh lebih kuat daripada menutup-nutupi (poin 5).',
    tutorTrick:
      'Salah data di laporan yang sudah terbit -> jangan diam atau ubah diam-diam; lapor proaktif disertai LEMBAR RALAT RESMI (errata)!',
  },
  {
    id: 'tkp-123',
    subtest: 'TKP',
    topic: 'Profesionalisme',
    tutorStyle: 'Viracun',
    regimeTag: 'ALL',
    difficulty: 'extreme',
    prompt:
      'Dalam penilaian kinerja tahunan, Anda merasa beban kerja nyata yang Anda pikul jauh melampaui rekan satu jenjang jabatan, tetapi skor penilaian perilaku Anda dari atasan justru sama rata dengan pegawai lain yang sering menunda pekerjaan. Jika Anda ingin menyikapi ketimpangan ini secara matang tanpa merusak etos kerja, tindakan terbaik Anda adalah...',
    options: [
      {
        letter: 'A',
        text: 'Menurunkan ritme kerja Anda agar setara dengan pegawai lain supaya tidak merasa dimanfaatkan oleh kantor.',
        tkpScore: 1,
      },
      {
        letter: 'B',
        text: 'Mengeluhkan sikap atasan yang tidak adil kepada rekan-rekan kerja di divisi lain agar mendapat dukungan moral.',
        tkpScore: 2,
      },
      {
        letter: 'C',
        text: 'Meminta sesi umpan balik kinerja empat mata dengan atasan secara objektif dengan membawa catatan capaian portofolio terukur, menanyakan area pengembangan diri, dan tetap menjaga standar kualitas kerja.',
        tkpScore: 5,
      },
      {
        letter: 'D',
        text: 'Bekerja seperti biasa tanpa membicarakan hasil penilaian dengan siapa pun dan fokus mencari peluang mutasi ke unit lain.',
        tkpScore: 3,
      },
      {
        letter: 'E',
        text: 'Tetap bekerja maksimal dan mulai rutin mengirimkan rekap mingguan capaian tugas kepada atasan supaya kontribusi Anda terlihat jelas ke depannya.',
        tkpScore: 4,
      },
    ],
    explanation:
      'Profesionalisme menghadapi penilaian yang dirasa kurang adil dilakukan melalui dialog konstruktif berbasis bukti kinerja (portofolio/log capaian) sambil tetap menjaga standar pribadi dan keterbukaan terhadap masukan atasan (poin 5).',
    tutorTrick:
      'Merasa penilaian kinerja tidak adil -> jangan mogok/turunkan kinerja (skor 1); minta dialog umpan balik berbasis DATA PORTOFOLIO + tetap jaga mutu!',
  },
  {
    id: 'tkp-124',
    subtest: 'TKP',
    topic: 'Profesionalisme',
    tutorStyle: 'Sang Tutor',
    regimeTag: 'ALL',
    difficulty: 'extreme',
    prompt:
      'Anda dipilih mewakili instansi mengikuti pelatihan sertifikasi profesi tingkat nasional selama lima hari di kota lain dengan biaya negara. Hari kedua, atasan lama Anda berkali-kali menelepon meminta Anda mengerjakan tugas rutin di luar materi diklat di jam sesi kelas karena pengganti sementara Anda masih lamban bekerja. Sikap profesional Anda adalah...',
    options: [
      {
        letter: 'A',
        text: 'Mematikan ponsel total selama lima hari penuh agar dapat fokus seratus persen mengikuti diklat.',
        tkpScore: 2,
      },
      {
        letter: 'B',
        text: 'Meninggalkan ruang kelas diklat setiap siang di lobi hotel untuk mengerjakan tugas rutin kantor agar atasan senang.',
        tkpScore: 1,
      },
      {
        letter: 'C',
        text: 'Menjelaskan dengan santun kepada atasan bahwa Anda terikat kewajiban kehadiran penuh diklat yang dibiayai negara, lalu meluangkan waktu singkat di luar jam kelas (malam hari) untuk membimbing rekan pengganti melalui panduan alur kerja.',
        tkpScore: 5,
      },
      {
        letter: 'D',
        text: 'Meminta izin panitia diklat agar diperbolehkan pulang lebih awal di hari ketiga demi menyelesaikan pekerjaan kantor.',
        tkpScore: 3,
      },
      {
        letter: 'E',
        text: 'Tetap mengikuti seluruh kelas diklat penuh dan baru membalas pesan atasan pada malam hari dengan menjelaskan posisi rekan pengganti.',
        tkpScore: 4,
      },
    ],
    explanation:
      'Keikutsertaan dalam diklat berbiaya negara adalah amanah profesional untuk meningkatkan kompetensi diri dan unit. Tidak mengorbankan jam kelas sekaligus tetap bertanggung jawab membimbing rekan pengganti di luar jam kelas (poin 5) menjaga kedua amanah tetap tuntas.',
    tutorTrick:
      'Diklat kedinasan diganggu tugas rutin -> jaga kehadiran penuh diklat + bantu transisi/bimbingan rekan pengganti DI LUAR JAM KELAS!',
  },
  {
    id: 'tkp-125',
    subtest: 'TKP',
    topic: 'Profesionalisme',
    tutorStyle: 'BKN Resmi',
    regimeTag: 'ALL',
    difficulty: 'extreme',
    prompt:
      'Sebagai verifikator pencairan dana bantuan riset daerah, Anda menerima berkas dari dosen pembimbing skripsi Anda dahulu. Syarat substantif proposal tersebut sebenarnya sangat bagus, tetapi dua dokumen pertanggungjawaban keuangan tahap sebelumnya belum lengkap. Mantan pembimbing Anda mengirim pesan pribadi memohon keringanan atas dasar hubungan alumni. Tindakan paling profesional adalah...',
    options: [
      {
        letter: 'A',
        text: 'Meloloskan berkas dengan status catatan menyusul agar tidak mengecewakan guru yang dulu berjasa membimbing Anda.',
        tkpScore: 1,
      },
      {
        letter: 'B',
        text: 'Menolak berkas secara langsung lewat sistem tanpa membalas pesan pribadinya supaya tidak terjebak konflik kepentingan.',
        tkpScore: 3,
      },
      {
        letter: 'C',
        text: 'Menjaga objektivitas penuh sesuai aturan verifikasi, menyampaikan penolakan sementara dengan hormat dan santun, merinci dua dokumen yang wajib dilengkapi sesuai tenggat, serta melaporkan potensi benturan kepentingan kepada atasan jika perlu pengalihan verifikator.',
        tkpScore: 5,
      },
      {
        letter: 'D',
        text: 'Menjelaskan dengan sopan syarat dokumen yang belum lengkap melalui balasan pribadi dan memintanya melengkapi sebelum batas penutupan.',
        tkpScore: 4,
      },
      {
        letter: 'E',
        text: 'Mengembalikan berkas kepada sekretariat untuk diproses tahun depan meskipun tenggat perbaikan minggu ini masih terbuka.',
        tkpScore: 2,
      },
    ],
    explanation:
      'Profesionalisme + pengendalian benturan kepentingan menuntut: tetap hormat kepada figur senior, menerapkan standar aturan tanpa pilih kasih, memberi panduan perbaikan sah dalam tenggat waktu, serta mendeklarasikan konflik kepentingan ke atasan untuk menjamin imparsialitas (poin 5).',
    tutorTrick:
      'Urusan kedinasan dengan kerabat/dosen/guru -> santun personal + TEGAS ATURAN + deklarasikan konflik kepentingan ke atasan!',
  },
  {
    id: 'tkp-126',
    subtest: 'TKP',
    topic: 'Profesionalisme',
    tutorStyle: 'Alfaiz',
    regimeTag: 'ALL',
    difficulty: 'extreme',
    prompt:
      'Kementerian Anda menetapkan kebijakan baru penggunaan standar penyusunan naskah kebijakan berbasis bukti (evidence-based policy) yang menuntut penguasaan metode statistik dasar. Banyak staf yang sudah puluhan tahun bekerja terbiasa dengan gaya penulisan deskriptif lama sehingga produktivitas awal unit justru menurun. Peran profesional Anda dalam transisi ini adalah...',
    options: [
      {
        letter: 'A',
        text: 'Tetap memakai metode baru untuk pekerjaan Anda pribadi dan membiarkan rekan lain memilih gaya masing-masing yang paling nyaman.',
        tkpScore: 3,
      },
      {
        letter: 'B',
        text: 'Mengusulkan ke pimpinan agar standar baru dibatalkan karena tidak cocok dengan kebiasaan lama staf senior.',
        tkpScore: 1,
      },
      {
        letter: 'C',
        text: 'Mempelajari standar baru dengan cepat, menyusun templat praktis berbasis contoh nyata unit, dan menginisiasi klinik belajar bersama agar seluruh tim segera beradaptasi tanpa merasa terhakimi.',
        tkpScore: 5,
      },
      {
        letter: 'D',
        text: 'Melaporkan rekan-rekan yang masih lamban beradaptasi kepada pimpinan agar segera diberikan teguran kinerja.',
        tkpScore: 2,
      },
      {
        letter: 'E',
        text: 'Mengikuti standar baru secara konsisten pada seluruh naskah pribadi dan siap membantu apabila ada rekan yang datang bertanya.',
        tkpScore: 4,
      },
    ],
    explanation:
      'Bukan hanya cepat belajar bagi diri sendiri (poin 4), ASN profesional juga menjadi penggerak peningkatan mutu kolektif lewat penyusunan templat praktis dan sesi belajar bersama tim (poin 5).',
    tutorTrick:
      'Kebijakan kerja baru bikin tim lamban -> jangan hanya jago sendiri (skor 4); buat TEMPLAT PRAKTIS + ajak belajar bareng!',
  },
  {
    id: 'tkp-127',
    subtest: 'TKP',
    topic: 'Profesionalisme',
    tutorStyle: 'Viracun',
    regimeTag: 'ALL',
    difficulty: 'extreme',
    prompt:
      'Saat mengemban tiga tugas prioritas sekaligus dalam minggu yang sama—(1) verifikasi berkas pencairan hak warga yang jatuh tempo besok, (2) penyusunan draf rencana kerja tahun depan untuk minggu depan, dan (3) undangan panel diskusi eksternal sebagai pembicara tambahan—rekannya mendadak jatuh sakit dan melimpahkan satu lagi laporan harian darurat kepada Anda. Cara Anda mengatur prioritas profesional adalah...',
    options: [
      {
        letter: 'A',
        text: 'Mengerjakan semuanya secara paralel sedikit demi sedikit di waktu yang sama agar tidak ada pihak yang merasa diabaikan.',
        tkpScore: 2,
      },
      {
        letter: 'B',
        text: 'Menolak pelimpahan laporan darurat rekan dengan alasan beban kerja Anda sudah penuh sejak awal minggu.',
        tkpScore: 1,
      },
      {
        letter: 'C',
        text: 'Menyusun matriks urgensi-dampak: menuntaskan pencairan hak warga dan laporan darurat hari ini terlebih dahulu, berkomunikasi menjadwal ulang atau mendelegasikan peran pembicara tambahan ke rekan berkompeten bila perlu, lalu menyelesaikan draf tahun depan secara terencana.',
        tkpScore: 5,
      },
      {
        letter: 'D',
        text: 'Mendahulukan undangan panel diskusi eksternal terlebih dahulu karena membawa nama baik instansi di hadapan publik luar.',
        tkpScore: 3,
      },
      {
        letter: 'E',
        text: 'Menuntaskan pencairan hak warga dan laporan darurat terlebih dahulu dengan membatalkan langsung kehadiran di panel eksternal tanpa koordinasi pengganti.',
        tkpScore: 4,
      },
    ],
    explanation:
      'Manajemen prioritas ASN berdasar matriks urgensi-dampak mendahulukan hak warga yang jatuh tempo besok dan laporan darurat hari ini, sementara komitmen eksternal dikelola secara profesional lewat penjadwalan ulang/delegasi terkoordinasi (poin 5), bukan membatalkan sepihak tanpa pengganti (poin 4).',
    tutorTrick:
      'Banjir tenggat mendadak -> prioritaskan dampak publik & tenggat tercepat (matriks urgensi), serta koordinasikan delegasi/penjadwalan ulang tugas lain secara elegan!',
  },
  {
    id: 'tkp-128',
    subtest: 'TKP',
    topic: 'Profesionalisme',
    tutorStyle: 'BKN Resmi',
    regimeTag: 'ALL',
    difficulty: 'extreme',
    prompt:
      'Setelah menerima surat keputusan promosi ke jabatan pengawas di bidang baru yang belum pernah Anda geluti secara teknis, sebagian staf bawahan di unit tersebut ternyata jauh lebih senior dalam penguasaan detail teknis lapangan dan tampak menguji kemampuan Anda pada minggu pertama. Sikap kepemimpinan profesional Anda adalah...',
    options: [
      {
        letter: 'A',
        text: 'Menunjukkan otoritas jabatan dengan langsung mengubah banyak prosedur lama sejak hari pertama supaya staf tahu siapa pimpinannya.',
        tkpScore: 1,
      },
      {
        letter: 'B',
        text: 'Menyerahkan seluruh pengambilan keputusan teknis kepada staf senior agar terhindar dari kesalahan selama enam bulan pertama.',
        tkpScore: 2,
      },
      {
        letter: 'C',
        text: 'Menghargai pengalaman teknis staf senior sambil belajar intensif menguasai proses inti unit, menetapkan arah target organisasi secara adil dan terukur, serta mengambil keputusan secara akuntabel berdasarkan data.',
        tkpScore: 5,
      },
      {
        letter: 'D',
        text: 'Berfokus mempelajari buku peraturan teknis selama satu bulan di ruang kerja sebelum mengadakan rapat koordinasi dengan staf.',
        tkpScore: 3,
      },
      {
        letter: 'E',
        text: 'Mengajak staf senior berdiskusi informal di hari-hari awal sambil meminta saran perbaikan alur kerja yang paling sering terkendala.',
        tkpScore: 4,
      },
    ],
    explanation:
      'Pemimpin baru di bidang teknis baru tidak perlu bersikap sok tahu (opsi A) maupun melepaskan tanggung jawab komando (opsi B). Menggabungkan kerendahan hati untuk belajar dari senior, penguasaan cepat materi inti, dan ketegasan arah berbasis data meraih skor 5.',
    tutorTrick:
      'Jadi pimpinan baru di bidang teknis asing -> rendah hati belajar ke senior + tetap pegang kemudi keputusan berbasis data & target!',
  },

  // ANTI-RADIKALISME (7) - tkp-129..135
  {
    id: 'tkp-129',
    subtest: 'TKP',
    topic: 'Anti-Radikalisme',
    tutorStyle: 'BKN Resmi',
    regimeTag: 'ALL',
    difficulty: 'extreme',
    prompt:
      'Seorang rekan ASN muda di unit Anda mulai menarik diri dari kegiatan upacara bendera dan diskusi kebangsaan, sering membagikan kutipan anonim yang mempertentangkan demokrasi serta Pancasila sebagai produk hukum yang "tidak layak ditaati", namun secara teknis ia rajin menyelesaikan tugas administrasinya. Sikap pencegahan dini yang paling tepat dan bermartabat adalah...',
    options: [
      {
        letter: 'A',
        text: 'Membiarkannya saja selama pekerjaan teknis administrasinya selesai tepat waktu karena pandangan politik bersifat pribadi.',
        tkpScore: 1,
      },
      {
        letter: 'B',
        text: 'Melaporkannya langsung ke aparat intelijen negara tanpa pernah mengajak berdialog atau mengonfirmasi pemahamannya.',
        tkpScore: 3,
      },
      {
        letter: 'C',
        text: 'Membuka dialog empat mata yang hangat tanpa menghakimi untuk menggali akar keresahannya, meluruskan kedudukan sumpah ASN dan keselarasan Pancasila dalam kehidupan bermasyarakat, melibatkan unit pembinaan kepegawaian/rohaniwan moderat bila berlanjut, serta tetap merangkulnya dalam aktivitas tim.',
        tkpScore: 5,
      },
      {
        letter: 'D',
        text: 'Menegurnya secara terbuka dalam rapat mingguan kantor bahwa pemikirannya berbahaya dan dapat berujung pemecatan tidak hormat.',
        tkpScore: 2,
      },
      {
        letter: 'E',
        text: 'Mengajaknya berdiskusi santai mengenai etika kewajiban ASN mengikuti upacara serta melaporkan perkembangan perilakunya secara berkala kepada atasan langsung.',
        tkpScore: 4,
      },
    ],
    explanation:
      'Penanganan indikasi paham antikonstitusi pada tahap awal menuntut pendekatan dialog humanis (kontra-narasi tanpa stigmatisasi publik seperti opsi D) berpadu dengan jalur pembinaan resmi instansi dan inklusi sosial (poin 5), bukan pembiaran (opsi A) karena sumpah setia ASN pada Pancasila & UUD 1945 bersifat mengikat.',
    tutorTrick:
      'Indikasi intoleransi/antipancasila pada rekan -> JANGAN dibiarkan (skor 1) dan JANGAN dipermalukan di forum (skor 2); dialog humanis + pembinaan terstruktur + tetap rangkul!',
  },
  {
    id: 'tkp-130',
    subtest: 'TKP',
    topic: 'Anti-Radikalisme',
    tutorStyle: 'Alfaiz',
    regimeTag: 'ALL',
    difficulty: 'extreme',
    prompt:
      'Di komunitas kajian daring internal yang diikuti sejumlah pegawai baru instansi, salah satu penceramah tamu menyisipkan seruan agar ASN hanya memprioritaskan pelayanan bagi sesama golongan tertentu dan menolak kebijakan pimpinan apabila pemimpin daerah berasal dari latar belakang berbeda. Langkah tegas sekaligus konstruktif Anda sebagai anggota panitia kegiatan adalah...',
    options: [
      {
        letter: 'A',
        text: 'Tetap menyimak hingga selesai dengan sopan agar tidak memutus silaturahmi, lalu menganggap ceramah tersebut sebagai variasi pendapat pribadi.',
        tkpScore: 1,
      },
      {
        letter: 'B',
        text: 'Langsung memutus siaran rapat daring dan menyebarkan rekaman ceramah tersebut ke media sosial agar penceramah mendapat sanksi sosial publik.',
        tkpScore: 2,
      },
      {
        letter: 'C',
        text: 'Melakukan interupsi santun atau klarifikasi penutup yang menegaskan asas pelayanan publik nondiskriminatif dan kesetiaan konstitusional ASN, mengevaluasi ketat proses kurasi penceramah bersama pembina instansi, serta memberikan penguatan wawasan kebangsaan kepada peserta.',
        tkpScore: 5,
      },
      {
        letter: 'D',
        text: 'Membubarkan seluruh kegiatan pembinaan rohani di instansi selamanya agar tidak ada celah penyusupan paham eksklusif.',
        tkpScore: 3,
      },
      {
        letter: 'E',
        text: 'Mencatat poin pernyataan bermasalah penceramah dan melaporkannya kepada ketua panitia setelah acara selesai untuk tidak mengundangnya kembali.',
        tkpScore: 4,
      },
    ],
    explanation:
      'Ceramah eksklusif diskriminatif dalam forum ASN tidak boleh dibiarkan tanpa klarifikasi (skor 1) dan tidak boleh berujung menutup seluruh ruang rohani yang sebenarnya baik (skor 3). Klarifikasi langsung nilai nondiskriminatif + kurasi ketat + penguatan kebangsaan meraih skor 5.',
    tutorTrick:
      'Penceramah menyusupkan sikap diskriminatif -> luruskan narasi nilai konstitusi segera + perbaiki KURASI NARASUMBER, tanpa membubarkan kegiatan rohani yang positif!',
  },
  {
    id: 'tkp-131',
    subtest: 'TKP',
    topic: 'Anti-Radikalisme',
    tutorStyle: 'Viracun',
    regimeTag: 'ALL',
    difficulty: 'extreme',
    prompt:
      'Anda menjadi petugas verifikasi konten untuk portal bacaan digital remaja di dinas perpustakaan daerah. Anda menemukan buku bacaan populer yang secara halus menyelipkan pembenaran kekerasan terhadap pihak yang dianggap berbeda keyakinan sebagai "jalan heroik", meski sampulnya bertema sejarah kepahlawanan. Sikap Anda adalah...',
    options: [
      {
        letter: 'A',
        text: 'Tetap meloloskan buku tersebut karena sudah dicetak resmi oleh penerbit swasta yang cukup dikenal.',
        tkpScore: 1,
      },
      {
        letter: 'B',
        text: 'Menahan publikasi buku tersebut secara profesional berdasar rubrik kurasi antikekerasan dan moderasi, menyusun catatan telaah objektif halaman bermasalah untuk tim kurator dan penerbit, serta menggantinya dengan literatur sejarah inklusif.',
        tkpScore: 5,
      },
      {
        letter: 'C',
        text: 'Menyobek sendiri halaman yang bermasalah lalu tetap menayangkan sisa buku di portal daerah.',
        tkpScore: 2,
      },
      {
        letter: 'D',
        text: 'Menolak pengadaan seluruh buku bertema sejarah di perpustakaan daerah tahun ini demi kehati-hatian.',
        tkpScore: 3,
      },
      {
        letter: 'E',
        text: 'Menunda penerbitan buku tersebut dan mengembalikannya ke tim pengadaan tanpa menyertakan alasan tertulis yang terperinci.',
        tkpScore: 4,
      },
    ],
    explanation:
      'Penapisan literasi remaja melawan benih ekstremisme kekerasan harus berdasar rubrik kurasi yang objektif dan transparan (opsi B), bukan penyensoran serampangan (opsi C) atau penolakan seluruh genre sejarah (opsi D).',
    tutorTrick:
      'Konten menyelipkan pembenaran kekerasan -> tahan berdasar RUBRIK OBJEKTIF + catat bagian bermasalah + ganti literatur inklusif!',
  },
  {
    id: 'tkp-132',
    subtest: 'TKP',
    topic: 'Anti-Radikalisme',
    tutorStyle: 'Sang Tutor',
    regimeTag: 'ALL',
    difficulty: 'extreme',
    prompt:
      'Dalam proses seleksi calon penyuluh lapangan muda di daerah rawan konflik sosial, satu kandidat memiliki nilai uji tulis tertinggi namun rekam jejak media sosial terbukanya beberapa bulan terakhir penuh unggahan yang menyudutkan kelompok etnis tertentu serta memuji aksi main hakim sendiri. Keputusan yang paling tepat dalam rapat panitia seleksi adalah...',
    options: [
      {
        letter: 'A',
        text: 'Meluluskannya otomatis karena nilai uji tulis akademik adalah satu-satunya tolok ukur objektif yang sah.',
        tkpScore: 1,
      },
      {
        letter: 'B',
        text: 'Menjadikan rekam jejak digital tersebut sebagai bahan penelusuran mendalam dalam tahap wawancara/penilaian integritas kebangsaan secara objektif dan adil sesuai aturan seleksi, sebelum mengambil keputusan kelulusan bersama tim penilai.',
        tkpScore: 5,
      },
      {
        letter: 'C',
        text: 'Menghubungi kandidat diam-diam untuk menyuruhnya menghapus seluruh unggahan lamanya agar aman diluluskan.',
        tkpScore: 2,
      },
      {
        letter: 'D',
        text: 'Langsung menggugurkan kandidat dalam rapat tanpa verifikasi atau kesempatan klarifikasi mengenai keaslian akun tersebut.',
        tkpScore: 4,
      },
      {
        letter: 'E',
        text: 'Meminta panitia mencetak tangkapan layar unggahan untuk disebarkan kepada peserta lain sebagai peringatan etika.',
        tkpScore: 3,
      },
    ],
    explanation:
      'Integritas kebangsaan dan penolakan terhadap aksi main hakim sendiri sama pentingnya dengan skor akademik, khususnya bagi penyuluh di daerah rawan konflik. Verifikasi keaslian akun + klarifikasi objektif di tahap wawancara integritas menjaga keadilan prosedural sekaligus ketahanan nilai kebangsaan (poin 5).',
    tutorTrick:
      'Jejak digital intoleran kandidat -> JANGAN tutup mata (skor 1) dan JANGAN suruh hapus bukti (skor 2); uji & klarifikasi secara objektif di tahap wawancara resmi!',
  },
  {
    id: 'tkp-133',
    subtest: 'TKP',
    topic: 'Anti-Radikalisme',
    tutorStyle: 'BKN Resmi',
    regimeTag: 'ALL',
    difficulty: 'extreme',
    prompt:
      'Grup percakapan alumni sekolah kedinasan yang Anda ikuti diramaikan oleh pesan berantai provokatif berisi seruan aksi turun ke jalan menentang kebijakan pemerintah daerah dengan narasi ancaman perusakan fasilitas umum jika tuntutan tidak dipenuhi hari itu juga. Beberapa anggota baru mulai ikut memanaskan suasana. Sikap bijak Anda adalah...',
    options: [
      {
        letter: 'A',
        text: 'Keluar dari grup percakapan seketika tanpa komentar apa pun supaya akun Anda aman.',
        tkpScore: 3,
      },
      {
        letter: 'B',
        text: 'Menyampaikan pesan penyejuk berbasis fakta di grup, mengingatkan bahwa penyampaian aspirasi harus tertib hukum tanpa kekerasan maupun perusakan fasilitas publik, meminta admin grup menertibkan ajakan anarkis, serta melaporkan indikasi ancaman kerusuhan nyata ke pihak berwenang.',
        tkpScore: 5,
      },
      {
        letter: 'C',
        text: 'Menghardik pengirim pesan dengan kata-kata kasar dan mengancam menyebarkan identitasnya ke media sosial.',
        tkpScore: 2,
      },
      {
        letter: 'D',
        text: 'Mendukung semangat mereka sebatas pada narasi ketidakpuasan di grup supaya tetap dianggap solid oleh sesama alumni.',
        tkpScore: 1,
      },
      {
        letter: 'E',
        text: 'Mengirimkan pesan pribadi kepada admin grup agar menghapus pesan provokatif tersebut secara diam-diam.',
        tkpScore: 4,
      },
    ],
    explanation:
      'Aspirasi di negara demokrasi sah melalui jalur damai dan hukum, bukan ajakan perusakan/kekerasan. Menyejukkan forum, membedakan aspirasi damai vs anarkisme, meminta moderasi admin, dan melaporkan ancaman keamanan nyata (poin 5) melindungi sesama alumni dan ketertiban umum.',
    tutorTrick:
      'Provokasi anarkis/kekerasan di grup -> bedakan aspirasi damai vs perusakan + sejukkan forum + minta moderasi admin + lapor ancaman nyata!',
  },
  {
    id: 'tkp-134',
    subtest: 'TKP',
    topic: 'Anti-Radikalisme',
    tutorStyle: 'Alfaiz',
    regimeTag: 'ALL',
    difficulty: 'extreme',
    prompt:
      'Setelah penangkapan seorang terduga pelaku terorisme di sebuah kelurahan, sebagian warga sekitar menuntut agar seluruh keluarga besar terduga—termasuk anak-anaknya yang masih bersekolah—diusir dari desa dan dicabut hak layanan dasarnya di kantor kelurahan Anda. Sikap ASN yang paling mencerminkan keadilan hukum dan anti-radikalisme adalah...',
    options: [
      {
        letter: 'A',
        text: 'Mengikuti desakan warga menutup sementara akses layanan administrasi bagi keluarga tersebut demi menjaga ketenangan kantor.',
        tkpScore: 1,
      },
      {
        letter: 'B',
        text: 'Menegaskan kepada perwakilan warga bahwa pertanggungjawaban pidana bersifat individual (anak dan keluarga tidak boleh dihukum atas perbuatan terduga), tetap menjamin hak dasar pendidikan dan layanan sipil keluarga sesuai hukum, serta menggandeng tokoh masyarakat/BNPT untuk pendampingan deradikalisasi sosial agar tidak lahir dendam baru.',
        tkpScore: 5,
      },
      {
        letter: 'C',
        text: 'Memproses surat pindah paksa keluarga tersebut ke kecamatan lain tanpa bertanya kesediaan mereka agar cepat aman.',
        tkpScore: 2,
      },
      {
        letter: 'D',
        text: 'Tetap melayani administrasi keluarga tersebut di ruang tertutup belakang kantor supaya tidak terlihat oleh warga yang marah.',
        tkpScore: 4,
      },
      {
        letter: 'E',
        text: 'Menyerahkan seluruh persoalan penolakan warga kepada ketua RT tanpa memberi penjelasan hukum kepada masyarakat.',
        tkpScore: 3,
      },
    ],
    explanation:
      'Prinsip hukum pidana modern adalah pertanggungjawaban individual. Mengucilkan atau mencabut hak dasar anak/keluarga justru kontraproduktif karena menciptakan stigma sosial yang rentan memicu radikalisasi ulang. Opsi B menjamin hak hukum warga sekaligus memulihkan ketenangan komunitas lewat pendampingan terpadu.',
    tutorTrick:
      'Keluarga terduga pelaku ditolak warga -> tegaskan pertanggungjawaban pidana itu INDIVIDUAL + lindungi hak dasar anak/keluarga + pendampingan reintegrasi sosial!',
  },
  {
    id: 'tkp-135',
    subtest: 'TKP',
    topic: 'Anti-Radikalisme',
    tutorStyle: 'Viracun',
    regimeTag: 'ALL',
    difficulty: 'extreme',
    prompt:
      'Dalam rangka memperingati Hari Kesaktian Pancasila di instansi yang mayoritas pegawainya Gen Z dan milenial, atasan meminta Anda merancang kegiatan anti-radikalisme agar tidak sekadar menjadi seremoni formalitas yang cepat dilupakan. Gagasan paling berdampak yang Anda usulkan adalah...',
    options: [
      {
        letter: 'A',
        text: 'Menyelenggarakan upacara bendera standar lalu memutar film dokumenter lama sepanjang dua jam tanpa sesi diskusi apa pun.',
        tkpScore: 3,
      },
      {
        letter: 'B',
        text: 'Mengganti seluruh kegiatan peringatan dengan lomba olahraga antarbidang tanpa perlu menyinggung nilai kebangsaan karena dianggap kaku.',
        tkpScore: 1,
      },
      {
        letter: 'C',
        text: 'Memadukan upacara khidmat dengan forum bedah kasus dilema kebangsaan dan literasi media digital terhadap hoaks pemecah belah, ditambah aksi bakti kolaboratif lintas unit/masyarakat sekitar.',
        tkpScore: 5,
      },
      {
        letter: 'D',
        text: 'Meminta setiap pegawai mengunggah twibbon bertema Pancasila di akun media sosial masing-masing sebagai bukti partisipasi.',
        tkpScore: 2,
      },
      {
        letter: 'E',
        text: 'Mengadakan seminar dialog interaktif bersama narasumber pakar wawasan kebangsaan setelah upacara selesai dilaksanakan.',
        tkpScore: 4,
      },
    ],
    explanation:
      'Internalisasi nilai Pancasila paling efektif bagi generasi muda ketika seremonial khidmat dipadukan dengan nalar kritis menghadapi hoaks pemecah belah serta aksi sosial nyata yang memperkuat empati lintas kelompok (poin 5).',
    tutorTrick:
      'Internalisasi Pancasila untuk Gen Z/Milenial -> jaga upacara khidmat + dialog kritis literasi hoaks + AKSI SOSIAL NYATA!',
  },
];
