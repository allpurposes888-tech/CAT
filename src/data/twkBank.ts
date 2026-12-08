import type { Question } from '../types/skd';
import { TWK_BANK_EXTRA } from './twkBankPart2';
import { TWK_BANK_EXTREME } from './twkBankPart3';

const TWK_BANK_BASE: Question[] = [
  // NASIONALISME (6)
  {
    id: 'twk-01',
    subtest: 'TWK',
    topic: 'Nasionalisme',
    tutorStyle: 'Alfaiz',
    regimeTag: 'ALL',
    prompt:
      'Menjelang pemilihan kepala daerah, grup percakapan warga di wilayah kerja Anda diramaikan oleh potongan video kebijakan pemerintah yang disunting oleh kecerdasan buatan (deepfake) sehingga memicu ketegangan antar-etnis. Sebagai ASN di unit pelayanan publik yang dikenal oleh warga setempat, tindakan yang paling tepat mencerminkan nasionalisme sekaligus menjaga marwah birokrasi adalah...',
    options: [
      {
        letter: 'A',
        text: 'Segera menyampaikan hak jawab pribadi menggunakan opini keras agar pelaku penyebar hoaks merasa jera.',
      },
      {
        letter: 'B',
        text: 'Menghimpun klarifikasi data resmi instansi dan membagikan tautan informasi terverifikasi secara netral serta menyejukkan tanpa menyinggung kelompok manapun.',
      },
      {
        letter: 'C',
        text: 'Meninggalkan grup percakapan tersebut agar tidak terseret dugaan pelanggaran netralitas ASN oleh Bawaslu.',
      },
      {
        letter: 'D',
        text: 'Menyampaikan imbauan tertutup hanya kepada tokoh masyarakat yang sependapat dengan kebijakan pemerintah daerah.',
      },
      {
        letter: 'E',
        text: 'Melaporkan seluruh admin grup kepada aparat penegak hukum sebelum melakukan verifikasi kebenaran video di internal instansi.',
      },
    ],
    correctOption: 'B',
    explanation:
      'Nasionalisme ASN menuntut peran aktif menjaga persatuan dan keutuhan sosial di atas golongan, namun tetap terikat asas netralitas dan objektivitas berbasis data resmi instansi. Opsi C pasif, opsi A reaktif emosional, opsi D diskriminatif, dan opsi E melampaui tahapan klarifikasi internal.',
    tutorTrick:
      'Ciri soal TWK HOTS Al Faiz: semua opsi terlihat peduli, pilih yang AKTIF meredam polarisasi + berbasis data resmi + tetap netral.',
  },
  {
    id: 'twk-02',
    subtest: 'TWK',
    topic: 'Nasionalisme',
    tutorStyle: 'Viracun',
    regimeTag: 'ALL',
    prompt:
      'Dalam penyusunan rencana kerja anggaran daerah perbatasan, muncul perdebatan tajam: sebagian pejabat mengusulkan seluruh dana dipusatkan di ibu kota kabupaten demi mengejar serapan anggaran cepat, sedangkan usulan lain meminta porsi besar untuk pos pelayanan terpadu di pulau terluar meski akses logistiknya mahal dan berisiko serapan lambat. Sikap yang paling mencerminkan prinsip nasionalisme berkeadilan adalah...',
    options: [
      {
        letter: 'A',
        text: 'Memprioritaskan ibu kota kabupaten seluruhnya agar target serapan anggaran triwulanan tidak mendapat teguran pusat.',
      },
      {
        letter: 'B',
        text: 'Membagi rata anggaran ke setiap kecamatan tanpa memperhitungkan tingkat kebutuhan dan keterjangkauan wilayah.',
      },
      {
        letter: 'C',
        text: 'Memperjuangkan alokasi proporsional bagi pulau terluar dengan skema pengawasan logistik terukur agar hak layanan warga perbatasan terpenuhi.',
      },
      {
        letter: 'D',
        text: 'Menyerahkan seluruh keputusan anggaran kepada konsultan eksternal agar terbebas dari kepentingan politis daerah.',
      },
      {
        letter: 'E',
        text: 'Menunda penganggaran pulau terluar hingga infrastruktur jalan kabupaten selesai dibangun seluruhnya.',
      },
    ],
    correctOption: 'C',
    explanation:
      'Nasionalisme Indonesia berlandaskan keadilan sosial bagi seluruh rakyat Indonesia, bukan sekadar efisiensi teknokratis sempit. Keadilan bersifat proporsional (bukan dibagi rata tanpa bobot kebutuhan seperti opsi B), sehingga wilayah terluar tetap dijamin haknya disertai mitigasi risiko.',
    tutorTrick:
      'Bedakan adil vs rata! Nasionalisme berkeadilan = proporsional menjangkau wilayah rentan/3T disertai tata kelola akuntabel.',
  },
  {
    id: 'twk-03',
    subtest: 'TWK',
    topic: 'Nasionalisme',
    tutorStyle: 'BKN Resmi',
    regimeTag: 'ALL',
    prompt:
      'Kongres Pemuda II tahun 1928 menghasilkan ikrar yang kerap dimaknai hanya sebagai simbol pemakaian bahasa Indonesia. Padahal secara strategis dalam sejarah ketatanegaraan Indonesia, pergeseran fundamental yang paling menentukan arah kemerdekaan dari peristiwa tersebut adalah...',
    options: [
      {
        letter: 'A',
        text: 'Berakhirnya seluruh gerakan perlawanan fisik di daerah dan digantikan dengan aksi mogok kerja nasional.',
      },
      {
        letter: 'B',
        text: 'Meleburnya sentimen etnosentris dan organisasi kedaerahan ke dalam kesadaran identitas kebangsaan kolektif yang melampaui sekat primordial.',
      },
      {
        letter: 'C',
        text: 'Disepakatinya bentuk negara serikat sebagai kompromi politik antara pemuda Jawa, Sumatra, dan Indonesia Timur.',
      },
      {
        letter: 'D',
        text: 'Pengakuan resmi pemerintah kolonial Belanda terhadap kedaulatan organisasi kepemudaan pribumi di Volksraad.',
      },
      {
        letter: 'E',
        text: 'Penyatuan seluruh partai politik ke dalam satu wadah partai tunggal untuk menghadapi pemilihan umum.',
      },
    ],
    correctOption: 'B',
    explanation:
      'Sumpah Pemuda menandai pergeseran dari perjuangan yang bersifat kedaerahan/primordial menuju kesadaran nasional kolektif (satu nusa, satu bangsa, satu bahasa). Opsi A, C, D, dan E secara historis keliru.',
    tutorTrick:
      'Jangan terkecoh istilah mentereng seperti Volksraad atau negara serikat—inti historis 1928 adalah melampaui sekat primordial/kedaerahan.',
  },
  {
    id: 'twk-04',
    subtest: 'TWK',
    topic: 'Nasionalisme',
    tutorStyle: 'Alfaiz',
    regimeTag: 'ALL',
    prompt:
      'Sebuah kementerian melakukan pengadaan 500 unit perangkat lunak dan peralatan kantor. Terdapat vendor lokal dengan Tingkat Komponen Dalam Negeri (TKDN) 55% yang memenuhi seluruh standar teknis dengan harga 6% lebih tinggi dibanding produk impor yang belum memenuhi syarat TKDN, sementara pagu anggaran masih mencukupi. Kebijakan pengadaan yang mencerminkan nasionalisme ekonomi sekaligus taat regulasi adalah...',
    options: [
      {
        letter: 'A',
        text: 'Membeli seluruh unit dari produk impor demi menghemat 6% anggaran negara untuk dikembalikan ke kas.',
      },
      {
        letter: 'B',
        text: 'Memecah paket pengadaan menjadi dua agar masing-masing vendor memperoleh porsi 50% tanpa memperhatikan preferensi TKDN.',
      },
      {
        letter: 'C',
        text: 'Memenangkan vendor lokal ber-TKDN tinggi karena sesuai ketentuan preferensi produk dalam negeri dan pagu anggaran masih terpenuhi.',
      },
      {
        letter: 'D',
        text: 'Membatalkan proses tender dan menunjuk langsung koperasi pegawai instansi tanpa evaluasi spesifikasi teknis.',
      },
      {
        letter: 'E',
        text: 'Meminta vendor lokal menurunkan harga di bawah vendor impor secara informal di luar mekanisme katalog elektronik.',
      },
    ],
    correctOption: 'C',
    explanation:
      'Sesuai regulasi pengadaan barang/jasa pemerintah (Perpres PBJ dan kebijakan P3DN), produk dalam negeri ber-TKDN minimal memperoleh preferensi harga (hingga batas ketentuan, mis. 15%–25%) selama memenuhi spesifikasi teknis dan pagu. Opsi A mengabaikan P3DN, sedangkan D dan E melanggar tata cara pengadaan.',
    tutorTrick:
      'Nasionalisme ekonomi ASN: utamakan TKDN/UMKM dalam negeri selama sesuai spesifikasi dan koridor hukum pengadaan.',
  },
  {
    id: 'twk-05',
    subtest: 'TWK',
    topic: 'Nasionalisme',
    tutorStyle: 'Sang Tutor',
    regimeTag: 'ALL',
    prompt:
      'Sejumlah pihak berpendapat bahwa mengkritik kebijakan publik pemerintah di ruang akademik berarti tidak mencintai tanah air, sedangkan pihak lain menganggap cinta tanah air menuntut penolakan total terhadap kerja sama asing. Kedua pandangan tersebut keliru ditinjau dari konsep nasionalisme Pancasila karena...',
    options: [
      {
        letter: 'A',
        text: 'Nasionalisme Pancasila menuntut kepatuhan mutlak tanpa ruang evaluasi serta membatasi interaksi budaya internasional.',
      },
      {
        letter: 'B',
        text: 'Nasionalisme Pancasila bersifat terbuka, menerima kritik konstruktif demi perbaikan bangsa, serta menjunjung kesetaraan antarbangsa tanpa chauvinisme.',
      },
      {
        letter: 'C',
        text: 'Nasionalisme Pancasila lebih mengutamakan kepentingan pasar global dibandingkan perlindungan terhadap kedaulatan ekonomi domestik.',
      },
      {
        letter: 'D',
        text: 'Nasionalisme Pancasila hanya berfokus pada pelestarian adat istiadat daerah tanpa keterlibatan dalam tata kelola negara modern.',
      },
      {
        letter: 'E',
        text: 'Kritik akademik maupun kerja sama internasional merupakan ranah hukum perdata yang terlepas dari nilai-nilai kebangsaan.',
      },
    ],
    correctOption: 'B',
    explanation:
      'Nasionalisme Pancasila berdimensi kemanusiaan dan kerakyatan (Sila ke-2 dan ke-4): terbuka terhadap kritik konstruktif untuk kemajuan bangsa dan menghormati kerja sama setara antarbangsa (bukan chauvinisme yang menutup diri dan merendahkan bangsa lain).',
    tutorTrick:
      'Nasionalisme Pancasila berada di titik tengah: cinta tanah air + kritis konstruktif + terbuka pada kemanusiaan global (anti-chauvinisme).',
  },
  {
    id: 'twk-06',
    subtest: 'TWK',
    topic: 'Nasionalisme',
    tutorStyle: 'Alfaiz',
    regimeTag: 'ALL',
    prompt:
      'Di sebuah kota metropolitan, sekelompok warga memprotes pendirian pusat kebudayaan daerah asal suku minoritas dengan alasan dapat mengganggu homogenitas lingkungan perumahan. Sebagai kepala kelurahan yang menjunjung nasionalisme dalam bingkai NKRI, langkah paling tepat yang mengedepankan prinsip persatuan adalah...',
    options: [
      {
        letter: 'A',
        text: 'Menolak izin pendirian pusat kebudayaan tersebut untuk meredam gejolak suara mayoritas warga setempat.',
      },
      {
        letter: 'B',
        text: 'Menerbitkan izin tanpa berdialog dengan warga agar pemerintah kelurahan menunjukkan ketegasan kekuasaan.',
      },
      {
        letter: 'C',
        text: 'Memfasilitasi musyawarah terbuka antara warga dan pengelola untuk memastikan ketentuan tata ruang dipenuhi serta menegaskan hak setara pelestarian budaya Nusantara.',
      },
      {
        letter: 'D',
        text: 'Mengalihkan pengajuan izin ke pemerintah provinsi agar kelurahan tidak menanggung risiko sosial.',
      },
      {
        letter: 'E',
        text: 'Meminta pengelola mengubah fungsi bangunan menjadi ruang komersial biasa agar tidak memicu identitas suku.',
      },
    ],
    correctOption: 'C',
    explanation:
      'Nasionalisme menuntut perlindungan terhadap kebinekaan budaya Nusantara dalam koridor hukum dan musyawarah mufakat, bukan tunduk pada tekanan mayoritas (A) maupun bersikap otoriter tanpa dialog (B) atau menghindar (D).',
    tutorTrick:
      'Dalam konflik sosial-budaya, cari solusi yang menggabungkan DIALOG MUSYAWARAH + KEPATUHAN ATURAN + PERLINDUNGAN KEBERAGAMAN.',
  },

  // INTEGRITAS (6)
  {
    id: 'twk-07',
    subtest: 'TWK',
    topic: 'Integritas',
    tutorStyle: 'Alfaiz',
    regimeTag: 'ALL',
    prompt:
      'Setelah rapat koordinasi lintas daerah selesai lebih cepat satu hari, tiga anggota tim masih memiliki sisa uang harian dan akomodasi hotel Rp1.800.000 per orang. Ketua tim mengusulkan agar hotel tetap diminta menerbitkan kuitansi penuh sesuai surat tugas lalu selisihnya digunakan untuk membeli cendera mata bagi pegawai yang tinggal di kantor. Sebagai bendahara kegiatan, sikap berintegritas yang paling tepat adalah...',
    options: [
      {
        letter: 'A',
        text: 'Menyetujui usulan ketua tim karena dana tersebut tidak masuk kantong pribadi dan dibagikan ke seluruh staf kantor.',
      },
      {
        letter: 'B',
        text: 'Menolak permintaan kuitansi fiktif tersebut, menyusun pertanggungjawaban sesuai biaya riil, dan mengembalikan sisa anggaran ke kas negara.',
      },
      {
        letter: 'C',
        text: 'Menjalankan usulan ketua tim agar keharmonisan tim terjaga, namun mencatatnya dalam buku catatan pribadi sebagai pengaman.',
      },
      {
        letter: 'D',
        text: 'Menggunakan selisih anggaran tersebut untuk menyewa ruang rapat tambahan di hari kepulangan agar jadwal surat tugas terpakai penuh.',
      },
      {
        letter: 'E',
        text: 'Menyerahkan seluruh proses pelaporan kuitansi kepada ketua tim agar bendahara terbebas dari tanggung jawab hukum.',
      },
    ],
    correctOption: 'B',
    explanation:
      'Menerbitkan kuitansi melebihi biaya riil (mark-up/fiktif) meskipun untuk keperluan kebersamaan kantor tetap merupakan penyimpangan integritas dan tindak pidana korupsi penggelapan/pemalsuan pertanggungjawaban keuangan negara. Integritas menuntut penolakan tegas dan pengembalian sisa dana ke kas negara.',
    tutorTrick:
      'Jebakan klasik Al Faiz: "uangnya bukan untuk pribadi, tapi untuk kantor/tim" -> tetap HARAM secara integritas jika melanggar pertanggungjawaban riil!',
  },
  {
    id: 'twk-08',
    subtest: 'TWK',
    topic: 'Integritas',
    tutorStyle: 'Sang Tutor',
    regimeTag: 'ALL',
    prompt:
      'Saat menjadi anggota tim pemeriksa berkas seleksi beasiswa ikatan dinas, Anda mendapati keponakan kandung Anda berada di urutan cadangan teratas dan kekurangan satu dokumen legalisir yang sebenarnya masih bisa disusulkan sebelum rapat pleno besok, tetapi batas unggah sistem daring sudah ditutup pukul 23.59 tadi malam. Sikap paling berintegritas adalah...',
    options: [
      {
        letter: 'A',
        text: 'Membantu membuka akses unggah secara khusus karena statusnya hanya kurang legalisir administratif, bukan pemalsuan nilai.',
      },
      {
        letter: 'B',
        text: 'Menyatakan konflik kepentingan secara tertulis kepada ketua tim, mengundurkan diri dari penilaian berkas keponakan, dan membiarkan sistem aturan berlaku sama bagi seluruh peserta.',
      },
      {
        letter: 'C',
        text: 'Tetap menilai berkas tersebut secara diam-diam dengan meluluskannya sementara agar tidak mengecewakan keluarga besar.',
      },
      {
        letter: 'D',
        text: 'Meminta rekan setim meloloskan berkas keponakan tersebut sebagai bentuk balas budi atas bantuan kerja sebelumnya.',
      },
      {
        letter: 'E',
        text: 'Menghubungi keponakan Anda agar mengirim dokumen langsung lewat surel pribadi ketua tim tanpa melalui sistem resmi.',
      },
    ],
    correctOption: 'B',
    explanation:
      'Integritas mencakup kejujuran dalam mengelola konflik kepentingan (conflict of interest) dan kesetiaan pada aturan yang berlaku adil bagi semua peserta tanpa pengecualian keluarga.',
    tutorTrick:
      'Ada keluarga terlibat dalam seleksi/pengadaan? Langkah paling berintegritas = DEKLARASI konflik kepentingan + mundur dari penilaian + patuhi tenggat sistem.',
  },
  {
    id: 'twk-09',
    subtest: 'TWK',
    topic: 'Integritas',
    tutorStyle: 'Viracun',
    regimeTag: 'ALL',
    prompt:
      'Dalam menjalankan program pencegahan korupsi di instansinya, seorang kepala bidang selalu datang lebih awal, menolak setiap bingkisan hari raya dari mitra kerja, tetapi ia sering menandatangani laporan capaian kinerja bawahan tanpa memeriksa kebenaran data lapangan demi mengejar opini baik pimpinan. Ditinjau dari 9 nilai integritas KPK, nilai utama yang belum terpenuhi oleh pejabat tersebut adalah...',
    options: [
      {
        letter: 'A',
        text: 'Kesederhanaan dan kemandirian karena tidak mengelola laporan secara mandiri.',
      },
      {
        letter: 'B',
        text: 'Tanggung jawab dan kejujuran karena mengesahkan data yang belum teruji kebenarannya.',
      },
      {
        letter: 'C',
        text: 'Kerja keras dan kepedulian karena mengabaikan beban kerja staf bawahan.',
      },
      {
        letter: 'D',
        text: 'Kedisiplinan dan keadilan karena datang lebih awal hanya untuk pencitraan.',
      },
      {
        letter: 'E',
        text: 'Keberanian dan kesederhanaan karena takut ditegur oleh pimpinan.',
      },
    ],
    correctOption: 'B',
    explanation:
      'Integritas bukan hanya menolak suap/gratifikasi atau datang tepat waktu (disiplin). Mengesahkan laporan tanpa memverifikasi kebenaran data demi citra melanggar nilai Tanggung Jawab (memastikan mutu dan akuntabilitas tugas) serta Kejujuran (kesesuaian laporan dengan fakta lapangan).',
    tutorTrick:
      'Bedakan nilai inti KPK: Verifikasi fakta laporan = Jujur + Tanggung Jawab. Jangan terkecoh oleh fakta "datang lebih awal" (disiplin sudah terpenuhi).',
  },
  {
    id: 'twk-10',
    subtest: 'TWK',
    topic: 'Integritas',
    tutorStyle: 'Alfaiz',
    regimeTag: 'ALL',
    prompt:
      'Anda menemukan celah pada aplikasi pelaporan tunjangan yang membuat dua senior di divisi Anda secara rutin menerima tunjangan ganda selama enam bulan terakhir. Saat Anda mengingatkan mereka secara personal, mereka berdalih itu kesalahan sistem pusat dan meminta Anda diam. Sikap ASN yang mencerminkan keberanian moral dan integritas sistemik adalah...',
    options: [
      {
        letter: 'A',
        text: 'Ikut diam karena yang salah adalah pemrogram sistem pusat, bukan pegawai yang menerima.',
      },
      {
        letter: 'B',
        text: 'Menyebarkan tangkapan layar daftar tunjangan mereka di media sosial agar mendapat perhatian publik secara cepat.',
      },
      {
        letter: 'C',
        text: 'Melaporkan temuan celah sistem dan indikasi kelebihan pembayaran tersebut melalui saluran pengawasan internal resmi (WBS/Inspektorat) disertai bukti akurat.',
      },
      {
        letter: 'D',
        text: 'Mengajukan mutasi ke divisi lain agar tidak ikut menanggung risiko audit Badan Pemeriksa Keuangan.',
      },
      {
        letter: 'E',
        text: 'Menegur ulang secara lisan setiap bulan sampai kedua senior tersebut bersedia mengembalikan dana dengan kesadaran sendiri.',
      },
    ],
    correctOption: 'C',
    explanation:
      'Integritas berani menindaklanjuti penyimpangan melalui mekanisme resmi (Whistleblowing System / APIP / Inspektorat) bukan membiarkan (A), menghindar (D), atau mempermalukan secara ilegal di media sosial (B).',
    tutorTrick:
      'Kunci soal pelaporan pelanggaran senior/atasan: gunakan saluran resmi (Inspektorat/WBS) + bukti valid, jangan sebar ke medsos.',
  },
  {
    id: 'twk-11',
    subtest: 'TWK',
    topic: 'Integritas',
    tutorStyle: 'BKN Resmi',
    regimeTag: 'ALL',
    prompt:
      'Setelah memenangkan proyek konstruksi melalui lelang elektronik yang sah dan transparan, rekanan mengirimkan sebuah ponsel keluaran terbaru ke rumah pribadi pejabat pembuat komitmen (PPK) sebagai ucapan terima kasih karena tidak ada pungli selama proses lelang. Menurut aturan gratifikasi, langkah paling tepat bagi PPK tersebut adalah...',
    options: [
      {
        letter: 'A',
        text: 'Menerimanya karena proses lelang sudah selesai dan tidak memengaruhi keputusan pemenang.',
      },
      {
        letter: 'B',
        text: 'Menjual ponsel tersebut lalu menyerahkan uang hasil penjualannya ke panti asuhan atas nama instansi.',
      },
      {
        letter: 'C',
        text: 'Menolak sejak awal secara santun atau melaporkannya kepada KPK/UPG paling lambat 30 hari kerja apabila sudah terlanjur diterima di rumah.',
      },
      {
        letter: 'D',
        text: 'Menggunakan ponsel tersebut khusus untuk komunikasi kedinasan agar tetap bermanfaat bagi instansi.',
      },
      {
        letter: 'E',
        text: 'Menyimpannya di brankas kantor hingga masa jabatan PPK berakhir lalu mengembalikannya kepada rekanan.',
      },
    ],
    correctOption: 'C',
    explanation:
      'Setiap pemberian yang berhubungan dengan jabatan dan berlawanan dengan kewajiban termasuk gratifikasi yang wajib ditolak atau dilaporkan ke KPK/Unit Pengendalian Gratifikasi (UPG) paling lambat 30 hari kerja sejak diterima (UU No. 20 Tahun 2001).',
    tutorTrick:
      'Ingat batas wajib lapor gratifikasi ke KPK/UPG: maksimal 30 hari kerja! Tidak boleh disalurkan ke panti/kantor tanpa penetapan KPK.',
  },
  {
    id: 'twk-12',
    subtest: 'TWK',
    topic: 'Integritas',
    tutorStyle: 'Alfaiz',
    regimeTag: 'ALL',
    prompt:
      'Ketika menyusun kajian dampak lingkungan untuk proyek strategis daerah, Anda menemukan data pencemaran air yang melampaui ambang batas baku mutu. Atasan meminta bagian data tersebut diperhalus agar izin proyek bisa terbit sebelum akhir tahun. Keputusan yang mencerminkan integritas profesional adalah...',
    options: [
      {
        letter: 'A',
        text: 'Memenuhi permintaan atasan demi loyalitas organisasi sambil mencantumkan catatan kaki kecil agar tidak terlalu mencolok.',
      },
      {
        letter: 'B',
        text: 'Mempertahankan akurasi data hasil uji laboratorium apa adanya dalam laporan resmi serta memberikan rekomendasi teknis mitigasi dampak lingkungan.',
      },
      {
        letter: 'C',
        text: 'Menolak menyusun laporan dan menyerahkan seluruh draf mentah kepada atasan untuk diubah sendiri.',
      },
      {
        letter: 'D',
        text: 'Menghapus bagian data pencemaran agar proyek berjalan dulu baru dilakukan perbaikan setelah beroperasi.',
      },
      {
        letter: 'E',
        text: 'Membocorkan draf kajian tersebut kepada aktivis lingkungan sebelum rapat finalisasi internal dilakukan.',
      },
    ],
    correctOption: 'B',
    explanation:
      'Loyalitas ASN adalah kepada kebenaran hukum, keselamatan publik, dan konstitusi, bukan pada perintah atasan yang memanipulasi data teknis. Mempertahankan objektivitas data sekaligus memberi rekomendasi mitigasi menunjukkan integritas profesional yang solutif.',
    tutorTrick:
      'Manipulasi data demi target pimpinan -> tolak perubahan data + pertahankan fakta objektif + tawarkan mitigasi teknis.',
  },

  // BELA NEGARA (6)
  {
    id: 'twk-13',
    subtest: 'TWK',
    topic: 'Bela Negara',
    tutorStyle: 'Alfaiz',
    regimeTag: 'ALL',
    prompt:
      'Sebuah klinik kesehatan negara di perbatasan mengalami kekurangan dokter spesialis sehingga banyak warga memilih berobat ke negara tetangga. Seorang dokter muda CPNS tetap bertahan mengabdi di sana meski menerima tawaran gaji tiga kali lipat dari rumah sakit swasta di kota besar, sekaligus aktif mengedukasi warga tentang gizi dan pencegahan penyakit menular. Sikap dokter tersebut merupakan perwujudan nilai dasar Bela Negara terutama unsur...',
    options: [
      {
        letter: 'A',
        text: 'Kemampuan awal bela negara secara fisik dan militeristik di wilayah perbatasan.',
      },
      {
        letter: 'B',
        text: 'Rela berkorban untuk bangsa dan negara serta kecintaan pada tanah air melalui pengabdian profesi.',
      },
      {
        letter: 'C',
        text: 'Keyakinan terhadap Pancasila sebagai satu-satunya sumber hukum acara kesehatan.',
      },
      {
        letter: 'D',
        text: 'Kewajiban konstitusional warga negara untuk menolak seluruh fasilitas kesehatan swasta.',
      },
      {
        letter: 'E',
        text: 'Kesadaran berbangsa melalui pembatasan mobilitas warga perbatasan ke luar negeri.',
      },
    ],
    correctOption: 'B',
    explanation:
      'Lima nilai dasar Bela Negara: (1) Cinta tanah air, (2) Kesadaran berbangsa dan bernegara, (3) Setia pada Pancasila sebagai ideologi negara, (4) Rela berkorban untuk bangsa dan negara, (5) Kemampuan awal bela negara. Melepas iming-iming gaji tinggi demi menjaga ketahanan kesehatan warga perbatasan menonjolkan nilai Rela Berkorban dan Cinta Tanah Air.',
    tutorTrick:
      'Hafalkan 5 nilai Bela Negara! Kata kunci "melepas gaji 3x lipat demi mengabdi di perbatasan" = Rela Berkorban.',
  },
  {
    id: 'twk-14',
    subtest: 'TWK',
    topic: 'Bela Negara',
    tutorStyle: 'BKN Resmi',
    regimeTag: 'ALL',
    prompt:
      'Serangan ransomware terhadap pusat data layanan kependudukan nasional menyebabkan dokumen jutaan warga berisiko bocor dan layanan publik lumpuh sementara. Dalam doktrin pertahanan nonmiliter sesuai UU No. 23 Tahun 2019 tentang Pengelolaan Sumber Daya Nasional untuk Pertahanan Negara (PSDN), langkah kesiapsiagaan ASN di bidang teknologi informasi termasuk ke dalam...',
    options: [
      {
        letter: 'A',
        text: 'Mobilisasi komponen utama militer untuk menutup seluruh akses internet masyarakat.',
      },
      {
        letter: 'B',
        text: 'Bela negara nonfisik dalam menghadapi ancaman nir-militer terhadap kedaulatan siber dan keselamatan warga negara.',
      },
      {
        letter: 'C',
        text: 'Pengalihan kewenangan pelayanan sipil sepenuhnya kepada komando teritorial setempat.',
      },
      {
        letter: 'D',
        text: 'Pembentukan komponen cadangan bersenjata khusus bagi pegawai pemerintah non-ASN.',
      },
      {
        letter: 'E',
        text: 'Penghapusan sistem digital dan kembali ke seluruh pencatatan arsip kertas secara permanen.',
      },
    ],
    correctOption: 'B',
    explanation:
      'Ancaman masa kini tidak hanya berupa agresi militer, melainkan juga ancaman nir-militer/hibrida seperti serangan siber pada infrastruktur vital. Penguatan keamanan siber dan perlindungan data warga oleh ASN sesuai profesinya adalah wujud Bela Negara nonfisik.',
    tutorTrick:
      'Serangan siber/hoaks/narkoba/bencana = Ancaman Nir-Militer -> dijawab dengan Bela Negara sesuai profesi (nonfisik).',
  },
  {
    id: 'twk-15',
    subtest: 'TWK',
    topic: 'Bela Negara',
    tutorStyle: 'Viracun',
    regimeTag: 'ALL',
    prompt:
      'Perhatikan perbedaan antara hak dan kewajiban Bela Negara dalam UUD 1945 serta UU Pertahanan Negara:\n(1) Pasal 27 ayat (3) UUD 1945\n(2) Pasal 30 ayat (1) UUD 1945\n(3) Pembentukan Komponen Cadangan bersifat sukarela namun jika telah ditetapkan wajib mengikuti pelatihan.\n\nHubungan yang tepat mengenai bela negara menurut ketentuan konstitusi adalah...',
    options: [
      {
        letter: 'A',
        text: 'Pasal 27 ayat (3) mengatur hak dan kewajiban warga negara dalam upaya pembelaan negara secara luas (fisik maupun nonfisik), sedangkan Pasal 30 ayat (1) khusus mengenai pertahanan dan keamanan negara.',
      },
      {
        letter: 'B',
        text: 'Pasal 27 ayat (3) hanya berlaku bagi anggota TNI dan Polri aktif, sedangkan warga sipil diatur sepenuhnya pada Pasal 30 ayat (5).',
      },
      {
        letter: 'C',
        text: 'Pasal 30 ayat (1) mewajibkan seluruh warga negara sipil mengikuti wajib militer penuh selama dua tahun.',
      },
      {
        letter: 'D',
        text: 'Komponen cadangan merupakan komponen utama pertahanan yang menggantikan peran TNI pada masa damai.',
      },
      {
        letter: 'E',
        text: 'Upaya bela negara hanya dapat dibuktikan melalui pengangkatan senjata saat negara dalam status darurat perang.',
      },
    ],
    correctOption: 'A',
    explanation:
      'Pasal 27 ayat (3) berbunyi: "Setiap warga negara berhak dan wajib ikut serta dalam upaya pembelaan negara." Pasal 30 ayat (1): "Tiap-tiap warga negara berhak dan wajib ikut serta dalam usaha pertahanan dan keamanan negara." Dalam sistem Sishankamrata, TNI/Polri adalah komponen utama, sedangkan warga sipil bisa berkontribusi sesuai profesi atau sukarela menjadi Komcad.',
    tutorTrick:
      'Hafal kunci pasal: Pasal 27(3) = Pembelaan Negara; Pasal 30(1) = Pertahanan & Keamanan Negara. Komcad bersifat SUKARELA, bukan wajib militer!',
  },
  {
    id: 'twk-16',
    subtest: 'TWK',
    topic: 'Bela Negara',
    tutorStyle: 'Sang Tutor',
    regimeTag: 'ALL',
    prompt:
      'Ketika terjadi bencana banjir bandang di kabupaten tetangga, seorang guru SMA negeri mengajak murid-muridnya tidak sekadar berdonasi uang, tetapi juga membangun sistem informasi posko berbasis peta daring gratis serta mengatur jadwal relawan muda secara tertib tanpa mengganggu kegiatan belajar utama. Tindakan guru tersebut paling tepat mencerminkan nilai bela negara yaitu...',
    options: [
      {
        letter: 'A',
        text: 'Kemampuan awal bela negara dan kepedulian sosial dalam menghadapi ancaman bencana.',
      },
      {
        letter: 'B',
        text: 'Penerapan sistem pertahanan semesta berbasis persenjataan di lingkungan sekolah.',
      },
      {
        letter: 'C',
        text: 'Pengambilalihan fungsi Badan Penanggulangan Bencana Daerah oleh sekolah.',
      },
      {
        letter: 'D',
        text: 'Kewajiban sekolah menghentikan seluruh kurikulum akademik saat daerah sekitar terdampak bencana.',
      },
      {
        letter: 'E',
        text: 'Kesetiaan pada Pancasila dengan memusatkan bantuan hanya untuk sesama pelajar.',
      },
    ],
    correctOption: 'A',
    explanation:
      'Kemampuan awal bela negara meliputi kesiapsiagaan fisik dan nonfisik (pengetahuan, keterampilan teknologi, tanggap bencana) yang disalurkan untuk membantu keselamatan warga serta ketangguhan masyarakat.',
    tutorTrick:
      'Keterampilan teknis/tanggap bencana/kesehatan/IT untuk membantu keselamatan bangsa = Kemampuan Awal Bela Negara.',
  },
  {
    id: 'twk-17',
    subtest: 'TWK',
    topic: 'Bela Negara',
    tutorStyle: 'Alfaiz',
    regimeTag: 'ALL',
    prompt:
      'Penyebaran berita bohong tentang kelangkaan bahan pokok memicu aksi borong (panic buying) yang berpotensi melumpuhkan stabilitas ekonomi daerah. Upaya bela negara yang paling efektif dilakukan seorang pranata humas instansi pemerintah adalah...',
    options: [
      {
        letter: 'A',
        text: 'Menyarankan masyarakat membeli stok dua minggu terlebih dahulu sebelum harga melonjak.',
      },
      {
        letter: 'B',
        text: 'Menyajikan data ketersediaan logistik secara transparan, menggandeng media tepercaya, dan mempublikasikan kanal cek fakta resmi secara cepat.',
      },
      {
        letter: 'C',
        text: 'Menunggu perintah tertulis dari kementerian pusat sebelum menyampaikan informasi apa pun kepada masyarakat.',
      },
      {
        letter: 'D',
        text: 'Memblokir kolom komentar seluruh akun media sosial resmi pemerintah agar isu tidak meluas.',
      },
      {
        letter: 'E',
        text: 'Meminta distributor menghentikan penjualan ritel sementara sampai kondisi psikologis pasar mereda.',
      },
    ],
    correctOption: 'B',
    explanation:
      'Ketahanan informasi dan stabilitas ekonomi merupakan bagian penting dari bela negara nonmiliter. Komunikasi publik yang cepat, faktual, transparan, dan terverifikasi menghentikan kepanikan warga secara efektif.',
    tutorTrick:
      'Isu kelangkaan/hoaks -> lawan dengan transparansi data resmi + kanal cek fakta cepat, bukan menutup komentar atau pasif menunggu.',
  },
  {
    id: 'twk-18',
    subtest: 'TWK',
    topic: 'Bela Negara',
    tutorStyle: 'Viracun',
    regimeTag: 'ALL',
    prompt:
      'Banyak produk kreatif lokal mengalami klaim hak cipta di luar negeri akibat rendahnya literasi pendaftaran kekayaan intelektual. Seorang analis hukum di daerah berinisiatif mendampingi ratusan perajin tenun tradisional mendaftarkan Indikasi Geografis dan hak cipta motif daerah secara gratis. Kontribusi ini termasuk wujud bela negara karena...',
    options: [
      {
        letter: 'A',
        text: 'Melindungi warisan budaya, kedaulatan ekonomi kreatif lokal, dan daya saing bangsa di tingkat global.',
      },
      {
        letter: 'B',
        text: 'Mengharuskan seluruh perajin menjual karyanya hanya kepada instansi pemerintah daerah.',
      },
      {
        letter: 'C',
        text: 'Melarang warga negara asing mempelajari teknik kerajinan tradisional Indonesia.',
      },
      {
        letter: 'D',
        text: 'Menggantikan fungsi pengadilan niaga internasional melalui peraturan kelurahan.',
      },
      {
        letter: 'E',
        text: 'Mewajibkan seluruh masyarakat mengenakan kain tenun setiap hari kerja di luar ketentuan dinas.',
      },
    ],
    correctOption: 'A',
    explanation:
      'Melindungi kekayaan intelektual dan budaya lokal dari klaim asing adalah bentuk cinta tanah air dan pengabdian profesi untuk menjaga kedaulatan budaya serta kemandirian ekonomi bangsa.',
    tutorTrick:
      'Bela Negara tidak selalu perang: melindungi HAKI, produk lokal, budaya, dan ketahanan ekonomi adalah bagian dari Cinta Tanah Air.',
  },

  // EMPAT KONSENSUS KEBANGSAAN (6 - Kisi-kisi 2026!)
  {
    id: 'twk-19',
    subtest: 'TWK',
    topic: 'Empat Konsensus Kebangsaan',
    tutorStyle: 'Alfaiz',
    regimeTag: '2026',
    prompt:
      'Dalam sistem ketatanegaraan Indonesia pasca-amandemen UUD 1945, perubahan mendasar terhadap kedudukan Majelis Permusyawaratan Rakyat (MPR) yang secara langsung memengaruhi hubungan antarlembaga tinggi negara adalah...',
    options: [
      {
        letter: 'A',
        text: 'MPR tetap menjadi lembaga tertinggi negara yang membawahi Presiden, DPR, dan Mahkamah Agung secara hierarkis.',
      },
      {
        letter: 'B',
        text: 'MPR tidak lagi berkedudukan sebagai lembaga tertinggi negara dan tidak lagi menyusun Garis-Garis Besar Haluan Negara (GBHN), melainkan sejajar dengan lembaga tinggi negara lain sesuai prinsip checks and balances.',
      },
      {
        letter: 'C',
        text: 'MPR berwenang memberhentikan Presiden dan Wakil Presiden secara sepihak tanpa melalui putusan Mahkamah Konstitusi.',
      },
      {
        letter: 'D',
        text: 'Anggota MPR seluruhnya dipilih melalui pengangkatan Presiden bersama Dewan Pertimbangan Agung.',
      },
      {
        letter: 'E',
        text: 'MPR memiliki kewenangan mutlak membatalkan undang-undang yang telah disahkan DPR bersama Presiden.',
      },
    ],
    correctOption: 'B',
    explanation:
      'Pasca-amandemen UUD 1945 (khususnya Pasal 1 ayat (2) dan Pasal 3), kedaulatan berada di tangan rakyat dan dilaksanakan menurut UUD. MPR bukan lagi lembaga tertinggi negara, tidak lagi menetapkan GBHN, serta pemberhentian Presiden wajib melalui usul DPR yang diperiksa Mahkamah Konstitusi (Pasal 7B).',
    tutorTrick:
      'Ingat perubahan UUD 1945: Tidak ada lagi lembaga tertinggi negara; DPA dihapus; pemakzulan Presiden wajib lewat putusan MK (Pasal 7B).',
  },
  {
    id: 'twk-20',
    subtest: 'TWK',
    topic: 'Empat Konsensus Kebangsaan',
    tutorStyle: 'BKN Resmi',
    regimeTag: '2026',
    prompt:
      'Sebuah pemerintah kabupaten menerbitkan peraturan daerah yang menghambat pendirian tempat usaha milik warga pendatang dari provinsi lain dengan alasan melindungi pelaku usaha asli daerah. Ditinjau dari Empat Konsensus Kebangsaan, kebijakan tersebut bertentangan langsung dengan...',
    options: [
      {
        letter: 'A',
        text: 'Prinsip desentralisasi mutlak dalam negara federal yang menjamin otonomi penuh daerah.',
      },
      {
        letter: 'B',
        text: 'Pasal 18 dan prinsip NKRI serta Bhinneka Tunggal Ika karena menciptakan diskriminasi antarwarga negara dalam satu kesatuan wilayah hukum dan ekonomi nasional.',
      },
      {
        letter: 'C',
        text: 'Hak prerogatif gubernur untuk membatalkan seluruh peraturan menteri yang berlaku di wilayah kerjanya.',
      },
      {
        letter: 'D',
        text: 'Kewenangan Mahkamah Agung dalam menetapkan besaran retribusi pajak daerah kabupaten/kota.',
      },
      {
        letter: 'E',
        text: 'Asas sentralisasi penuh yang melarang pemerintah daerah menyusun peraturan daerah di bidang ekonomi.',
      },
    ],
    correctOption: 'B',
    explanation:
      'Dalam kerangka Negara Kesatuan Republik Indonesia (NKRI) dan Bhinneka Tunggal Ika, otonomi daerah tidak boleh memecah kesatuan warga negara atau mendiskriminasi warga negara berdasarkan asal daerah/suku (kesetaraan hak berusaha dan bekerja bagi seluruh WNI).',
    tutorTrick:
      'Perda diskriminatif terhadap pendatang melanggar NKRI + Bhinneka Tunggal Ika + kesamaan kedudukan warga negara (Pasal 27 UUD 1945).',
  },
  {
    id: 'twk-21',
    subtest: 'TWK',
    topic: 'Empat Konsensus Kebangsaan',
    tutorStyle: 'Sang Tutor',
    regimeTag: '2026',
    prompt:
      'Perbedaan filosofis antara kedudukan Pancasila sebagai "Dasar Negara" (Staatsfundamentalnorm) dengan kedudukan Pancasila sebagai "Pandangan Hidup Bangsa" (Weltanschauung) yang tepat ditunjukkan pada pernyataan...',
    options: [
      {
        letter: 'A',
        text: 'Sebagai Dasar Negara, Pancasila menjadi pedoman perilaku pribadi warga; sedangkan sebagai Pandangan Hidup, Pancasila menjadi syarat teknis pembentukan peraturan daerah.',
      },
      {
        letter: 'B',
        text: 'Sebagai Dasar Negara, Pancasila menjadi sumber dari segala sumber hukum dan landasan penyelenggaraan negara; sedangkan sebagai Pandangan Hidup, Pancasila menjadi penuntun sikap dan perilaku sehari-hari masyarakat Indonesia.',
      },
      {
        letter: 'C',
        text: 'Pancasila sebagai Dasar Negara bersifat fleksibel mengikuti tren global, sedangkan sebagai Pandangan Hidup hanya berlaku bagi pejabat pemerintahan.',
      },
      {
        letter: 'D',
        text: 'Kedua fungsi tersebut memiliki makna identik karena baru dicantumkan dalam amandemen keempat UUD 1945.',
      },
      {
        letter: 'E',
        text: 'Sebagai Pandangan Hidup, Pancasila memiliki kekuatan mengikat pidana langsung tanpa perlu dijabarkan ke dalam undang-undang.',
      },
    ],
    correctOption: 'B',
    explanation:
      'Sebagai Dasar Negara, Pancasila mengatur fondasi ketatanegaraan dan menjadi sumber segala sumber hukum (UU No. 12/2011). Sebagai Pandangan Hidup Bangsa, Pancasila membimbing moral, etika, dan cara hidup masyarakat Indonesia sehari-hari.',
    tutorTrick:
      'Ingat pasangannya: Dasar Negara -> Hukum & Tata Negara; Pandangan Hidup -> Sikap & Perilaku Masyarakat sehari-hari.',
  },
  {
    id: 'twk-22',
    subtest: 'TWK',
    topic: 'Empat Konsensus Kebangsaan',
    tutorStyle: 'Viracun',
    regimeTag: '2026',
    prompt:
      'Dalam praktik musyawarah di lembaga perwakilan, keputusan telah diambil secara sah sesuai mekanisme tata tertib setelah melalui perdebatan panjang, namun kelompok minoritas yang kalah suara tetap menolak hasil keputusan dan mengajak memboikot pelaksanaannya. Sikap kelompok tersebut bertentangan dengan nilai Sila ke-4 Pancasila khususnya prinsip...',
    options: [
      {
        letter: 'A',
        text: 'Kebebasan berpendapat tanpa tanggung jawab moral terhadap hasil konsensus.',
      },
      {
        letter: 'B',
        text: 'Menghormati dan melaksanakan setiap keputusan musyawarah secara iktikad baik dan penuh tanggung jawab meskipun berbeda pandangan awal.',
      },
      {
        letter: 'C',
        text: 'Kewajiban pimpinan rapat memaksakan suara mayoritas sebelum proses diskusi dibuka.',
      },
      {
        letter: 'D',
        text: 'Penyerahan seluruh pengambilan keputusan publik kepada mekanisme pemungutan suara tanpa musyawarah.',
      },
      {
        letter: 'E',
        text: 'Hak kelompok minoritas untuk membatalkan undang-undang melalui aksi mogok di luar jalur konstitusi.',
      },
    ],
    correctOption: 'B',
    explanation:
      'Butir pengamalan Sila ke-4 menegaskan bahwa keputusan musyawarah yang telah dicapai secara sah harus diterima dan dilaksanakan dengan iktikad baik dan rasa tanggung jawab bersama, bukan diboikot.',
    tutorTrick:
      'Sila ke-4 bukan cuma soal ikut rapat/voting, tapi juga KETAATAN melaksanakan keputusan sah dengan tanggung jawab.',
  },
  {
    id: 'twk-23',
    subtest: 'TWK',
    topic: 'Empat Konsensus Kebangsaan',
    tutorStyle: 'Alfaiz',
    regimeTag: '2026',
    prompt:
      'Perhatikan kewenangan lembaga negara menurut UUD Negara Republik Indonesia Tahun 1945:\n(1) Menguji undang-undang terhadap UUD 1945\n(2) Memutus sengketa kewenangan lembaga negara yang kewenangannya diberikan UUD\n(3) Menguji peraturan perundang-undangan di bawah undang-undang terhadap undang-undang\n(4) Memberikan pertimbangan kepada Presiden dalam pemberian grasi dan rehabilitasi\n\nKewenangan yang dimiliki oleh Mahkamah Agung (MA) ditunjukkan oleh nomor...',
    options: [
      { letter: 'A', text: '(1) dan (2)' },
      { letter: 'B', text: '(1) dan (3)' },
      { letter: 'C', text: '(2) dan (4)' },
      { letter: 'D', text: '(3) dan (4)' },
      { letter: 'E', text: '(1), (2), dan (3)' },
    ],
    correctOption: 'D',
    explanation:
      'Berdasarkan UUD 1945: (1) & (2) adalah kewenangan Mahkamah Konstitusi (Pasal 24C). Sementara (3) menguji aturan di bawah UU (PP, Perpres, Perda) terhadap UU adalah kewenangan Mahkamah Agung (Pasal 24A), dan (4) memberi pertimbangan grasi dan rehabilitasi juga kewenangan MA (Pasal 14 ayat (1)).',
    tutorTrick:
      'Rumus cepat Al Faiz: MK = uji UU terhadap UUD; MA = uji di bawah UU terhadap UU + grasi/rehabilitasi! (Amnesti & abolisi = DPR).',
  },
  {
    id: 'twk-24',
    subtest: 'TWK',
    topic: 'Empat Konsensus Kebangsaan',
    tutorStyle: 'BKN Resmi',
    regimeTag: '2026',
    prompt:
      'Semboyan Bhinneka Tunggal Ika yang diabadikan pada lambang negara Garuda Pancasila sesungguhnya tidak menuntut penyeragaman budaya maupun pemaksaan identitas tunggal. Makna filosofis paling tepat dari prinsip "Tan Hana Dharma Mangrwa" yang melatarbelakangi semboyan tersebut dalam konteks Indonesia modern adalah...',
    options: [
      {
        letter: 'A',
        text: 'Seluruh budaya lokal harus dilebur menjadi satu budaya nasional tunggal agar tidak timbul konflik antarsuku.',
      },
      {
        letter: 'B',
        text: 'Di balik keragaman suku, bahasa, agama, dan budaya, tidak ada kebenaran atau tujuan kebangsaan yang mendua karena semuanya menyatu menuju persatuan Indonesia.',
      },
      {
        letter: 'C',
        text: 'Setiap daerah berhak memisahkan hukum adatnya dari konstitusi nasional apabila tidak sesuai dengan tradisi mayoritas setempat.',
      },
      {
        letter: 'D',
        text: 'Keragaman masyarakat hanya berlaku pada aspek seni dan kuliner, sedangkan pandangan politik warga harus seragam.',
      },
      {
        letter: 'E',
        text: 'Negara hanya mengakui kebudayaan yang berasal dari zaman kerajaan Nusantara klasik sebagai identitas resmi.',
      },
    ],
    correctOption: 'B',
    explanation:
      'Dalam Kakawin Sutasoma karya Mpu Tantular, kalimat lengkapnya "Bhinneka Tunggal Ika, Tan Hana Dharma Mangrwa" (berbeda-beda tetap satu jua, tak ada kebenaran/pengabdian yang mendua). Dalam konteks NKRI, keragaman adalah fakta yang bersatu dalam tujuan berbangsa yang sama.',
    tutorTrick:
      'Tan Hana Dharma Mangrwa = tidak ada kebenaran/pengabdian yang mendua -> berbeda tetap satu tujuan, BUKAN menyeragamkan budaya.',
  },

  // BAHASA INDONESIA (6 - EYD V & Penalaran Bacaan HOTS!)
  {
    id: 'twk-25',
    subtest: 'TWK',
    topic: 'Bahasa Indonesia',
    tutorStyle: 'Alfaiz',
    regimeTag: '2026',
    prompt:
      'Perhatikan kalimat-kalimat dinas berikut:\n(1) Untuk mempersingkat waktu, rapat koordinasi pagi ini kita mulai sekarang.\n(2) Bagi seluruh peserta seleksi diwajibkan membawa kartu identitas asli.\n(3) Berdasarkan hasil evaluasi, tingkat kepuasan masyarakat meningkat signifikan.\n(4) Walaupun anggaran terbatas, namun pelayanan publik tetap berjalan optimal.\n\nKalimat efektif yang memenuhi kaidah tata bahasa Indonesia baku ditunjukkan oleh nomor...',
    options: [
      { letter: 'A', text: '(1)' },
      { letter: 'B', text: '(2)' },
      { letter: 'C', text: '(3)' },
      { letter: 'D', text: '(4)' },
      { letter: 'E', text: '(2) dan (3)' },
    ],
    correctOption: 'C',
    explanation:
      'Kalimat (1) tidak logis ("waktu" tidak dapat dipersingkat, seharusnya "menghemat waktu"). Kalimat (2) kehilangan subjek karena didahului preposisi "Bagi". Kalimat (4) menggunakan konjungsi ganda ("Walaupun ... namun"). Kalimat (3) memiliki struktur K-S-P yang jelas, logis, dan hemat.',
    tutorTrick:
      'Tiga jebakan klasik EYD/Kalimat Efektif: (a) "mempersingkat waktu" -> salah nalar; (b) preposisi "Bagi/Untuk..." di depan membuat subjek hilang; (c) konjungsi ganda "walaupun... namun...".',
  },
  {
    id: 'twk-26',
    subtest: 'TWK',
    topic: 'Bahasa Indonesia',
    tutorStyle: 'Viracun',
    regimeTag: '2026',
    prompt:
      'Cermati penulisan kata baku dan unsur serapan menurut EYD V / KBBI pada kalimat di bawah ini. Kalimat yang SELURUH katanya ditulis secara baku adalah...',
    options: [
      {
        letter: 'A',
        text: 'Tim tehnis sedang menganalisa resiko kebocoran data pada sistem apotik daring.',
      },
      {
        letter: 'B',
        text: 'Tim teknis sedang menganalisis risiko kebocoran data pada sistem apotek daring.',
      },
      {
        letter: 'C',
        text: 'Tim teknis sedang menganalisa risiko kebocoran data pada sistim apotek daring.',
      },
      {
        letter: 'D',
        text: 'Tim tehnis sedang menganalisis risiko kebocoran data pada sistem apotek daring.',
      },
      {
        letter: 'E',
        text: 'Tim teknis sedang menganalisis resiko kebocoran data pada sistem apotik daring.',
      },
    ],
    correctOption: 'B',
    explanation:
      'Bentuk baku menurut KBBI & EYD V: teknis (bukan tehnis), menganalisis (bukan menganalisa), risiko (bukan resiko), sistem (bukan sistim), dan apotek (bukan apotik).',
    tutorTrick:
      'Uji cepat per kata jebakan KBBI: teknis (bukan tehnis), analisis (bukan analisa), risiko (bukan resiko), sistem (bukan sistim), apotek (bukan apotik).',
  },
  {
    id: 'twk-27',
    subtest: 'TWK',
    topic: 'Bahasa Indonesia',
    tutorStyle: 'Sang Tutor',
    regimeTag: '2026',
    prompt:
      'Cermati penggunaan tanda baca dan penulisan unsur gabungan kata sesuai EYD V:\n"Rapat tersebut membahas tata kelola kepegawaian, namun demikian, beberapa perwakilan daerah belum hadir." vs perbaikan di bawah ini.\n\nKalimat yang paling tepat penulisan tanda baca, huruf kapital, dan ejaannya sesuai EYD V adalah...',
    options: [
      {
        letter: 'A',
        text: 'Oleh karena itu seluruh kepala dinas se-Indonesia harus menandatangani pakta integritas.',
      },
      {
        letter: 'B',
        text: 'Meskipun demikian, Gubernur Jawa Tengah tetap memantau penyaluran bantuan hingga hari Senin.',
      },
      {
        letter: 'C',
        text: 'Mereka bekerja sama antar daerah untuk menyusun anggaran pasca bencana di Bulan Maret.',
      },
      {
        letter: 'D',
        text: 'Rapat itu mengundang Dr. Rina Sari S.H., M.H. sebagai nara sumber utama.',
      },
      {
        letter: 'E',
        text: 'Setiap warga berhak mendapat pelayanan kesehatan, melainkan harus memenuhi prosedur.',
      },
    ],
    correctOption: 'B',
    explanation:
      'Opsi B tepat seluruhnya: konjungsi antarkalimat "Meskipun demikian," diikuti tanda koma; jabatan diikuti nama tempat "Gubernur Jawa Tengah" huruf kapital; kata "hari Senin" tepat. Opsi A kurang koma setelah "Oleh karena itu". Opsi C salah pada "antar daerah" (seharusnya antardaerah), "pasca bencana" (pascabencana), dan "Bulan" (seharusnya bulan). Opsi D kurang koma sebelum "S.H." dan "nara sumber" (seharusnya narasumber). Opsi E salah konjungsi "melainkan" (yang hanya berpasangan dengan "bukan").',
    tutorTrick:
      'Cek cepat EYD V: bentuk terikat (antar-, pasca-, non-, sub-) ditulis serangkai! Konjungsi antarkalimat wajib diikuti koma!',
  },
  {
    id: 'twk-28',
    subtest: 'TWK',
    topic: 'Bahasa Indonesia',
    tutorStyle: 'BKN Resmi',
    regimeTag: '2026',
    prompt:
      'Bacalah paragraf berikut dengan saksama!\n"Transformasi layanan publik digital tidak otomatis memangkas ketimpangan akses warga. Di sejumlah kabupaten kepulauan, keterbatasan jaringan internet dan rendahnya literasi digital membuat sebagian warga lansia tetap bergantung pada layanan tatap muka. Oleh karena itu, digitalisasi birokrasi perlu diimbangi dengan penguatan loket pendampingan luring agar kelompok rentan tidak terpinggirkan."\n\nGagasan utama paragraf tersebut adalah...',
    options: [
      {
        letter: 'A',
        text: 'Layanan publik digital harus segera menggantikan seluruh loket tatap muka di Indonesia.',
      },
      {
        letter: 'B',
        text: 'Warga lansia di daerah kepulauan menolak penggunaan teknologi internet dalam birokrasi.',
      },
      {
        letter: 'C',
        text: 'Digitalisasi layanan publik harus disertai pendampingan luring agar tidak meminggirkan kelompok rentan yang terkendala akses dan literasi.',
      },
      {
        letter: 'D',
        text: 'Ketimpangan jaringan internet hanya terjadi di wilayah kabupaten kepulauan terluar.',
      },
      {
        letter: 'E',
        text: 'Transformasi digital selalu berhasil mempercepat seluruh pelayanan administrasi warga.',
      },
    ],
    correctOption: 'C',
    explanation:
      'Paragraf ini berpola deduktif-induktif (kalimat simpulan "Oleh karena itu..." di akhir merangkum masalah dan solusi utama): digitalisasi birokrasi harus diimbangi penguatan loket pendampingan luring bagi kelompok rentan.',
    tutorTrick:
      'Jika ada kalimat penanda simpulan ("Oleh karena itu", "Dengan demikian") di akhir paragraf, inti gagasan utama hampir selalu memuat kesimpulan tersebut.',
  },
  {
    id: 'twk-29',
    subtest: 'TWK',
    topic: 'Bahasa Indonesia',
    tutorStyle: 'Alfaiz',
    regimeTag: '2026',
    prompt:
      'Manakah kalimat berikut yang TIDAK mengandung pleonasme (pemborosan kata) sehingga paling efektif digunakan dalam naskah surat dinas resmi?',
    options: [
      {
        letter: 'A',
        text: 'Para tamu-tamu undangan dimohon memasuki ruang rapat utama.',
      },
      {
        letter: 'B',
        text: 'Mulai sejak tanggal 1 Mei, sistem absensi daring resmi diberlakukan.',
      },
      {
        letter: 'C',
        text: 'Seluruh peserta rapat wajib menandatangani daftar hadir sebelum pembahasan dimulai.',
      },
      {
        letter: 'D',
        text: 'Demi untuk meningkatkan mutu pelayanan, kantor membuka loket pengaduan.',
      },
      {
        letter: 'E',
        text: 'Banyak sekali macam-macam kendala teknis yang ditemukan selama uji coba berlangsung.',
      },
    ],
    correctOption: 'C',
    explanation:
      'Opsi C hemat dan tepat. Opsi A pleonasme ("Para" + kata ulang "tamu-tamu"). Opsi B pleonasme ("Mulai" + "sejak"). Opsi D pleonasme ("Demi" + "untuk"). Opsi E pleonasme ("Banyak sekali" + "macam-macam").',
    tutorTrick:
      'Cari pasangan kata bermakna ganda jamak/tujuan/waktu: "para tamu-tamu", "mulai sejak", "demi untuk", "banyak macam-macam".',
  },
  {
    id: 'twk-30',
    subtest: 'TWK',
    topic: 'Bahasa Indonesia',
    tutorStyle: 'Sang Tutor',
    regimeTag: '2026',
    prompt:
      'Perhatikan kalimat berikut:\n"Pemerintah pusat berupaya mengkaji ulang aturan distribusi pupuk agar tepat sasaran, sekaligus mengevaluasi kinerja penyalur di tingkat kecamatan."\n\nAlasan pengimbuhan kata "mengkaji" dan penulisan kata dalam kalimat tersebut benar atau salah adalah...',
    options: [
      {
        letter: 'A',
        text: 'Salah, kata dasar "kaji" berawalan huruf K sehingga wajib luluh menjadi "mengaji".',
      },
      {
        letter: 'B',
        text: 'Benar, kata "mengkaji" merupakan bentuk baku khusus dalam bahasa Indonesia untuk membedakannya dengan makna "mengaji" (membaca Al-Qur\'an).',
      },
      {
        letter: 'C',
        text: 'Salah, kata "penyalur" seharusnya ditulis "pensalur" karena berawalan konsonan S.',
      },
      {
        letter: 'D',
        text: 'Salah, tanda koma sebelum kata "sekaligus" wajib dihilangkan dalam segala konteks kalimat majemuk.',
      },
      {
        letter: 'E',
        text: 'Benar karena seluruh kata berawalan K, T, S, P dalam bahasa Indonesia memang tidak pernah mengalami peluluhan.',
      },
    ],
    correctOption: 'B',
    explanation:
      'Meskipun kaidah KPST meluluhkan awalan K menjadi "meng-", dalam KBBI bentuk "mengkaji" (menelaah/memeriksa) dibakukan tanpa peluluhan untuk membedakannya secara makna dari "mengaji" (membaca Al-Qur\'an/belajar agama). Sebaliknya, "penyalur" dari kata dasar "salur" memang luluh dengan benar.',
    tutorTrick:
      'Pengecualian KPST wajib hafal di TWK Bahasa: mengkaji (menelaah) vs mengaji; mempunyai (bukan memunyai); mengkritik (kluster kr- tidak luluh).',
  },
];

export const TWK_BANK: Question[] = [
  ...TWK_BANK_BASE.map((q) => ({ ...q, difficulty: q.difficulty ?? 'normal' })),
  ...TWK_BANK_EXTRA.map((q) => ({ ...q, difficulty: q.difficulty ?? 'hard' })),
  ...TWK_BANK_EXTREME.map((q) => ({ ...q, difficulty: q.difficulty ?? 'extreme' })),
];
