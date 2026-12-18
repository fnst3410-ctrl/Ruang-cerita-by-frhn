import type { ChapterData } from './storyData';

export interface StoryCharacter {
  name: string;
  role: string;
  description: string;
}

export const STORY_TWO_META = {
  title: 'Luka dari Rumah',
  subtitle:
    'Bayang-Bayang Masa Lalu — Ketika orang yang sudah bertobat tetap dianggap bersalah, sementara pelaku sebenarnya hidup di dalam rumah sendiri.',
  author: 'Izza Akmal',
  perspective: 'Cerita nyata dan direkayasa',
  category: 'Cerita 02 · Cerita nyata dan direkayasa',
  totalReadTime: '18 menit baca',
  yearSpan: '10 Bab · Bersambung ke Bab 11',
  heroImage: '/src/assets/images/luka_hero_livingroom_1797623781274.jpg',
  heroCaption:
    'Fig. 01 — Ruang keluarga yang temaram pukul 20.15, tempat amplop kosong mulai memanggil kembali masa lalu yang sudah Elzan kubur.',
};

export const STORY_TWO_BIO = {
  kicker: 'Bio Penulis · Cerita nyata dan direkayasa',
  name: 'Izza Akmal',
  role: 'Pemilik kisah & penulis catatan asal · Ruang Cerita By FRHN',
  statement:
    'Luka dari Rumah lahir dari kisah pribadi Izza Akmal yang ditulis ulang sebagai cerita nyata dan direkayasa—mengangkat pergulatan tentang kepercayaan, masa lalu yang terus membayangi, dan arti pulang bagi seorang anak di rumahnya sendiri.',
  note:
    'Sebagian nama, waktu, dan percakapan telah direkayasa demi menjaga ruang privasi serta membangun alur penceritaan tanpa mengurangi kejujuran rasa di dalamnya.',
};

export const STORY_TWO_CAST: StoryCharacter[] = [
  {
    name: 'Vicky',
    role: 'Anak Pertama',
    description:
      'Abang sulung yang terlihat paling dewasa dan paling dipercaya orang tua, namun menyimpan rahasia gelap di balik kamarnya.',
  },
  {
    name: 'Elzan',
    role: 'Anak Kedua · Tokoh Utama',
    description:
      'Memiliki masa lalu pernah mencuri, tetapi telah sungguh-sungguh bertobat dan ingin menata ulang hidupnya dari awal.',
  },
  {
    name: 'Aca',
    role: 'Anak Terakhir',
    description:
      'Adik bungsu yang masih bersekolah, paling dekat dengan Elzan, dan diam-diam menjadi orang pertama yang menemukan bukti kebenaran.',
  },
  {
    name: 'Ayah & Ibu',
    role: 'Orang Tua',
    description:
      'Terlanjur kehilangan kepercayaan kepada anak keduanya hingga tak menyadari pengkhianatan yang terjadi tepat di depan mata.',
  },
];

export const VICKY_DOUBLE_FACE = {
  publicScene: {
    label: 'Pagi di Ruang Keluarga',
    time: '07.40 WIB',
    lines: [
      {
        speaker: 'Vicky',
        text: '“Sudah, Bu. Jangan-jangan ada yang ambil. Kayaknya kita sudah tahu siapa yang harus ditanya… ya karena Elzan punya riwayat.”',
      },
      {
        speaker: 'Suasana Rumah',
        text: 'Dengan wajah tenang seorang anak pertama yang paling dipercaya, Vicky mengarahkan seluruh kecurigaan kepada Elzan tanpa sekali pun ragu.',
      },
    ],
  },
  secretScene: {
    label: 'Malam di Kamar Vicky',
    time: '23.12 WIB · Pesan Keluar',
    recipient: 'Kontak tersimpan: Rendi',
    message: '“Barangnya sudah aman. Jangan sampai ada yang tahu.”',
    note: 'Terkirim di malam yang sama ketika Elzan mengunci pintu kamar sambil menahan amarah dan kecewa.',
  },
};

export const ACA_MIDNIGHT_CHAT = {
  contact: 'Aca',
  dateLabel: 'Tiga bulan setelah Elzan merantau · 23.41 WIB',
  messages: [
    { id: 'm1', sender: 'Aca', time: '23.41', text: 'Kak Zan, masih bangun?' },
    { id: 'm2', sender: 'Elzan', time: '23.42', text: 'Masih, Ca. Kenapa malam-malam?' },
    {
      id: 'm3',
      sender: 'Aca',
      time: '23.42',
      text: 'Aku mau cerita sesuatu. Tapi Kakak jangan bilang siapa-siapa dulu ya.',
    },
    { id: 'm4', sender: 'Elzan', time: '23.43', text: 'Cerita apa, Ca?' },
    {
      id: 'm5',
      sender: 'Aca',
      time: '23.44',
      text: 'Aku tadi nemu kotak emas Ibu di kamar Bang Vicky.',
    },
  ],
  photoNote:
    'Terlampir 1 foto buram yang diambil tergesa-gesa oleh Aca: kotak beludru kecil milik Ibu di dalam kantong plastik hitam yang terselip di belakang lemari kamar Vicky.',
};

