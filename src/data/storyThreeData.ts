import type { ChapterData } from './storyData';
import type { StoryCharacter } from './storyTwoData';

export const STORY_THREE_META = {
  title: 'Aku dan Kamu',
  subtitle:
    'Tiga Tahun Bersamamu — Cerita tentang cinta pertama, pengkhianatan, kesempatan kedua, dan seseorang yang akhirnya lelah memperjuangkan cinta sendirian.',
  author: 'FRHN',
  perspective: 'SMA Arunika Bandung · 2024–2027',
  category: 'Cerita 03 · 5 Season · Update Bab 11',
  totalReadTime: '22 menit baca',
  yearSpan: 'Juli 2024 – Desember 2026 · 11 Bab',
  heroImage: '/src/assets/images/aku_hero_school_morning_1797627418858.jpg',
  heroCaption:
    'Fig. 01 — Parkiran SMA Arunika Bandung pukul 06.50 pagi, tempat sebuah pulpen pinjaman memulai kisah tiga tahun.',
};

export const STORY_THREE_CAST: StoryCharacter[] = [
  {
    name: 'Elzan (17)',
    role: 'Kelas XII · Tokoh Utama',
    description:
      'Cowok populer, rapi, mudah bergaul, dan disukai banyak siswi—tetapi hatinya hanya setia kepada Araa sejak kelas X.',
  },
  {
    name: 'Araa (17)',
    role: 'Kelas XII · Pacar Elzan',
    description:
      'Cantik, populer, dan penuh pesona. Menjalani tiga tahun bersama Elzan sebelum kepercayaannya mulai diuji di tahun terakhir SMA.',
  },
  {
    name: 'Rafael (18)',
    role: 'Teman Dekat Elzan',
    description:
      'Rekan satu lingkaran basket dan tongkrongan yang tak disangka menjadi orang ketiga pertama dalam hubungan Elzan dan Araa.',
  },
  {
    name: 'Dimas (17)',
    role: 'Sahabat Elzan',
    description:
      'Suka bercanda di kantin, tetapi selalu jadi orang pertama yang berdiri di samping Elzan saat dunianya runtuh.',
  },
  {
    name: 'Nadine (17)',
    role: 'Siswi Populer',
    description:
      'Sudah lama menyimpan perasaan tulus kepada Elzan, tanpa pernah memaksa atau mengganggu hubungannya.',
  },
  {
    name: 'Kevin (17)',
    role: 'Kelas XII IPS 2',
    description:
      'Cowok percaya diri yang semakin sering mendekati Araa hingga menjadi pemicu keretakan terbesar di Dago.',
  },
  {
    name: 'Celine (17)',
    role: 'Sahabat Araa',
    description:
      'Orang terdekat Araa yang tahu banyak celah dan kecemburuan yang selama ini disembunyikan.',
  },
];

export const INSTAGRAM_DM_ARCHIVE = {
  header: 'Instagram DM · 22 Juli 2024 · 20.41 WIB',
  messages: [
    { id: 'dm1', sender: 'Elzan', time: '20.41', text: 'Tadi pulang jam berapa?' },
    { id: 'dm2', sender: 'Araa', time: '20.42', text: 'Baru aja, kamu?' },
    { id: 'dm3', sender: 'Elzan', time: '20.43', text: 'Udah dari tadi. Besok masuk?' },
    { id: 'dm4', sender: 'Araa', time: '20.43', text: 'Iya lah wkwkwk.' },
    { id: 'dm5', sender: 'Elzan', time: '20.44', text: 'Besok duduk sama gue aja.' },
    {
      id: 'dm6',
      sender: 'Araa',
      time: '20.45',
      text: 'Baru kenal udah ngajak duduk bareng 😭',
    },
  ],
  footerNote: 'Obrolan malam itu berlanjut hingga hampir tengah malam—awal dari tiga tahun yang tak pernah mereka duga ujungnya.',
};

export interface HabitMemoryItem {
  id: string;
  label: string;
  whenHappy: string;
  nowLater: string;
}

export const THREE_YEARS_HABITS: HabitMemoryItem[] = [
  {
    id: 'h1',
    label: 'Pagi di depan kelas',
    whenHappy: 'Elzan selalu menunggu Araa di depan kelas setiap pagi sebelum bel berbunyi.',
    nowLater: 'Koridor yang sama dilewati dalam diam sambil pura-pura sibuk dengan ponsel.',
  },
  {
    id: 'h2',
    label: 'Jam istirahat & gerbang sekolah',
    whenHappy: 'Makan bersama setiap istirahat, lalu Elzan mengantar Araa sampai gerbang pulang.',
    nowLater: 'Pulang sendiri-sendiri, sementara nama orang lain mulai terdengar di kantin.',
  },
  {
    id: 'h3',
    label: 'Hoodie & kalung ulang tahun',
    whenHappy: 'Araa sering memakai hoodie milik Elzan dan berjanji menyimpan kalung hadiahnya.',
    nowLater: 'Hanya tersisa sebagai lipatan kain di lemari dan potret lama di galeri ponsel.',
  },
  {
    id: 'h4',
    label: 'Akhir pekan di Bandung',
    whenHappy: 'Video call setiap malam dan jalan berdua ke PVJ, Braga, serta Dago setiap akhir pekan.',
    nowLater: 'Dago justru menjadi tempat di mana kepercayaan itu pecah untuk kedua kalinya.',
  },
];

export const SCHOOL_GROUP_CHAT = {
  groupName: 'Grup WhatsApp XII IPA 1',
  dateLabel: 'Oktober 2026 · Jam Istirahat',
  messages: [
    { id: 'g1', sender: 'Riko', time: '10.14', text: 'Itu Ara sama Kevin beneran deket?' },
    { id: 'g2', sender: 'Dimas', time: '10.15', text: 'Kurang tahu.' },
    { id: 'g3', sender: 'Riko', time: '10.15', text: 'Kasihan Elzan sih.' },
    { id: 'g4', sender: 'Dimas', time: '10.16', text: 'Jangan bahas di sini.' },
  ],
  statusNote:
    'Dibaca oleh Elzan pukul 10.18 WIB · Tidak ada satu huruf pun yang ia balas.',
};

