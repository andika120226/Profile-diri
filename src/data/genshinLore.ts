export type LoreCategory =
  | "Lore Resmi (Canon)"
  | "Teori Fandom & Konspirasi";

export interface GenshinLoreChapter {
  id: string;
  chapter: string;
  title: string;
  category: LoreCategory;
  region: string;
  readTime: string;
  summary: string;
  content: string[];
  keyTakeaway: string;
}

export const GENSHIN_LORE_CHAPTERS: GenshinLoreChapter[] = [
  {
    id: "false-sky-before-sun-and-moon",
    chapter: "Bab I",
    title: "Langit Palsu Teyvat & Rahasia Sebelum Matahari dan Bulan",
    category: "Lore Resmi (Canon)",
    region: "Enkanomiya & Celestia",
    readTime: "4 Menit Baca",
    summary:
      "Bintang-bintang di langit Teyvat hanyalah kebohongan raksasa—dan sebuah kitab terlarang di dasar laut menyimpan dosa tertua Celestia.",
    content: [
      "Jauh sebelum tujuh Archon duduk di singgasana elemental, dunia Teyvat bukanlah milik manusia maupun para dewa dari Celestia. Menurut kitab terlarang 'Before Sun and Moon' yang ditemukan terkubur di jurang gelap Enkanomiya, Teyvat dulunya adalah Alam Cahaya (Light Realm) yang dikuasai oleh Tujuh Penguasa Naga (Seven Dragon Sovereigns). Segalanya berubah ketika entitas asing bersayap dan bermahkota bernama The Primordial One (Phanes) turun dari luar angkasa, menciptakan empat bayangan (Four Shades) dari dirinya sendiri, dan mengobarkan perang kosmik selama empat puluh tahun untuk merebut dunia ini.",
      "Setelah menaklukkan para naga, Phanes menggunakan 'kulit telur' kosmik untuk memisahkan Teyvat dari alam semesta luar—menciptakan cakrawala buatan yang kelak disebut oleh Scaramouche dan Dottore sebagai 'Langit Palsu' (False Sky). Langit berbintang yang selama ini diyakini para astrolog sebagai peta takdir sebenarnya hanyalah proyeksi cangkang raksasa yang dirancang untuk mengurung Teyvat dari ancaman kehampaan Abyss di luar sana, sekaligus mengunci nasib setiap makhluk hidup di dalamnya.",
      "Yang membuat bulu kuduk merinding adalah hukum mati yang dijatuhkan Celestia terhadap siapa pun yang membaca kitab ini: Orobashi, dewa ular pelindung rakyat Enkanomiya, rela menyerahkan nyawanya sendiri kepada Raiden Shogun demi melindungi rakyatnya dari hukuman langit karena ia tak sengaja mengetahui kebenaran masa lalu tersebut. Kebenaran bahwa sang penguasa langit saat ini bukanlah pencipta asli dunia, melainkan sang perampas pertama (First Usurper).",
      "Dari catatan inilah lahir teori fandom paling liar: bahwa Teyvat sebenarnya berbentuk dunia yang terbalik di dalam kubah raksasa—di mana semakin dalam kita turun ke Spiral Abyss, kita justru semakin mendekati bintang-bintang asli di luar angkasa, sementara Celestia melayang sebagai penjaga pintu gerbang penjara kosmik raksasa.",
    ],
    keyTakeaway:
      "\"Bintang-bintang, langit... semuanya adalah kebohongan raksasa.\" — Scaramouche (Unreconciled Stars) & Arsip Terlarang 'Before Sun and Moon'",
  },
  {
    id: "tragedy-of-khaenriah-five-sinners",
    chapter: "Bab II",
    title: "Tragedi Khaenri'ah, Lima Pendosa, dan Kutukan Keabadian",
    category: "Lore Resmi (Canon)",
    region: "Khaenri'ah & Abyss",
    readTime: "4 Menit Baca",
    summary:
      "Lima ratus tahun silam, sebuah kerajaan tanpa dewa menyentuh kekuatan terlarang—dan seluruh Teyvat harus membayar harganya dengan darah.",
    content: [
      "Di bawah tanah jauh dari tatapan Tujuh Archon, berdirilah Khaenri'ah—sebuah peradaban manusia yang dibangun bukan atas doa kepada para dewa, melainkan atas kebanggaan akal budi, mesin otomatis raksasa (Field Tillers), dan alkimia seni Khemia. Namun di balik kejayaan Dinasti Eclipse, Raja Irmin terobsesi melampaui batas dunia dan memanggil kekuatan dari luar Teyvat: tenaga gelap Abyss yang mampu membengkokkan hukum realitas.",
      "Di pusat bencana Cataclysm 500 tahun lalu, berdiri sosok-sosok yang disebut sebagai 'Lima Pendosa Khaenri'ah' (The Five Sinners): Vedrfolnir sang Visioner, Rhinedottir ('Gold') sang pencipta monster Riftwolf dan Albedo, Surtalogi sang Ksatria Jahat guru Skirk, Hroptatyr sang Bijak, dan Rerir sang Pemburu Bulan. Ketika langit murka dan bencana melahap negeri mereka, kelima sosok terkuat yang telah membagi kekuatan Abyss pengguncang dunia itu justru tidak bertindak menyelamatkan rakyatnya sendiri.",
      "Akibatnya, Heavenly Principles menurunkan hukuman paling kejam dalam sejarah Teyvat. Penduduk berdarah murni Khaenri'ah seperti Dainsleif dan Capitano dijatuhi Kutukan Keabadian (Curse of Immortality)—tubuh mereka terus membusuk perlahan tanpa pernah diizinkan mati agar kenangan dosa itu terpatri selamanya. Sementara penduduk berdarah campuran dari negeri lain diubah menjadi monster tak berakal yang kita kenal sebagai Hilichurl, mengembara tanpa tujuan sambil menyembunyikan wajah mereka di balik topeng.",
      "Bagi Dainsleif, sang Twilight Sword yang dahulu memimpin pengawal kerajaan, luka pengkhianatan Lima Pendosa dan kekejaman para dewa sama-sama tak termaafkan. Perjalanan kita melintasi Teyvat pada akhirnya selalu bermuara kembali pada abu Khaenri'ah—tempat di mana sang saudara kembar pertama kali terbangun dan memilih jalan berseberangan dengan kita.",
    ],
    keyTakeaway:
      "\"Kami akan menentang dunia ini dengan kekuatan dari luar.\" — Dainsleif, The Bough Keeper",
  },
  {
    id: "paimon-primordial-one-or-istaroth",
    chapter: "Bab III",
    title:
      "Teori Fandom: Paimon adalah Primordial One atau Dewa Waktu (Istaroth)?",
    category: "Teori Fandom & Konspirasi",
    region: "Celestia & Mondstadt",
    readTime: "4 Menit Baca",
    summary:
      "Mengapa makhluk kecil yang kita pancing dari laut mengenakan mahkota bintang Celestia, mampu menghentikan waktu, dan memakai motif Pilar Agung?",
    content: [
      "Sejak hari pertama kita memancing Paimon di pesisir Mondstadt, komunitas lore Genshin Impact tidak pernah berhenti curiga: tidak ada satu pun makhluk lain di seluruh Teyvat yang menyerupai Paimon. Albedo bahkan pernah menelitinya dan terheran-heran melihat energi misterius yang mengalir di tubuh mungilnya, sementara para dewa, Fatui Harbingers, hingga Naga Kuno hampir selalu bereaksi aneh atau langsung berhenti bertanya saat melihatnya melayang di samping Traveler.",
      "Petunjuk visual paling mencolok terukir jelas pada busananya. Di dada jubah Paimon terdapat simbol triquetra terbalik yang identik dengan ukiran pada domain kuno, Mora, serta arsitektur Celestia. Mahkota melayang di atas kepalanya memiliki pola yang selaras dengan pilar-pilar kuno Celestia, sementara jubahnya menampilkan hamparan galaksi berbintang—elemen visual yang persis sama dengan jubah Dainsleif dan portal langit Abyss.",
      "Teori populer pertama menyebut Paimon adalah wujud terlemahkan dari Istaroth, Sang Dewa Waktu (Shade of Time) yang dahulu dipuja bersama Barbatos di Mondstadt sebelum namanya dihapus dari sejarah. Buktinya? Ketika kamu membuka Menu Paimon di dalam game, seluruh dunia Teyvat berhenti bergerak—kecuali Paimon sendiri! Bahkan ia bisa memutar jarum jam untuk mempercepat waktu dari pagi ke malam sesuka hati.",
      "Sementara teori kedua melangkah lebih jauh: Paimon adalah fragmen yang kehilangan ingatan dari The Primordial One (Phanes) atau bahkan mata-mata tak sadar milik Heavenly Principles. Seperti Guoba yang menyusut dan kehilangan ingatan setelah mengorbankan kekuatannya sebagai Dewa Tungku Marchosius, mungkinkah Paimon adalah entitas agung yang mengorbankan dirinya berabad-abad lalu—dan suatu hari nanti, di akhir perjalanan kita di Celestia, kenangannya akan kembali sepenuhnya?",
    ],
    keyTakeaway:
      "\"Benih-benih cerita dibawa oleh angin dan dibudidayakan oleh waktu.\" — Prasasti Jam Matahari Kuno, Thousand Winds Temple",
  },
  {
    id: "samsara-irminsul-sibling-mystery",
    chapter: "Bab IV",
    title:
      "Samsara & Takdir Palsu: Mengapa Sibling Kita Masuk ke dalam Irminsul?",
    category: "Lore Resmi (Canon)",
    region: "Sumeru & Irminsul",
    readTime: "4 Menit Baca",
    summary:
      "Kamu adalah Descender Keempat yang berada di luar hukum dunia—tetapi mengapa pohon ingatan dunia mencatat saudara kembarmu sebagai penduduk asli Teyvat?",
    content: [
      "Salah satu pengungkapan paling mengguncang dalam Archon Quest Sumeru datang dari bisikan Nahida, Sang Dewa Kebijaksanaan yang terhubung langsung ke akar Irminsul—pohon raksasa penyimpan seluruh ingatan, garis sejarah, dan data dunia Teyvat. Setelah menelusuri arsip terdalam Irminsul, Nahida menemukan fakta yang membuat Traveler membeku: Traveler tidak tercatat di mana pun di dalam Irminsul, sehingga secara resmi diklasifikasikan oleh Fatui sebagai 'Descender Keempat' (makhluk dari luar dunia yang kehendaknya sanggup menyaingi dunia itu sendiri).",
      "Namun kejanggalan besar muncul saat Nahida mencari catatan saudara kembar kita (Abyss Sibling). Seharusnya, karena kita datang bersama melintasi bintang-bintang dari dunia lain, saudara kita juga merupakan Descender. Kenyataannya? Nama, perjalanan, dan keberadaan saudara kita justru terekam jelas di dalam Irminsul—seolah-olah ia adalah bagian asli dari Teyvat! Catatannya muncul pertama kali di Khaenri'ah, lalu tiba-tiba menjadi kabur di akhir perjalanannya, menandakan seseorang dengan kekuatan sangat besar sengaja mengaburkan jejaknya.",
      "Di sisi lain, percobaan Wanderer (Scaramouche) yang menghapus dirinya sendiri dari Irminsul membuktikan betapa mengerikannya manipulasi memori dunia ini: sejarah memang tidak benar-benar berubah, tetapi ingatan seluruh makhluk Teyvat—termasuk para Archon—langsung ditulis ulang secara otomatis. Hanya Traveler, sebagai Descender, yang kebal terhadap revisi Irminsul dan mampu mengingat kebenaran yang telah dihapus.",
      "Pertanyaan terbesarnya kini menghantui para pemain: apakah saudara kembar kita terjebak dalam siklus Samsara yang diciptakan Teyvat, apakah ia telah 'dipanggil' dan diikat ke hukum dunia ini oleh ritual Khaenri'ah, atau mungkinkah sosok yang memimpin Abyss Order saat ini telah membayar harga mengerikan demi menantang takdir Celestia?",
    ],
    keyTakeaway:
      "\"Biarlah dunia benar-benar melupakanku...\" — Greater Lord Rukkhadevata, di hadapan Akar Irminsul",
  },
  {
    id: "gnosis-chess-pieces-tsaritsa-plan",
    chapter: "Bab V",
    title: "Teori Fandom: Gnosis sebagai Bidak Catur & Rencana Besar Tsaritsa",
    category: "Teori Fandom & Konspirasi",
    region: "Snezhnaya & Celestia",
    readTime: "4 Menit Baca",
    summary:
      "Tujuh Gnosis berbentuk bidak catur bukanlah sekadar sumber kekuatan dewa—melainkan sisa jasad Descender Ketiga di atas papan permainan para dewa.",
    content: [
      "Sejak awal kisah Genshin Impact, Tsaritsa—Cryo Archon dari Snezhnaya—mengirim sebelas Fatui Harbingers ke seluruh penjuru Teyvat dengan satu misi absolut: mengumpulkan ketujuh Gnosis milik para Archon. Yang selalu mengundang rasa penasaran adalah bentuk fisik Gnosis itu sendiri: Gnosis Anemo berbentuk Ratu (Queen), Geo berbentuk Benteng (Rook), dan secara keseluruhan ketujuh Gnosis merepresentasikan bidak-bidak di atas papan catur raksasa, sebagaimana tersirat dalam trailer 'A Winter Night's Lazzo'.",
      "Kejutan terbesar baru terungkap di akhir kisah Fontaine oleh Skirk: ketujuh Gnosis sebenarnya ditempa oleh The Primordial One dan 'Yang Datang Setelahnya' dari sisa jasad Descender Ketiga! Karena tubuh seorang Descender menyimpan kompatibilitas luar biasa dengan kekuatan elemental dunia, jenazahnya dipecah menjadi tujuh katalis untuk mengatur hukum Teyvat sekaligus mengikat para Archon di bawah otoritas Celestia.",
      "Dalam teori populer komunitas, tindakan Tsaritsa mengumpulkan ketujuh Gnosis bukan sekadar untuk mengumpulkan kekuatan militer demi memberontak melawan langit. Banyak analis lore percaya bahwa dengan menyatukan ketujuh 'bagian tubuh' Descender Ketiga, Tsaritsa bermaksud membangkitkan kembali sang Descender Ketiga—atau menggunakan kehendak gabungannya untuk meruntuhkan takhta Heavenly Principles dan membakar 'dunia lama' yang penuh kepalsuan.",
      "Menariknya lagi, hampir semua Archon yang kita temui—mulai dari Zhongli dengan 'Kontrak untuk Mengakhiri Semua Kontrak', Ei yang menyerahkannya tanpa ragu, Nahida yang menukarnya dengan informasi rahasia, hingga Neuvillette yang membuang kutukan itu—tampak tidak keberatan Gnosis mereka jatuh ke tangan Fatui. Seakan-akan, diam-diam, seluruh Teyvat sedang menyepakati satu langkah skakmat terakhir melawan Celestia.",
    ],
    keyTakeaway:
      "\"Di atas papan catur ini, skakmat bukanlah akhir dari permainan.\" — Pierro, The Jester (A Winter Night's Lazzo)",
  },
  {
    id: "death-of-focalors-fontaine-prophecy",
    chapter: "Bab VI",
    title: "Kematian Sang Dewi & Dosa Asal Fontaine (Prophecy of Fontaine)",
    category: "Lore Resmi (Canon)",
    region: "Fontaine",
    readTime: "4 Menit Baca",
    summary:
      "Selama lima ratus tahun, seorang manusia fana menanggung kesepian abadi di atas panggung drama demi menipu takdir mutlak Heavenly Principles.",
    content: [
      "Jauh di masa lampau, Archon Hydro pertama, Egeria, melakukan 'Dosa Asal' di mata Celestia: ia menggunakan air Primordial Sea untuk mengubah para Oceanid menjadi wujud manusia—tanpa seizin Heavenly Principles. Murka atas penciptaan kehidupan tanpa izin itu, langit mengukir sebuah ramalan mutlak di batu prasasti: kelak air laut akan meluap, menenggelamkan seluruh Fontaine, melarutkan setiap penduduknya kembali menjadi air, dan menyisakan sang Archon Hydro menangis sendirian di atas singgasana.",
      "Menyadari bahwa ramalan yang dipahat oleh Heavenly Principles mustahil dibatalkan begitu saja, penerus Egeria—Focalors—merancang tipu daya paling brilian dan tragis sepanjang sejarah Teyvat. Ia memisahkan sisi kemanusiaannya (Furina) dari sisi keilahiannya. Furina diperintahkan berpura-pura menjadi Dewi Keadilan selama 500 tahun penuh tanpa boleh memercayai siapa pun, sementara wujud ilahi Focalors bersembunyi di dalam mesin Oratrice Mecanique d'Analyse Cardinale untuk mengumpulkan energi Indemnitium selama lima abad.",
      "Puncak sandiwara lima abad itu berakhir bukan dengan pertempuran senjata, melainkan dengan eksekusi diri sang dewi sendiri. Focalors menggunakan seluruh energi Indemnitium yang terkumpul untuk menghancurkan bukan hanya nyawanya, tetapi juga 'Singgasana Ilahi Archon Hydro' yang diciptakan Celestia. Dengan hancurnya singgasana tersebut, Otoritas Penuh Elemen Hydro kembali seutuhnya kepada pemilik aslinya: Neuvillette, reinkarnasi Sovereign Naga Hydro.",
      "Saat air Primordial Sea benar-benar membanjiri Fontaine dan Furina menangis di singgasananya—memenuhi setiap huruf ramalan langit secara harfiah—Neuvillette yang telah memperoleh otoritas penuhnya mengampuni dosa rakyat Fontaine dan mengubah darah mereka menjadi manusia sejati. Untuk pertama kalinya dalam ribuan tahun, hukum langit berhasil ditipu melalui panggung keadilan, pengorbanan, dan air mata seorang dewi.",
    ],
    keyTakeaway:
      "\"Terima kasih, Furina. Atas segala yang telah kau lakukan. Mulai hari ini, hiduplah dengan bahagia sebagai manusia, persis seperti yang selalu kuinginkan.\" — Focalors",
  },
];