export const EVIDENCE_FOLDER_DATA = {
  pawnReceipt: {
    heading: 'Nota Transaksi Pegadaian',
    code: 'No. Bukti · PGD-0419',
    items: [
      { label: 'Nama nasabah', value: 'Vicky (Anak Pertama)' },
      { label: 'Barang jaminan', value: '1 gelang emas & 1 cincin emas' },
      { label: 'Waktu transaksi', value: 'Sore hari, tepat pada tanggal emas Ibu dinyatakan hilang' },
      { label: 'Status', value: 'Sudah dicairkan secara tunai dan transfer' },
    ],
  },
  transferLog: {
    heading: 'Riwayat Transfer & Temuan Tambahan',
    summary:
      'Sebagian besar dana hasil penjualan emas dikirim ke rekening Rendi—teman dekat Vicky yang terjerat utang besar—sementara sisanya dipakai Vicky untuk kebutuhan pribadi. Di amplop yang sama terdapat bukti penjualan satu kalung emas lain yang bahkan belum sempat disadari hilang oleh keluarga.',
    entries: [
      { label: 'Penerima utama', value: 'Rendi (rekan dekat Vicky)' },
      { label: 'Temuan lama', value: 'Penjualan 1 kalung emas beberapa bulan sebelum gelang dan cincin hilang' },
      { label: 'Temuan Aca', value: 'Vicky sudah melakukan ini jauh lebih lama dari perkiraan siapa pun.' },
    ],
  },
  oldMessage: {
    heading: 'Tangkapan Layar Pesan Lama Vicky kepada Rendi',
    sentNote: 'Tersimpan di arsip percakapan lama',
    quote:
      '“Kalau mereka tanya, bilang aja Elzan yang ambil. Mereka pasti percaya karena dia pernah begitu.”',
    aftermath:
      'Satu kalimat yang seketika membuat Ibu menutup mulutnya tak percaya dan amarah Ayah meledak di ruang keluarga.',
  },
};