export const DAGO_ALERT_CHAT = {
  contact: 'Dimas',
  dateLabel: 'Sabtu Malam, November 2026 · 20.17 WIB',
  messages: [
    { id: 'd1', sender: 'Dimas', time: '20.17', text: 'Zan, lu di rumah?' },
    { id: 'd2', sender: 'Elzan', time: '20.18', text: 'Iya.' },
    { id: 'd3', sender: 'Dimas', time: '20.18', text: 'Gue mau kasih tahu sesuatu.' },
    { id: 'd4', sender: 'Elzan', time: '20.19', text: 'Apa?' },
    { id: 'd5', sender: 'Dimas', time: '20.19', text: 'Gue lihat Ara di Dago sama Kevin.' },
    { id: 'd6', sender: 'Elzan', time: '20.20', text: 'Yakin?' },
    {
      id: 'd7',
      sender: 'Dimas',
      time: '20.20',
      text: 'Yakin. Gue ada di tempat yang sama.',
    },
  ],
  photoCaption:
    'Lampiran foto dari Dimas (20.21 WIB): Meja sudut sebuah restoran di kawasan Dago—Araa duduk berdua bersama Kevin di balik cahaya lampu temaram. Dua panggilan telepon Elzan kepada Araa tak satu pun diangkat.',
};

export const ARAA_PHONE_AND_STAR_ARCHIVE = {
  keychain: {
    label: 'Benda dari Dalam Tas Araa',
    title: 'Gantungan Kunci Bintang',
    origin: 'Hadiah ulang tahun hubungan pertama (Oktober 2025)',
    quote: '“Ini masih aku simpan. Aku enggak pernah buang barang-barang dari kamu.”',
    detail:
      'Gantungan kunci logam kecil berbentuk bintang yang agak memudar di pinggirnya—tanda bahwa benda itu memang benar-benar dibawa Araa ke mana-mana.',
  },
  notification: {
    label: 'Layar Ponsel Araa · 07.16 WIB',
    sender: 'Kevin',
    time: '07.16',
    message:
      '“Ra, lu di mana? Gue udah di kelas. Jangan lupa nanti kita ngobrol.”',
    aftermath:
      'Araa buru-buru menekan tombol daya untuk mematikan layarnya, namun hening yang tersisa justru terasa jauh lebih nyaring daripada bel sekolah.',
  },
};

export interface InteractiveChoiceEnding {
  id: string;
  dialogue: string;
  toneLabel: string;
  sceneTitle: string;
  paragraphs: string[];
  closingLine: string;
}

export const ELZAN_PRESET_CHOICES: InteractiveChoiceEnding[] = [
  {
    id: 'choice-repeat',
    dialogue: '“Kita sudah terlalu sering mengulang kesalahan yang sama, Ra.”',
    toneLabel: 'Tegas · Menutup Luka Lama',
    sceneTitle: 'Batas yang Tidak Lagi Bisa Dilewati',
    paragraphs: [
      'Bahu Araa langsung merosot begitu kalimat itu keluar dari mulut Elzan dengan suara yang terlalu tenang untuk dianggap sekadar marah. Matanya memerah menahan tangis di tengah ramainya parkiran SMA Arunika. “Aku tahu aku keterlaluan, Zan… tapi kali ini aku benar-benar berubah. Aku udah enggak dekat sama siapa-siapa lagi,” suaranya bergetar.',
      'Elzan menatapnya lama—teringat sore di taman belakang bersama Rafael, teringat malam hujan di Dago bersama Kevin. “Kamu juga bilang hal yang sama dulu, Ra. Dan aku selalu percaya.” Di kejauhan, Nadine yang melihat ketegangan itu memilih melangkah pelan melewati gerbang tanpa mengganggu, sementara Dimas berdiri siaga di ujung koridor.',
      'Elzan mengembuskan napas perlahan. “Aku enggak benci kamu. Aku cuma enggak mau terus-terusan jadi orang yang memaafkan sambil pelan-pelan kehilangan diri sendiri.” Ia berbalik melangkah menuju Dimas, meninggalkan Araa yang akhirnya hanya bisa menunduk di bawah cahaya pagi Bandung.',
    ],
    closingLine: 'Terkadang, keberanian terbesar bukan bertahan, melainkan berhenti mengulang luka yang sama.',
  },
  {
    id: 'choice-tired',
    dialogue: '“Gue masih sayang sama lu, tapi gue sudah capek.”',
    toneLabel: 'Jujur · Lelah Berjuang Sendiri',
    sceneTitle: 'Perasaan yang Masih Ada, Tenaga yang Sudah Habis',
    paragraphs: [
      'Air mata Araa akhirnya jatuh di pipinya. Pengakuan jujur Elzan justru terasa jauh lebih menghancurkan daripada amarah. “Kalau kamu masih sayang, kenapa enggak kita coba sekali lagi aja, Zan? Aku janji enggak bakal bikin kamu capek lagi,” pintanya lirih sambil meraih ujung lengan seragam Elzan.',
      'Elzan tidak menepisnya dengan kasar; ia hanya menatap jemari Araa sejenak sebelum melepaskannya perlahan. “Sayang aja ternyata enggak cukup, Ra, kalau cuma satu orang yang mati-matian menjaga. Tiga tahun ini aku sudah kasih semua yang aku punya.”',
      'Dari tepi koridor, Nadine menundukkan pandangan, menghormati momen perpisahan yang tak perlu penonton. Bel masuk berbunyi panjang. Elzan tersenyum tipis—senyum paling jujur sekaligus paling perih—lalu berjalan pergi menuju Dimas yang langsung merangkul bahunya tanpa banyak tanya.',
    ],
    closingLine: 'Ada cinta yang tidak mati karena benci, melainkan berhenti karena terlalu lama berjuang sendirian.',
  },
  {
    id: 'choice-closed',
    dialogue: '“Maaf, gue sudah enggak mau membahas hubungan kita.”',
    toneLabel: 'Dingin · Memilih Melangkah Maju',
    sceneTitle: 'Halaman yang Sudah Ditutup Rapi',
    paragraphs: [
      'Araa terdiam beberapa detik, terkejut mendengar nada suara Elzan yang tak lagi menyisakan ruang untuk berdebat. Tidak ada nada cemburu, tidak ada amarah yang meledak seperti malam di Dago—hanya ketenangan seseorang yang sudah selesai berduka. “Jadi… semuanya benar-benar selesai begitu aja, Zan?” bisiknya.',
      '“Sudah selesai sejak malam itu, Ra. Kita cuma baru sempat mengucapkannya pagi ini,” jawab Elzan singkat. Ia memasukkan kedua tangannya ke saku celana abu-abu, menoleh sekilas ke arah Dimas yang menunggu di koridor, lalu mengangguk sopan kepada Araa seolah berbicara dengan teman seangkatan biasa.',
      'Saat Elzan melangkah melewati halaman sekolah, tatapannya sempat bersirobok dengan Nadine yang tersenyum hangat dari depan gedung kelas. Untuk pertama kalinya dalam berbulan-bulan, langkah Elzan menuju kelas terasa benar-benar ringan.',
    ],
    closingLine: 'Saat seseorang berhenti menjelaskan lukanya, di situlah ia benar-benar mulai sembuh.',
  },
  {
    id: 'choice-listen',
    dialogue: '“Gue kasih lu kesempatan bicara, tapi bukan berarti gue mau kembali.”',
    toneLabel: 'Dewasa · Memberi Ruang Tanpa Harapan Palsu',
    sceneTitle: 'Percakapan Terakhir di Parkiran Sekolah',
    paragraphs: [
      'Araa mengusap matanya cepat, mengangguk pelan menerima batas tegas yang baru saja Elzan pasang. “Aku cuma mau bilang maaf dengan benar, Zan. Waktu sama Rafael, waktu sama Kevin… aku egois karena merasa kamu bakal selalu ada di tempat yang sama buat nunggu aku pulang.”',
      'Elzan mendengarkan tanpa memotong hingga seluruh kalimat Araa selesai. Di kejauhan, Dimas memberi isyarat waktu karena bel masuk tinggal tiga menit lagi, sementara Nadine sudah lebih dulu masuk ke lorong kelas XII. “Makasih udah jujur kali ini, Ra,” ucap Elzan tenang. “Aku maafin semuanya biar kita berdua bisa lulus dari Arunika tanpa dendam. Tapi untuk kembali… aku pilih jaga hatiku sendiri sekarang.”',
      'Araa mengangguk dengan mata berkaca-kaca, akhirnya mengerti bahwa kesempatan kedua tidak berlaku selamanya. Pagi itu, tiga tahun kisah mereka ditutup tanpa teriakan—hanya dua orang yang akhirnya belajar menjadi dewasa.',
    ],
    closingLine: 'Tidak semua pertemuan kembali dimaksudkan untuk mengulang—kadang hanya untuk berpamitan dengan layak.',
  },
];

export function buildCustomElzanEnding(customLine: string): InteractiveChoiceEnding {
  const cleaned = customLine.trim();
  const formattedQuote =
    cleaned.startsWith('“') || cleaned.startsWith('"') ? cleaned : `“${cleaned}”`;

  return {
    id: 'custom',
    dialogue: formattedQuote,
    toneLabel: 'Dialog Pilihanmu · Kendali Penuh Elzan',
    sceneTitle: 'Keputusan di Pagi 19 Desember',
    paragraphs: [
      `Kalimat Elzan menggantung di udara pagi SMA Arunika Bandung: ${formattedQuote} Araa menatap wajah Elzan cukup lama, menyadari bahwa cowok yang selama tiga tahun selalu menunggunya di depan kelas itu kini berdiri dengan keteguhan yang berbeda.`,
      '“Aku mengerti, Zan…” suara Araa terdengar pelan, bercampur sesal yang datang terlalu lambat. “Terima kasih untuk tiga tahun yang pernah kita lewati. Maaf karena aku baru sadar saat semuanya sudah sejauh ini.”',
      'Dari kejauhan, Nadine yang sempat berhenti melangkah akhirnya melanjutkan jalannya menuju koridor dengan senyum tipis yang tenang. Di ujung lorong, Dimas mengangkat dagu memberi kode bahwa bel pertama hampir berbunyi. Elzan menarik napas dalam-dalam, menatap langit pagi Bandung yang cerah, lalu melangkah pergi membawa keputusannya sendiri.',
    ],
    closingLine: 'Apapun yang terjadi dalam tiga tahun terakhir, pagi ini Elzan akhirnya memegang kendali atas hidupnya sendiri.',
  };
}