export const STORY_TWO_CHAPTERS: ChapterData[] = [
  {
    id: 'luka-bab-1',
    number: '01',
    roman: 'I',
    title: 'Dosa yang Tak Pernah Selesai',
    subtitle: 'Ketika masa lalu yang sudah dikubur tetap hidup di ingatan orang-orang serumah.',
    timeline: 'Senin, 20.15 WIB',
    location: 'Ruang Keluarga',
    readTime: '2 menit baca',
    paragraphs: [
      {
        id: 'l2-b1-p1',
        text: 'Rumah itu sebenarnya tidak pernah kekurangan apa pun. Ayah bekerja dari pagi hingga petang, Ibu mengurus seisi rumah dengan telaten, dan di rumah itu tumbuh tiga bersaudara: Vicky sebagai anak pertama yang paling diandalkan, Elzan sebagai anak kedua, serta Aca si anak terakhir yang masih bersekolah. Namun di antara semua kehangatan itu, ada satu bayangan yang tak pernah benar-benar pergi dari ruang tamu: masa lalu Elzan.',
      },
      {
        id: 'l2-b1-p2',
        text: 'Dulu, Elzan memang pernah salah melangkah. Ia pernah mengambil uang keluarga tanpa izin, bahkan sempat mengambil barang berharga. Semua kesalahan itu sudah ia akui. Ia pernah dimarahi habis-habisan, pernah menerima kata-kata yang perih, hingga akhirnya berjanji di depan Ayah dan Ibu untuk tidak pernah mengulanginya lagi. Sejak hari itu Elzan sungguh-sungguh berubah—tetapi rumah ini rupanya tidak pernah benar-benar melupakan.',
      },
      {
        id: 'l2-b1-p3',
        text: 'Malam Senin pukul delapan lewat lima belas, ketenangan ruang keluarga pecah oleh suara Ibu yang sibuk membongkar lipatan pakaian di lemari. “Eh, uang Ibu yang di amplop mana? Tadi masih ada,” katanya cemas. Ayah mencoba menenangkan dengan menyuruh Ibu mencari lagi barangkali terselip, tetapi suara Ibu meninggi panik: “Enggak ada, Yah. Ini uang dua juta.”',
      },
      {
        id: 'l2-b1-p4',
        text: 'Vicky, yang sedari tadi duduk santai memainkan ponsel di sofa, mengangkat pandangan lalu menunjuk lurus ke arah Elzan. “Coba tanya dia,” ucapnya datar. Dada Elzan langsung mengencang. Saat Elzan bertanya kenapa lagi-lagi harus dirinya, Vicky menjawab ringan seolah itu fakta yang tak perlu diperdebatkan: “Ya siapa lagi? Dulu juga pernah begitu. Orang kalau udah pernah maling, susah dipercaya.”',
        isDialogue: true,
      },
      {
        id: 'l2-b1-p5',
        text: 'Elzan terdiam, tenggorokannya terasa sempit. Ayah yang ikut terpancing berkata dingin agar Elzan membuktikan saja jika memang tidak mengambil. “Bagaimana aku mau buktiin sesuatu yang enggak aku lakukan?” suara Elzan bergetar. Lalu Ibu menatap anak keduanya dengan mata yang dipenuhi kekecewaan yang dingin.',
      },
      {
        id: 'l2-b1-p6',
        text: '“Kalau memang kamu ambil, bilang aja, Zan. Ibu enggak akan marah kalau kamu jujur.”',
        isDialogue: true,
        isPullQuote: true,
        quotable: true,
      },
      {
        id: 'l2-b1-p7',
        text: 'Kalimat itu terasa jauh lebih menyakitkan daripada dimarahi. Elzan berbalik dan masuk ke kamar tanpa menjawab sepatah kata pun. Malam itu ia menangis sendirian dalam gelap. Bukan karena uang dua juta. Tapi karena ternyata, di rumah sendiri, ia masih dianggap sebagai pencuri.',
        quotable: true,
      },
    ],
    marginNotes: [
      {
        id: 'l2-mn-1',
        label: 'Catatan Tepi 01',
        title: 'Anak kedua di rumah sendiri',
        body: 'Kalimat yang diucapkan dengan nada tenang namun sudah memvonis bersalah sering kali lebih melukai daripada bentakan.',
      },
    ],
  },
  {
    id: 'l2-bab-2',
    number: '02',
    roman: 'II',
    title: 'Emas yang Hilang',
    subtitle: 'Tuduhan kedua datang di pagi yang riuh, sementara rahasia bergerak diam-diam saat malam tiba.',
    timeline: 'Tiga Minggu Kemudian',
    location: 'Kamar Ibu & Ruang Tengah',
    readTime: '2 menit baca',
    figure: {
      src: '/src/assets/images/luka_jewelry_box_1797623781251.jpg',
      alt: 'Kotak perhiasan beludru merah marun yang terbuka dan kosong di atas meja rias kayu dekat tirai renda',
      caption: 'Kotak perhiasan yang terbuka kosong—menyisakan kecurigaan yang selalu jatuh ke pundak Elzan.',
      aspect: '4:3',
      figureNumber: 'Fig. 02',
    },
    artifactType: 'vicky-two-faces',
    paragraphs: [
      {
        id: 'l2-b2-p1',
        text: 'Tiga minggu kemudian, masalah yang jauh lebih besar meledak sebelum matahari sempat meninggi. Pagi itu teriakan Ibu memanggil semua penghuni rumah untuk keluar dari kamar. Ayah, Vicky, Elzan, dan Aca berkumpul di ruang tengah. Suara Ibu bergetar menahan panik: satu gelang emas dan sebuah cincin miliknya lenyap dari kotak perhiasan padahal kemarin sore masih ada di tempatnya.',
      },
      {
        id: 'l2-b2-p2',
        text: 'Belum selesai Ibu berbicara, Vicky sudah lebih dulu menoleh ke arah adiknya. “Kayaknya kita sudah tahu siapa yang harus ditanya,” ujarnya. Kesabaran Elzan yang selama ini ditahan perlahan retak. “Bang, serius? Lagi-lagi aku? Aku sudah bertobat!” seru Elzan, namun jawaban Vicky tetap sama: riwayat masa lalu Elzan.',
      },
      {
        id: 'l2-b2-p3',
        text: 'Ayah menegur Elzan keras agar tidak membentak abang pertamanya sendiri. Di titik itu dada Elzan terasa hendak meledak. “Terus aku harus bagaimana? Setiap ada barang hilang, aku yang dituduh! Kalian enggak pernah merasakan jadi orang yang selalu dicurigai di rumah sendiri.”',
        quotable: true,
      },
      {
        id: 'l2-b2-p4',
        text: 'Di sudut ruangan, suara kecil Aca memecah ketegangan, “Kak, Bang, jangan berantem…” Tatapan ketakutan adik bungsunya membuat Elzan menghentikan perdebatan dan memilih kembali masuk ke kamar. Tidak seorang pun di rumah itu tahu bahwa pada malam yang sama, di balik pintu kamarnya yang tertutup rapat, Vicky mengetik sebuah pesan singkat kepada seseorang: “Barangnya sudah aman. Jangan sampai ada yang tahu.”',
      },
    ],
    marginNotes: [
      {
        id: 'l2-mn-2',
        label: 'Arsip Interaktif',
        title: 'Dua wajah di satu atap',
        body: 'Gunakan tab di bawah cerita untuk melihat kontras antara ucapan Vicky di ruang keluarga dan pesan rahasia yang ia kirim malam harinya.',
      },
    ],
  },
  {
    id: 'l2-bab-3',
    number: '03',
    roman: 'III',
    title: 'Keputusan Merantau',
    subtitle: 'Pergi bukan untuk melarikan diri, melainkan untuk bernapas tanpa harus membela diri setiap hari.',
    timeline: 'Dua Hari Setelahnya',
    location: 'Teras Rumah',
    readTime: '2 menit baca',
    paragraphs: [
      {
        id: 'l2-b3-p1',
        text: 'Dua hari setelah keributan soal emas itu, Elzan mengambil keputusan terbesar dalam hidupnya: berangkat ke Jakarta. Bukan karena ia ingin kabur dari masalah, melainkan karena ia butuh ruang untuk membangun hidup baru dan membuktikan bahwa dirinya bukan lagi orang yang sama seperti dahulu.',
      },
      {
        id: 'l2-b3-p2',
        text: 'Malam sebelum keberangkatan, Elzan menemui Ibu dan menyampaikan niatnya bekerja serta hidup mandiri. “Aku capek setiap hari dicurigai, Bu,” katanya pelan. Alih-alih menahan, Ibu justru melontarkan pertanyaan yang kembali menusuk: “Kalau kamu memang enggak salah, kenapa harus pergi?” Ayah hanya membisu, sementara Vicky menimpali dingin bahwa kepergian Elzan justru bagus supaya tidak lagi membuat masalah di rumah.',
      },
      {
        id: 'l2-b3-p3',
        text: 'Elzan menatap mata abang pertamanya cukup lama sebelum menjawab tenang, “Suatu hari nanti, Bang, aku bakal pulang. Dan aku harap waktu itu kalian sudah tahu siapa sebenarnya aku.”',
        isDialogue: true,
        quotable: true,
      },
      {
        id: 'l2-b3-p4',
        text: 'Keesokan paginya, Aca menangis memeluk Elzan di depan pintu sambil meminta agar kakaknya tidak pergi terlalu lama. Elzan memeluk adik bungsunya erat dan berjanji akan selalu pulang. Ibu berbalik masuk ke dalam rumah, Ayah berdiri kaku di teras, dan Vicky bahkan tidak mengantar Elzan sampai kendaraan. Elzan melangkah pergi membawa satu koper, sedikit uang di saku, dan hati yang penuh luka.',
      },
    ],
    marginNotes: [
      {
        id: 'l2-mn-3',
        label: 'Catatan Tepi 03',
        title: 'Pelukan Aca',
        body: 'Di antara dinginnya perpisahan pagi itu, tangisan Aca adalah satu-satunya alasan yang membuat rumah tetap terasa punya tempat untuk pulang.',
      },
    ],
  },
  {
    id: 'l2-bab-4',
    number: '04',
    roman: 'IV',
    title: 'Hidup Baru di Jakarta',
    subtitle: 'Menata ulang martabat dari sebuah kamar kontrakan kecil, jauh dari tatapan penuh curiga.',
    timeline: 'Bulan Pertama Merantau',
    location: 'Kamar Kontrakan, Jakarta',
    readTime: '2 menit baca',
    figure: {
      src: '/src/assets/images/luka_jakarta_room_1797623782555.jpg',
      alt: 'Kamar kontrakan sederhana di Jakarta saat senja dengan koper usang di samping ranjang dan jendela menghadap lampu kota',
      caption: 'Kamar kontrakan kecil di Jakarta—sempit, sunyi, tetapi untuk pertama kalinya Elzan bisa tidur tanpa dituduh.',
      aspect: '4:3',
      figureNumber: 'Fig. 03',
    },
    paragraphs: [
      {
        id: 'l2-b4-p1',
        text: 'Jakarta tidak pernah ramah kepada pendatang baru. Elzan menyewa sebuah kamar kontrakan kecil dan bekerja sebagai pegawai di sebuah toko perlengkapan otomotif. Gajinya tidak seberapa, cukup untuk makan sederhana dan membayar sewa bulanan. Meski begitu, ia mulai belajar mengatur uang dengan disiplin—sesuatu yang dulu gagal ia jaga.',
      },
      {
        id: 'l2-b4-p2',
        text: 'Setiap bulan, Elzan tetap menyisihkan sebagian penghasilannya untuk dikirimkan kepada Ibu. Awalnya, balasan yang masuk ke ponselnya selalu singkat dan dingin: “Sudah diterima.” Tidak ada ucapan terima kasih. Tidak ada pertanyaan apakah ia makan teratur atau sedang sakit. Namun Elzan tetap mengirimkannya setiap tanggal gajian, diam-diam berharap waktu pelan-pelan melunakkan hati mereka.',
      },
      {
        id: 'l2-b4-p3',
        text: 'Sementara Elzan berjuang di perantauan, suasana di rumah justru perlahan berubah. Vicky semakin sering keluar hingga larut malam dan beberapa kali meminta uang kepada orang tua dengan alasan yang tidak jelas. Suatu malam yang sepi, Aca yang melintas di depan kamar Vicky tak sengaja mendengar potongan percakapan telepon abang sulungnya: “Tenang aja, enggak bakal ketahuan. Dari dulu juga aman.” Awalnya Aca tidak mengerti maksud kalimat itu—tetapi kecurigaan kecil mulai tumbuh di benaknya.',
      },
    ],
    marginNotes: [
      {
        id: 'l2-mn-4',
        label: 'Catatan Tepi 04',
        title: '“Sudah diterima.”',
        body: 'Dua kata paling singkat dari seorang ibu, namun cukup membuat Elzan tetap berusaha menunjukkan bahwa ia benar-benar berubah.',
      },
    ],
  },
  {
    id: 'l2-bab-5',
    number: '05',
    roman: 'V',
    title: 'Emas Kedua Hilang',
    subtitle: 'Jarak ratusan kilometer ternyata tidak cukup jauh untuk menghentikan tuduhan yang sama.',
    timeline: 'Dua Bulan Merantau',
    location: 'Jakarta & Telepon Tengah Malam',
    readTime: '2 menit baca',
    paragraphs: [
      {
        id: 'l2-b5-p1',
        text: 'Dua bulan sejak keberangkatan Elzan, peristiwa yang sama terulang lagi di rumah. Kali ini sebuah kalung emas milik Ibu lenyap tanpa jejak. Ibu benar-benar panik karena kehilangan terjadi untuk kedua kalinya, sementara Ayah bertanya siapa saja yang keluar masuk kamar. Di tengah kepanikan itu, Vicky kembali melempar umpan lama dengan dingin: “Ya, mungkin dulu Elzan belum sempat mengambil semuanya sebelum berangkat.”',
      },
      {
        id: 'l2-b5-p2',
        text: 'Malam harinya, ponsel Elzan berdering di kamar kontrakan. Nama Ibu muncul di layar. Setelah menanyakan apakah Elzan masih ingat gelang dan cincinnya, Ibu mengabarkan bahwa kalungnya kini ikut hilang. Lalu datang pertanyaan yang membuat napas Elzan terhenti sejenak: “Ibu cuma mau tanya, Zan… kamu pernah mengambilnya sebelum berangkat?”',
        isDialogue: true,
      },
      {
        id: 'l2-b5-p3',
        text: 'Elzan terdiam cukup lama menatap dinding kontrakan yang catnya mulai mengelupas. “Bu, aku di Jakarta. Aku bahkan enggak tahu Ibu punya kalung yang mana,” jawabnya lirih namun tegas. Ibu berkilah hanya sekadar bertanya. Elzan kembali menegaskan bahwa ia tidak mengambil apa pun, sebelum sambungan telepon akhirnya terputus.',
      },
      {
        id: 'l2-b5-p4',
        text: 'Malam itu Elzan duduk terpaku di pinggir kasur. Untuk pertama kalinya sejak merantau, terlintas satu pikiran yang pahit: barangkali tidak ada gunanya lagi berusaha mendapatkan kepercayaan orang-orang yang sudah terlanjur memilih untuk tidak mempercayainya.',
        isPullQuote: true,
        quotable: true,
      },
    ],
    marginNotes: [
      {
        id: 'l2-mn-5',
        label: 'Catatan Tepi 05',
        title: 'Alibi yang tidak cukup',
        body: 'Bahkan ketika Elzan berada di kota lain, bayang-bayang masa lalu masih dipakai Vicky sebagai tameng paling murah.',
      },
    ],
  },
  {
    id: 'l2-bab-6',
    number: '06',
    roman: 'VI',
    title: 'Petunjuk Pertama',
    subtitle: 'Satu kantong hitam di balik lemari kecil mulai membuka tabir yang selama ini terkunci.',
    timeline: 'Tiga Bulan Berlalu · 23.41 WIB',
    location: 'Kamar Vicky',
    readTime: '2 menit baca',
    artifactType: 'elzan-whatsapp',
    paragraphs: [
      {
        id: 'l2-b6-p1',
        text: 'Tiga bulan berlalu dalam kesunyian hingga suatu sore Ibu meminta Aca membantu mengambil beberapa pakaian kotor di kamar Vicky. Saat merapikan sudut ruangan dan menggeser lemari kecil di dekat dinding, tangan Aca menyentuh sebuah kantong plastik hitam yang tersembunyi rapi. Awalnya ia mengira itu hanya barang tak terpakai, namun begitu dibuka, napas Aca tertahan.',
      },
      {
        id: 'l2-b6-p2',
        text: 'Di dalamnya tergeletak sebuah kotak perhiasan kecil yang sangat dikenalnya—kotak yang selama ini dipakai Ibu menyimpan emas. Teringat kalimat telepon Vicky yang pernah ia dengar, Aca segera mengambil ponselnya dengan tangan sedikit gemetar dan memotret benda itu. Belum sempat ia memeriksa lebih jauh, pintu kamar terbuka mendadak. Vicky berdiri di ambang pintu dengan raut wajah yang langsung berubah tegang.',
      },
      {
        id: 'l2-b6-p3',
        text: '“Ngapain kamu di situ, Ca? Barang lama, jangan diacak-acak,” hardik Vicky sambil merebut kantong hitam itu dengan cepat ketika Aca menanyakan apakah itu kotak emas Ibu. Sikap panik abang pertamanya justru membuat Aca yakin bahwa selama ini Kak Elzan tidak bersalah.',
      },
      {
        id: 'l2-b6-p4',
        text: 'Malam harinya, menjelang tengah malam, ponsel Elzan menyala di atas meja kontrakan. Pesan masuk dari Aca yang jarang sekali menghubunginya selarut itu. Elzan membaca kalimat terakhir adiknya berulang-ulang hingga jantungnya berdebar kencang. Untuk pertama kalinya, kepingan teka-teki mulai menyatu—meski ia berpesan agar Aca tetap berhati-hati dan tidak langsung menuduh sebelum ada bukti kuat.',
      },
    ],
    marginNotes: [
      {
        id: 'l2-mn-6',
        label: 'Catatan Tepi 06',
        title: 'Keberanian adik bungsu',
        body: 'Di antara semua orang di rumah, Aca yang paling muda justru menjadi orang pertama yang melihat sendiri kepanikan Vicky.',
      },
    ],
  },
  {
    id: 'l2-bab-7',
    number: '07',
    roman: 'VII',
    title: 'Plot Twist: Bukan Sekadar Emas',
    subtitle: 'Kebenaran yang ditemukan jauh lebih kejam daripada sekadar pencurian di dalam rumah.',
    timeline: 'Beberapa Hari Kemudian',
    location: 'Meja Kerja Vicky & Jakarta',
    readTime: '2 menit baca',
    paragraphs: [
      {
        id: 'l2-b7-p1',
        text: 'Rasa sayang kepada Kak Elzan membuat Aca tidak tinggal diam. Beberapa hari kemudian, saat rumah sedang sepi dan Vicky pergi keluar, Aca memberanikan diri memeriksa laci meja di kamar abang pertamanya. Di balik tumpukan buku lama, ia menemukan selembar nota pegadaian. Tanggal transaksinya cocok persis dengan hari ketika gelang emas Ibu hilang—dan nama yang tertulis di atas nota itu adalah nama Vicky sendiri.',
      },
      {
        id: 'l2-b7-p2',
        text: 'Tangan Aca gemetar, namun kejutan sebenarnya baru dimulai. Di dalam laci yang sama terselip beberapa bukti transfer keluar. Uang hasil menggadaikan emas keluarga ternyata tidak seluruhnya dipakai Vicky untuk dirinya sendiri; sebagian besar dikirim kepada seseorang bernama Rendi. Setelah Aca menunjukkan temuan itu kepada Ayah dan mereka menelusuri nomor tersebut dari ponsel Vicky yang sempat tertinggal, terbongkarlah seluruh ceritanya: Rendi adalah teman dekat Vicky yang terlilit utang besar.',
      },
      {
        id: 'l2-b7-p3',
        text: 'Vicky mencuri emas keluarganya sendiri demi menutup utang temannya sekaligus memenuhi kebutuhannya pribadi. Dan bagian yang paling kejam dari semuanya: ia dengan sadar mengarahkan seluruh kecurigaan kepada Elzan karena tahu persis Ayah dan Ibu masih menyimpan ingatan tentang kesalahan Elzan di masa lalu.',
        quotable: true,
      },
      {
        id: 'l2-b7-p4',
        text: 'Ketika foto nota pegadaian itu akhirnya mendarat di layar ponsel Elzan dari Aca, dadanya terasa kosong sekaligus perih. Elzan hanya sanggup membalas satu kalimat pendek: “Jadi selama ini aku yang menanggung semuanya, Ca?” Beberapa detik kemudian muncul balasan dari adiknya yang membuat mata Elzan memanas: “Kak, aku udah tunjukin semuanya ke Ayah. Kakak enggak salah.”',
      },
    ],
    marginNotes: [
      {
        id: 'l2-mn-7',
        label: 'Catatan Tepi 07',
        title: 'Kebenaran yang terbongkar',
        body: 'Nota pegadaian dan bukti transfer ke Rendi membuktikan bahwa semua tuduhan kepada Elzan bukan sekadar salah paham, melainkan rekayasa.',
      },
    ],
  },
  {
    id: 'l2-bab-8',
    number: '08',
    roman: 'VIII',
    title: 'Telepon dari Rumah',
    subtitle: 'Pengakuan yang datang terlambat tetap membuka air mata yang selama ini ditahan.',
    timeline: 'Malam Setelah Bukti Terbuka',
    location: 'Kamar Kontrakan, Jakarta',
    readTime: '2 menit baca',
    paragraphs: [
      {
        id: 'l2-b8-p1',
        text: 'Malam itu, telepon dari Ayah berdering. Suaranya terdengar jauh lebih tua dan berat ketika meminta Elzan pulang sebentar karena ada masalah keluarga. Trauma beberapa bulan terakhir membuat Elzan langsung memasang dinding pertahanan: “Masalah apa lagi, Yah? Kalau emas hilang, bukan aku yang ambil.”',
      },
      {
        id: 'l2-b8-p2',
        text: 'Di seberang sana, Ayah terdiam cukup lama sebelum berkata pelan, “Ayah tahu.” Tubuh Elzan langsung menegak. Ketika ia bertanya apa yang Ayah tahu, kalimat berikutnya jatuh seperti batu yang memecah sunyi berbulan-bulan: “Yang mengambil emas itu… Vicky.”',
        isDialogue: true,
      },
      {
        id: 'l2-b8-p3',
        text: 'Hening panjang menyelimuti sambungan telepon. Tanpa bisa ditahan, air mata Elzan jatuh satu per satu. Bukan karena ia merasa menang melihat Vicky ketahuan, melainkan karena semua rasa sakit yang ia telan sendirian di kamar kontrakan akhirnya menemukan jalannya keluar.',
      },
      {
        id: 'l2-b8-p4',
        text: 'Dengan suara serak Elzan memanggil, “Yah… kenapa dulu Ayah enggak pernah percaya sama aku?” Di ujung telepon, tidak ada jawaban yang terdengar—hanya helaan napas seorang ayah yang tak sanggup membela dirinya sendiri.',
        isPullQuote: true,
        quotable: true,
      },
    ],
    marginNotes: [
      {
        id: 'l2-mn-8',
        label: 'Catatan Tepi 08',
        title: 'Keheningan Ayah',
        body: 'Tidak ada pembelaan yang tersisa ketika seorang orang tua sadar bahwa anak yang paling ia curigai ternyata justru yang paling jujur.',
      },
    ],
  },
  {
    id: 'l2-bab-9',
    number: '09',
    roman: 'IX',
    title: 'Kepulangan',
    subtitle: 'Rumah yang dulu begitu cepat menghakimi kini terasa terlalu sempit untuk menampung rasa bersalah.',
    timeline: 'Seminggu Kemudian',
    location: 'Ruang Keluarga',
    readTime: '2 menit baca',
    paragraphs: [
      {
        id: 'l2-b9-p1',
        text: 'Seminggu kemudian Elzan melangkah pulang. Suasana rumah terasa asing dan senyap. Ibu duduk di ruang keluarga bersama Ayah di sisinya. Hanya Aca yang tetap sama—ia langsung berlari menerjang memeluk kakaknya sambil berseru, “KAK ZAN PULANG!” Elzan tersenyum lembut dan memeluk adik bungsunya erat. Di sofa seberang, Vicky duduk membungkuk tanpa berani mengangkat matanya ke arah Elzan.',
      },
      {
        id: 'l2-b9-p2',
        text: 'Elzan meletakkan tas di lantai. “Jadi sekarang semuanya sudah tahu?” tanyanya tenang. Tak ada satu pun yang bersuara. Lalu tatapannya berhenti pada Vicky. “Bang, aku cuma mau tanya satu hal. Kenapa harus aku?”',
      },
      {
        id: 'l2-b9-p3',
        text: 'Vicky mengusap wajahnya dengan gelisah, menggumamkan kata maaf dan alasan bahwa ia sedang punya banyak masalah. Dada Elzan kembali menghangat oleh luka lama. “Aku dulu memang pernah salah. Tapi aku sudah berhenti. Aku berusaha berubah. Kenapa justru abang yang membuat masa laluku terus hidup?” Vicky akhirnya menangis mengakui kesalahannya, disusul tangis Ibu yang memohon maaf dengan suara pecah.',
        quotable: true,
      },
      {
        id: 'l2-b9-p4',
        text: 'Elzan menatap Ibu lama—bukan lagi dengan amarah, melainkan dengan kejujuran yang tenang. “Aku bisa memaafkan, Bu. Tapi aku enggak bisa pura-pura kalau semua ini enggak pernah terjadi.”',
        isDialogue: true,
        isPullQuote: true,
        quotable: true,
      },
    ],
    marginNotes: [
      {
        id: 'l2-mn-9',
        label: 'Catatan Tepi 09',
        title: 'Memaafkan tanpa melupakan',
        body: 'Memaafkan adalah bentuk ketenangan bagi diri sendiri, tetapi luka yang sudah terbentuk tetap membutuhkan waktu untuk sembuh.',
      },
    ],
  },
  {
    id: 'l2-bab-10',
    number: '10',
    roman: 'X',
    title: 'Rahasia Terakhir',
    subtitle: 'Sebuah amplop cokelat membuktikan bahwa pengkhianatan itu bukan sekadar khilaf sesaat.',
    timeline: 'Sore Hari Kepulangan',
    location: 'Ruang Keluarga',
    readTime: '2 menit baca',
    figure: {
      src: '/src/assets/images/luka_evidence_envelope_1797623781157.jpg',
      alt: 'Amplop cokelat usang bersama lipatan nota transaksi dan kunci kuningan di atas meja kayu gelap di bawah cahaya lampu meja',
      caption: 'Amplop cokelat yang dikeluarkan Aca—menyimpan bukti bahwa kebohongan ini direncanakan dengan sadar.',
      aspect: '16:9',
      figureNumber: 'Fig. 04',
    },
    artifactType: 'elzan-evidence-folder',
    paragraphs: [
      {
        id: 'l2-b10-p1',
        text: 'Tepat ketika semua orang mengira badai sudah mereda, Aca melangkah keluar dari kamarnya sambil membawa sebuah amplop cokelat yang sempat ia simpan. “Yah, Bu, masih ada satu hal yang harus kalian tahu,” ucapnya pelan namun tegas. Semua kepala menoleh. Di dalam amplop itu tersimpan bukti transaksi lain yang belum pernah diketahui siapa pun: satu kalung emas yang sudah dijual Vicky beberapa bulan sebelum gelang dan cincin hilang. Artinya, perbuatan itu telah berlangsung jauh lebih lama daripada yang sempat dibayangkan.',
      },
      {
        id: 'l2-b10-p2',
        text: 'Namun yang benar-benar meruntuhkan sisa pembelaan Vicky adalah selembar cetakan pesan lamanya kepada Rendi: “Kalau mereka tanya, bilang aja Elzan yang ambil. Mereka pasti percaya karena dia pernah begitu.” Ibu seketika menutup mulutnya menahan syok, sementara Ayah bangkit berdiri dan meneriakkan nama Vicky dengan amarah yang tak lagi terbendung. Kali ini tidak ada satu pun alasan yang tersisa untuk Vicky.',
      },
      {
        id: 'l2-b10-p3',
        text: 'Dan Elzan? Ia hanya berdiri di sana—tidak berteriak, tidak membalas. Ia mengangkat tasnya dari lantai dan berkata pelan bahwa besok ia akan kembali ke Jakarta. Ketika Ibu bertanya dengan cemas mengapa ia sudah ingin pergi lagi padahal baru saja pulang, jawaban Elzan singkat dan jujur: “Di Jakarta setidaknya aku bisa hidup tanpa harus membuktikan setiap hari kalau aku bukan pencuri.”',
        quotable: true,
      },
      {
        id: 'l2-b10-p4',
        text: 'Saat Elzan berjalan menuju kamar, langkah kecil Aca menyusul dari belakang. “Kak Zan, nanti pulang lagi kan?” tanyanya pelan. Elzan berjongkok menyejajarkan pandangan dengan adik bungsunya, lalu mengusap kepalanya lembut. “Pasti. Kakak enggak pernah ninggalin Aca.”',
      },
    ],
    marginNotes: [
      {
        id: 'l2-mn-10',
        label: 'Arsip Interaktif',
        title: 'Amplop bukti Aca',
        body: 'Buka amplop di bawah untuk memeriksa seluruh isi bukti yang mengubah suasana rumah sore itu.',
      },
    ],
  },
];

export const STORY_TWO_NEXT_CHAPTER = {
  kicker: 'Bersambung · Cuplikan Bab 11',
  title: 'Bab 11: Kepercayaan yang Hancur',
  date: 'Tiga hari setelah kepulangan Elzan',
  paragraphs: [
    'Tiga hari setelah kepulangan Elzan, sebuah kejadian baru kembali mengguncang seisi rumah. Vicky tiba-tiba menghilang tanpa kabar, dan nomor ponselnya tak lagi aktif.',
    'Di kamar yang kosong, Aca menemukan pesan terakhir yang masuk ke ponsel cadangan Vicky dari sebuah nomor tak dikenal: “Kalau kamu tidak mengembalikan uang itu, kami akan datang ke rumah.”',
    'Ternyata masalah yang disembunyikan Vicky jauh lebih besar daripada sekadar emas keluarga. Kali ini rumah harus menghadapi akibat dari perbuatannya sendiri—membuka babak konflik baru tentang utang Vicky, rahasia yang selama ini disimpan Ayah, serta keputusan berat Elzan: kembali turun tangan menyelamatkan keluarga, atau benar-benar memulai hidup baru di Jakarta.',
  ],
};