export const STORY_THREE_CHAPTERS: ChapterData[] = [
  {
    id: 'aku-bab-1',
    number: '01',
    roman: 'I',
    season: 'Season 1 — Cinta Masa SMA',
    title: 'Pertemuan yang Tidak Disengaja',
    subtitle: 'Sebuah pulpen pinjaman di pagi Juli yang memulai cerita tiga tahun di SMA Arunika Bandung.',
    timeline: 'Juli 2024 · 06.50 WIB',
    location: 'SMA Arunika Bandung',
    readTime: '2 menit baca',
    artifactType: 'instagram-dm',
    paragraphs: [
      {
        id: 'a3-b1-p1',
        text: 'Pukul 06.50 pagi di bulan Juli 2024, halaman SMA Arunika Bandung sudah dipenuhi riuh suara murid baru yang sibuk mencari ruang kelas dan siswa lama yang kembali meramaikan depan kantin. Sebuah motor sport hitam meluncur masuk ke area parkiran. Elzan turun dari motornya dengan seragam putih abu-abu yang rapi, rambut tertata, dan jam tangan hitam melingkar di pergelangan tangan.',
      },
      {
        id: 'a3-b1-p2',
        text: 'Dari bangku kantin, teriakan Dimas langsung memecah suasana, “WOI, ELZAN! Sini, artis sekolah!” Elzan menimpali dengan tawa santai sementara Rafael ikut terkekeh di sebelahnya. Elzan memang mudah dikenal—aktif di kegiatan sekolah, hangat kepada siapa saja, dan cukup populer di media sosial. Namun pagi itu, pandangannya terhenti pada seorang siswi baru yang mendekat di tengah kegiatan sekolah karena pulpennya tertinggal.',
      },
      {
        id: 'a3-b1-p3',
        text: '“Eh, boleh pinjam pulpen?” tanyanya ramah. Elzan menyodorkan pulpennya tanpa ragu, lalu mereka saling menyebutkan nama: Elzan dan Araa. Pertemuan yang terasa sesederhana itu rupanya menjadi awal dari perjalanan panjang yang tak pernah mereka duga. Malam harinya, setelah saling mengikuti di Instagram, Elzan memberanikan diri mengirim pesan pukul 20.41—dan obrolan mereka mengalir hingga nyaris tengah malam.',
      },
    ],
    marginNotes: [
      {
        id: 'a3-mn-1',
        label: 'Season 1 · Awal Kisah',
        title: '22 Juli 2024',
        body: 'Semua bermula dari satu pulpen pinjaman di pagi hari dan satu pesan singkat di Instagram malam harinya.',
      },
    ],
  },
  {
    id: 'aku-bab-2',
    number: '02',
    roman: 'II',
    season: 'Season 1 — Cinta Masa SMA',
    title: 'Resmi Berpacaran',
    subtitle: 'Sore di taman belakang gedung olahraga, ketika dua orang percaya kebersamaan mereka akan bertahan selamanya.',
    timeline: 'Oktober 2024',
    location: 'Taman Belakang Gedung Olahraga',
    readTime: '2 menit baca',
    figure: {
      src: '/src/assets/images/aku_braga_memories_1797627418997.jpg',
      alt: 'Hoodie abu-abu terlipat rapi, kalung perak sederhana di dalam kotak krem, dan bunga kering di atas meja kayu di bawah cahaya lampu tidur',
      caption: 'Hoodie yang sering dipakai Araa dan kalung ulang tahun yang pernah ia janjikan akan selalu disimpan.',
      aspect: '4:3',
      figureNumber: 'Fig. 02',
    },
    artifactType: 'three-year-memories',
    paragraphs: [
      {
        id: 'a3-b2-p1',
        text: 'Hampir tiga bulan mereka nyaris tak terpisahkan—makan siang bersama, pulang bersama, hingga bertukar cerita setiap malam. Hingga suatu sore di bulan Oktober 2024, setelah kegiatan sekolah usai, Elzan mengajak Araa duduk di taman belakang gedung olahraga. “Lu selama ini nyaman enggak sama gue?” tanya Elzan pelan. “Nyaman banget,” jawab Araa dengan senyum hangat.',
      },
      {
        id: 'a3-b2-p2',
        text: '“Kalau gue ajak serius, mau? Jadi pacar gue.” Araa tertawa kecil sebelum mengangguk pasti: “Iya, mau.” Sejak sore itu, hampir seluruh SMA Arunika tahu bahwa Elzan dan Araa resmi bersama.',
        isDialogue: true,
      },
      {
        id: 'a3-b2-p3',
        text: 'Hari-hari berikutnya terasa seperti babak terbaik masa SMA. Elzan menunggu Araa di depan kelas setiap pagi, mengantarnya sampai gerbang sepulang sekolah, meminjamkan hoodie-nya saat udara Bandung dingin, dan mengajaknya menghabiskan akhir pekan di PVJ, Braga, serta Dago. Saat ulang tahun Araa, Elzan memberinya buket bunga, boneka, dan kalung sederhana. “Jangan dibuang,” pesan Elzan waktu itu. “Ih, enggak lah. Aku simpan,” sahut Araa bahagia. Hubungan mereka tampak begitu sempurna.',
        quotable: true,
      },
    ],
    marginNotes: [
      {
        id: 'a3-mn-2',
        label: 'Arsip Kenangan',
        title: 'Masa paling hangat',
        body: 'Gunakan tab di bawah untuk membandingkan kebiasaan kecil Elzan dan Araa saat masih hangat dengan keadaan dua tahun kemudian.',
      },
    ],
  },
  {
    id: 'aku-bab-3',
    number: '03',
    roman: 'III',
    season: 'Season 2 — Retaknya Kepercayaan',
    title: 'Tahun Terakhir SMA',
    subtitle: 'Jarak tidak pernah datang sekaligus; ia tumbuh dari balasan pesan yang semakin lambat dan janji yang mulai dibatalkan.',
    timeline: 'Juli 2026 · Kelas XII',
    location: 'SMA Arunika Bandung',
    readTime: '2 menit baca',
    paragraphs: [
      {
        id: 'a3-b3-p1',
        text: 'Dua tahun berlalu, membawa Elzan dan Araa memasuki kelas XII. Mereka sudah melewati banyak pertengkaran kecil dan perbedaan pendapat, namun selalu kembali menemukan jalan pulang. Sayangnya, memasuki tahun terakhir SMA, ada sesuatu dalam diri Araa yang perlahan bergeser.',
      },
      {
        id: 'a3-b3-p2',
        text: 'Pesan Elzan yang dulu dibalas dalam hitungan menit kini kerap terdiam berjam-jam. Beberapa kali janji pulang bersama dibatalkan dengan alasan ingin pergi bersama Celine atau teman-temannya. Elzan merasakan dinginnya jarak itu, tetapi ia memilih percaya dan tidak membesar-besarkan keadaan.',
      },
      {
        id: 'a3-b3-p3',
        text: 'Di waktu yang sama, Rafael—teman dekat Elzan sendiri yang biasa bermain basket dan nongkrong bersamanya—mulai semakin sering berkomunikasi dengan Araa. Bahkan ketika Rafael bercerita santai bahwa ia baru bertemu Araa di kantin, Elzan hanya tertawa biasa. Ia sama sekali tidak menyangka bahwa sahabatnya sendiri akan menjadi awal dari luka terbesar dalam hubungannya.',
      },
    ],
    marginNotes: [
      {
        id: 'a3-mn-3',
        label: 'Season 2 · Retak Pertama',
        title: 'Kepercayaan yang diuji',
        body: 'Elzan tidak pernah menaruh curiga kepada Rafael—karena bagi Elzan, teman dekat dan pacar adalah dua orang yang paling ia percaya.',
      },
    ],
  },
  {
    id: 'aku-bab-4',
    number: '04',
    roman: 'IV',
    season: 'Season 2 — Retaknya Kepercayaan',
    title: 'Pengkhianatan Pertama',
    subtitle: 'Taman belakang yang dulu menjadi tempat mereka memulai semuanya kini menyaksikan kepercayaan itu pecah.',
    timeline: 'September 2026 · Jumat Sore',
    location: 'Taman Belakang & Parkiran Sekolah',
    readTime: '2 menit baca',
    paragraphs: [
      {
        id: 'a3-b4-p1',
        text: 'Jumat sore di bulan September 2026, Elzan baru saja selesai latihan basket ketika langkahnya melewati taman belakang sekolah. Dari kejauhan ia melihat Araa duduk berdampingan dengan Rafael. Awalnya ia mengira mereka hanya mengobrol biasa—sampai ia melihat Rafael menggenggam tangan Araa, dan Araa sama sekali tidak menarik tangannya pergi.',
      },
      {
        id: 'a3-b4-p2',
        text: 'Langkah Elzan terhenti. Ia tidak berteriak atau menghampiri mereka di tempat itu; ia memilih berbalik dan pergi dalam diam. Keesokan harinya di parkiran sekolah, saat Elzan menuntut kejujuran, Rafael hanya mampu menghela napas dan meminta maaf tanpa sanggup menyangkal. Elzan tertawa pahit tak percaya, lalu pergi meninggalkan temannya sendiri.',
      },
      {
        id: 'a3-b4-p3',
        text: 'Malam harinya lewat sambungan telepon, tangis Araa pecah ketika Elzan bertanya terus terang. Ia mengakui kedekatannya dengan Rafael sudah berjalan dua minggu. Hati Elzan terasa hancur—hampir dua tahun kebersamaan dikhianati begitu saja. Namun karena cintanya masih terlalu besar, setelah beberapa hari mendengar permintaan maaf Araa yang berulang kali, Elzan akhirnya memaafkannya. Hanya saja, sejak malam itu, hubungan mereka tidak pernah lagi terasa sama.',
        quotable: true,
      },
    ],
    marginNotes: [
      {
        id: 'a3-mn-4',
        label: 'Catatan Tepi 04',
        title: 'Kesempatan pertama',
        body: 'Memaafkan seseorang yang sangat kita cintai memang mungkin, tetapi mengembalikan rasa aman seperti semula adalah hal yang jauh lebih sulit.',
      },
    ],
  },
  {
    id: 'aku-bab-5',
    number: '05',
    roman: 'V',
    season: 'Season 3 — Tiga Bulan Penuh Masalah',
    title: 'Araa Semakin Bebas',
    subtitle: 'Luka dari Rafael belum sempat kering ketika nama baru mulai ramai dibicarakan di seluruh koridor sekolah.',
    timeline: 'Oktober 2026',
    location: 'Kantin & Grup Kelas XII IPA 1',
    readTime: '2 menit baca',
    artifactType: 'school-group-chat',
    paragraphs: [
      {
        id: 'a3-b5-p1',
        text: 'Memasuki Oktober 2026, Elzan berharap keputusannya memberi kesempatan kedua bisa memperbaiki semuanya. Kenyataannya justru berlawanan. Araa mulai sering terlihat bersama Kevin, siswa kelas XII IPS 2 yang percaya diri dan gemar bercanda—mulai dari duduk berdua di kantin hingga beberapa kali mengantar Araa sampai gerbang.',
      },
      {
        id: 'a3-b5-p2',
        text: 'Suatu pagi, ketika Elzan memergoki Araa tertawa akrab bersama Kevin, suasana langsung menegang. Kevin tertawa enteng berdalih mereka hanya teman, namun tatapan tajam Elzan membuatnya terdiam: “Gue enggak nanya lu.” Alih-alih menenangkan Elzan, Araa justru menarik lengannya sambil berkata kesal, “Udah, jangan mulai lagi.”',
      },
      {
        id: 'a3-b5-p3',
        text: 'Tak lama kemudian, kedekatan Araa dan Kevin mulai menjadi bahan bisik-bisik hingga masuk ke grup WhatsApp kelas XII IPA 1. Elzan membaca percakapan itu dari layar ponselnya, namun ia memilih diam tanpa membalas sepatah kata pun. Ia tidak ingin lukanya menjadi tontonan satu sekolah.',
      },
    ],
    marginNotes: [
      {
        id: 'a3-mn-5',
        label: 'Season 3 · Gosip Sekolah',
        title: 'Diamnya Elzan',
        body: 'Dimas berusaha memotong obrolan di grup kelas karena tahu betul sahabatnya sedang membaca setiap baris pesan itu.',
      },
    ],
  },
  {
    id: 'aku-bab-6',
    number: '06',
    roman: 'VI',
    season: 'Season 3 — Tiga Bulan Penuh Masalah',
    title: 'Pertengkaran di Parkiran',
    subtitle: 'Saat kamu membela hubunganmu, tapi justru dianggap sebagai penyebab masalah.',
    timeline: 'Akhir Oktober 2026',
    location: 'Parkiran SMA Arunika Bandung',
    readTime: '2 menit baca',
    paragraphs: [
      {
        id: 'a3-b6-p1',
        text: 'Suatu sore di parkiran sekolah, Elzan kembali mendapati Kevin mengantar Araa. Ia menghampiri mereka dan meminta Kevin menjaga jarak karena semua orang tahu Araa adalah pacarnya. Jawaban sinis Kevin—bahwa itu urusan Elzan dengan Araa—langsung memicu emosi. Dorongan di bahu berujung perkelahian singkat sebelum teman-teman sekitar berlari melerai.',
      },
      {
        id: 'a3-b6-p2',
        text: 'Yang paling memukul Elzan bukanlah dorongan Kevin, melainkan reaksi Araa detik berikutnya. “Kamu tuh kenapa sih?! Kamu selalu bikin masalah!” bentaknya di depan banyak orang. Elzan menatap gadis yang selama ini mati-matian ia pertahankan, lalu berkata pelan, “Gue capek, Ra.”',
        isDialogue: true,
        quotable: true,
      },
      {
        id: 'a3-b6-p3',
        text: 'Malam harinya, skenario yang sama terulang kembali: Araa menelepon, menangis, dan meminta maaf. Dan untuk kesekian kalinya, Elzan masih berusaha percaya serta memaafkannya—tanpa tahu bahwa batas kesabarannya sedang menghitung mundur.',
      },
    ],
    marginNotes: [
      {
        id: 'a3-mn-6',
        label: 'Catatan Tepi 06',
        title: 'Lingkaran yang melelahkan',
        body: 'Permintaan maaf yang terus diulang tanpa perubahan perlahan menggerus sisa rasa percaya yang ada.',
      },
    ],
  },
  {
    id: 'aku-bab-7',
    number: '07',
    roman: 'VII',
    season: 'Season 4 — Pengkhianatan Kedua',
    title: 'Tertangkap di Dago',
    subtitle: 'Malam Sabtu ketika semua alasan habis dan Elzan sadar ia berjuang sendirian.',
    timeline: 'November 2026 · 20.17 – 21.05 WIB',
    location: 'Restoran Kawasan Dago, Bandung',
    readTime: '3 menit baca',
    figure: {
      src: '/src/assets/images/aku_dago_rain_night_1797627420482.jpg',
      alt: 'Meja kayu sudut di sebuah restoran kawasan Dago Bandung pada malam hari dengan jendela kaca berembun menghadap cahaya kota',
      caption: 'Malam di kawasan Dago—tempat batas kesabaran Elzan akhirnya benar-benar runtuh.',
      aspect: '4:3',
      figureNumber: 'Fig. 03',
    },
    artifactType: 'dago-alert',
    paragraphs: [
      {
        id: 'a3-b7-p1',
        text: 'Sabtu malam di bulan November 2026, ketika Elzan sedang bersantai di rumah, pesan dari Dimas masuk pukul 20.17 membawa kabar yang membuat dadanya langsung dingin: Araa terlihat di sebuah restoran di kawasan Dago bersama Kevin, lengkap dengan sebuah foto bukti. Dua kali Elzan menelepon Araa, tak satu pun diangkat. Ia segera menyambar jaket dan melaju menembus malam menuju Dago.',
      },
      {
        id: 'a3-b7-p2',
        text: 'Pukul 21.05, Elzan melangkah masuk ke restoran itu. Di meja sudut ruangan, ia melihat pemandangan yang menghancurkan sisa harapannya: lengan Kevin merangkul bahu Araa, sementara tangan Araa menggenggam tangan Kevin. Ketika Elzan memanggil namanya, Araa langsung menoleh kaget. Ucapan meremehkan Kevin—“Gue sama Ara cuma nyaman, enggak usah lebay”—membuat kendali Elzan lepas hingga terjadi keributan sebelum orang sekitar memisahkan mereka.',
      },
      {
        id: 'a3-b7-p3',
        text: 'Teriakan tangis Araa membuat Elzan berhenti. Napasnya memburu, namun matanya justru terasa kosong saat menatap gadis di hadapannya. “Gue udah maafin lu waktu sama Rafael. Gue juga udah maafin lu waktu sama Kevin mulai dekat,” ucapnya serak. “Lu tahu apa yang paling sakit?”',
      },
      {
        id: 'a3-b7-p4',
        text: '“Gue nolak semua cewek yang deketin gue. Gue pertahanin lu. Tapi ternyata gue sendirian.”',
        isDialogue: true,
        isPullQuote: true,
        quotable: true,
      },
      {
        id: 'a3-b7-p5',
        text: 'Elzan berbalik pergi menembus udara dingin Dago. Kali ini, tidak ada lagi keinginan untuk menoleh atau mengejar.',
      },
    ],
    marginNotes: [
      {
        id: 'a3-mn-7',
        label: 'Season 4 · Titik Akhir',
        title: 'Malam 21.05 di Dago',
        body: 'Pengkhianatan kedua bukan lagi sekadar kesalahan, melainkan pilihan yang membuat Elzan berhenti memperjuangkan hubungan yang pincang.',
      },
    ],
  },
  {
    id: 'aku-bab-8',
    number: '08',
    roman: 'VIII',
    season: 'Season 5 — Cowok yang Mulai Menyerah',
    title: 'Banyak yang Mendekati Elzan',
    subtitle: 'Ketika Elzan mulai memilih ketenangan dirinya sendiri, perhatian orang lain datang tanpa pernah ia minta.',
    timeline: 'Desember 2026',
    location: 'Kantin SMA Arunika Bandung',
    readTime: '2 menit baca',
    paragraphs: [
      {
        id: 'a3-b8-p1',
        text: 'Desember 2026 membawa versi Elzan yang berbeda. Ia tidak berubah menjadi cowok yang gemar mempermainkan perasaan orang lain; ia hanya akhirnya belajar mengutamakan ketenangannya sendiri. Di sekolah, pesonanya tak pernah pudar—bahkan beberapa siswi seperti Nadine dan adik kelas mulai lebih berani mendekatinya.',
      },
      {
        id: 'a3-b8-p2',
        text: 'Suatu siang di kantin, Nadine menghampiri meja Elzan. Dimas yang peka segera pamit ke toilet sambil menahan senyum jahil. Setelah tertawa kecil, Nadine menatap Elzan jujur: “Zan, aku sebenarnya sudah lama suka sama kamu. Enggak usah dijawab sekarang. Aku cuma mau kamu tahu.” Elzan tersenyum tulus dan berterima kasih, meski ia tahu hatinya belum selesai beres dengan masa lalunya sendiri.',
      },
      {
        id: 'a3-b8-p3',
        text: 'Di meja seberang, Araa duduk bersama Celine sambil memperhatikan setiap tawa di meja Elzan. Ketika Celine bertanya apakah ia cemburu, Araa cepat-cepat menyangkal—tetapi sepanjang jam istirahat, matanya nyaris tak pernah benar-benar lepas dari sosok Elzan.',
      },
    ],
    marginNotes: [
      {
        id: 'a3-mn-8',
        label: 'Season 5 · Babak Baru',
        title: 'Kejujuran Nadine',
        body: 'Nadine tidak memaksa Elzan menjawab—ia hanya hadir dengan ketenangan yang selama berbulan-bulan hilang dari hidup Elzan.',
      },
    ],
  },
  {
    id: 'aku-bab-9',
    number: '09',
    roman: 'IX',
    season: 'Season 5 — Cowok yang Mulai Menyerah',
    title: 'Tiga Tahun yang Tidak Mudah Dilupakan',
    subtitle: 'Melepaskan bukan berarti perasaan sudah hilang—melainkan sadar bahwa bertahan hanya akan melukai lebih dalam.',
    timeline: 'Pertengahan Desember 2026 · Malam',
    location: 'Kamar Elzan',
    readTime: '2 menit baca',
    paragraphs: [
      {
        id: 'a3-b9-p1',
        text: 'Malam itu, di keheningan kamarnya, Elzan membuka kembali galeri ponselnya. Terpampang deretan kenangan yang terlalu hidup untuk disebut masa lalu: foto canggung saat kelas X, senyum Araa di hari ulang tahunnya, potret mereka di jalanan Braga, hingga foto Araa mengenakan hoodie kebesaran miliknya. Elzan tersenyum tipis, lalu meletakkan ponselnya perlahan di atas meja.',
      },
      {
        id: 'a3-b9-p2',
        text: 'Tak lama telepon dari Dimas berdering. “Lu masih mikirin Ara? Mau balik?” tanya sahabatnya terus terang. Jawaban Elzan terdengar pelan namun paling jujur sepanjang tahun itu: “Gue masih sayang. Tapi gue enggak mau ngalamin hal yang sama lagi.” Dimas mengiyakan dan mengingatkannya untuk fokus pada dirinya sendiri dulu.',
      },
      {
        id: 'a3-b9-p3',
        text: 'Malam itu Elzan mengambil keputusan. Ia ingin mencoba melupakan Araa—bukan karena perasaannya sudah habis, melainkan karena ia sudah terlalu lelah.',
        isPullQuote: true,
        quotable: true,
      },
    ],
    marginNotes: [
      {
        id: 'a3-mn-9',
        label: 'Catatan Tepi 09',
        title: 'Galeri yang tersisa',
        body: 'Tiga tahun kenangan tidak bisa dihapus dalam semalam, tetapi seseorang selalu bisa memilih untuk berhenti menambah luka baru.',
      },
    ],
  },
  {
    id: 'aku-bab-10',
    number: '10',
    roman: 'X',
    season: 'Season 5 — Persimpangan Akhir',
    title: 'Senin Pagi — Pertemuan Kembali',
    subtitle: 'Satu kesempatan lagi diminta di tempat semuanya bermula—dan kali ini, kamu yang memegang kendali Elzan.',
    timeline: '19 Desember 2026 · 07.10 WIB',
    location: 'Parkiran SMA Arunika Bandung',
    readTime: '2 menit baca',
    figure: {
      src: '/src/assets/images/aku_parking_monday_1797627421255.jpg',
      alt: 'Area parkiran dan koridor SMA di Bandung pada Senin pagi yang cerah dengan bayangan pepohonan panjang di atas aspal',
      caption: 'Senin pagi pukul 07.10 di SMA Arunika—Araa berdiri di depan Elzan, Nadine melihat dari kejauhan, Dimas menunggu di koridor.',
      aspect: '16:9',
      figureNumber: 'Fig. 04',
    },
    paragraphs: [
      {
        id: 'a3-b10-p1',
        text: 'Senin pagi, 19 Desember 2026 pukul 07.10 WIB. Elzan baru saja memarkirkan motornya di SMA Arunika Bandung dan berjalan bersama Dimas yang sibuk membicarakan rencana liburan selepas ujian. Tiba-tiba suara yang masih sangat ia kenali memanggil dari arah belakang: “ELZAN!”',
      },
      {
        id: 'a3-b10-p2',
        text: 'Langkah Elzan berhenti. Araa berjalan mendekat dengan raut wajah gugup, meminta waktu sebentar untuk berbicara. Dimas melirik sahabatnya sejenak lalu memilih menepi menuju koridor agar memberi mereka ruang.',
      },
      {
        id: 'a3-b10-p3',
        text: 'Araa berdiri tepat di hadapan Elzan, menarik napas dalam-dalam sebelum bersuara lirih, “Aku tahu kamu masih marah. Aku cuma mau minta satu kesempatan lagi.” Dari kejauhan dekat gerbang sekolah, Nadine baru saja tiba dan melihat keduanya berdiri berhadapan. Araa menatap mata Elzan penuh harap: “Aku enggak mau kita berakhir seperti ini, Zan.”',
        isDialogue: true,
      },
    ],
    marginNotes: [
      {
        id: 'a3-mn-10',
        label: 'Menuju Bab 11',
        title: 'Hening di pukul 07.10',
        body: 'Semua mata dari kejauhan—Nadine di gerbang dan Dimas di koridor—menunggu satu kalimat pertama yang akhirnya keluar dari mulut Elzan.',
      },
    ],
  },
  {
    id: 'aku-bab-11',
    number: '11',
    roman: 'XI',
    season: 'Season 5 — Persimpangan Akhir',
    title: 'Jawaban di Pukul 07.19',
    subtitle: 'Gantungan kunci bintang, layar ponsel yang menyala, dan tiga orang yang berdiri di satu pagi yang canggung.',
    timeline: '19 Desember 2026 · 07.12 – 07.19 WIB',
    location: 'Parkiran & Koridor SMA Arunika Bandung',
    readTime: '3 menit baca',
    artifactType: 'araa-phone-star',
    paragraphs: [
      {
        id: 'a3-b11-p1',
        text: 'Suasana parkiran sekolah semakin ramai. Siswa-siswi mulai bergegas menuju gedung kelas, sementara deru motor dan obrolan anak kelas XII terdengar bersahutan dari berbagai sudut. Di tengah riuh itu, Araa masih berdiri tepat di hadapan Elzan dengan kedua tangan saling menggenggam dan mata berkaca-kaca. Angin pagi meniup lembut rambutnya saat ia sesekali menunduk, menunggu jawaban dari laki-laki yang selama tiga tahun terakhir menjadi bagian terbesar dalam hidupnya.',
      },
      {
        id: 'a3-b11-p2',
        text: '“Maaf, gue udah capek masalah hubungan kita.”',
        isDialogue: true,
        isPullQuote: true,
        quotable: true,
      },
      {
        id: 'a3-b11-p3',
        text: 'Kalimat itu keluar begitu saja—sederhana, tanpa bentakan, tanpa amarah yang meledak-ledak. Justru karena disampaikan setenang itu, setiap katanya terasa jauh lebih menyakitkan. Araa terdiam, mencoba menarik senyum kecil seolah berharap Elzan hanya sedang terbawa emosi. “Maksud kamu… apa, Zan? Kamu mau kita selesai begitu aja?” tanyanya lirih.',
      },
      {
        id: 'a3-b11-p4',
        text: 'Elzan tetap diam. Araa mengusap sudut matanya dengan suara yang mulai bergetar. “Aku tahu aku salah. Aku tahu aku udah nyakitin kamu berkali-kali. Tapi aku juga pernah jadi orang yang selalu kamu cari setiap pagi. Kamu masih ingat enggak waktu kelas X? Waktu kita pertama kali jalan berdua pulang sekolah, kamu yang nungguin aku sampai hujan berhenti. Aku masih ingat semuanya, Zan.” Ia tertawa kecil di sela air matanya, sementara dari kejauhan Nadine yang baru tiba hanya memperhatikan tanpa mendekat dan Dimas terus berjaga di dekat koridor.',
      },
      {
        id: 'a3-b11-p5',
        text: 'Dari dalam tasnya, Araa mengeluarkan sebuah gantungan kunci kecil berbentuk bintang—hadiah sederhana dari Elzan saat ulang tahun hubungan pertama mereka. “Ini masih aku simpan. Aku enggak pernah buang barang-barang dari kamu,” ucapnya pelan. Tepat pada detik itu, ponsel di tangan Araa bergetar. Layar menyala di pukul 07.16 WIB menampilkan pesan masuk dari Kevin: “Ra, lu di mana? Gue udah di kelas. Jangan lupa nanti kita ngobrol.” Araa buru-buru mematikan layarnya, tetapi perubahan di wajahnya tak sanggup menutupi kenyataan bahwa kesalahan masa lalu masih terus membayangi mereka.',
        quotable: true,
      },
      {
        id: 'a3-b11-p6',
        text: 'Araa menarik napas panjang, lalu menatap Elzan lagi. “Kalau aku benar-benar berubah, apa masih ada kemungkinan buat kita?” Belum sempat Elzan menjawab, bel sekolah berbunyi panjang. Siswa-siswa mulai berlari masuk kelas dan Dimas memberi isyarat dari kejauhan. Kali ini Araa tidak menangis—ia hanya berdiri diam menunggu, seolah kalimat berikutnya akan menentukan apakah tiga tahun mereka resmi menjadi kenangan.',
      },
      {
        id: 'a3-b11-p7',
        text: 'Namun sebelum Elzan sempat membuka suara, panggilan lembut seorang perempuan terdengar dari belakang: “Elzan?” Araa perlahan menoleh. Nadine berjalan mendekat sambil memeluk dua buku di tangannya, berhenti beberapa langkah dari mereka. “Maaf, ganggu. Bu Rina nyariin kamu di kelas,” katanya sopan sebelum melirik Araa singkat, “Oh, hai, Araa.” Araa hanya membalas dengan anggukan kecil. Suasana mendadak canggung—tiga orang berdiri di satu tempat dengan cerita dan perasaan yang sama sekali berbeda.',
      },
      {
        id: 'a3-b11-p8',
        text: 'Araa kembali mengarahkan tatapannya kepada Elzan. “Jadi… aku harus anggap ini jawaban terakhir kamu?” Pukul 07.19 WIB. Araa masih menunggu. Dan pagi itu, untuk pertama kalinya setelah sekian lama, ia mungkin harus menerima kenyataan bahwa orang yang selama ini selalu memaafkannya bisa saja benar-benar pergi.',
        quotable: true,
      },
    ],
    marginNotes: [
      {
        id: 'a3-mn-11-1',
        label: 'Pukul 07.16 WIB',
        title: 'Bayangan yang belum pergi',
        body: 'Di saat Araa baru saja menunjukkan gantungan kunci bintang dari masa lalu, notifikasi dari Kevin datang di waktu yang paling salah.',
      },
      {
        id: 'a3-mn-11-2',
        label: 'Status Bab 11',
        title: 'Gantung · Bersambung',
        body: 'Cerita utama berhenti menggantung di pukul 07.19 WIB—atau kamu bisa langsung mencoba merangkai jawaban Elzan di panel interaksi bawah.',
      },
    ],
  },
];
