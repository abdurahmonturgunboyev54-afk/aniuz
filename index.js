// ANIUZ — Asosiy JavaScript ilovasi (200 ta anime, Karusel, Qidiruv, Filter, Auth, Profil)

const GENRES = [
  "Action",
  "Adventure",
  "Comedy",
  "Romance",
  "Fantasy",
  "Horror",
  "Drama",
  "Mystery",
  "Thriller",
  "Sci-Fi",
  "Sports",
  "Isekai",
  "Supernatural",
  "Psychological",
  "Historical",
  "School",
  "Music",
  "Slice of Life",
  "Martial Arts",
  "Mecha"
];

const ANIMES = [
  {
    "id": 1,
    "title": "Attack on Titan",
    "jpTitle": "進撃の巨人 (Shingeki no Kyojin)",
    "genre": "Action",
    "genres": [
      "Action",
      "Romance"
    ],
    "year": 2013,
    "rating": 9.1,
    "episodes": 89,
    "duration": "24 daq",
    "status": "Tugallangan",
    "description": "Insoniyat ulkan devlar (Titanlar) hujumidan baland devorlar ortida yashirinadi. Eren Yeager va uning do‘stlari ozodlik va haqiqat yo‘lida kurashadi.",
    "streamUrl": "https://www.crunchyroll.com/series/GR751554R/attack-on-titan",
    "isTop10": true,
    "popularity": 992,
    "accent": "#e11d48",
    "secondary": "#7c3aed"
  },
  {
    "id": 2,
    "title": "Naruto",
    "jpTitle": "ナルト (Naruto)",
    "genre": "Martial Arts",
    "genres": [
      "Martial Arts",
      "Drama"
    ],
    "year": 2002,
    "rating": 8.6,
    "episodes": 220,
    "duration": "23 daq",
    "status": "Tugallangan",
    "description": "Ichida To‘qqiz Dumli Tulki ruhini saqlovchi yosh ninja Naruto Uzumaki qishloq hurmati va Hokage unvoniga erishishni maqsad qiladi.",
    "streamUrl": "https://www.crunchyroll.com/series/GY9PJ5KWR/naruto",
    "isTop10": true,
    "popularity": 984,
    "accent": "#f97316",
    "secondary": "#2563eb"
  },
  {
    "id": 3,
    "title": "One Piece",
    "jpTitle": "ワンピース (One Piece)",
    "genre": "Adventure",
    "genres": [
      "Adventure",
      "Sci-Fi"
    ],
    "year": 1999,
    "rating": 9.0,
    "episodes": 1122,
    "duration": "24 daq",
    "status": "Davom etmoqda",
    "description": "Monkey D. Luffy va Somon Shlyapali qaroqchilar jamoasi afsonaviy 'One Piece' xazinasini topish va Qaroqchilar Qiroli bo‘lish uchun ulkan dengizga suzadi.",
    "streamUrl": "https://www.crunchyroll.com/series/GRMG8ZQZR/one-piece",
    "isTop10": true,
    "popularity": 976,
    "accent": "#0ea5e9",
    "secondary": "#eab308"
  },
  {
    "id": 4,
    "title": "Demon Slayer",
    "jpTitle": "鬼滅の刃 (Kimetsu no Yaiba)",
    "genre": "Supernatural",
    "genres": [
      "Supernatural",
      "Supernatural"
    ],
    "year": 2019,
    "rating": 8.9,
    "episodes": 63,
    "duration": "24 daq",
    "status": "Davom etmoqda",
    "description": "Oilasi jinlar tomonidan qirg‘in qilingan Tanjiro Kamado jinlarga aylangan singlisi Nezuko-ni insonga qaytarish uchun Jin Qiruvchi korpusiga qo‘shiladi.",
    "streamUrl": "https://www.crunchyroll.com/series/GY5P48XEY/demon-slayer-kimetsu-no-yaiba",
    "isTop10": true,
    "popularity": 968,
    "accent": "#10b981",
    "secondary": "#ec4899"
  },
  {
    "id": 5,
    "title": "Jujutsu Kaisen",
    "jpTitle": "呪術廻戦 (Jujutsu Kaisen)",
    "genre": "Action",
    "genres": [
      "Action",
      "School"
    ],
    "year": 2020,
    "rating": 8.8,
    "episodes": 47,
    "duration": "24 daq",
    "status": "Davom etmoqda",
    "description": "Yuji Itadori la'natlangan obyektni yutib, kuchli ruh Ryomen Sukuna-ning idishiga aylanadi va sehrgarlar maktabida qorong‘u kuchlarga qarshi kurashadi.",
    "streamUrl": "https://www.crunchyroll.com/series/GRDV0019R/jujutsu-kaisen",
    "isTop10": true,
    "popularity": 960,
    "accent": "#8b5cf6",
    "secondary": "#ec4899"
  },
  {
    "id": 6,
    "title": "Death Note",
    "jpTitle": "デスノート (Desu Nōto)",
    "genre": "Psychological",
    "genres": [
      "Psychological",
      "Martial Arts"
    ],
    "year": 2006,
    "rating": 9.0,
    "episodes": 37,
    "duration": "23 daq",
    "status": "Tugallangan",
    "description": "Zukko talaba Light Yagami ismi yozilgan har qanday odamni o‘ldiruvchi sirli daftarni topadi va jinoyatsiz yangi dunyo yaratishga kirishadi.",
    "streamUrl": "https://www.crunchyroll.com",
    "isTop10": true,
    "popularity": 952,
    "accent": "#a855f7",
    "secondary": "#64748b"
  },
  {
    "id": 7,
    "title": "Solo Leveling",
    "jpTitle": "俺だけレベルアップな件 (Ore dake Level Up na Ken)",
    "genre": "Fantasy",
    "genres": [
      "Fantasy",
      "Adventure"
    ],
    "year": 2024,
    "rating": 8.8,
    "episodes": 25,
    "duration": "24 daq",
    "status": "Davom etmoqda",
    "description": "Eng zaif ovchi hisoblangan Sung Jinwoo sirli tizim yordamida darajasini cheksiz oshirish va yakka o‘zi kuchayish yo‘liga tushadi.",
    "streamUrl": "https://www.crunchyroll.com/series/GDKHZEJ0K/solo-leveling",
    "isTop10": true,
    "popularity": 944,
    "accent": "#3b82f6",
    "secondary": "#8b5cf6"
  },
  {
    "id": 8,
    "title": "Tokyo Ghoul",
    "jpTitle": "東京喰種トーキョーグール (Tōkyō Gūru)",
    "genre": "Horror",
    "genres": [
      "Horror",
      "Fantasy"
    ],
    "year": 2014,
    "rating": 8.2,
    "episodes": 48,
    "duration": "24 daq",
    "status": "Tugallangan",
    "description": "Odamlarni yeydigan yarim-g‘ulga aylangan Ken Kaneki ikki dunyo o‘rtasidagi keskin kurash va o‘z shaxsiyatini saqlab qolish sinoviga duch keladi.",
    "streamUrl": "https://www.crunchyroll.com/series/G6K538KMR/tokyo-ghoul",
    "isTop10": true,
    "popularity": 936,
    "accent": "#ef4444",
    "secondary": "#334155"
  },
  {
    "id": 9,
    "title": "Bleach",
    "jpTitle": "ブリーチ (Burīchi)",
    "genre": "Supernatural",
    "genres": [
      "Supernatural",
      "Mystery"
    ],
    "year": 2004,
    "rating": 8.5,
    "episodes": 366,
    "duration": "24 daq",
    "status": "Tugallangan",
    "description": "Ruhlarni ko‘ra oladigan Ichigo Kurosaki Ruhlar Janchisi kuchini oladi va yovuz ruhlar hamda Soul Society sirlariga qarshi jangga kiradi.",
    "streamUrl": "https://www.crunchyroll.com",
    "isTop10": true,
    "popularity": 928,
    "accent": "#f59e0b",
    "secondary": "#06b6d4"
  },
  {
    "id": 10,
    "title": "Fullmetal Alchemist: Brotherhood",
    "jpTitle": "鋼の錬金術師 FULLMETAL ALCHEMIST",
    "genre": "Adventure",
    "genres": [
      "Adventure",
      "Sports"
    ],
    "year": 2009,
    "rating": 9.2,
    "episodes": 64,
    "duration": "24 daq",
    "status": "Tugallangan",
    "description": "Kimyo qonunini buzgan aka-uka Edward va Alphonse Elric yo‘qolgan tanalarini qaytarish uchun Falsafiy Toshni izlab keng sarguzashtga otlanadi.",
    "streamUrl": "https://www.crunchyroll.com",
    "isTop10": true,
    "popularity": 920,
    "accent": "#eab308",
    "secondary": "#dc2626"
  },
  {
    "id": 11,
    "title": "Chainsaw Man",
    "jpTitle": "チェンソーマン",
    "genre": "Action",
    "genres": [
      "Action",
      "School"
    ],
    "year": 2022,
    "rating": 8.6,
    "episodes": 12,
    "duration": "24 daq",
    "status": "Davom etmoqda",
    "description": "Qarzlarini to‘lash uchun jin ovlovchisiga aylangan Denji pochita bilan birlashib, arra-odamga aylanadi.",
    "streamUrl": "https://www.crunchyroll.com",
    "isTop10": false,
    "popularity": 867,
    "accent": "#f97316",
    "secondary": "#2563eb"
  },
  {
    "id": 12,
    "title": "Hunter x Hunter (2011)",
    "jpTitle": "ハンター×ハンター",
    "genre": "Adventure",
    "genres": [
      "Adventure",
      "Action"
    ],
    "year": 2011,
    "rating": 9.1,
    "episodes": 148,
    "duration": "24 daq",
    "status": "Tugallangan",
    "description": "Gon Freecss otasini topish va mashhur Hunter bo‘lish uchun xavfli sinovlar va sarguzashtlardan o‘tadi.",
    "streamUrl": "",
    "isTop10": false,
    "popularity": 864,
    "accent": "#0ea5e9",
    "secondary": "#eab308"
  },
  {
    "id": 13,
    "title": "Spy x Family",
    "jpTitle": "スパイファミリー",
    "genre": "Comedy",
    "genres": [
      "Comedy",
      "Horror"
    ],
    "year": 2022,
    "rating": 8.6,
    "episodes": 37,
    "duration": "24 daq",
    "status": "Davom etmoqda",
    "description": "Maxfiy agent Twilight tinchlik missiyasi uchun soxta oila tuzadi, ammo xotini qotil, qizi esa telepat bo‘lib chiqadi.",
    "streamUrl": "https://www.crunchyroll.com",
    "isTop10": false,
    "popularity": 861,
    "accent": "#10b981",
    "secondary": "#ec4899"
  },
  {
    "id": 14,
    "title": "Kaguya-sama: Love Is War",
    "jpTitle": "かぐや様は告らせたい",
    "genre": "Romance",
    "genres": [
      "Romance",
      "Sports"
    ],
    "year": 2019,
    "rating": 8.8,
    "episodes": 37,
    "duration": "24 daq",
    "status": "Tugallangan",
    "description": "Akademiya yetakchilari Miyuki va Kaguya bir-birini sevsa-da, birinchi bo‘lib sevgi izhor qildirmaslikka ahd qiladi.",
    "streamUrl": "https://www.crunchyroll.com",
    "isTop10": false,
    "popularity": 858,
    "accent": "#8b5cf6",
    "secondary": "#ec4899"
  },
  {
    "id": 15,
    "title": "Frieren: Beyond Journey's End",
    "jpTitle": "葬送のフリーレン",
    "genre": "Fantasy",
    "genres": [
      "Fantasy",
      "School"
    ],
    "year": 2023,
    "rating": 9.3,
    "episodes": 28,
    "duration": "24 daq",
    "status": "Davom etmoqda",
    "description": "Qahramonlar guruhi bilan Iblis Qirolini yenggan elf sehrgar Frieren vaqtning qadrini anglash uchun yangi sayohatga chiqadi.",
    "streamUrl": "",
    "isTop10": false,
    "popularity": 855,
    "accent": "#a855f7",
    "secondary": "#64748b"
  },
  {
    "id": 16,
    "title": "Another",
    "jpTitle": "アナザー",
    "genre": "Horror",
    "genres": [
      "Horror",
      "Action"
    ],
    "year": 2012,
    "rating": 7.8,
    "episodes": 12,
    "duration": "24 daq",
    "status": "Tugallangan",
    "description": "Yomoyama maktabining 3-C sinfida yillar davomida davom etib kelayotgan sirli la'nat va o‘lim holatlari tergov qilinadi.",
    "streamUrl": "https://www.crunchyroll.com",
    "isTop10": false,
    "popularity": 852,
    "accent": "#3b82f6",
    "secondary": "#8b5cf6"
  },
  {
    "id": 17,
    "title": "Violet Evergarden",
    "jpTitle": "ヴァイオレット・エヴァーガーデン",
    "genre": "Drama",
    "genres": [
      "Drama",
      "Horror"
    ],
    "year": 2018,
    "rating": 8.9,
    "episodes": 13,
    "duration": "24 daq",
    "status": "Tugallangan",
    "description": "Urushda tarbiyalangan sobiq askar Violet boshqalarning his-tuyg‘ularini xatlarga ko‘chiruvchi yozuvchi sifatida o‘zini anglaydi.",
    "streamUrl": "https://www.crunchyroll.com",
    "isTop10": false,
    "popularity": 849,
    "accent": "#ef4444",
    "secondary": "#334155"
  },
  {
    "id": 18,
    "title": "Erased",
    "jpTitle": "僕だけがいない街",
    "genre": "Mystery",
    "genres": [
      "Mystery",
      "Sports"
    ],
    "year": 2016,
    "rating": 8.6,
    "episodes": 12,
    "duration": "24 daq",
    "status": "Tugallangan",
    "description": "Vaqtni ozgina orqaga qaytarish qobiliyatiga ega Satoru bolalikdagi fojiani oldini olish uchun o‘tmishga qaytadi.",
    "streamUrl": "",
    "isTop10": false,
    "popularity": 846,
    "accent": "#f59e0b",
    "secondary": "#06b6d4"
  },
  {
    "id": 19,
    "title": "Monster",
    "jpTitle": "モンスター",
    "genre": "Thriller",
    "genres": [
      "Thriller",
      "School"
    ],
    "year": 2004,
    "rating": 8.9,
    "episodes": 74,
    "duration": "24 daq",
    "status": "Tugallangan",
    "description": "Neyroxirurg Kenzo Tenma yillar oldin qutqargan bolaning xavfli qotilga aylanganini bilib, haqiqat ortidan tushadi.",
    "streamUrl": "https://www.crunchyroll.com",
    "isTop10": false,
    "popularity": 843,
    "accent": "#eab308",
    "secondary": "#dc2626"
  },
  {
    "id": 20,
    "title": "Steins;Gate",
    "jpTitle": "シュタインズ・ゲート",
    "genre": "Sci-Fi",
    "genres": [
      "Sci-Fi",
      "Action"
    ],
    "year": 2011,
    "rating": 9.1,
    "episodes": 24,
    "duration": "24 daq",
    "status": "Tugallangan",
    "description": "Mikroto‘lqinli pech yordamida o‘tmishga xabar yuborishni kashf etgan Rintaro Okabe vaqt chizig‘idagi og‘ir oqibatlarga duch keladi.",
    "streamUrl": "https://www.crunchyroll.com",
    "isTop10": false,
    "popularity": 840,
    "accent": "#e11d48",
    "secondary": "#7c3aed"
  },
  {
    "id": 21,
    "title": "Haikyuu!!",
    "jpTitle": "ハイキュー!!",
    "genre": "Sports",
    "genres": [
      "Sports",
      "Horror"
    ],
    "year": 2014,
    "rating": 8.9,
    "episodes": 85,
    "duration": "24 daq",
    "status": "Tugallangan",
    "description": "Bo‘yi unchalik baland bo‘lmagan Shoyo Hinata voleybol cho‘qqisiga chiqish uchun Karasuno jamoasi bilan tinimsiz mashq qiladi.",
    "streamUrl": "",
    "isTop10": false,
    "popularity": 837,
    "accent": "#f97316",
    "secondary": "#2563eb"
  },
  {
    "id": 22,
    "title": "That Time I Got Reincarnated as a Slime",
    "jpTitle": "転生したらスライムだった件",
    "genre": "Isekai",
    "genres": [
      "Isekai",
      "Sports"
    ],
    "year": 2018,
    "rating": 8.4,
    "episodes": 72,
    "duration": "24 daq",
    "status": "Davom etmoqda",
    "description": "Oddiy xodim Satoru Mikami boshqa dunyoda shilimshiq (slime) jonzot sifatida qayta tug‘ilib, ulkan davlatga asos soladi.",
    "streamUrl": "https://www.crunchyroll.com",
    "isTop10": false,
    "popularity": 834,
    "accent": "#0ea5e9",
    "secondary": "#eab308"
  },
  {
    "id": 23,
    "title": "Noragami",
    "jpTitle": "ノラガミ",
    "genre": "Supernatural",
    "genres": [
      "Supernatural",
      "School"
    ],
    "year": 2014,
    "rating": 8.2,
    "episodes": 24,
    "duration": "24 daq",
    "status": "Tugallangan",
    "description": "O‘z ibodatxonasini qurishni orzu qiluvchi kamtarin xudo Yato va o‘rta maktab o‘quvchisi Hiyori g‘ayritabiiy voqealarga aralashadi.",
    "streamUrl": "https://www.crunchyroll.com",
    "isTop10": false,
    "popularity": 831,
    "accent": "#10b981",
    "secondary": "#ec4899"
  },
  {
    "id": 24,
    "title": "Classroom of the Elite",
    "jpTitle": "ようこそ実力至上主義の教室へ",
    "genre": "Psychological",
    "genres": [
      "Psychological",
      "Action"
    ],
    "year": 2017,
    "rating": 8.2,
    "episodes": 38,
    "duration": "24 daq",
    "status": "Davom etmoqda",
    "description": "Barcha imkoniyatlar baholanadigan nufuzli akademiyada Kiyotaka Ayanokoji parda ortidan sinf taqdirini boshqaradi.",
    "streamUrl": "",
    "isTop10": false,
    "popularity": 828,
    "accent": "#8b5cf6",
    "secondary": "#ec4899"
  },
  {
    "id": 25,
    "title": "Vinland Saga",
    "jpTitle": "ヴィンランド・サガ",
    "genre": "Historical",
    "genres": [
      "Historical",
      "Horror"
    ],
    "year": 2019,
    "rating": 9.0,
    "episodes": 48,
    "duration": "24 daq",
    "status": "Davom etmoqda",
    "description": "Vikinglar davrida otasining o‘limi uchun qasosga botgan Thorfinn keyinchalik tinchlik va haqiqiy erkinlik maskani — Vinlandni izlaydi.",
    "streamUrl": "https://www.crunchyroll.com",
    "isTop10": false,
    "popularity": 825,
    "accent": "#a855f7",
    "secondary": "#64748b"
  },
  {
    "id": 26,
    "title": "Assassination Classroom",
    "jpTitle": "暗殺教室",
    "genre": "School",
    "genres": [
      "School",
      "Sports"
    ],
    "year": 2015,
    "rating": 8.5,
    "episodes": 47,
    "duration": "24 daq",
    "status": "Tugallangan",
    "description": "Oyning bir qismini yo‘q qilgan sakkizoyoq mavjudot bir yil ichida o‘quvchilari tomonidan o‘ldirilish sharti bilan ularga dars beradi.",
    "streamUrl": "https://www.crunchyroll.com",
    "isTop10": false,
    "popularity": 822,
    "accent": "#3b82f6",
    "secondary": "#8b5cf6"
  },
  {
    "id": 27,
    "title": "Your Lie in April",
    "jpTitle": "四月は君の嘘",
    "genre": "Music",
    "genres": [
      "Music",
      "School"
    ],
    "year": 2014,
    "rating": 8.8,
    "episodes": 22,
    "duration": "24 daq",
    "status": "Tugallangan",
    "description": "Pianino chalishni tashlagan Kosei Arima jo‘shqin skripkachi Kaori bilan tanishgach, musiqaga va hayotga yangicha nazar bilan qaraydi.",
    "streamUrl": "",
    "isTop10": false,
    "popularity": 819,
    "accent": "#ef4444",
    "secondary": "#334155"
  },
  {
    "id": 28,
    "title": "Barakamon",
    "jpTitle": "ばらかもん",
    "genre": "Slice of Life",
    "genres": [
      "Slice of Life",
      "Action"
    ],
    "year": 2014,
    "rating": 8.5,
    "episodes": 12,
    "duration": "24 daq",
    "status": "Tugallangan",
    "description": "Xattotlik ko‘rgazmasidagi muvaffaqiyatsizlikdan so‘ng chekka orolga ko‘chgan Seishu mahalliy bolalar bilan sokin hayotdan ilhom oladi.",
    "streamUrl": "https://www.crunchyroll.com",
    "isTop10": false,
    "popularity": 816,
    "accent": "#f59e0b",
    "secondary": "#06b6d4"
  },
  {
    "id": 29,
    "title": "Baki",
    "jpTitle": "範馬刃牙",
    "genre": "Martial Arts",
    "genres": [
      "Martial Arts",
      "Horror"
    ],
    "year": 2018,
    "rating": 7.9,
    "episodes": 51,
    "duration": "24 daq",
    "status": "Tugallangan",
    "description": "Eng kuchli jangchi bo‘lishni maqsad qilgan Baki Hanma dunyodagi eng xavfli jangchilar va o‘z otasi Yujiro bilan to‘qnashadi.",
    "streamUrl": "https://www.crunchyroll.com",
    "isTop10": false,
    "popularity": 813,
    "accent": "#eab308",
    "secondary": "#dc2626"
  },
  {
    "id": 30,
    "title": "Code Geass",
    "jpTitle": "コードギアス 反逆のルルーシュ",
    "genre": "Mecha",
    "genres": [
      "Mecha",
      "Sports"
    ],
    "year": 2006,
    "rating": 8.9,
    "episodes": 50,
    "duration": "24 daq",
    "status": "Tugallangan",
    "description": "Britaniya imperiyasiga qarshi chiqqan shahzoda Lelouch itoat ettiruvchi Geass kuchini olib, maxfiy Zero niqobi ostida kurashadi.",
    "streamUrl": "",
    "isTop10": false,
    "popularity": 810,
    "accent": "#e11d48",
    "secondary": "#7c3aed"
  },
  {
    "id": 31,
    "title": "My Hero Academia",
    "jpTitle": "僕のヒーローアカデミア",
    "genre": "Action",
    "genres": [
      "Action",
      "School"
    ],
    "year": 2016,
    "rating": 8.4,
    "episodes": 159,
    "duration": "24 daq",
    "status": "Davom etmoqda",
    "description": "Aholisining ko‘pchiligi g‘ayritabiiy qobiliyatga ega dunyoda Izuku Midoriya eng buyuk qahramon bo‘lish uchun U.A. akademiyasiga kiradi.",
    "streamUrl": "https://www.crunchyroll.com",
    "isTop10": false,
    "popularity": 807,
    "accent": "#f97316",
    "secondary": "#2563eb"
  },
  {
    "id": 32,
    "title": "Cowboy Bebop",
    "jpTitle": "カウボーイビバップ",
    "genre": "Sci-Fi",
    "genres": [
      "Sci-Fi",
      "Action"
    ],
    "year": 1998,
    "rating": 8.9,
    "episodes": 26,
    "duration": "24 daq",
    "status": "Tugallangan",
    "description": "Kelajak kosmosida sayohat qiluvchi Spike Spiegel va Bebop kemasi ekipaji mukofot evaziga jinoyatchilarni ovlaydi.",
    "streamUrl": "https://www.crunchyroll.com",
    "isTop10": false,
    "popularity": 804,
    "accent": "#0ea5e9",
    "secondary": "#eab308"
  },
  {
    "id": 33,
    "title": "Gintama",
    "jpTitle": "銀魂",
    "genre": "Comedy",
    "genres": [
      "Comedy",
      "Horror"
    ],
    "year": 2006,
    "rating": 9.0,
    "episodes": 367,
    "duration": "24 daq",
    "status": "Tugallangan",
    "description": "O‘zga sayyoraliklar bosib olgan Edo shahrida samuray Gintoki Sakata do‘stlari bilan kulgili va kutilmagan topshiriqlarni bajaradi.",
    "streamUrl": "",
    "isTop10": false,
    "popularity": 801,
    "accent": "#10b981",
    "secondary": "#ec4899"
  },
  {
    "id": 34,
    "title": "Horimiya",
    "jpTitle": "ホリミヤ",
    "genre": "Romance",
    "genres": [
      "Romance",
      "Sports"
    ],
    "year": 2021,
    "rating": 8.4,
    "episodes": 26,
    "duration": "24 daq",
    "status": "Tugallangan",
    "description": "Maktabda namunali qiz Kyoko Hori va sokin ko‘rinadigan Izumi Miyamura bir-birining yashirin tomonlarini kashf etib, yaqinlashadi.",
    "streamUrl": "https://www.crunchyroll.com",
    "isTop10": false,
    "popularity": 798,
    "accent": "#8b5cf6",
    "secondary": "#ec4899"
  },
  {
    "id": 35,
    "title": "Mushoku Tensei: Jobless Reincarnation",
    "jpTitle": "無職転生",
    "genre": "Isekai",
    "genres": [
      "Isekai",
      "School"
    ],
    "year": 2021,
    "rating": 8.7,
    "episodes": 48,
    "duration": "24 daq",
    "status": "Davom etmoqda",
    "description": "O‘tmishdagi xatolaridan saboq olgan qahramon sehrli dunyoda Rudeus Greyrat sifatida yangi hayotni boshlaydi.",
    "streamUrl": "https://www.crunchyroll.com",
    "isTop10": false,
    "popularity": 795,
    "accent": "#a855f7",
    "secondary": "#64748b"
  },
  {
    "id": 36,
    "title": "Re:Zero",
    "jpTitle": "Re:ゼロから始める異世界生活",
    "genre": "Isekai",
    "genres": [
      "Isekai",
      "Action"
    ],
    "year": 2016,
    "rating": 8.6,
    "episodes": 66,
    "duration": "24 daq",
    "status": "Davom etmoqda",
    "description": "Boshqa dunyoga tushib qolgan Subaru Natsuki halok bo‘lganda vaqtning ma'lum nuqtasiga qaytish la'natiga duchor bo‘ladi.",
    "streamUrl": "",
    "isTop10": false,
    "popularity": 792,
    "accent": "#3b82f6",
    "secondary": "#8b5cf6"
  },
  {
    "id": 37,
    "title": "Mob Psycho 100",
    "jpTitle": "モブサイコ100",
    "genre": "Supernatural",
    "genres": [
      "Supernatural",
      "Horror"
    ],
    "year": 2016,
    "rating": 8.8,
    "episodes": 37,
    "duration": "24 daq",
    "status": "Tugallangan",
    "description": "Hissiyotlari 100% ga yetsa portlovchi kuchga ega Shigeo Kageyama oddiy hayot va o‘z o‘rnini topishga intiladi.",
    "streamUrl": "https://www.crunchyroll.com",
    "isTop10": false,
    "popularity": 789,
    "accent": "#ef4444",
    "secondary": "#334155"
  },
  {
    "id": 38,
    "title": "Blue Lock",
    "jpTitle": "ブルーロック",
    "genre": "Sports",
    "genres": [
      "Sports"
    ],
    "year": 2022,
    "rating": 8.4,
    "episodes": 38,
    "duration": "24 daq",
    "status": "Davom etmoqda",
    "description": "Yaponiya terma jamoasiga dunyodagi eng kuchli hujumchini yetishtirib berish uchun 300 nafar yosh forvard yopiq loyihada bellashadi.",
    "streamUrl": "https://www.crunchyroll.com",
    "isTop10": false,
    "popularity": 786,
    "accent": "#f59e0b",
    "secondary": "#06b6d4"
  },
  {
    "id": 39,
    "title": "Neon Genesis Evangelion",
    "jpTitle": "新世紀エヴァンゲリオン",
    "genre": "Mecha",
    "genres": [
      "Mecha",
      "School"
    ],
    "year": 1995,
    "rating": 8.7,
    "episodes": 26,
    "duration": "24 daq",
    "status": "Tugallangan",
    "description": "Sirli 'Angel' mavjudotlariga qarshi ulkan Evangelion robotlarini boshqaruvchi o‘smirlar ichki ruhiy inqirozlarni yengib o‘tadi.",
    "streamUrl": "",
    "isTop10": false,
    "popularity": 783,
    "accent": "#eab308",
    "secondary": "#dc2626"
  },
  {
    "id": 40,
    "title": "Rurouni Kenshin",
    "jpTitle": "るろうに剣心",
    "genre": "Historical",
    "genres": [
      "Historical",
      "Action"
    ],
    "year": 1996,
    "rating": 8.5,
    "episodes": 94,
    "duration": "24 daq",
    "status": "Tugallangan",
    "description": "Meiji davriga qadam qo‘ygan sobiq qotil Himura Kenshin endi hech kimni o‘ldirmaslikka qasam ichib, odamlarni himoya qiladi.",
    "streamUrl": "https://www.crunchyroll.com",
    "isTop10": false,
    "popularity": 780,
    "accent": "#e11d48",
    "secondary": "#7c3aed"
  },
  {
    "id": 41,
    "title": "Seirei Arena #41",
    "jpTitle": "SeireiのArena (41)",
    "genre": "Action",
    "genres": [
      "Action",
      "Sports"
    ],
    "year": 2009,
    "rating": 7.6,
    "episodes": 77,
    "duration": "23 daq",
    "status": "Davom etmoqda",
    "description": "'Seirei Arena #41' — Action yo‘nalishidagi 2009-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "https://www.crunchyroll.com",
    "isTop10": false,
    "popularity": 768,
    "accent": "#f97316",
    "secondary": "#2563eb"
  },
  {
    "id": 42,
    "title": "Chrono Odyssey #42",
    "jpTitle": "ChronoのOdyssey (42)",
    "genre": "Adventure",
    "genres": [
      "Adventure",
      "Slice of Life"
    ],
    "year": 2022,
    "rating": 7.3,
    "episodes": 24,
    "duration": "24 daq",
    "status": "Tugallangan",
    "description": "'Chrono Odyssey #42' — Adventure yo‘nalishidagi 2022-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "",
    "isTop10": false,
    "popularity": 766,
    "accent": "#0ea5e9",
    "secondary": "#eab308"
  },
  {
    "id": 43,
    "title": "Kurogane Vanguard #43",
    "jpTitle": "KuroganeのVanguard (43)",
    "genre": "Comedy",
    "genres": [
      "Comedy",
      "Fantasy"
    ],
    "year": 2006,
    "rating": 7.0,
    "episodes": 79,
    "duration": "25 daq",
    "status": "Davom etmoqda",
    "description": "'Kurogane Vanguard #43' — Comedy yo‘nalishidagi 2006-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "https://www.crunchyroll.com",
    "isTop10": false,
    "popularity": 764,
    "accent": "#10b981",
    "secondary": "#ec4899"
  },
  {
    "id": 44,
    "title": "Hoshi no Symphony #44",
    "jpTitle": "Hoshi noのSymphony (44)",
    "genre": "Romance",
    "genres": [
      "Romance",
      "Isekai"
    ],
    "year": 2019,
    "rating": 9.3,
    "episodes": 12,
    "duration": "26 daq",
    "status": "Tugallangan",
    "description": "'Hoshi no Symphony #44' — Romance yo‘nalishidagi 2019-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "",
    "isTop10": false,
    "popularity": 762,
    "accent": "#8b5cf6",
    "secondary": "#ec4899"
  },
  {
    "id": 45,
    "title": "Shiroki Destiny #45",
    "jpTitle": "ShirokiのDestiny (45)",
    "genre": "Fantasy",
    "genres": [
      "Fantasy",
      "Martial Arts"
    ],
    "year": 2003,
    "rating": 9.0,
    "episodes": 24,
    "duration": "22 daq",
    "status": "Davom etmoqda",
    "description": "'Shiroki Destiny #45' — Fantasy yo‘nalishidagi 2003-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "https://www.crunchyroll.com",
    "isTop10": false,
    "popularity": 760,
    "accent": "#a855f7",
    "secondary": "#64748b"
  },
  {
    "id": 46,
    "title": "Rinne Frontier #46",
    "jpTitle": "RinneのFrontier (46)",
    "genre": "Horror",
    "genres": [
      "Horror"
    ],
    "year": 2016,
    "rating": 8.7,
    "episodes": 82,
    "duration": "23 daq",
    "status": "Tugallangan",
    "description": "'Rinne Frontier #46' — Horror yo‘nalishidagi 2016-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "",
    "isTop10": false,
    "popularity": 758,
    "accent": "#3b82f6",
    "secondary": "#8b5cf6"
  },
  {
    "id": 47,
    "title": "Omega Spiral #47",
    "jpTitle": "OmegaのSpiral (47)",
    "genre": "Drama",
    "genres": [
      "Drama",
      "Supernatural"
    ],
    "year": 2000,
    "rating": 8.4,
    "episodes": 83,
    "duration": "24 daq",
    "status": "Davom etmoqda",
    "description": "'Omega Spiral #47' — Drama yo‘nalishidagi 2000-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "https://www.crunchyroll.com",
    "isTop10": false,
    "popularity": 756,
    "accent": "#ef4444",
    "secondary": "#334155"
  },
  {
    "id": 48,
    "title": "Kensei Genesis #48",
    "jpTitle": "KenseiのGenesis (48)",
    "genre": "Mystery",
    "genres": [
      "Mystery",
      "Mecha"
    ],
    "year": 2013,
    "rating": 8.1,
    "episodes": 12,
    "duration": "25 daq",
    "status": "Tugallangan",
    "description": "'Kensei Genesis #48' — Mystery yo‘nalishidagi 2013-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "",
    "isTop10": false,
    "popularity": 754,
    "accent": "#f59e0b",
    "secondary": "#06b6d4"
  },
  {
    "id": 49,
    "title": "Hana no Ascension #49",
    "jpTitle": "Hana noのAscension (49)",
    "genre": "Thriller",
    "genres": [
      "Thriller",
      "Drama"
    ],
    "year": 2026,
    "rating": 7.8,
    "episodes": 37,
    "duration": "26 daq",
    "status": "Davom etmoqda",
    "description": "'Hana no Ascension #49' — Thriller yo‘nalishidagi 2026-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "https://www.crunchyroll.com",
    "isTop10": false,
    "popularity": 752,
    "accent": "#eab308",
    "secondary": "#dc2626"
  },
  {
    "id": 50,
    "title": "Shinkai Academy #50",
    "jpTitle": "ShinkaiのAcademy (50)",
    "genre": "Sci-Fi",
    "genres": [
      "Sci-Fi",
      "Psychological"
    ],
    "year": 2010,
    "rating": 7.5,
    "episodes": 38,
    "duration": "22 daq",
    "status": "Tugallangan",
    "description": "'Shinkai Academy #50' — Sci-Fi yo‘nalishidagi 2010-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "",
    "isTop10": false,
    "popularity": 750,
    "accent": "#e11d48",
    "secondary": "#7c3aed"
  },
  {
    "id": 51,
    "title": "Crimson Zero #51",
    "jpTitle": "CrimsonのZero (51)",
    "genre": "Sports",
    "genres": [
      "Sports",
      "Action"
    ],
    "year": 2023,
    "rating": 7.2,
    "episodes": 24,
    "duration": "23 daq",
    "status": "Davom etmoqda",
    "description": "'Crimson Zero #51' — Sports yo‘nalishidagi 2023-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "https://www.crunchyroll.com",
    "isTop10": false,
    "popularity": 748,
    "accent": "#f97316",
    "secondary": "#2563eb"
  },
  {
    "id": 52,
    "title": "Gekkou Horizon #52",
    "jpTitle": "GekkouのHorizon (52)",
    "genre": "Isekai",
    "genres": [
      "Isekai",
      "Mystery"
    ],
    "year": 2007,
    "rating": 6.9,
    "episodes": 12,
    "duration": "24 daq",
    "status": "Tugallangan",
    "description": "'Gekkou Horizon #52' — Isekai yo‘nalishidagi 2007-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "",
    "isTop10": false,
    "popularity": 746,
    "accent": "#0ea5e9",
    "secondary": "#eab308"
  },
  {
    "id": 53,
    "title": "Ryuuou Requiem #53",
    "jpTitle": "RyuuouのRequiem (53)",
    "genre": "Supernatural",
    "genres": [
      "Supernatural",
      "Historical"
    ],
    "year": 2020,
    "rating": 9.2,
    "episodes": 41,
    "duration": "25 daq",
    "status": "Davom etmoqda",
    "description": "'Ryuuou Requiem #53' — Supernatural yo‘nalishidagi 2020-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "https://www.crunchyroll.com",
    "isTop10": false,
    "popularity": 744,
    "accent": "#10b981",
    "secondary": "#ec4899"
  },
  {
    "id": 54,
    "title": "Kaze no Mirage #54",
    "jpTitle": "Kaze noのMirage (54)",
    "genre": "Psychological",
    "genres": [
      "Psychological",
      "Adventure"
    ],
    "year": 2004,
    "rating": 8.9,
    "episodes": 24,
    "duration": "26 daq",
    "status": "Tugallangan",
    "description": "'Kaze no Mirage #54' — Psychological yo‘nalishidagi 2004-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "",
    "isTop10": false,
    "popularity": 742,
    "accent": "#8b5cf6",
    "secondary": "#ec4899"
  },
  {
    "id": 55,
    "title": "Astral Legends #55",
    "jpTitle": "AstralのLegends (55)",
    "genre": "Historical",
    "genres": [
      "Historical",
      "Thriller"
    ],
    "year": 2017,
    "rating": 8.6,
    "episodes": 43,
    "duration": "22 daq",
    "status": "Davom etmoqda",
    "description": "'Astral Legends #55' — Historical yo‘nalishidagi 2017-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "https://www.crunchyroll.com",
    "isTop10": false,
    "popularity": 740,
    "accent": "#a855f7",
    "secondary": "#64748b"
  },
  {
    "id": 56,
    "title": "Sora no Sanctuary #56",
    "jpTitle": "Sora noのSanctuary (56)",
    "genre": "School",
    "genres": [
      "School"
    ],
    "year": 2001,
    "rating": 8.3,
    "episodes": 12,
    "duration": "23 daq",
    "status": "Tugallangan",
    "description": "'Sora no Sanctuary #56' — School yo‘nalishidagi 2001-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "",
    "isTop10": false,
    "popularity": 738,
    "accent": "#3b82f6",
    "secondary": "#8b5cf6"
  },
  {
    "id": 57,
    "title": "Aoi Protocol #57",
    "jpTitle": "AoiのProtocol (57)",
    "genre": "Music",
    "genres": [
      "Music",
      "Comedy"
    ],
    "year": 2014,
    "rating": 8.0,
    "episodes": 24,
    "duration": "24 daq",
    "status": "Davom etmoqda",
    "description": "'Aoi Protocol #57' — Music yo‘nalishidagi 2014-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "https://www.crunchyroll.com",
    "isTop10": false,
    "popularity": 736,
    "accent": "#ef4444",
    "secondary": "#334155"
  },
  {
    "id": 58,
    "title": "Mugen Paradox #58",
    "jpTitle": "MugenのParadox (58)",
    "genre": "Slice of Life",
    "genres": [
      "Slice of Life",
      "Sci-Fi"
    ],
    "year": 1998,
    "rating": 7.7,
    "episodes": 46,
    "duration": "25 daq",
    "status": "Tugallangan",
    "description": "'Mugen Paradox #58' — Slice of Life yo‘nalishidagi 1998-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "",
    "isTop10": false,
    "popularity": 734,
    "accent": "#f59e0b",
    "secondary": "#06b6d4"
  },
  {
    "id": 59,
    "title": "Valkyrie Eclipse #59",
    "jpTitle": "ValkyrieのEclipse (59)",
    "genre": "Martial Arts",
    "genres": [
      "Martial Arts",
      "Music"
    ],
    "year": 2011,
    "rating": 7.4,
    "episodes": 47,
    "duration": "26 daq",
    "status": "Davom etmoqda",
    "description": "'Valkyrie Eclipse #59' — Martial Arts yo‘nalishidagi 2011-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "https://www.crunchyroll.com",
    "isTop10": false,
    "popularity": 732,
    "accent": "#eab308",
    "secondary": "#dc2626"
  },
  {
    "id": 60,
    "title": "Akatsuki Chronicles #60",
    "jpTitle": "AkatsukiのChronicles (60)",
    "genre": "Mecha",
    "genres": [
      "Mecha",
      "Romance"
    ],
    "year": 2024,
    "rating": 7.1,
    "episodes": 12,
    "duration": "22 daq",
    "status": "Davom etmoqda",
    "description": "'Akatsuki Chronicles #60' — Mecha yo‘nalishidagi 2024-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "",
    "isTop10": false,
    "popularity": 730,
    "accent": "#e11d48",
    "secondary": "#7c3aed"
  },
  {
    "id": 61,
    "title": "Mirai Arena #61",
    "jpTitle": "MiraiのArena (61)",
    "genre": "Action",
    "genres": [
      "Action",
      "Sports"
    ],
    "year": 2008,
    "rating": 9.2,
    "episodes": 49,
    "duration": "23 daq",
    "status": "Davom etmoqda",
    "description": "'Mirai Arena #61' — Action yo‘nalishidagi 2008-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "https://www.crunchyroll.com",
    "isTop10": false,
    "popularity": 728,
    "accent": "#f97316",
    "secondary": "#2563eb"
  },
  {
    "id": 62,
    "title": "Kuroi Odyssey #62",
    "jpTitle": "KuroiのOdyssey (62)",
    "genre": "Adventure",
    "genres": [
      "Adventure",
      "Slice of Life"
    ],
    "year": 2021,
    "rating": 9.1,
    "episodes": 50,
    "duration": "24 daq",
    "status": "Tugallangan",
    "description": "'Kuroi Odyssey #62' — Adventure yo‘nalishidagi 2021-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "",
    "isTop10": false,
    "popularity": 726,
    "accent": "#0ea5e9",
    "secondary": "#eab308"
  },
  {
    "id": 63,
    "title": "Bakuen Vanguard #63",
    "jpTitle": "BakuenのVanguard (63)",
    "genre": "Comedy",
    "genres": [
      "Comedy",
      "Fantasy"
    ],
    "year": 2005,
    "rating": 8.8,
    "episodes": 24,
    "duration": "25 daq",
    "status": "Davom etmoqda",
    "description": "'Bakuen Vanguard #63' — Comedy yo‘nalishidagi 2005-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "https://www.crunchyroll.com",
    "isTop10": false,
    "popularity": 724,
    "accent": "#10b981",
    "secondary": "#ec4899"
  },
  {
    "id": 64,
    "title": "Eclipse Symphony #64",
    "jpTitle": "EclipseのSymphony (64)",
    "genre": "Romance",
    "genres": [
      "Romance",
      "Isekai"
    ],
    "year": 2018,
    "rating": 8.5,
    "episodes": 12,
    "duration": "26 daq",
    "status": "Tugallangan",
    "description": "'Eclipse Symphony #64' — Romance yo‘nalishidagi 2018-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "",
    "isTop10": false,
    "popularity": 722,
    "accent": "#8b5cf6",
    "secondary": "#ec4899"
  },
  {
    "id": 65,
    "title": "Shinobi Destiny #65",
    "jpTitle": "ShinobiのDestiny (65)",
    "genre": "Fantasy",
    "genres": [
      "Fantasy",
      "Martial Arts"
    ],
    "year": 2002,
    "rating": 8.2,
    "episodes": 53,
    "duration": "22 daq",
    "status": "Davom etmoqda",
    "description": "'Shinobi Destiny #65' — Fantasy yo‘nalishidagi 2002-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "https://www.crunchyroll.com",
    "isTop10": false,
    "popularity": 720,
    "accent": "#a855f7",
    "secondary": "#64748b"
  },
  {
    "id": 66,
    "title": "Tsubasa Frontier #66",
    "jpTitle": "TsubasaのFrontier (66)",
    "genre": "Horror",
    "genres": [
      "Horror"
    ],
    "year": 2015,
    "rating": 7.9,
    "episodes": 24,
    "duration": "23 daq",
    "status": "Tugallangan",
    "description": "'Tsubasa Frontier #66' — Horror yo‘nalishidagi 2015-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "",
    "isTop10": false,
    "popularity": 718,
    "accent": "#3b82f6",
    "secondary": "#8b5cf6"
  },
  {
    "id": 67,
    "title": "Tsuki no Spiral #67",
    "jpTitle": "Tsuki noのSpiral (67)",
    "genre": "Drama",
    "genres": [
      "Drama",
      "Supernatural"
    ],
    "year": 1999,
    "rating": 7.6,
    "episodes": 55,
    "duration": "24 daq",
    "status": "Davom etmoqda",
    "description": "'Tsuki no Spiral #67' — Drama yo‘nalishidagi 1999-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "https://www.crunchyroll.com",
    "isTop10": false,
    "popularity": 716,
    "accent": "#ef4444",
    "secondary": "#334155"
  },
  {
    "id": 68,
    "title": "Phantom Genesis #68",
    "jpTitle": "PhantomのGenesis (68)",
    "genre": "Mystery",
    "genres": [
      "Mystery",
      "Mecha"
    ],
    "year": 2012,
    "rating": 7.3,
    "episodes": 12,
    "duration": "25 daq",
    "status": "Tugallangan",
    "description": "'Phantom Genesis #68' — Mystery yo‘nalishidagi 2012-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "",
    "isTop10": false,
    "popularity": 714,
    "accent": "#f59e0b",
    "secondary": "#06b6d4"
  },
  {
    "id": 69,
    "title": "Yoru no Ascension #69",
    "jpTitle": "Yoru noのAscension (69)",
    "genre": "Thriller",
    "genres": [
      "Thriller",
      "Drama"
    ],
    "year": 2025,
    "rating": 7.0,
    "episodes": 24,
    "duration": "26 daq",
    "status": "Davom etmoqda",
    "description": "'Yoru no Ascension #69' — Thriller yo‘nalishidagi 2025-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "https://www.crunchyroll.com",
    "isTop10": false,
    "popularity": 712,
    "accent": "#eab308",
    "secondary": "#dc2626"
  },
  {
    "id": 70,
    "title": "Kagerou Academy #70",
    "jpTitle": "KagerouのAcademy (70)",
    "genre": "Sci-Fi",
    "genres": [
      "Sci-Fi",
      "Psychological"
    ],
    "year": 2009,
    "rating": 9.3,
    "episodes": 58,
    "duration": "22 daq",
    "status": "Tugallangan",
    "description": "'Kagerou Academy #70' — Sci-Fi yo‘nalishidagi 2009-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "",
    "isTop10": false,
    "popularity": 710,
    "accent": "#e11d48",
    "secondary": "#7c3aed"
  },
  {
    "id": 71,
    "title": "Seirei Zero #71",
    "jpTitle": "SeireiのZero (71)",
    "genre": "Sports",
    "genres": [
      "Sports",
      "Action"
    ],
    "year": 2022,
    "rating": 9.0,
    "episodes": 59,
    "duration": "23 daq",
    "status": "Davom etmoqda",
    "description": "'Seirei Zero #71' — Sports yo‘nalishidagi 2022-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "https://www.crunchyroll.com",
    "isTop10": false,
    "popularity": 708,
    "accent": "#f97316",
    "secondary": "#2563eb"
  },
  {
    "id": 72,
    "title": "Chrono Horizon #72",
    "jpTitle": "ChronoのHorizon (72)",
    "genre": "Isekai",
    "genres": [
      "Isekai",
      "Mystery"
    ],
    "year": 2006,
    "rating": 8.7,
    "episodes": 12,
    "duration": "24 daq",
    "status": "Tugallangan",
    "description": "'Chrono Horizon #72' — Isekai yo‘nalishidagi 2006-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "",
    "isTop10": false,
    "popularity": 706,
    "accent": "#0ea5e9",
    "secondary": "#eab308"
  },
  {
    "id": 73,
    "title": "Kurogane Requiem #73",
    "jpTitle": "KuroganeのRequiem (73)",
    "genre": "Supernatural",
    "genres": [
      "Supernatural",
      "Historical"
    ],
    "year": 2019,
    "rating": 8.4,
    "episodes": 61,
    "duration": "25 daq",
    "status": "Davom etmoqda",
    "description": "'Kurogane Requiem #73' — Supernatural yo‘nalishidagi 2019-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "https://www.crunchyroll.com",
    "isTop10": false,
    "popularity": 704,
    "accent": "#10b981",
    "secondary": "#ec4899"
  },
  {
    "id": 74,
    "title": "Hoshi no Mirage #74",
    "jpTitle": "Hoshi noのMirage (74)",
    "genre": "Psychological",
    "genres": [
      "Psychological",
      "Adventure"
    ],
    "year": 2003,
    "rating": 8.1,
    "episodes": 62,
    "duration": "26 daq",
    "status": "Tugallangan",
    "description": "'Hoshi no Mirage #74' — Psychological yo‘nalishidagi 2003-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "",
    "isTop10": false,
    "popularity": 702,
    "accent": "#8b5cf6",
    "secondary": "#ec4899"
  },
  {
    "id": 75,
    "title": "Shiroki Legends #75",
    "jpTitle": "ShirokiのLegends (75)",
    "genre": "Historical",
    "genres": [
      "Historical",
      "Thriller"
    ],
    "year": 2016,
    "rating": 7.8,
    "episodes": 24,
    "duration": "22 daq",
    "status": "Davom etmoqda",
    "description": "'Shiroki Legends #75' — Historical yo‘nalishidagi 2016-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "https://www.crunchyroll.com",
    "isTop10": false,
    "popularity": 700,
    "accent": "#a855f7",
    "secondary": "#64748b"
  },
  {
    "id": 76,
    "title": "Rinne Sanctuary #76",
    "jpTitle": "RinneのSanctuary (76)",
    "genre": "School",
    "genres": [
      "School"
    ],
    "year": 2000,
    "rating": 7.5,
    "episodes": 12,
    "duration": "23 daq",
    "status": "Tugallangan",
    "description": "'Rinne Sanctuary #76' — School yo‘nalishidagi 2000-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "",
    "isTop10": false,
    "popularity": 698,
    "accent": "#3b82f6",
    "secondary": "#8b5cf6"
  },
  {
    "id": 77,
    "title": "Omega Protocol #77",
    "jpTitle": "OmegaのProtocol (77)",
    "genre": "Music",
    "genres": [
      "Music",
      "Comedy"
    ],
    "year": 2013,
    "rating": 7.2,
    "episodes": 65,
    "duration": "24 daq",
    "status": "Davom etmoqda",
    "description": "'Omega Protocol #77' — Music yo‘nalishidagi 2013-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "https://www.crunchyroll.com",
    "isTop10": false,
    "popularity": 696,
    "accent": "#ef4444",
    "secondary": "#334155"
  },
  {
    "id": 78,
    "title": "Kensei Paradox #78",
    "jpTitle": "KenseiのParadox (78)",
    "genre": "Slice of Life",
    "genres": [
      "Slice of Life",
      "Sci-Fi"
    ],
    "year": 2026,
    "rating": 6.9,
    "episodes": 24,
    "duration": "25 daq",
    "status": "Davom etmoqda",
    "description": "'Kensei Paradox #78' — Slice of Life yo‘nalishidagi 2026-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "",
    "isTop10": false,
    "popularity": 694,
    "accent": "#f59e0b",
    "secondary": "#06b6d4"
  },
  {
    "id": 79,
    "title": "Hana no Eclipse #79",
    "jpTitle": "Hana noのEclipse (79)",
    "genre": "Martial Arts",
    "genres": [
      "Martial Arts",
      "Music"
    ],
    "year": 2010,
    "rating": 9.2,
    "episodes": 67,
    "duration": "26 daq",
    "status": "Davom etmoqda",
    "description": "'Hana no Eclipse #79' — Martial Arts yo‘nalishidagi 2010-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "https://www.crunchyroll.com",
    "isTop10": false,
    "popularity": 692,
    "accent": "#eab308",
    "secondary": "#dc2626"
  },
  {
    "id": 80,
    "title": "Shinkai Chronicles #80",
    "jpTitle": "ShinkaiのChronicles (80)",
    "genre": "Mecha",
    "genres": [
      "Mecha",
      "Romance"
    ],
    "year": 2023,
    "rating": 8.9,
    "episodes": 12,
    "duration": "22 daq",
    "status": "Tugallangan",
    "description": "'Shinkai Chronicles #80' — Mecha yo‘nalishidagi 2023-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "",
    "isTop10": false,
    "popularity": 690,
    "accent": "#e11d48",
    "secondary": "#7c3aed"
  },
  {
    "id": 81,
    "title": "Crimson Arena #81",
    "jpTitle": "CrimsonのArena (81)",
    "genre": "Action",
    "genres": [
      "Action",
      "Sports"
    ],
    "year": 2007,
    "rating": 8.6,
    "episodes": 24,
    "duration": "23 daq",
    "status": "Davom etmoqda",
    "description": "'Crimson Arena #81' — Action yo‘nalishidagi 2007-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "https://www.crunchyroll.com",
    "isTop10": false,
    "popularity": 688,
    "accent": "#f97316",
    "secondary": "#2563eb"
  },
  {
    "id": 82,
    "title": "Gekkou Odyssey #82",
    "jpTitle": "GekkouのOdyssey (82)",
    "genre": "Adventure",
    "genres": [
      "Adventure",
      "Slice of Life"
    ],
    "year": 2020,
    "rating": 8.3,
    "episodes": 70,
    "duration": "24 daq",
    "status": "Tugallangan",
    "description": "'Gekkou Odyssey #82' — Adventure yo‘nalishidagi 2020-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "",
    "isTop10": false,
    "popularity": 686,
    "accent": "#0ea5e9",
    "secondary": "#eab308"
  },
  {
    "id": 83,
    "title": "Ryuuou Vanguard #83",
    "jpTitle": "RyuuouのVanguard (83)",
    "genre": "Comedy",
    "genres": [
      "Comedy",
      "Fantasy"
    ],
    "year": 2004,
    "rating": 8.0,
    "episodes": 71,
    "duration": "25 daq",
    "status": "Davom etmoqda",
    "description": "'Ryuuou Vanguard #83' — Comedy yo‘nalishidagi 2004-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "https://www.crunchyroll.com",
    "isTop10": false,
    "popularity": 684,
    "accent": "#10b981",
    "secondary": "#ec4899"
  },
  {
    "id": 84,
    "title": "Kaze no Symphony #84",
    "jpTitle": "Kaze noのSymphony (84)",
    "genre": "Romance",
    "genres": [
      "Romance",
      "Isekai"
    ],
    "year": 2017,
    "rating": 7.7,
    "episodes": 12,
    "duration": "26 daq",
    "status": "Tugallangan",
    "description": "'Kaze no Symphony #84' — Romance yo‘nalishidagi 2017-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "",
    "isTop10": false,
    "popularity": 682,
    "accent": "#8b5cf6",
    "secondary": "#ec4899"
  },
  {
    "id": 85,
    "title": "Astral Destiny #85",
    "jpTitle": "AstralのDestiny (85)",
    "genre": "Fantasy",
    "genres": [
      "Fantasy",
      "Martial Arts"
    ],
    "year": 2001,
    "rating": 7.4,
    "episodes": 73,
    "duration": "22 daq",
    "status": "Davom etmoqda",
    "description": "'Astral Destiny #85' — Fantasy yo‘nalishidagi 2001-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "https://www.crunchyroll.com",
    "isTop10": false,
    "popularity": 680,
    "accent": "#a855f7",
    "secondary": "#64748b"
  },
  {
    "id": 86,
    "title": "Sora no Frontier #86",
    "jpTitle": "Sora noのFrontier (86)",
    "genre": "Horror",
    "genres": [
      "Horror"
    ],
    "year": 2014,
    "rating": 7.1,
    "episodes": 74,
    "duration": "23 daq",
    "status": "Tugallangan",
    "description": "'Sora no Frontier #86' — Horror yo‘nalishidagi 2014-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "",
    "isTop10": false,
    "popularity": 678,
    "accent": "#3b82f6",
    "secondary": "#8b5cf6"
  },
  {
    "id": 87,
    "title": "Aoi Spiral #87",
    "jpTitle": "AoiのSpiral (87)",
    "genre": "Drama",
    "genres": [
      "Drama",
      "Supernatural"
    ],
    "year": 1998,
    "rating": 9.2,
    "episodes": 24,
    "duration": "24 daq",
    "status": "Davom etmoqda",
    "description": "'Aoi Spiral #87' — Drama yo‘nalishidagi 1998-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "https://www.crunchyroll.com",
    "isTop10": false,
    "popularity": 676,
    "accent": "#ef4444",
    "secondary": "#334155"
  },
  {
    "id": 88,
    "title": "Mugen Genesis #88",
    "jpTitle": "MugenのGenesis (88)",
    "genre": "Mystery",
    "genres": [
      "Mystery",
      "Mecha"
    ],
    "year": 2011,
    "rating": 9.1,
    "episodes": 12,
    "duration": "25 daq",
    "status": "Tugallangan",
    "description": "'Mugen Genesis #88' — Mystery yo‘nalishidagi 2011-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "",
    "isTop10": false,
    "popularity": 674,
    "accent": "#f59e0b",
    "secondary": "#06b6d4"
  },
  {
    "id": 89,
    "title": "Valkyrie Ascension #89",
    "jpTitle": "ValkyrieのAscension (89)",
    "genre": "Thriller",
    "genres": [
      "Thriller",
      "Drama"
    ],
    "year": 2024,
    "rating": 8.8,
    "episodes": 77,
    "duration": "26 daq",
    "status": "Davom etmoqda",
    "description": "'Valkyrie Ascension #89' — Thriller yo‘nalishidagi 2024-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "https://www.crunchyroll.com",
    "isTop10": false,
    "popularity": 672,
    "accent": "#eab308",
    "secondary": "#dc2626"
  },
  {
    "id": 90,
    "title": "Akatsuki Academy #90",
    "jpTitle": "AkatsukiのAcademy (90)",
    "genre": "Sci-Fi",
    "genres": [
      "Sci-Fi",
      "Psychological"
    ],
    "year": 2008,
    "rating": 8.5,
    "episodes": 24,
    "duration": "22 daq",
    "status": "Tugallangan",
    "description": "'Akatsuki Academy #90' — Sci-Fi yo‘nalishidagi 2008-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "",
    "isTop10": false,
    "popularity": 670,
    "accent": "#e11d48",
    "secondary": "#7c3aed"
  },
  {
    "id": 91,
    "title": "Mirai Zero #91",
    "jpTitle": "MiraiのZero (91)",
    "genre": "Sports",
    "genres": [
      "Sports",
      "Action"
    ],
    "year": 2021,
    "rating": 8.2,
    "episodes": 79,
    "duration": "23 daq",
    "status": "Davom etmoqda",
    "description": "'Mirai Zero #91' — Sports yo‘nalishidagi 2021-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "https://www.crunchyroll.com",
    "isTop10": false,
    "popularity": 668,
    "accent": "#f97316",
    "secondary": "#2563eb"
  },
  {
    "id": 92,
    "title": "Kuroi Horizon #92",
    "jpTitle": "KuroiのHorizon (92)",
    "genre": "Isekai",
    "genres": [
      "Isekai",
      "Mystery"
    ],
    "year": 2005,
    "rating": 7.9,
    "episodes": 12,
    "duration": "24 daq",
    "status": "Tugallangan",
    "description": "'Kuroi Horizon #92' — Isekai yo‘nalishidagi 2005-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "",
    "isTop10": false,
    "popularity": 666,
    "accent": "#0ea5e9",
    "secondary": "#eab308"
  },
  {
    "id": 93,
    "title": "Bakuen Requiem #93",
    "jpTitle": "BakuenのRequiem (93)",
    "genre": "Supernatural",
    "genres": [
      "Supernatural",
      "Historical"
    ],
    "year": 2018,
    "rating": 7.6,
    "episodes": 24,
    "duration": "25 daq",
    "status": "Davom etmoqda",
    "description": "'Bakuen Requiem #93' — Supernatural yo‘nalishidagi 2018-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "https://www.crunchyroll.com",
    "isTop10": false,
    "popularity": 664,
    "accent": "#10b981",
    "secondary": "#ec4899"
  },
  {
    "id": 94,
    "title": "Eclipse Mirage #94",
    "jpTitle": "EclipseのMirage (94)",
    "genre": "Psychological",
    "genres": [
      "Psychological",
      "Adventure"
    ],
    "year": 2002,
    "rating": 7.3,
    "episodes": 82,
    "duration": "26 daq",
    "status": "Tugallangan",
    "description": "'Eclipse Mirage #94' — Psychological yo‘nalishidagi 2002-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "",
    "isTop10": false,
    "popularity": 662,
    "accent": "#8b5cf6",
    "secondary": "#ec4899"
  },
  {
    "id": 95,
    "title": "Shinobi Legends #95",
    "jpTitle": "ShinobiのLegends (95)",
    "genre": "Historical",
    "genres": [
      "Historical",
      "Thriller"
    ],
    "year": 2015,
    "rating": 7.0,
    "episodes": 83,
    "duration": "22 daq",
    "status": "Davom etmoqda",
    "description": "'Shinobi Legends #95' — Historical yo‘nalishidagi 2015-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "https://www.crunchyroll.com",
    "isTop10": false,
    "popularity": 660,
    "accent": "#a855f7",
    "secondary": "#64748b"
  },
  {
    "id": 96,
    "title": "Tsubasa Sanctuary #96",
    "jpTitle": "TsubasaのSanctuary (96)",
    "genre": "School",
    "genres": [
      "School"
    ],
    "year": 1999,
    "rating": 9.3,
    "episodes": 12,
    "duration": "23 daq",
    "status": "Tugallangan",
    "description": "'Tsubasa Sanctuary #96' — School yo‘nalishidagi 1999-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "",
    "isTop10": false,
    "popularity": 658,
    "accent": "#3b82f6",
    "secondary": "#8b5cf6"
  },
  {
    "id": 97,
    "title": "Tsuki no Protocol #97",
    "jpTitle": "Tsuki noのProtocol (97)",
    "genre": "Music",
    "genres": [
      "Music",
      "Comedy"
    ],
    "year": 2012,
    "rating": 9.0,
    "episodes": 37,
    "duration": "24 daq",
    "status": "Davom etmoqda",
    "description": "'Tsuki no Protocol #97' — Music yo‘nalishidagi 2012-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "https://www.crunchyroll.com",
    "isTop10": false,
    "popularity": 656,
    "accent": "#ef4444",
    "secondary": "#334155"
  },
  {
    "id": 98,
    "title": "Phantom Paradox #98",
    "jpTitle": "PhantomのParadox (98)",
    "genre": "Slice of Life",
    "genres": [
      "Slice of Life",
      "Sci-Fi"
    ],
    "year": 2025,
    "rating": 8.7,
    "episodes": 38,
    "duration": "25 daq",
    "status": "Davom etmoqda",
    "description": "'Phantom Paradox #98' — Slice of Life yo‘nalishidagi 2025-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "",
    "isTop10": false,
    "popularity": 654,
    "accent": "#f59e0b",
    "secondary": "#06b6d4"
  },
  {
    "id": 99,
    "title": "Yoru no Eclipse #99",
    "jpTitle": "Yoru noのEclipse (99)",
    "genre": "Martial Arts",
    "genres": [
      "Martial Arts",
      "Music"
    ],
    "year": 2009,
    "rating": 8.4,
    "episodes": 24,
    "duration": "26 daq",
    "status": "Davom etmoqda",
    "description": "'Yoru no Eclipse #99' — Martial Arts yo‘nalishidagi 2009-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "https://www.crunchyroll.com",
    "isTop10": false,
    "popularity": 652,
    "accent": "#eab308",
    "secondary": "#dc2626"
  },
  {
    "id": 100,
    "title": "Kagerou Chronicles #100",
    "jpTitle": "KagerouのChronicles (100)",
    "genre": "Mecha",
    "genres": [
      "Mecha",
      "Romance"
    ],
    "year": 2022,
    "rating": 8.1,
    "episodes": 12,
    "duration": "22 daq",
    "status": "Tugallangan",
    "description": "'Kagerou Chronicles #100' — Mecha yo‘nalishidagi 2022-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "",
    "isTop10": false,
    "popularity": 650,
    "accent": "#e11d48",
    "secondary": "#7c3aed"
  },
  {
    "id": 101,
    "title": "Seirei Arena #101",
    "jpTitle": "SeireiのArena (101)",
    "genre": "Action",
    "genres": [
      "Action",
      "Sports"
    ],
    "year": 2006,
    "rating": 7.8,
    "episodes": 41,
    "duration": "23 daq",
    "status": "Davom etmoqda",
    "description": "'Seirei Arena #101' — Action yo‘nalishidagi 2006-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "https://www.crunchyroll.com",
    "isTop10": false,
    "popularity": 648,
    "accent": "#f97316",
    "secondary": "#2563eb"
  },
  {
    "id": 102,
    "title": "Chrono Odyssey #102",
    "jpTitle": "ChronoのOdyssey (102)",
    "genre": "Adventure",
    "genres": [
      "Adventure",
      "Slice of Life"
    ],
    "year": 2019,
    "rating": 7.5,
    "episodes": 24,
    "duration": "24 daq",
    "status": "Tugallangan",
    "description": "'Chrono Odyssey #102' — Adventure yo‘nalishidagi 2019-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "",
    "isTop10": false,
    "popularity": 646,
    "accent": "#0ea5e9",
    "secondary": "#eab308"
  },
  {
    "id": 103,
    "title": "Kurogane Vanguard #103",
    "jpTitle": "KuroganeのVanguard (103)",
    "genre": "Comedy",
    "genres": [
      "Comedy",
      "Fantasy"
    ],
    "year": 2003,
    "rating": 7.2,
    "episodes": 43,
    "duration": "25 daq",
    "status": "Davom etmoqda",
    "description": "'Kurogane Vanguard #103' — Comedy yo‘nalishidagi 2003-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "https://www.crunchyroll.com",
    "isTop10": false,
    "popularity": 644,
    "accent": "#10b981",
    "secondary": "#ec4899"
  },
  {
    "id": 104,
    "title": "Hoshi no Symphony #104",
    "jpTitle": "Hoshi noのSymphony (104)",
    "genre": "Romance",
    "genres": [
      "Romance",
      "Isekai"
    ],
    "year": 2016,
    "rating": 6.9,
    "episodes": 12,
    "duration": "26 daq",
    "status": "Tugallangan",
    "description": "'Hoshi no Symphony #104' — Romance yo‘nalishidagi 2016-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "",
    "isTop10": false,
    "popularity": 642,
    "accent": "#8b5cf6",
    "secondary": "#ec4899"
  },
  {
    "id": 105,
    "title": "Shiroki Destiny #105",
    "jpTitle": "ShirokiのDestiny (105)",
    "genre": "Fantasy",
    "genres": [
      "Fantasy",
      "Martial Arts"
    ],
    "year": 2000,
    "rating": 9.2,
    "episodes": 24,
    "duration": "22 daq",
    "status": "Davom etmoqda",
    "description": "'Shiroki Destiny #105' — Fantasy yo‘nalishidagi 2000-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "https://www.crunchyroll.com",
    "isTop10": false,
    "popularity": 640,
    "accent": "#a855f7",
    "secondary": "#64748b"
  },
  {
    "id": 106,
    "title": "Rinne Frontier #106",
    "jpTitle": "RinneのFrontier (106)",
    "genre": "Horror",
    "genres": [
      "Horror"
    ],
    "year": 2013,
    "rating": 8.9,
    "episodes": 46,
    "duration": "23 daq",
    "status": "Tugallangan",
    "description": "'Rinne Frontier #106' — Horror yo‘nalishidagi 2013-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "",
    "isTop10": false,
    "popularity": 638,
    "accent": "#3b82f6",
    "secondary": "#8b5cf6"
  },
  {
    "id": 107,
    "title": "Omega Spiral #107",
    "jpTitle": "OmegaのSpiral (107)",
    "genre": "Drama",
    "genres": [
      "Drama",
      "Supernatural"
    ],
    "year": 2026,
    "rating": 8.6,
    "episodes": 47,
    "duration": "24 daq",
    "status": "Davom etmoqda",
    "description": "'Omega Spiral #107' — Drama yo‘nalishidagi 2026-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "https://www.crunchyroll.com",
    "isTop10": false,
    "popularity": 636,
    "accent": "#ef4444",
    "secondary": "#334155"
  },
  {
    "id": 108,
    "title": "Kensei Genesis #108",
    "jpTitle": "KenseiのGenesis (108)",
    "genre": "Mystery",
    "genres": [
      "Mystery",
      "Mecha"
    ],
    "year": 2010,
    "rating": 8.3,
    "episodes": 12,
    "duration": "25 daq",
    "status": "Tugallangan",
    "description": "'Kensei Genesis #108' — Mystery yo‘nalishidagi 2010-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "",
    "isTop10": false,
    "popularity": 634,
    "accent": "#f59e0b",
    "secondary": "#06b6d4"
  },
  {
    "id": 109,
    "title": "Hana no Ascension #109",
    "jpTitle": "Hana noのAscension (109)",
    "genre": "Thriller",
    "genres": [
      "Thriller",
      "Drama"
    ],
    "year": 2023,
    "rating": 8.0,
    "episodes": 49,
    "duration": "26 daq",
    "status": "Davom etmoqda",
    "description": "'Hana no Ascension #109' — Thriller yo‘nalishidagi 2023-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "https://www.crunchyroll.com",
    "isTop10": false,
    "popularity": 632,
    "accent": "#eab308",
    "secondary": "#dc2626"
  },
  {
    "id": 110,
    "title": "Shinkai Academy #110",
    "jpTitle": "ShinkaiのAcademy (110)",
    "genre": "Sci-Fi",
    "genres": [
      "Sci-Fi",
      "Psychological"
    ],
    "year": 2007,
    "rating": 7.7,
    "episodes": 50,
    "duration": "22 daq",
    "status": "Tugallangan",
    "description": "'Shinkai Academy #110' — Sci-Fi yo‘nalishidagi 2007-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "",
    "isTop10": false,
    "popularity": 630,
    "accent": "#e11d48",
    "secondary": "#7c3aed"
  },
  {
    "id": 111,
    "title": "Crimson Zero #111",
    "jpTitle": "CrimsonのZero (111)",
    "genre": "Sports",
    "genres": [
      "Sports",
      "Action"
    ],
    "year": 2020,
    "rating": 7.4,
    "episodes": 24,
    "duration": "23 daq",
    "status": "Davom etmoqda",
    "description": "'Crimson Zero #111' — Sports yo‘nalishidagi 2020-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "https://www.crunchyroll.com",
    "isTop10": false,
    "popularity": 628,
    "accent": "#f97316",
    "secondary": "#2563eb"
  },
  {
    "id": 112,
    "title": "Gekkou Horizon #112",
    "jpTitle": "GekkouのHorizon (112)",
    "genre": "Isekai",
    "genres": [
      "Isekai",
      "Mystery"
    ],
    "year": 2004,
    "rating": 7.1,
    "episodes": 12,
    "duration": "24 daq",
    "status": "Tugallangan",
    "description": "'Gekkou Horizon #112' — Isekai yo‘nalishidagi 2004-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "",
    "isTop10": false,
    "popularity": 626,
    "accent": "#0ea5e9",
    "secondary": "#eab308"
  },
  {
    "id": 113,
    "title": "Ryuuou Requiem #113",
    "jpTitle": "RyuuouのRequiem (113)",
    "genre": "Supernatural",
    "genres": [
      "Supernatural",
      "Historical"
    ],
    "year": 2017,
    "rating": 9.2,
    "episodes": 53,
    "duration": "25 daq",
    "status": "Davom etmoqda",
    "description": "'Ryuuou Requiem #113' — Supernatural yo‘nalishidagi 2017-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "https://www.crunchyroll.com",
    "isTop10": false,
    "popularity": 624,
    "accent": "#10b981",
    "secondary": "#ec4899"
  },
  {
    "id": 114,
    "title": "Kaze no Mirage #114",
    "jpTitle": "Kaze noのMirage (114)",
    "genre": "Psychological",
    "genres": [
      "Psychological",
      "Adventure"
    ],
    "year": 2001,
    "rating": 9.1,
    "episodes": 24,
    "duration": "26 daq",
    "status": "Tugallangan",
    "description": "'Kaze no Mirage #114' — Psychological yo‘nalishidagi 2001-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "",
    "isTop10": false,
    "popularity": 622,
    "accent": "#8b5cf6",
    "secondary": "#ec4899"
  },
  {
    "id": 115,
    "title": "Astral Legends #115",
    "jpTitle": "AstralのLegends (115)",
    "genre": "Historical",
    "genres": [
      "Historical",
      "Thriller"
    ],
    "year": 2014,
    "rating": 8.8,
    "episodes": 55,
    "duration": "22 daq",
    "status": "Davom etmoqda",
    "description": "'Astral Legends #115' — Historical yo‘nalishidagi 2014-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "https://www.crunchyroll.com",
    "isTop10": false,
    "popularity": 620,
    "accent": "#a855f7",
    "secondary": "#64748b"
  },
  {
    "id": 116,
    "title": "Sora no Sanctuary #116",
    "jpTitle": "Sora noのSanctuary (116)",
    "genre": "School",
    "genres": [
      "School"
    ],
    "year": 1998,
    "rating": 8.5,
    "episodes": 12,
    "duration": "23 daq",
    "status": "Tugallangan",
    "description": "'Sora no Sanctuary #116' — School yo‘nalishidagi 1998-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "",
    "isTop10": false,
    "popularity": 618,
    "accent": "#3b82f6",
    "secondary": "#8b5cf6"
  },
  {
    "id": 117,
    "title": "Aoi Protocol #117",
    "jpTitle": "AoiのProtocol (117)",
    "genre": "Music",
    "genres": [
      "Music",
      "Comedy"
    ],
    "year": 2011,
    "rating": 8.2,
    "episodes": 24,
    "duration": "24 daq",
    "status": "Davom etmoqda",
    "description": "'Aoi Protocol #117' — Music yo‘nalishidagi 2011-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "https://www.crunchyroll.com",
    "isTop10": false,
    "popularity": 616,
    "accent": "#ef4444",
    "secondary": "#334155"
  },
  {
    "id": 118,
    "title": "Mugen Paradox #118",
    "jpTitle": "MugenのParadox (118)",
    "genre": "Slice of Life",
    "genres": [
      "Slice of Life",
      "Sci-Fi"
    ],
    "year": 2024,
    "rating": 7.9,
    "episodes": 58,
    "duration": "25 daq",
    "status": "Davom etmoqda",
    "description": "'Mugen Paradox #118' — Slice of Life yo‘nalishidagi 2024-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "",
    "isTop10": false,
    "popularity": 614,
    "accent": "#f59e0b",
    "secondary": "#06b6d4"
  },
  {
    "id": 119,
    "title": "Valkyrie Eclipse #119",
    "jpTitle": "ValkyrieのEclipse (119)",
    "genre": "Martial Arts",
    "genres": [
      "Martial Arts",
      "Music"
    ],
    "year": 2008,
    "rating": 7.6,
    "episodes": 59,
    "duration": "26 daq",
    "status": "Davom etmoqda",
    "description": "'Valkyrie Eclipse #119' — Martial Arts yo‘nalishidagi 2008-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "https://www.crunchyroll.com",
    "isTop10": false,
    "popularity": 612,
    "accent": "#eab308",
    "secondary": "#dc2626"
  },
  {
    "id": 120,
    "title": "Akatsuki Chronicles #120",
    "jpTitle": "AkatsukiのChronicles (120)",
    "genre": "Mecha",
    "genres": [
      "Mecha",
      "Romance"
    ],
    "year": 2021,
    "rating": 7.3,
    "episodes": 12,
    "duration": "22 daq",
    "status": "Tugallangan",
    "description": "'Akatsuki Chronicles #120' — Mecha yo‘nalishidagi 2021-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "",
    "isTop10": false,
    "popularity": 610,
    "accent": "#e11d48",
    "secondary": "#7c3aed"
  },
  {
    "id": 121,
    "title": "Mirai Arena #121",
    "jpTitle": "MiraiのArena (121)",
    "genre": "Action",
    "genres": [
      "Action",
      "Sports"
    ],
    "year": 2005,
    "rating": 7.0,
    "episodes": 61,
    "duration": "23 daq",
    "status": "Davom etmoqda",
    "description": "'Mirai Arena #121' — Action yo‘nalishidagi 2005-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "https://www.crunchyroll.com",
    "isTop10": false,
    "popularity": 608,
    "accent": "#f97316",
    "secondary": "#2563eb"
  },
  {
    "id": 122,
    "title": "Kuroi Odyssey #122",
    "jpTitle": "KuroiのOdyssey (122)",
    "genre": "Adventure",
    "genres": [
      "Adventure",
      "Slice of Life"
    ],
    "year": 2018,
    "rating": 9.3,
    "episodes": 62,
    "duration": "24 daq",
    "status": "Tugallangan",
    "description": "'Kuroi Odyssey #122' — Adventure yo‘nalishidagi 2018-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "",
    "isTop10": false,
    "popularity": 606,
    "accent": "#0ea5e9",
    "secondary": "#eab308"
  },
  {
    "id": 123,
    "title": "Bakuen Vanguard #123",
    "jpTitle": "BakuenのVanguard (123)",
    "genre": "Comedy",
    "genres": [
      "Comedy",
      "Fantasy"
    ],
    "year": 2002,
    "rating": 9.0,
    "episodes": 24,
    "duration": "25 daq",
    "status": "Davom etmoqda",
    "description": "'Bakuen Vanguard #123' — Comedy yo‘nalishidagi 2002-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "https://www.crunchyroll.com",
    "isTop10": false,
    "popularity": 604,
    "accent": "#10b981",
    "secondary": "#ec4899"
  },
  {
    "id": 124,
    "title": "Eclipse Symphony #124",
    "jpTitle": "EclipseのSymphony (124)",
    "genre": "Romance",
    "genres": [
      "Romance",
      "Isekai"
    ],
    "year": 2015,
    "rating": 8.7,
    "episodes": 12,
    "duration": "26 daq",
    "status": "Tugallangan",
    "description": "'Eclipse Symphony #124' — Romance yo‘nalishidagi 2015-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "",
    "isTop10": false,
    "popularity": 602,
    "accent": "#8b5cf6",
    "secondary": "#ec4899"
  },
  {
    "id": 125,
    "title": "Shinobi Destiny #125",
    "jpTitle": "ShinobiのDestiny (125)",
    "genre": "Fantasy",
    "genres": [
      "Fantasy",
      "Martial Arts"
    ],
    "year": 1999,
    "rating": 8.4,
    "episodes": 65,
    "duration": "22 daq",
    "status": "Davom etmoqda",
    "description": "'Shinobi Destiny #125' — Fantasy yo‘nalishidagi 1999-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "https://www.crunchyroll.com",
    "isTop10": false,
    "popularity": 600,
    "accent": "#a855f7",
    "secondary": "#64748b"
  },
  {
    "id": 126,
    "title": "Tsubasa Frontier #126",
    "jpTitle": "TsubasaのFrontier (126)",
    "genre": "Horror",
    "genres": [
      "Horror"
    ],
    "year": 2012,
    "rating": 8.1,
    "episodes": 24,
    "duration": "23 daq",
    "status": "Tugallangan",
    "description": "'Tsubasa Frontier #126' — Horror yo‘nalishidagi 2012-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "",
    "isTop10": false,
    "popularity": 598,
    "accent": "#3b82f6",
    "secondary": "#8b5cf6"
  },
  {
    "id": 127,
    "title": "Tsuki no Spiral #127",
    "jpTitle": "Tsuki noのSpiral (127)",
    "genre": "Drama",
    "genres": [
      "Drama",
      "Supernatural"
    ],
    "year": 2025,
    "rating": 7.8,
    "episodes": 67,
    "duration": "24 daq",
    "status": "Davom etmoqda",
    "description": "'Tsuki no Spiral #127' — Drama yo‘nalishidagi 2025-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "https://www.crunchyroll.com",
    "isTop10": false,
    "popularity": 596,
    "accent": "#ef4444",
    "secondary": "#334155"
  },
  {
    "id": 128,
    "title": "Phantom Genesis #128",
    "jpTitle": "PhantomのGenesis (128)",
    "genre": "Mystery",
    "genres": [
      "Mystery",
      "Mecha"
    ],
    "year": 2009,
    "rating": 7.5,
    "episodes": 12,
    "duration": "25 daq",
    "status": "Tugallangan",
    "description": "'Phantom Genesis #128' — Mystery yo‘nalishidagi 2009-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "",
    "isTop10": false,
    "popularity": 594,
    "accent": "#f59e0b",
    "secondary": "#06b6d4"
  },
  {
    "id": 129,
    "title": "Yoru no Ascension #129",
    "jpTitle": "Yoru noのAscension (129)",
    "genre": "Thriller",
    "genres": [
      "Thriller",
      "Drama"
    ],
    "year": 2022,
    "rating": 7.2,
    "episodes": 24,
    "duration": "26 daq",
    "status": "Davom etmoqda",
    "description": "'Yoru no Ascension #129' — Thriller yo‘nalishidagi 2022-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "https://www.crunchyroll.com",
    "isTop10": false,
    "popularity": 592,
    "accent": "#eab308",
    "secondary": "#dc2626"
  },
  {
    "id": 130,
    "title": "Kagerou Academy #130",
    "jpTitle": "KagerouのAcademy (130)",
    "genre": "Sci-Fi",
    "genres": [
      "Sci-Fi",
      "Psychological"
    ],
    "year": 2006,
    "rating": 6.9,
    "episodes": 70,
    "duration": "22 daq",
    "status": "Tugallangan",
    "description": "'Kagerou Academy #130' — Sci-Fi yo‘nalishidagi 2006-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "",
    "isTop10": false,
    "popularity": 590,
    "accent": "#e11d48",
    "secondary": "#7c3aed"
  },
  {
    "id": 131,
    "title": "Seirei Zero #131",
    "jpTitle": "SeireiのZero (131)",
    "genre": "Sports",
    "genres": [
      "Sports",
      "Action"
    ],
    "year": 2019,
    "rating": 9.2,
    "episodes": 71,
    "duration": "23 daq",
    "status": "Davom etmoqda",
    "description": "'Seirei Zero #131' — Sports yo‘nalishidagi 2019-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "https://www.crunchyroll.com",
    "isTop10": false,
    "popularity": 588,
    "accent": "#f97316",
    "secondary": "#2563eb"
  },
  {
    "id": 132,
    "title": "Chrono Horizon #132",
    "jpTitle": "ChronoのHorizon (132)",
    "genre": "Isekai",
    "genres": [
      "Isekai",
      "Mystery"
    ],
    "year": 2003,
    "rating": 8.9,
    "episodes": 12,
    "duration": "24 daq",
    "status": "Tugallangan",
    "description": "'Chrono Horizon #132' — Isekai yo‘nalishidagi 2003-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "",
    "isTop10": false,
    "popularity": 586,
    "accent": "#0ea5e9",
    "secondary": "#eab308"
  },
  {
    "id": 133,
    "title": "Kurogane Requiem #133",
    "jpTitle": "KuroganeのRequiem (133)",
    "genre": "Supernatural",
    "genres": [
      "Supernatural",
      "Historical"
    ],
    "year": 2016,
    "rating": 8.6,
    "episodes": 73,
    "duration": "25 daq",
    "status": "Davom etmoqda",
    "description": "'Kurogane Requiem #133' — Supernatural yo‘nalishidagi 2016-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "https://www.crunchyroll.com",
    "isTop10": false,
    "popularity": 584,
    "accent": "#10b981",
    "secondary": "#ec4899"
  },
  {
    "id": 134,
    "title": "Hoshi no Mirage #134",
    "jpTitle": "Hoshi noのMirage (134)",
    "genre": "Psychological",
    "genres": [
      "Psychological",
      "Adventure"
    ],
    "year": 2000,
    "rating": 8.3,
    "episodes": 74,
    "duration": "26 daq",
    "status": "Tugallangan",
    "description": "'Hoshi no Mirage #134' — Psychological yo‘nalishidagi 2000-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "",
    "isTop10": false,
    "popularity": 582,
    "accent": "#8b5cf6",
    "secondary": "#ec4899"
  },
  {
    "id": 135,
    "title": "Shiroki Legends #135",
    "jpTitle": "ShirokiのLegends (135)",
    "genre": "Historical",
    "genres": [
      "Historical",
      "Thriller"
    ],
    "year": 2013,
    "rating": 8.0,
    "episodes": 24,
    "duration": "22 daq",
    "status": "Davom etmoqda",
    "description": "'Shiroki Legends #135' — Historical yo‘nalishidagi 2013-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "https://www.crunchyroll.com",
    "isTop10": false,
    "popularity": 580,
    "accent": "#a855f7",
    "secondary": "#64748b"
  },
  {
    "id": 136,
    "title": "Rinne Sanctuary #136",
    "jpTitle": "RinneのSanctuary (136)",
    "genre": "School",
    "genres": [
      "School"
    ],
    "year": 2026,
    "rating": 7.7,
    "episodes": 12,
    "duration": "23 daq",
    "status": "Davom etmoqda",
    "description": "'Rinne Sanctuary #136' — School yo‘nalishidagi 2026-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "",
    "isTop10": false,
    "popularity": 578,
    "accent": "#3b82f6",
    "secondary": "#8b5cf6"
  },
  {
    "id": 137,
    "title": "Omega Protocol #137",
    "jpTitle": "OmegaのProtocol (137)",
    "genre": "Music",
    "genres": [
      "Music",
      "Comedy"
    ],
    "year": 2010,
    "rating": 7.4,
    "episodes": 77,
    "duration": "24 daq",
    "status": "Davom etmoqda",
    "description": "'Omega Protocol #137' — Music yo‘nalishidagi 2010-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "https://www.crunchyroll.com",
    "isTop10": false,
    "popularity": 576,
    "accent": "#ef4444",
    "secondary": "#334155"
  },
  {
    "id": 138,
    "title": "Kensei Paradox #138",
    "jpTitle": "KenseiのParadox (138)",
    "genre": "Slice of Life",
    "genres": [
      "Slice of Life",
      "Sci-Fi"
    ],
    "year": 2023,
    "rating": 7.1,
    "episodes": 24,
    "duration": "25 daq",
    "status": "Tugallangan",
    "description": "'Kensei Paradox #138' — Slice of Life yo‘nalishidagi 2023-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "",
    "isTop10": false,
    "popularity": 574,
    "accent": "#f59e0b",
    "secondary": "#06b6d4"
  },
  {
    "id": 139,
    "title": "Hana no Eclipse #139",
    "jpTitle": "Hana noのEclipse (139)",
    "genre": "Martial Arts",
    "genres": [
      "Martial Arts",
      "Music"
    ],
    "year": 2007,
    "rating": 9.2,
    "episodes": 79,
    "duration": "26 daq",
    "status": "Davom etmoqda",
    "description": "'Hana no Eclipse #139' — Martial Arts yo‘nalishidagi 2007-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "https://www.crunchyroll.com",
    "isTop10": false,
    "popularity": 572,
    "accent": "#eab308",
    "secondary": "#dc2626"
  },
  {
    "id": 140,
    "title": "Shinkai Chronicles #140",
    "jpTitle": "ShinkaiのChronicles (140)",
    "genre": "Mecha",
    "genres": [
      "Mecha",
      "Romance"
    ],
    "year": 2020,
    "rating": 9.1,
    "episodes": 12,
    "duration": "22 daq",
    "status": "Tugallangan",
    "description": "'Shinkai Chronicles #140' — Mecha yo‘nalishidagi 2020-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "",
    "isTop10": false,
    "popularity": 570,
    "accent": "#e11d48",
    "secondary": "#7c3aed"
  },
  {
    "id": 141,
    "title": "Crimson Arena #141",
    "jpTitle": "CrimsonのArena (141)",
    "genre": "Action",
    "genres": [
      "Action",
      "Sports"
    ],
    "year": 2004,
    "rating": 8.8,
    "episodes": 24,
    "duration": "23 daq",
    "status": "Davom etmoqda",
    "description": "'Crimson Arena #141' — Action yo‘nalishidagi 2004-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "https://www.crunchyroll.com",
    "isTop10": false,
    "popularity": 568,
    "accent": "#f97316",
    "secondary": "#2563eb"
  },
  {
    "id": 142,
    "title": "Gekkou Odyssey #142",
    "jpTitle": "GekkouのOdyssey (142)",
    "genre": "Adventure",
    "genres": [
      "Adventure",
      "Slice of Life"
    ],
    "year": 2017,
    "rating": 8.5,
    "episodes": 82,
    "duration": "24 daq",
    "status": "Tugallangan",
    "description": "'Gekkou Odyssey #142' — Adventure yo‘nalishidagi 2017-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "",
    "isTop10": false,
    "popularity": 566,
    "accent": "#0ea5e9",
    "secondary": "#eab308"
  },
  {
    "id": 143,
    "title": "Ryuuou Vanguard #143",
    "jpTitle": "RyuuouのVanguard (143)",
    "genre": "Comedy",
    "genres": [
      "Comedy",
      "Fantasy"
    ],
    "year": 2001,
    "rating": 8.2,
    "episodes": 83,
    "duration": "25 daq",
    "status": "Davom etmoqda",
    "description": "'Ryuuou Vanguard #143' — Comedy yo‘nalishidagi 2001-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "https://www.crunchyroll.com",
    "isTop10": false,
    "popularity": 564,
    "accent": "#10b981",
    "secondary": "#ec4899"
  },
  {
    "id": 144,
    "title": "Kaze no Symphony #144",
    "jpTitle": "Kaze noのSymphony (144)",
    "genre": "Romance",
    "genres": [
      "Romance",
      "Isekai"
    ],
    "year": 2014,
    "rating": 7.9,
    "episodes": 12,
    "duration": "26 daq",
    "status": "Tugallangan",
    "description": "'Kaze no Symphony #144' — Romance yo‘nalishidagi 2014-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "",
    "isTop10": false,
    "popularity": 562,
    "accent": "#8b5cf6",
    "secondary": "#ec4899"
  },
  {
    "id": 145,
    "title": "Astral Destiny #145",
    "jpTitle": "AstralのDestiny (145)",
    "genre": "Fantasy",
    "genres": [
      "Fantasy",
      "Martial Arts"
    ],
    "year": 1998,
    "rating": 7.6,
    "episodes": 37,
    "duration": "22 daq",
    "status": "Davom etmoqda",
    "description": "'Astral Destiny #145' — Fantasy yo‘nalishidagi 1998-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "https://www.crunchyroll.com",
    "isTop10": false,
    "popularity": 560,
    "accent": "#a855f7",
    "secondary": "#64748b"
  },
  {
    "id": 146,
    "title": "Sora no Frontier #146",
    "jpTitle": "Sora noのFrontier (146)",
    "genre": "Horror",
    "genres": [
      "Horror"
    ],
    "year": 2011,
    "rating": 7.3,
    "episodes": 38,
    "duration": "23 daq",
    "status": "Tugallangan",
    "description": "'Sora no Frontier #146' — Horror yo‘nalishidagi 2011-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "",
    "isTop10": false,
    "popularity": 558,
    "accent": "#3b82f6",
    "secondary": "#8b5cf6"
  },
  {
    "id": 147,
    "title": "Aoi Spiral #147",
    "jpTitle": "AoiのSpiral (147)",
    "genre": "Drama",
    "genres": [
      "Drama",
      "Supernatural"
    ],
    "year": 2024,
    "rating": 7.0,
    "episodes": 24,
    "duration": "24 daq",
    "status": "Davom etmoqda",
    "description": "'Aoi Spiral #147' — Drama yo‘nalishidagi 2024-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "https://www.crunchyroll.com",
    "isTop10": false,
    "popularity": 556,
    "accent": "#ef4444",
    "secondary": "#334155"
  },
  {
    "id": 148,
    "title": "Mugen Genesis #148",
    "jpTitle": "MugenのGenesis (148)",
    "genre": "Mystery",
    "genres": [
      "Mystery",
      "Mecha"
    ],
    "year": 2008,
    "rating": 9.3,
    "episodes": 12,
    "duration": "25 daq",
    "status": "Tugallangan",
    "description": "'Mugen Genesis #148' — Mystery yo‘nalishidagi 2008-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "",
    "isTop10": false,
    "popularity": 554,
    "accent": "#f59e0b",
    "secondary": "#06b6d4"
  },
  {
    "id": 149,
    "title": "Valkyrie Ascension #149",
    "jpTitle": "ValkyrieのAscension (149)",
    "genre": "Thriller",
    "genres": [
      "Thriller",
      "Drama"
    ],
    "year": 2021,
    "rating": 9.0,
    "episodes": 41,
    "duration": "26 daq",
    "status": "Davom etmoqda",
    "description": "'Valkyrie Ascension #149' — Thriller yo‘nalishidagi 2021-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "https://www.crunchyroll.com",
    "isTop10": false,
    "popularity": 552,
    "accent": "#eab308",
    "secondary": "#dc2626"
  },
  {
    "id": 150,
    "title": "Akatsuki Academy #150",
    "jpTitle": "AkatsukiのAcademy (150)",
    "genre": "Sci-Fi",
    "genres": [
      "Sci-Fi",
      "Psychological"
    ],
    "year": 2005,
    "rating": 8.7,
    "episodes": 24,
    "duration": "22 daq",
    "status": "Tugallangan",
    "description": "'Akatsuki Academy #150' — Sci-Fi yo‘nalishidagi 2005-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "",
    "isTop10": false,
    "popularity": 550,
    "accent": "#e11d48",
    "secondary": "#7c3aed"
  },
  {
    "id": 151,
    "title": "Mirai Zero #151",
    "jpTitle": "MiraiのZero (151)",
    "genre": "Sports",
    "genres": [
      "Sports",
      "Action"
    ],
    "year": 2018,
    "rating": 8.4,
    "episodes": 43,
    "duration": "23 daq",
    "status": "Davom etmoqda",
    "description": "'Mirai Zero #151' — Sports yo‘nalishidagi 2018-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "https://www.crunchyroll.com",
    "isTop10": false,
    "popularity": 548,
    "accent": "#f97316",
    "secondary": "#2563eb"
  },
  {
    "id": 152,
    "title": "Kuroi Horizon #152",
    "jpTitle": "KuroiのHorizon (152)",
    "genre": "Isekai",
    "genres": [
      "Isekai",
      "Mystery"
    ],
    "year": 2002,
    "rating": 8.1,
    "episodes": 12,
    "duration": "24 daq",
    "status": "Tugallangan",
    "description": "'Kuroi Horizon #152' — Isekai yo‘nalishidagi 2002-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "",
    "isTop10": false,
    "popularity": 546,
    "accent": "#0ea5e9",
    "secondary": "#eab308"
  },
  {
    "id": 153,
    "title": "Bakuen Requiem #153",
    "jpTitle": "BakuenのRequiem (153)",
    "genre": "Supernatural",
    "genres": [
      "Supernatural",
      "Historical"
    ],
    "year": 2015,
    "rating": 7.8,
    "episodes": 24,
    "duration": "25 daq",
    "status": "Davom etmoqda",
    "description": "'Bakuen Requiem #153' — Supernatural yo‘nalishidagi 2015-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "https://www.crunchyroll.com",
    "isTop10": false,
    "popularity": 544,
    "accent": "#10b981",
    "secondary": "#ec4899"
  },
  {
    "id": 154,
    "title": "Eclipse Mirage #154",
    "jpTitle": "EclipseのMirage (154)",
    "genre": "Psychological",
    "genres": [
      "Psychological",
      "Adventure"
    ],
    "year": 1999,
    "rating": 7.5,
    "episodes": 46,
    "duration": "26 daq",
    "status": "Tugallangan",
    "description": "'Eclipse Mirage #154' — Psychological yo‘nalishidagi 1999-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "",
    "isTop10": false,
    "popularity": 542,
    "accent": "#8b5cf6",
    "secondary": "#ec4899"
  },
  {
    "id": 155,
    "title": "Shinobi Legends #155",
    "jpTitle": "ShinobiのLegends (155)",
    "genre": "Historical",
    "genres": [
      "Historical",
      "Thriller"
    ],
    "year": 2012,
    "rating": 7.2,
    "episodes": 47,
    "duration": "22 daq",
    "status": "Davom etmoqda",
    "description": "'Shinobi Legends #155' — Historical yo‘nalishidagi 2012-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "https://www.crunchyroll.com",
    "isTop10": false,
    "popularity": 540,
    "accent": "#a855f7",
    "secondary": "#64748b"
  },
  {
    "id": 156,
    "title": "Tsubasa Sanctuary #156",
    "jpTitle": "TsubasaのSanctuary (156)",
    "genre": "School",
    "genres": [
      "School"
    ],
    "year": 2025,
    "rating": 6.9,
    "episodes": 12,
    "duration": "23 daq",
    "status": "Davom etmoqda",
    "description": "'Tsubasa Sanctuary #156' — School yo‘nalishidagi 2025-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "",
    "isTop10": false,
    "popularity": 538,
    "accent": "#3b82f6",
    "secondary": "#8b5cf6"
  },
  {
    "id": 157,
    "title": "Tsuki no Protocol #157",
    "jpTitle": "Tsuki noのProtocol (157)",
    "genre": "Music",
    "genres": [
      "Music",
      "Comedy"
    ],
    "year": 2009,
    "rating": 9.2,
    "episodes": 49,
    "duration": "24 daq",
    "status": "Davom etmoqda",
    "description": "'Tsuki no Protocol #157' — Music yo‘nalishidagi 2009-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "https://www.crunchyroll.com",
    "isTop10": false,
    "popularity": 536,
    "accent": "#ef4444",
    "secondary": "#334155"
  },
  {
    "id": 158,
    "title": "Phantom Paradox #158",
    "jpTitle": "PhantomのParadox (158)",
    "genre": "Slice of Life",
    "genres": [
      "Slice of Life",
      "Sci-Fi"
    ],
    "year": 2022,
    "rating": 8.9,
    "episodes": 50,
    "duration": "25 daq",
    "status": "Tugallangan",
    "description": "'Phantom Paradox #158' — Slice of Life yo‘nalishidagi 2022-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "",
    "isTop10": false,
    "popularity": 534,
    "accent": "#f59e0b",
    "secondary": "#06b6d4"
  },
  {
    "id": 159,
    "title": "Yoru no Eclipse #159",
    "jpTitle": "Yoru noのEclipse (159)",
    "genre": "Martial Arts",
    "genres": [
      "Martial Arts",
      "Music"
    ],
    "year": 2006,
    "rating": 8.6,
    "episodes": 24,
    "duration": "26 daq",
    "status": "Davom etmoqda",
    "description": "'Yoru no Eclipse #159' — Martial Arts yo‘nalishidagi 2006-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "https://www.crunchyroll.com",
    "isTop10": false,
    "popularity": 532,
    "accent": "#eab308",
    "secondary": "#dc2626"
  },
  {
    "id": 160,
    "title": "Kagerou Chronicles #160",
    "jpTitle": "KagerouのChronicles (160)",
    "genre": "Mecha",
    "genres": [
      "Mecha",
      "Romance"
    ],
    "year": 2019,
    "rating": 8.3,
    "episodes": 12,
    "duration": "22 daq",
    "status": "Tugallangan",
    "description": "'Kagerou Chronicles #160' — Mecha yo‘nalishidagi 2019-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "",
    "isTop10": false,
    "popularity": 530,
    "accent": "#e11d48",
    "secondary": "#7c3aed"
  },
  {
    "id": 161,
    "title": "Seirei Arena #161",
    "jpTitle": "SeireiのArena (161)",
    "genre": "Action",
    "genres": [
      "Action",
      "Sports"
    ],
    "year": 2003,
    "rating": 8.0,
    "episodes": 53,
    "duration": "23 daq",
    "status": "Davom etmoqda",
    "description": "'Seirei Arena #161' — Action yo‘nalishidagi 2003-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "https://www.crunchyroll.com",
    "isTop10": false,
    "popularity": 528,
    "accent": "#f97316",
    "secondary": "#2563eb"
  },
  {
    "id": 162,
    "title": "Chrono Odyssey #162",
    "jpTitle": "ChronoのOdyssey (162)",
    "genre": "Adventure",
    "genres": [
      "Adventure",
      "Slice of Life"
    ],
    "year": 2016,
    "rating": 7.7,
    "episodes": 24,
    "duration": "24 daq",
    "status": "Tugallangan",
    "description": "'Chrono Odyssey #162' — Adventure yo‘nalishidagi 2016-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "",
    "isTop10": false,
    "popularity": 526,
    "accent": "#0ea5e9",
    "secondary": "#eab308"
  },
  {
    "id": 163,
    "title": "Kurogane Vanguard #163",
    "jpTitle": "KuroganeのVanguard (163)",
    "genre": "Comedy",
    "genres": [
      "Comedy",
      "Fantasy"
    ],
    "year": 2000,
    "rating": 7.4,
    "episodes": 55,
    "duration": "25 daq",
    "status": "Davom etmoqda",
    "description": "'Kurogane Vanguard #163' — Comedy yo‘nalishidagi 2000-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "https://www.crunchyroll.com",
    "isTop10": false,
    "popularity": 524,
    "accent": "#10b981",
    "secondary": "#ec4899"
  },
  {
    "id": 164,
    "title": "Hoshi no Symphony #164",
    "jpTitle": "Hoshi noのSymphony (164)",
    "genre": "Romance",
    "genres": [
      "Romance",
      "Isekai"
    ],
    "year": 2013,
    "rating": 7.1,
    "episodes": 12,
    "duration": "26 daq",
    "status": "Tugallangan",
    "description": "'Hoshi no Symphony #164' — Romance yo‘nalishidagi 2013-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "",
    "isTop10": false,
    "popularity": 522,
    "accent": "#8b5cf6",
    "secondary": "#ec4899"
  },
  {
    "id": 165,
    "title": "Shiroki Destiny #165",
    "jpTitle": "ShirokiのDestiny (165)",
    "genre": "Fantasy",
    "genres": [
      "Fantasy",
      "Martial Arts"
    ],
    "year": 2026,
    "rating": 9.2,
    "episodes": 24,
    "duration": "22 daq",
    "status": "Davom etmoqda",
    "description": "'Shiroki Destiny #165' — Fantasy yo‘nalishidagi 2026-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "https://www.crunchyroll.com",
    "isTop10": false,
    "popularity": 520,
    "accent": "#a855f7",
    "secondary": "#64748b"
  },
  {
    "id": 166,
    "title": "Rinne Frontier #166",
    "jpTitle": "RinneのFrontier (166)",
    "genre": "Horror",
    "genres": [
      "Horror"
    ],
    "year": 2010,
    "rating": 9.1,
    "episodes": 58,
    "duration": "23 daq",
    "status": "Tugallangan",
    "description": "'Rinne Frontier #166' — Horror yo‘nalishidagi 2010-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "",
    "isTop10": false,
    "popularity": 518,
    "accent": "#3b82f6",
    "secondary": "#8b5cf6"
  },
  {
    "id": 167,
    "title": "Omega Spiral #167",
    "jpTitle": "OmegaのSpiral (167)",
    "genre": "Drama",
    "genres": [
      "Drama",
      "Supernatural"
    ],
    "year": 2023,
    "rating": 8.8,
    "episodes": 59,
    "duration": "24 daq",
    "status": "Davom etmoqda",
    "description": "'Omega Spiral #167' — Drama yo‘nalishidagi 2023-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "https://www.crunchyroll.com",
    "isTop10": false,
    "popularity": 516,
    "accent": "#ef4444",
    "secondary": "#334155"
  },
  {
    "id": 168,
    "title": "Kensei Genesis #168",
    "jpTitle": "KenseiのGenesis (168)",
    "genre": "Mystery",
    "genres": [
      "Mystery",
      "Mecha"
    ],
    "year": 2007,
    "rating": 8.5,
    "episodes": 12,
    "duration": "25 daq",
    "status": "Tugallangan",
    "description": "'Kensei Genesis #168' — Mystery yo‘nalishidagi 2007-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "",
    "isTop10": false,
    "popularity": 514,
    "accent": "#f59e0b",
    "secondary": "#06b6d4"
  },
  {
    "id": 169,
    "title": "Hana no Ascension #169",
    "jpTitle": "Hana noのAscension (169)",
    "genre": "Thriller",
    "genres": [
      "Thriller",
      "Drama"
    ],
    "year": 2020,
    "rating": 8.2,
    "episodes": 61,
    "duration": "26 daq",
    "status": "Davom etmoqda",
    "description": "'Hana no Ascension #169' — Thriller yo‘nalishidagi 2020-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "https://www.crunchyroll.com",
    "isTop10": false,
    "popularity": 512,
    "accent": "#eab308",
    "secondary": "#dc2626"
  },
  {
    "id": 170,
    "title": "Shinkai Academy #170",
    "jpTitle": "ShinkaiのAcademy (170)",
    "genre": "Sci-Fi",
    "genres": [
      "Sci-Fi",
      "Psychological"
    ],
    "year": 2004,
    "rating": 7.9,
    "episodes": 62,
    "duration": "22 daq",
    "status": "Tugallangan",
    "description": "'Shinkai Academy #170' — Sci-Fi yo‘nalishidagi 2004-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "",
    "isTop10": false,
    "popularity": 510,
    "accent": "#e11d48",
    "secondary": "#7c3aed"
  },
  {
    "id": 171,
    "title": "Crimson Zero #171",
    "jpTitle": "CrimsonのZero (171)",
    "genre": "Sports",
    "genres": [
      "Sports",
      "Action"
    ],
    "year": 2017,
    "rating": 7.6,
    "episodes": 24,
    "duration": "23 daq",
    "status": "Davom etmoqda",
    "description": "'Crimson Zero #171' — Sports yo‘nalishidagi 2017-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "https://www.crunchyroll.com",
    "isTop10": false,
    "popularity": 508,
    "accent": "#f97316",
    "secondary": "#2563eb"
  },
  {
    "id": 172,
    "title": "Gekkou Horizon #172",
    "jpTitle": "GekkouのHorizon (172)",
    "genre": "Isekai",
    "genres": [
      "Isekai",
      "Mystery"
    ],
    "year": 2001,
    "rating": 7.3,
    "episodes": 12,
    "duration": "24 daq",
    "status": "Tugallangan",
    "description": "'Gekkou Horizon #172' — Isekai yo‘nalishidagi 2001-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "",
    "isTop10": false,
    "popularity": 506,
    "accent": "#0ea5e9",
    "secondary": "#eab308"
  },
  {
    "id": 173,
    "title": "Ryuuou Requiem #173",
    "jpTitle": "RyuuouのRequiem (173)",
    "genre": "Supernatural",
    "genres": [
      "Supernatural",
      "Historical"
    ],
    "year": 2014,
    "rating": 7.0,
    "episodes": 65,
    "duration": "25 daq",
    "status": "Davom etmoqda",
    "description": "'Ryuuou Requiem #173' — Supernatural yo‘nalishidagi 2014-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "https://www.crunchyroll.com",
    "isTop10": false,
    "popularity": 504,
    "accent": "#10b981",
    "secondary": "#ec4899"
  },
  {
    "id": 174,
    "title": "Kaze no Mirage #174",
    "jpTitle": "Kaze noのMirage (174)",
    "genre": "Psychological",
    "genres": [
      "Psychological",
      "Adventure"
    ],
    "year": 1998,
    "rating": 9.3,
    "episodes": 24,
    "duration": "26 daq",
    "status": "Tugallangan",
    "description": "'Kaze no Mirage #174' — Psychological yo‘nalishidagi 1998-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "",
    "isTop10": false,
    "popularity": 502,
    "accent": "#8b5cf6",
    "secondary": "#ec4899"
  },
  {
    "id": 175,
    "title": "Astral Legends #175",
    "jpTitle": "AstralのLegends (175)",
    "genre": "Historical",
    "genres": [
      "Historical",
      "Thriller"
    ],
    "year": 2011,
    "rating": 9.0,
    "episodes": 67,
    "duration": "22 daq",
    "status": "Davom etmoqda",
    "description": "'Astral Legends #175' — Historical yo‘nalishidagi 2011-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "https://www.crunchyroll.com",
    "isTop10": false,
    "popularity": 500,
    "accent": "#a855f7",
    "secondary": "#64748b"
  },
  {
    "id": 176,
    "title": "Sora no Sanctuary #176",
    "jpTitle": "Sora noのSanctuary (176)",
    "genre": "School",
    "genres": [
      "School"
    ],
    "year": 2024,
    "rating": 8.7,
    "episodes": 12,
    "duration": "23 daq",
    "status": "Davom etmoqda",
    "description": "'Sora no Sanctuary #176' — School yo‘nalishidagi 2024-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "",
    "isTop10": false,
    "popularity": 498,
    "accent": "#3b82f6",
    "secondary": "#8b5cf6"
  },
  {
    "id": 177,
    "title": "Aoi Protocol #177",
    "jpTitle": "AoiのProtocol (177)",
    "genre": "Music",
    "genres": [
      "Music",
      "Comedy"
    ],
    "year": 2008,
    "rating": 8.4,
    "episodes": 24,
    "duration": "24 daq",
    "status": "Davom etmoqda",
    "description": "'Aoi Protocol #177' — Music yo‘nalishidagi 2008-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "https://www.crunchyroll.com",
    "isTop10": false,
    "popularity": 496,
    "accent": "#ef4444",
    "secondary": "#334155"
  },
  {
    "id": 178,
    "title": "Mugen Paradox #178",
    "jpTitle": "MugenのParadox (178)",
    "genre": "Slice of Life",
    "genres": [
      "Slice of Life",
      "Sci-Fi"
    ],
    "year": 2021,
    "rating": 8.1,
    "episodes": 70,
    "duration": "25 daq",
    "status": "Tugallangan",
    "description": "'Mugen Paradox #178' — Slice of Life yo‘nalishidagi 2021-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "",
    "isTop10": false,
    "popularity": 494,
    "accent": "#f59e0b",
    "secondary": "#06b6d4"
  },
  {
    "id": 179,
    "title": "Valkyrie Eclipse #179",
    "jpTitle": "ValkyrieのEclipse (179)",
    "genre": "Martial Arts",
    "genres": [
      "Martial Arts",
      "Music"
    ],
    "year": 2005,
    "rating": 7.8,
    "episodes": 71,
    "duration": "26 daq",
    "status": "Davom etmoqda",
    "description": "'Valkyrie Eclipse #179' — Martial Arts yo‘nalishidagi 2005-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "https://www.crunchyroll.com",
    "isTop10": false,
    "popularity": 492,
    "accent": "#eab308",
    "secondary": "#dc2626"
  },
  {
    "id": 180,
    "title": "Akatsuki Chronicles #180",
    "jpTitle": "AkatsukiのChronicles (180)",
    "genre": "Mecha",
    "genres": [
      "Mecha",
      "Romance"
    ],
    "year": 2018,
    "rating": 7.5,
    "episodes": 12,
    "duration": "22 daq",
    "status": "Tugallangan",
    "description": "'Akatsuki Chronicles #180' — Mecha yo‘nalishidagi 2018-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "",
    "isTop10": false,
    "popularity": 490,
    "accent": "#e11d48",
    "secondary": "#7c3aed"
  },
  {
    "id": 181,
    "title": "Mirai Arena #181",
    "jpTitle": "MiraiのArena (181)",
    "genre": "Action",
    "genres": [
      "Action",
      "Sports"
    ],
    "year": 2002,
    "rating": 7.2,
    "episodes": 73,
    "duration": "23 daq",
    "status": "Davom etmoqda",
    "description": "'Mirai Arena #181' — Action yo‘nalishidagi 2002-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "https://www.crunchyroll.com",
    "isTop10": false,
    "popularity": 488,
    "accent": "#f97316",
    "secondary": "#2563eb"
  },
  {
    "id": 182,
    "title": "Kuroi Odyssey #182",
    "jpTitle": "KuroiのOdyssey (182)",
    "genre": "Adventure",
    "genres": [
      "Adventure",
      "Slice of Life"
    ],
    "year": 2015,
    "rating": 6.9,
    "episodes": 74,
    "duration": "24 daq",
    "status": "Tugallangan",
    "description": "'Kuroi Odyssey #182' — Adventure yo‘nalishidagi 2015-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "",
    "isTop10": false,
    "popularity": 486,
    "accent": "#0ea5e9",
    "secondary": "#eab308"
  },
  {
    "id": 183,
    "title": "Bakuen Vanguard #183",
    "jpTitle": "BakuenのVanguard (183)",
    "genre": "Comedy",
    "genres": [
      "Comedy",
      "Fantasy"
    ],
    "year": 1999,
    "rating": 9.2,
    "episodes": 24,
    "duration": "25 daq",
    "status": "Davom etmoqda",
    "description": "'Bakuen Vanguard #183' — Comedy yo‘nalishidagi 1999-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "https://www.crunchyroll.com",
    "isTop10": false,
    "popularity": 484,
    "accent": "#10b981",
    "secondary": "#ec4899"
  },
  {
    "id": 184,
    "title": "Eclipse Symphony #184",
    "jpTitle": "EclipseのSymphony (184)",
    "genre": "Romance",
    "genres": [
      "Romance",
      "Isekai"
    ],
    "year": 2012,
    "rating": 8.9,
    "episodes": 12,
    "duration": "26 daq",
    "status": "Tugallangan",
    "description": "'Eclipse Symphony #184' — Romance yo‘nalishidagi 2012-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "",
    "isTop10": false,
    "popularity": 482,
    "accent": "#8b5cf6",
    "secondary": "#ec4899"
  },
  {
    "id": 185,
    "title": "Shinobi Destiny #185",
    "jpTitle": "ShinobiのDestiny (185)",
    "genre": "Fantasy",
    "genres": [
      "Fantasy",
      "Martial Arts"
    ],
    "year": 2025,
    "rating": 8.6,
    "episodes": 77,
    "duration": "22 daq",
    "status": "Davom etmoqda",
    "description": "'Shinobi Destiny #185' — Fantasy yo‘nalishidagi 2025-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "https://www.crunchyroll.com",
    "isTop10": false,
    "popularity": 480,
    "accent": "#a855f7",
    "secondary": "#64748b"
  },
  {
    "id": 186,
    "title": "Tsubasa Frontier #186",
    "jpTitle": "TsubasaのFrontier (186)",
    "genre": "Horror",
    "genres": [
      "Horror"
    ],
    "year": 2009,
    "rating": 8.3,
    "episodes": 24,
    "duration": "23 daq",
    "status": "Tugallangan",
    "description": "'Tsubasa Frontier #186' — Horror yo‘nalishidagi 2009-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "",
    "isTop10": false,
    "popularity": 478,
    "accent": "#3b82f6",
    "secondary": "#8b5cf6"
  },
  {
    "id": 187,
    "title": "Tsuki no Spiral #187",
    "jpTitle": "Tsuki noのSpiral (187)",
    "genre": "Drama",
    "genres": [
      "Drama",
      "Supernatural"
    ],
    "year": 2022,
    "rating": 8.0,
    "episodes": 79,
    "duration": "24 daq",
    "status": "Davom etmoqda",
    "description": "'Tsuki no Spiral #187' — Drama yo‘nalishidagi 2022-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "https://www.crunchyroll.com",
    "isTop10": false,
    "popularity": 476,
    "accent": "#ef4444",
    "secondary": "#334155"
  },
  {
    "id": 188,
    "title": "Phantom Genesis #188",
    "jpTitle": "PhantomのGenesis (188)",
    "genre": "Mystery",
    "genres": [
      "Mystery",
      "Mecha"
    ],
    "year": 2006,
    "rating": 7.7,
    "episodes": 12,
    "duration": "25 daq",
    "status": "Tugallangan",
    "description": "'Phantom Genesis #188' — Mystery yo‘nalishidagi 2006-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "",
    "isTop10": false,
    "popularity": 474,
    "accent": "#f59e0b",
    "secondary": "#06b6d4"
  },
  {
    "id": 189,
    "title": "Yoru no Ascension #189",
    "jpTitle": "Yoru noのAscension (189)",
    "genre": "Thriller",
    "genres": [
      "Thriller",
      "Drama"
    ],
    "year": 2019,
    "rating": 7.4,
    "episodes": 24,
    "duration": "26 daq",
    "status": "Davom etmoqda",
    "description": "'Yoru no Ascension #189' — Thriller yo‘nalishidagi 2019-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "https://www.crunchyroll.com",
    "isTop10": false,
    "popularity": 472,
    "accent": "#eab308",
    "secondary": "#dc2626"
  },
  {
    "id": 190,
    "title": "Kagerou Academy #190",
    "jpTitle": "KagerouのAcademy (190)",
    "genre": "Sci-Fi",
    "genres": [
      "Sci-Fi",
      "Psychological"
    ],
    "year": 2003,
    "rating": 7.1,
    "episodes": 82,
    "duration": "22 daq",
    "status": "Tugallangan",
    "description": "'Kagerou Academy #190' — Sci-Fi yo‘nalishidagi 2003-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "",
    "isTop10": false,
    "popularity": 470,
    "accent": "#e11d48",
    "secondary": "#7c3aed"
  },
  {
    "id": 191,
    "title": "Seirei Zero #191",
    "jpTitle": "SeireiのZero (191)",
    "genre": "Sports",
    "genres": [
      "Sports",
      "Action"
    ],
    "year": 2016,
    "rating": 9.2,
    "episodes": 83,
    "duration": "23 daq",
    "status": "Davom etmoqda",
    "description": "'Seirei Zero #191' — Sports yo‘nalishidagi 2016-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "https://www.crunchyroll.com",
    "isTop10": false,
    "popularity": 468,
    "accent": "#f97316",
    "secondary": "#2563eb"
  },
  {
    "id": 192,
    "title": "Chrono Horizon #192",
    "jpTitle": "ChronoのHorizon (192)",
    "genre": "Isekai",
    "genres": [
      "Isekai",
      "Mystery"
    ],
    "year": 2000,
    "rating": 9.1,
    "episodes": 12,
    "duration": "24 daq",
    "status": "Tugallangan",
    "description": "'Chrono Horizon #192' — Isekai yo‘nalishidagi 2000-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "",
    "isTop10": false,
    "popularity": 466,
    "accent": "#0ea5e9",
    "secondary": "#eab308"
  },
  {
    "id": 193,
    "title": "Kurogane Requiem #193",
    "jpTitle": "KuroganeのRequiem (193)",
    "genre": "Supernatural",
    "genres": [
      "Supernatural",
      "Historical"
    ],
    "year": 2013,
    "rating": 8.8,
    "episodes": 37,
    "duration": "25 daq",
    "status": "Davom etmoqda",
    "description": "'Kurogane Requiem #193' — Supernatural yo‘nalishidagi 2013-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "https://www.crunchyroll.com",
    "isTop10": false,
    "popularity": 464,
    "accent": "#10b981",
    "secondary": "#ec4899"
  },
  {
    "id": 194,
    "title": "Hoshi no Mirage #194",
    "jpTitle": "Hoshi noのMirage (194)",
    "genre": "Psychological",
    "genres": [
      "Psychological",
      "Adventure"
    ],
    "year": 2026,
    "rating": 8.5,
    "episodes": 38,
    "duration": "26 daq",
    "status": "Davom etmoqda",
    "description": "'Hoshi no Mirage #194' — Psychological yo‘nalishidagi 2026-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "",
    "isTop10": false,
    "popularity": 462,
    "accent": "#8b5cf6",
    "secondary": "#ec4899"
  },
  {
    "id": 195,
    "title": "Shiroki Legends #195",
    "jpTitle": "ShirokiのLegends (195)",
    "genre": "Historical",
    "genres": [
      "Historical",
      "Thriller"
    ],
    "year": 2010,
    "rating": 8.2,
    "episodes": 24,
    "duration": "22 daq",
    "status": "Davom etmoqda",
    "description": "'Shiroki Legends #195' — Historical yo‘nalishidagi 2010-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "https://www.crunchyroll.com",
    "isTop10": false,
    "popularity": 460,
    "accent": "#a855f7",
    "secondary": "#64748b"
  },
  {
    "id": 196,
    "title": "Rinne Sanctuary #196",
    "jpTitle": "RinneのSanctuary (196)",
    "genre": "School",
    "genres": [
      "School"
    ],
    "year": 2023,
    "rating": 7.9,
    "episodes": 12,
    "duration": "23 daq",
    "status": "Tugallangan",
    "description": "'Rinne Sanctuary #196' — School yo‘nalishidagi 2023-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "",
    "isTop10": false,
    "popularity": 458,
    "accent": "#3b82f6",
    "secondary": "#8b5cf6"
  },
  {
    "id": 197,
    "title": "Omega Protocol #197",
    "jpTitle": "OmegaのProtocol (197)",
    "genre": "Music",
    "genres": [
      "Music",
      "Comedy"
    ],
    "year": 2007,
    "rating": 7.6,
    "episodes": 41,
    "duration": "24 daq",
    "status": "Davom etmoqda",
    "description": "'Omega Protocol #197' — Music yo‘nalishidagi 2007-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "https://www.crunchyroll.com",
    "isTop10": false,
    "popularity": 456,
    "accent": "#ef4444",
    "secondary": "#334155"
  },
  {
    "id": 198,
    "title": "Kensei Paradox #198",
    "jpTitle": "KenseiのParadox (198)",
    "genre": "Slice of Life",
    "genres": [
      "Slice of Life",
      "Sci-Fi"
    ],
    "year": 2020,
    "rating": 7.3,
    "episodes": 24,
    "duration": "25 daq",
    "status": "Tugallangan",
    "description": "'Kensei Paradox #198' — Slice of Life yo‘nalishidagi 2020-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "",
    "isTop10": false,
    "popularity": 454,
    "accent": "#f59e0b",
    "secondary": "#06b6d4"
  },
  {
    "id": 199,
    "title": "Hana no Eclipse #199",
    "jpTitle": "Hana noのEclipse (199)",
    "genre": "Martial Arts",
    "genres": [
      "Martial Arts",
      "Music"
    ],
    "year": 2004,
    "rating": 7.0,
    "episodes": 43,
    "duration": "26 daq",
    "status": "Davom etmoqda",
    "description": "'Hana no Eclipse #199' — Martial Arts yo‘nalishidagi 2004-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "https://www.crunchyroll.com",
    "isTop10": false,
    "popularity": 452,
    "accent": "#eab308",
    "secondary": "#dc2626"
  },
  {
    "id": 200,
    "title": "Shinkai Chronicles #200",
    "jpTitle": "ShinkaiのChronicles (200)",
    "genre": "Mecha",
    "genres": [
      "Mecha",
      "Romance"
    ],
    "year": 2017,
    "rating": 9.3,
    "episodes": 12,
    "duration": "22 daq",
    "status": "Tugallangan",
    "description": "'Shinkai Chronicles #200' — Mecha yo‘nalishidagi 2017-yilgi mashhur anime asar. Bosh qahramon kutilmagan sinovlar, keskin burilishlar va kuchli raqiblarga duch kelib, o‘z maqsadi sari dadil harakat qiladi.",
    "streamUrl": "",
    "isTop10": false,
    "popularity": 450,
    "accent": "#e11d48",
    "secondary": "#7c3aed"
  }
];

const TOP_10_ANIMES = ANIMES.filter((a) => a.isTop10);

const STORAGE_KEYS = {
  USERS: "aniuz_users_v1",
  SESSION: "aniuz_current_user_v1",
  SOCIALS: "aniuz_social_links_v1"
};

const DEFAULT_SOCIALS = {
  telegramChannel: "https://t.me/aniuz_official",
  instagramUrl: "https://instagram.com/aniuz_official",
  telegramBot: "https://t.me/aniuz_robot"
};

// SVG poster generatori — har bir anime uchun o'ziga xos yuqori sifatli poster/banner yaratadi
function buildAnimePosterDataUrl(anime, width = 420, height = 600) {
  const c1 = anime.accent || "#8b5cf6";
  const c2 = anime.secondary || "#22d3ee";
  const safeTitle = String(anime.title || "ANIUZ")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
  const safeGenre = String(anime.genre || "Anime").replace(/</g, "&lt;");
  const safeYear = String(anime.year || 2024);
  const safeRating = String(anime.rating || "8.5");

  const lines = [];
  const words = safeTitle.split(" ");
  let currentLine = "";
  const maxChars = width > 700 ? 34 : 18;
  for (const w of words) {
    if ((currentLine + " " + w).trim().length <= maxChars) {
      currentLine = (currentLine + " " + w).trim();
    } else {
      if (currentLine) lines.push(currentLine);
      currentLine = w;
    }
  }
  if (currentLine) lines.push(currentLine);
  const visibleLines = lines.slice(0, 3);

  const titleFontSize = width > 700 ? 44 : 26;
  const startY = width > 700 ? height - 150 : height - 135;

  const tspans = visibleLines
    .map(
      (line, idx) =>
        `<tspan x="${width > 700 ? 56 : 24}" dy="${idx === 0 ? 0 : titleFontSize + 6}">${line}</tspan>`
    )
    .join("");

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
    <defs>
      <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#09090F"/>
        <stop offset="52%" stop-color="${c1}" stop-opacity="0.42"/>
        <stop offset="100%" stop-color="${c2}" stop-opacity="0.34"/>
      </linearGradient>
      <radialGradient id="orb1" cx="78%" cy="24%" r="45%">
        <stop offset="0%" stop-color="${c2}" stop-opacity="0.55"/>
        <stop offset="100%" stop-color="${c2}" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="bottomScrim" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#09090F" stop-opacity="0.05"/>
        <stop offset="55%" stop-color="#09090F" stop-opacity="0.68"/>
        <stop offset="100%" stop-color="#09090F" stop-opacity="0.97"/>
      </linearGradient>
    </defs>
    <rect width="100%" height="100%" fill="url(#bgGrad)"/>
    <rect width="100%" height="100%" fill="url(#orb1)"/>
    <circle cx="${Math.round(width * 0.82)}" cy="${Math.round(height * 0.22)}" r="${Math.round(Math.min(width, height) * 0.24)}" fill="none" stroke="${c2}" stroke-opacity="0.35" stroke-width="2"/>
    <circle cx="${Math.round(width * 0.82)}" cy="${Math.round(height * 0.22)}" r="${Math.round(Math.min(width, height) * 0.16)}" fill="none" stroke="${c1}" stroke-opacity="0.45" stroke-width="1.5" stroke-dasharray="6 6"/>
    <rect width="100%" height="100%" fill="url(#bottomScrim)"/>
    <g transform="translate(${width > 700 ? 56 : 24}, ${width > 700 ? 44 : 22})">
      <rect width="112" height="30" rx="8" fill="#09090F" fill-opacity="0.72" stroke="${c2}" stroke-opacity="0.5"/>
      <text x="14" y="20" fill="#22d3ee" font-family="sans-serif" font-size="13" font-weight="700">★ ${safeRating} • ${safeYear}</text>
    </g>
    <text x="${width > 700 ? 56 : 24}" y="${startY - 14}" fill="#c4b5fd" font-family="sans-serif" font-size="13" font-weight="700" letter-spacing="1.5">${safeGenre.toUpperCase()} • ANIUZ</text>
    <text y="${startY + 24}" fill="#ffffff" font-family="sans-serif" font-size="${titleFontSize}" font-weight="800">${tspans}</text>
  </svg>`;

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

// Ilova holati (State)
const state = {
  route: "home",
  selectedAnimeId: TOP_10_ANIMES[0]?.id || 1,
  searchQuery: "",
  selectedGenre: "Barchasi",
  sortBy: "popularity",
  statusFilter: "all",
  catalogPage: 1,
  carouselIndex: 0,
  carouselTimer: null,
  activeSectionGenre: "Action",
  profileTab: "favorites",
  isLoadingSection: false
};

// Toast xabarnoma chiqarish
function showToast(message, type = "info") {
  const container = document.getElementById("toastContainer");
  if (!container) return;
  const colors = {
    success: "border-emerald-400/40 bg-emerald-950/90 text-emerald-200",
    error: "border-rose-400/40 bg-rose-950/90 text-rose-200",
    info: "border-cyan-400/40 bg-[#151520]/95 text-slate-100"
  };
  const toast = document.createElement("div");
  toast.className = `page-fade-enter rounded-xl border px-4 py-3 text-xs font-semibold shadow-2xl backdrop-blur-xl ${colors[type] || colors.info}`;
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateY(8px)";
    toast.style.transition = "all 0.25s ease";
    setTimeout(() => toast.remove(), 260);
  }, 2800);
}

// Foydalanuvchilar va sessiya boshqaruvi
function getUsers() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.USERS);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveUsers(users) {
  localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
}

function getCurrentUser() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.SESSION);
    if (!raw) return null;
    const sessionId = JSON.parse(raw);
    const users = getUsers();
    return users.find((u) => u.id === sessionId) || null;
  } catch {
    return null;
  }
}

function setSessionUserId(userId) {
  if (userId) {
    localStorage.setItem(STORAGE_KEYS.SESSION, JSON.stringify(userId));
  } else {
    localStorage.removeItem(STORAGE_KEYS.SESSION);
  }
  syncAuthUI();
}

function updateCurrentUser(mutatorFn) {
  const current = getCurrentUser();
  if (!current) {
    openAuthModal("login");
    showToast("Bu amal uchun avval tizimga kiring!", "info");
    return false;
  }
  const users = getUsers();
  const idx = users.findIndex((u) => u.id === current.id);
  if (idx === -1) return false;
  const updated = mutatorFn({ ...users[idx] });
  users[idx] = updated;
  saveUsers(users);
  syncAuthUI();
  return true;
}

function syncAuthUI() {
  const user = getCurrentUser();
  const guestBox = document.getElementById("guestAuthActions");
  const mobileGuest = document.getElementById("mobileGuestAuth");
  const profileBtn = document.getElementById("profileNavBtn");
  const navAvatar = document.getElementById("navUserAvatar");
  const navName = document.getElementById("navUserName");

  if (user) {
    guestBox?.classList.add("hidden");
    guestBox?.classList.remove("sm:flex");
    mobileGuest?.classList.add("hidden");
    profileBtn?.classList.remove("hidden");
    profileBtn?.classList.add("flex");
    if (navAvatar) navAvatar.textContent = (user.name || user.username || "U").charAt(0).toUpperCase();
    if (navName) navName.textContent = user.username || user.name;
  } else {
    guestBox?.classList.remove("hidden");
    guestBox?.classList.add("sm:flex");
    mobileGuest?.classList.remove("hidden");
    profileBtn?.classList.add("hidden");
    profileBtn?.classList.remove("flex");
  }
}

// Ijtimoiy havolalarni yuklash va saqlash
function getSocialLinks() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.SOCIALS);
    return raw ? { ...DEFAULT_SOCIALS, ...JSON.parse(raw) } : { ...DEFAULT_SOCIALS };
  } catch {
    return { ...DEFAULT_SOCIALS };
  }
}

function applySocialLinks() {
  const links = getSocialLinks();
  const tgCh = document.getElementById("footerTelegramChannel");
  const igEl = document.getElementById("footerInstagramLink");
  const tgBot = document.getElementById("footerTelegramBot");

  if (tgCh) tgCh.href = links.telegramChannel;
  if (igEl) igEl.href = links.instagramUrl;
  if (tgBot) tgBot.href = links.telegramBot;

  const inTgCh = document.getElementById("inputTelegramChannel");
  const inIg = document.getElementById("inputInstagramUrl");
  const inTgBot = document.getElementById("inputTelegramBot");
  if (inTgCh) inTgCh.value = links.telegramChannel;
  if (inIg) inIg.value = links.instagramUrl;
  if (inTgBot) inTgBot.value = links.telegramBot;
}

// Sahifa navigatsiyasi
function navigateTo(route, params = {}) {
  state.route = route;
  if (params.animeId) state.selectedAnimeId = Number(params.animeId);
  if (params.genre) state.selectedGenre = params.genre;
  if (params.page) state.catalogPage = Number(params.page);

  document.getElementById("mobileDrawer")?.classList.add("hidden");
  document.getElementById("liveSearchDropdown")?.classList.add("hidden");

  document.querySelectorAll(".nav-link-btn").forEach((btn) => {
    const target = btn.getAttribute("data-nav");
    if (target === route) {
      btn.classList.add("bg-white/10", "text-white");
      btn.classList.remove("text-slate-300");
    } else {
      btn.classList.remove("bg-white/10", "text-white");
      btn.classList.add("text-slate-300");
    }
  });

  renderApp();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// Anime kartasi komponenti (Desktop 5, Planshet 3, Mobil 2 gridga mos)
function renderAnimeCard(anime) {
  const posterSrc = buildAnimePosterDataUrl(anime, 420, 600);
  const statusBadge =
    anime.status === "Tugallangan"
      ? `<span class="rounded-md bg-emerald-500/20 px-2 py-0.5 text-[10px] font-semibold text-emerald-300 border border-emerald-400/30">Tugallangan</span>`
      : `<span class="rounded-md bg-cyan-500/20 px-2 py-0.5 text-[10px] font-semibold text-cyan-300 border border-cyan-400/30">Davom etmoqda</span>`;

  return `
    <article class="anime-card group flex flex-col">
      <div class="relative aspect-[2/3] w-full overflow-hidden bg-[#09090F]">
        <img
          src="${posterSrc}"
          alt="${anime.title} posteri"
          loading="lazy"
          class="anime-card-poster h-full w-full object-cover"
        />
        <div class="absolute left-2.5 top-2.5 flex items-center gap-1 rounded-lg bg-[#09090F]/80 px-2 py-1 text-xs font-bold text-amber-300 backdrop-blur-md">
          <span>★</span>
          <span>${anime.rating.toFixed(1)}</span>
        </div>
        <div class="absolute right-2.5 top-2.5">
          ${statusBadge}
        </div>

        <div class="anime-card-hover-panel absolute inset-0 flex flex-col justify-end p-3.5">
          <p class="mb-1 text-[11px] font-semibold uppercase tracking-wider text-cyan-300">${anime.genre} • ${anime.year}</p>
          <p class="mb-3 line-clamp-4 text-xs leading-relaxed text-slate-200">${anime.description}</p>
          <button
            type="button"
            data-open-detail="${anime.id}"
            class="w-full rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 py-2 text-center text-xs font-bold text-white shadow-lg shadow-violet-600/30 transition hover:brightness-110"
          >
            Batafsil ko‘rish
          </button>
        </div>
      </div>

      <div class="flex flex-1 flex-col justify-between p-3.5">
        <div>
          <h3
            data-open-detail="${anime.id}"
            class="line-clamp-1 cursor-pointer text-sm font-bold text-white transition group-hover:text-cyan-300"
          >
            ${anime.title}
          </h3>
          <p class="mt-1 text-xs text-violet-300/90">${anime.genre}</p>
        </div>
        <div class="mt-3 flex items-center justify-between border-t border-white/10 pt-2.5 text-[11px] text-slate-400">
          <span>${anime.year}-yil</span>
          <span>${anime.episodes} qism</span>
        </div>
      </div>
    </article>
  `;
}

// Skeleton karta guruhi
function renderSkeletonGrid(count = 10) {
  return Array.from({ length: count })
    .map(
      () => `
      <div class="skeleton-card">
        <div class="aspect-[2/3] w-full skeleton-shimmer"></div>
        <div class="space-y-2 p-3.5">
          <div class="h-4 w-3/4 rounded skeleton-shimmer"></div>
          <div class="h-3 w-1/2 rounded skeleton-shimmer"></div>
        </div>
      </div>
    `
    )
    .join("");
}

// 20 ta janrning har biridan kamida 1 tadan tanlab dastlabki 20 ta anime qaytaradi
function getInitial20GenreAnimes() {
  const picked = [];
  const usedIds = new Set();

  for (const genre of GENRES) {
    const match = ANIMES.find((a) => !usedIds.has(a.id) && (a.genre === genre || a.genres.includes(genre)));
    if (match) {
      picked.push(match);
      usedIds.add(match.id);
    }
  }

  for (const a of ANIMES) {
    if (picked.length >= 20) break;
    if (!usedIds.has(a.id)) {
      picked.push(a);
      usedIds.add(a.id);
    }
  }

  return picked.slice(0, 20);
}

// Qidiruv va saralash funksiyasi
function getFilteredAnimes() {
  const q = state.searchQuery.trim().toLowerCase();
  let list = ANIMES.filter((item) => {
    const matchesSearch =
      !q ||
      item.title.toLowerCase().includes(q) ||
      item.jpTitle.toLowerCase().includes(q) ||
      item.genre.toLowerCase().includes(q) ||
      item.genres.some((g) => g.toLowerCase().includes(q)) ||
      String(item.year).includes(q);

    const matchesGenre =
      state.selectedGenre === "Barchasi" ||
      item.genre === state.selectedGenre ||
      item.genres.includes(state.selectedGenre);

    const matchesStatus =
      state.statusFilter === "all" || item.status === state.statusFilter;

    return matchesSearch && matchesGenre && matchesStatus;
  });

  if (state.sortBy === "rating") {
    list = [...list].sort((a, b) => b.rating - a.rating);
  } else if (state.sortBy === "newest") {
    list = [...list].sort((a, b) => b.year - a.year || b.rating - a.rating);
  } else {
    list = [...list].sort((a, b) => b.popularity - a.popularity);
  }

  return list;
}

// BOSH SAHIFA RENDERI
function renderHomePage() {
  const activeSlide = TOP_10_ANIMES[state.carouselIndex] || TOP_10_ANIMES[0];
  const bannerSrc = buildAnimePosterDataUrl(activeSlide, 1280, 620);

  const hasCustomFilter =
    state.searchQuery.trim() !== "" ||
    state.selectedGenre !== "Barchasi" ||
    state.sortBy !== "popularity" ||
    state.statusFilter !== "all";

  const catalogItems = hasCustomFilter
    ? getFilteredAnimes().slice(0, 20)
    : getInitial20GenreAnimes();

  const sectionGenreAnimes = ANIMES.filter(
    (a) => a.genre === state.activeSectionGenre || a.genres.includes(state.activeSectionGenre)
  ).slice(0, 10);

  return `
    <div class="page-fade-enter mx-auto max-w-7xl px-4 pt-5 sm:px-6">
      <!-- HERO SECTION — TOP 10 ANIME KARUSELI -->
      <section aria-label="TOP 10 Anime Karuseli" class="relative overflow-hidden rounded-3xl border border-white/10 bg-[#151520] shadow-2xl">
        <div class="relative min-h-[420px] sm:min-h-[490px] lg:min-h-[530px]">
          <img
            src="${bannerSrc}"
            alt="${activeSlide.title} banner"
            class="h-full w-full object-cover object-center transition-all duration-500"
          />
          <div class="absolute inset-0 bg-gradient-to-r from-[#09090F] via-[#09090F]/80 to-transparent"></div>
          <div class="absolute inset-0 bg-gradient-to-t from-[#09090F] via-transparent to-[#09090F]/40"></div>

          <div class="relative z-10 flex min-h-[420px] max-w-2xl flex-col justify-center p-6 sm:min-h-[490px] sm:p-10 lg:min-h-[530px] lg:p-14">
            <div class="mb-3 flex flex-wrap items-center gap-2">
              <span class="rounded-full bg-gradient-to-r from-violet-600 to-cyan-500 px-3 py-1 text-xs font-bold uppercase tracking-wider text-white shadow-lg shadow-violet-600/30">
                TOP #${state.carouselIndex + 1} • TOP 10 ANIME
              </span>
              <span class="rounded-full border border-amber-400/30 bg-amber-500/15 px-2.5 py-1 text-xs font-bold text-amber-300">
                ★ ${activeSlide.rating.toFixed(1)}
              </span>
              <span class="rounded-full border border-white/15 bg-white/10 px-2.5 py-1 text-xs font-medium text-slate-200">
                ${activeSlide.year}-yil
              </span>
              <span class="rounded-full border border-cyan-400/30 bg-cyan-500/10 px-2.5 py-1 text-xs font-semibold text-cyan-300">
                ${activeSlide.genre}
              </span>
            </div>

            <h1 class="font-['Space_Grotesk'] text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
              ${activeSlide.title}
            </h1>
            <p class="mt-1 text-xs font-medium text-violet-300 sm:text-sm">${activeSlide.jpTitle}</p>

            <p class="mt-4 line-clamp-3 text-sm leading-relaxed text-slate-200 sm:text-base">
              ${activeSlide.description}
            </p>

            <div class="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                data-open-detail="${activeSlide.id}"
                class="rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 px-6 py-3 text-sm font-bold text-white shadow-xl shadow-violet-600/30 transition hover:scale-[1.02] hover:brightness-110"
              >
                Batafsil ko‘rish →
              </button>
              <button
                type="button"
                data-nav="catalog"
                class="rounded-xl border border-white/20 bg-[#09090F]/70 px-5 py-3 text-sm font-semibold text-white backdrop-blur-md transition hover:border-cyan-400/50 hover:bg-white/10"
              >
                Barcha 200 anime
              </button>
            </div>
          </div>

          <button
            type="button"
            id="prevSlideBtn"
            aria-label="Oldingi slayd"
            class="absolute left-3 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-[#09090F]/75 text-white backdrop-blur-md transition hover:border-cyan-400 hover:bg-violet-600/40 sm:left-5"
          >
            ‹
          </button>
          <button
            type="button"
            id="nextSlideBtn"
            aria-label="Keyingi slayd"
            class="absolute right-3 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-[#09090F]/75 text-white backdrop-blur-md transition hover:border-cyan-400 hover:bg-violet-600/40 sm:right-5"
          >
            ›
          </button>
        </div>

        <div class="flex items-center justify-center gap-1.5 border-t border-white/10 bg-[#09090F]/85 px-4 py-3">
          ${TOP_10_ANIMES.map(
            (item, i) => `
            <button
              type="button"
              data-slide-idx="${i}"
              title="${item.title}"
              class="h-2 rounded-full transition-all ${
                i === state.carouselIndex
                  ? "w-8 bg-gradient-to-r from-violet-500 to-cyan-400"
                  : "w-2 bg-white/25 hover:bg-white/50"
              }"
            ></button>
          `
          ).join("")}
        </div>
      </section>

      <!-- QIDIRUV, JANR VA SARALASH PANELI -->
      <section class="mt-10 rounded-2xl border border-white/10 bg-[#151520]/85 p-4 backdrop-blur-xl sm:p-6">
        <div class="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div>
            <h2 class="font-['Space_Grotesk'] text-xl font-bold text-white sm:text-2xl">
              Anime Katalogi <span class="text-cyan-400">(200 ta anime)</span>
            </h2>
            <p class="mt-1 text-xs text-slate-400 sm:text-sm">
              ${
                hasCustomFilter
                  ? `Filtr bo‘yicha natijalar: ${getFilteredAnimes().length} ta anime topildi`
                  : "20 ta janrning har biridan kamida bittadan tanlangan dastlabki 20 ta anime"
              }
            </p>
          </div>

          <div class="flex flex-wrap items-center gap-2.5">
            <select
              id="homeSortSelect"
              class="rounded-xl border border-white/10 bg-[#09090F] px-3.5 py-2 text-xs font-semibold text-slate-200 outline-none focus:border-cyan-400"
            >
              <option value="popularity" ${state.sortBy === "popularity" ? "selected" : ""}>Eng mashhurlari</option>
              <option value="rating" ${state.sortBy === "rating" ? "selected" : ""}>Eng yuqori reytinglilar</option>
              <option value="newest" ${state.sortBy === "newest" ? "selected" : ""}>Yangi animelar</option>
            </select>

            <select
              id="homeStatusSelect"
              class="rounded-xl border border-white/10 bg-[#09090F] px-3.5 py-2 text-xs font-semibold text-slate-200 outline-none focus:border-violet-400"
            >
              <option value="all" ${state.statusFilter === "all" ? "selected" : ""}>Barcha holatlar</option>
              <option value="Tugallangan" ${state.statusFilter === "Tugallangan" ? "selected" : ""}>Tugallangan animelar</option>
              <option value="Davom etmoqda" ${state.statusFilter === "Davom etmoqda" ? "selected" : ""}>Davom etayotgan animelar</option>
            </select>

            <button
              type="button"
              data-nav="catalog"
              class="rounded-xl border border-cyan-400/40 bg-cyan-500/10 px-4 py-2 text-xs font-bold text-cyan-300 transition hover:bg-cyan-500/20"
            >
              Barchasini ko‘rish (200) →
            </button>
          </div>
        </div>

        <!-- 20 ta janr filtrlari -->
        <div class="no-scrollbar mt-5 flex gap-2 overflow-x-auto pb-1">
          <button
            type="button"
            data-genre-filter="Barchasi"
            class="shrink-0 rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
              state.selectedGenre === "Barchasi"
                ? "bg-gradient-to-r from-violet-600 to-cyan-500 text-white shadow-md shadow-violet-600/25"
                : "border border-white/10 bg-[#09090F] text-slate-300 hover:border-white/25 hover:text-white"
            }"
          >
            Barchasi (20)
          </button>
          ${GENRES.map(
            (g) => `
            <button
              type="button"
              data-genre-filter="${g}"
              class="shrink-0 rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                state.selectedGenre === g
                  ? "bg-gradient-to-r from-violet-600 to-cyan-500 text-white shadow-md shadow-violet-600/25"
                  : "border border-white/10 bg-[#09090F] text-slate-300 hover:border-white/25 hover:text-white"
              }"
            >
              ${g}
            </button>
          `
          ).join("")}
        </div>

        <div id="homeCatalogGrid" class="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          ${
            state.isLoadingSection
              ? renderSkeletonGrid(10)
              : catalogItems.length
              ? catalogItems.map(renderAnimeCard).join("")
              : `<div class="col-span-full rounded-2xl border border-white/10 bg-[#09090F] p-10 text-center">
                   <p class="text-base font-semibold text-white">Mos anime topilmadi</p>
                   <p class="mt-1 text-xs text-slate-400">Qidiruv so‘zi yoki janr filtrini o‘zgartirib ko‘ring.</p>
                 </div>`
          }
        </div>
      </section>

      <!-- HAR BIR JANR UCHUN ALOHIDA ANIME BO'LIMI -->
      <section class="mt-12 rounded-2xl border border-white/10 bg-[#151520]/70 p-4 sm:p-6">
        <div class="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <span class="text-xs font-bold uppercase tracking-widest text-violet-400">Janrlar bo‘limi</span>
            <h2 class="font-['Space_Grotesk'] text-xl font-bold text-white">
              "${state.activeSectionGenre}" Janri Bo‘yicha Animelar
            </h2>
          </div>
          <button
            type="button"
            data-open-genre-catalog="${state.activeSectionGenre}"
            class="self-start rounded-xl bg-white/10 px-4 py-2 text-xs font-semibold text-cyan-300 transition hover:bg-white/15 sm:self-auto"
          >
            "${state.activeSectionGenre}" janridagi barchasi →
          </button>
        </div>

        <div class="no-scrollbar mt-4 flex gap-2 overflow-x-auto pb-2">
          ${GENRES.map(
            (g) => `
            <button
              type="button"
              data-section-genre="${g}"
              class="shrink-0 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                state.activeSectionGenre === g
                  ? "bg-violet-600 text-white"
                  : "bg-[#09090F] text-slate-400 hover:text-white"
              }"
            >
              ${g}
            </button>
          `
          ).join("")}
        </div>

        <div class="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          ${sectionGenreAnimes.map(renderAnimeCard).join("")}
        </div>
      </section>
    </div>
  `;
}

// BARCHA ANIMELAR SAHIFASI (200 TA ANIME, PAGINATION: HAR SAHIFADA 20 TA)
function renderAllCatalogPage() {
  const perPage = 20;
  const filtered = getFilteredAnimes();
  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  if (state.catalogPage > totalPages) state.catalogPage = totalPages;
  if (state.catalogPage < 1) state.catalogPage = 1;

  const startIdx = (state.catalogPage - 1) * perPage;
  const pageItems = filtered.slice(startIdx, startIdx + perPage);

  return `
    <div class="page-fade-enter mx-auto max-w-7xl px-4 pt-6 sm:px-6">
      <div class="rounded-2xl border border-white/10 bg-[#151520]/90 p-5 backdrop-blur-xl sm:p-7">
        <div class="flex flex-col justify-between gap-4 border-b border-white/10 pb-5 lg:flex-row lg:items-center">
          <div>
            <p class="text-xs font-bold uppercase tracking-widest text-cyan-400">To‘liq Bazasi • 200 Anime</p>
            <h1 class="mt-1 font-['Space_Grotesk'] text-2xl font-extrabold text-white sm:text-3xl">
              Barcha Animelar
            </h1>
            <p class="mt-1 text-xs text-slate-400 sm:text-sm">
              Jami ${filtered.length} ta anime • Sahifa ${state.catalogPage} / ${totalPages} (har sahifada 20 ta)
            </p>
          </div>

          <div class="flex flex-wrap gap-2.5">
            <select
              id="catalogGenreSelect"
              class="rounded-xl border border-white/10 bg-[#09090F] px-3.5 py-2.5 text-xs font-semibold text-white outline-none focus:border-cyan-400"
            >
              <option value="Barchasi" ${state.selectedGenre === "Barchasi" ? "selected" : ""}>Barcha janrlar (20)</option>
              ${GENRES.map(
                (g) => `<option value="${g}" ${state.selectedGenre === g ? "selected" : ""}>${g}</option>`
              ).join("")}
            </select>

            <select
              id="catalogSortSelect"
              class="rounded-xl border border-white/10 bg-[#09090F] px-3.5 py-2.5 text-xs font-semibold text-white outline-none focus:border-violet-400"
            >
              <option value="rating" ${state.sortBy === "rating" ? "selected" : ""}>Reyting bo‘yicha saralash</option>
              <option value="popularity" ${state.sortBy === "popularity" ? "selected" : ""}>Mashhurligi bo‘yicha</option>
              <option value="newest" ${state.sortBy === "newest" ? "selected" : ""}>Yangi chiqqanlari</option>
            </select>
          </div>
        </div>

        <div class="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          ${
            pageItems.length
              ? pageItems.map(renderAnimeCard).join("")
              : `<div class="col-span-full rounded-2xl border border-white/10 bg-[#09090F] p-10 text-center">
                   <p class="text-base font-bold text-white">Hech qanday anime topilmadi</p>
                   <button type="button" id="resetCatalogFiltersBtn" class="mt-3 rounded-xl bg-violet-600 px-4 py-2 text-xs font-semibold text-white">
                     Filtrlarni tozalash
                   </button>
                 </div>`
          }
        </div>

        <div class="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
          <button
            type="button"
            id="prevPageBtn"
            ${state.catalogPage <= 1 ? "disabled" : ""}
            class="rounded-xl border border-white/15 bg-[#09090F] px-4 py-2 text-xs font-semibold text-white transition hover:border-cyan-400 disabled:cursor-not-allowed disabled:opacity-40"
          >
            ← Oldingi sahifa
          </button>

          <div class="flex flex-wrap items-center gap-1.5">
            ${Array.from({ length: totalPages }, (_, i) => i + 1)
              .map(
                (p) => `
              <button
                type="button"
                data-page-num="${p}"
                class="h-9 min-w-[36px] rounded-xl px-2.5 text-xs font-bold transition ${
                  p === state.catalogPage
                    ? "bg-gradient-to-r from-violet-600 to-cyan-500 text-white shadow-lg shadow-violet-600/25"
                    : "border border-white/10 bg-[#09090F] text-slate-300 hover:border-white/30 hover:text-white"
                }"
              >
                ${p}
              </button>
            `
              )
              .join("")}
          </div>

          <button
            type="button"
            id="nextPageBtn"
            ${state.catalogPage >= totalPages ? "disabled" : ""}
            class="rounded-xl border border-white/15 bg-[#09090F] px-4 py-2 text-xs font-semibold text-white transition hover:border-cyan-400 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Keyingi sahifa →
          </button>
        </div>
      </div>
    </div>
  `;
}

// ANIME HAQIDA BATAFSIL SAHIFA
function renderAnimeDetailPage() {
  const anime = ANIMES.find((a) => a.id === state.selectedAnimeId) || ANIMES[0];
  const bannerSrc = buildAnimePosterDataUrl(anime, 1280, 520);
  const posterSrc = buildAnimePosterDataUrl(anime, 420, 600);
  const user = getCurrentUser();

  const isFav = Boolean(user?.favorites?.includes(anime.id));
  const isWatched = Boolean(user?.watched?.includes(anime.id));
  const isPlanned = Boolean(user?.planned?.includes(anime.id));

  return `
    <div class="page-fade-enter mx-auto max-w-7xl px-4 pt-6 sm:px-6">
      <button
        type="button"
        data-nav="home"
        class="mb-4 inline-flex items-center gap-2 rounded-xl border border-white/10 bg-[#151520] px-4 py-2 text-xs font-semibold text-slate-200 transition hover:border-cyan-400/50 hover:text-white"
      >
        ← Bosh sahifaga qaytish
      </button>

      <div class="overflow-hidden rounded-3xl border border-white/10 bg-[#151520]/90 shadow-2xl">
        <div class="relative h-56 w-full overflow-hidden sm:h-72">
          <img src="${bannerSrc}" alt="${anime.title} banneri" class="h-full w-full object-cover" />
          <div class="absolute inset-0 bg-gradient-to-t from-[#151520] via-[#09090F]/55 to-transparent"></div>
        </div>

        <div class="relative z-10 -mt-20 px-5 pb-8 sm:-mt-28 sm:px-8">
          <div class="grid gap-6 md:grid-cols-12">
            <div class="md:col-span-4 lg:col-span-3">
              <div class="overflow-hidden rounded-2xl border-2 border-white/15 bg-[#09090F] shadow-2xl">
                <img src="${posterSrc}" alt="${anime.title} posteri" class="aspect-[2/3] w-full object-cover" />
              </div>
            </div>

            <div class="flex flex-col justify-between md:col-span-8 lg:col-span-9 md:pt-20 lg:pt-24">
              <div>
                <div class="flex flex-wrap items-center gap-2">
                  <span class="rounded-lg bg-amber-500/20 px-2.5 py-1 text-xs font-bold text-amber-300 border border-amber-400/30">
                    ★ ${anime.rating.toFixed(1)} Reyting
                  </span>
                  <span class="rounded-lg bg-cyan-500/15 px-2.5 py-1 text-xs font-semibold text-cyan-300 border border-cyan-400/30">
                    ${anime.status}
                  </span>
                  <span class="rounded-lg bg-white/10 px-2.5 py-1 text-xs font-medium text-slate-200">
                    ${anime.year}-yil
                  </span>
                </div>

                <h1 class="mt-3 font-['Space_Grotesk'] text-2xl font-extrabold text-white sm:text-4xl">
                  ${anime.title}
                </h1>
                <p class="mt-1 text-sm font-medium text-violet-300">
                  Asl yaponcha nomi: ${anime.jpTitle}
                </p>

                <p class="mt-4 max-w-3xl text-sm leading-relaxed text-slate-200 sm:text-base">
                  ${anime.description}
                </p>

                <div class="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  <div class="rounded-xl border border-white/10 bg-[#09090F]/80 p-3">
                    <p class="text-[11px] text-slate-400">Janrlar</p>
                    <p class="mt-0.5 text-xs font-bold text-cyan-300">${anime.genres.join(", ")}</p>
                  </div>
                  <div class="rounded-xl border border-white/10 bg-[#09090F]/80 p-3">
                    <p class="text-[11px] text-slate-400">Qismlar soni</p>
                    <p class="mt-0.5 text-xs font-bold text-white">${anime.episodes} ta qism</p>
                  </div>
                  <div class="rounded-xl border border-white/10 bg-[#09090F]/80 p-3">
                    <p class="text-[11px] text-slate-400">Davomiyligi</p>
                    <p class="mt-0.5 text-xs font-bold text-white">${anime.duration}</p>
                  </div>
                  <div class="rounded-xl border border-white/10 bg-[#09090F]/80 p-3">
                    <p class="text-[11px] text-slate-400">Chiqqan yili</p>
                    <p class="mt-0.5 text-xs font-bold text-white">${anime.year}</p>
                  </div>
                </div>
              </div>

              <div class="mt-7 flex flex-wrap gap-3">
                ${
                  anime.streamUrl
                    ? `<a
                         href="${anime.streamUrl}"
                         target="_blank"
                         rel="noopener noreferrer"
                         class="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 px-5 py-3 text-xs font-bold text-white shadow-lg shadow-violet-600/30 transition hover:brightness-110 sm:text-sm"
                       >
                         ▶ Rasmiy manbada tomosha qilish
                       </a>`
                    : ""
                }

                <button
                  type="button"
                  id="toggleFavBtn"
                  data-anime-id="${anime.id}"
                  class="rounded-xl border px-4 py-3 text-xs font-semibold transition sm:text-sm ${
                    isFav
                      ? "border-rose-400/50 bg-rose-500/20 text-rose-200"
                      : "border-white/15 bg-[#09090F] text-slate-200 hover:border-rose-400/40 hover:text-white"
                  }"
                >
                  ${isFav ? "♥ Sevimlilarda" : "♡ Sevimlilarga qo‘shish"}
                </button>

                <button
                  type="button"
                  id="toggleWatchedBtn"
                  data-anime-id="${anime.id}"
                  class="rounded-xl border px-4 py-3 text-xs font-semibold transition sm:text-sm ${
                    isWatched
                      ? "border-emerald-400/50 bg-emerald-500/20 text-emerald-200"
                      : "border-white/15 bg-[#09090F] text-slate-200 hover:border-emerald-400/40 hover:text-white"
                  }"
                >
                  ${isWatched ? "✓ Ko‘rilgan" : "Ko‘rildi deb belgilash"}
                </button>

                <button
                  type="button"
                  id="togglePlannedBtn"
                  data-anime-id="${anime.id}"
                  class="rounded-xl border px-4 py-3 text-xs font-semibold transition sm:text-sm ${
                    isPlanned
                      ? "border-violet-400/50 bg-violet-500/20 text-violet-200"
                      : "border-white/15 bg-[#09090F] text-slate-200 hover:border-violet-400/40 hover:text-white"
                  }"
                >
                  ${isPlanned ? "📌 Rejada bor" : "+ Rejaga qo‘shish"}
                </button>

                <button
                  type="button"
                  id="shareAnimeBtn"
                  data-title="${anime.title}"
                  class="rounded-xl border border-white/15 bg-[#09090F] px-4 py-3 text-xs font-semibold text-cyan-300 transition hover:border-cyan-400/50 hover:bg-cyan-500/10 sm:text-sm"
                >
                  🔗 Ulashish
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

// FOYDALANUVCHI PROFILI SAHIFASI
function renderProfilePage() {
  const user = getCurrentUser();
  if (!user) {
    return `
      <div class="page-fade-enter mx-auto max-w-xl px-4 pt-14 text-center">
        <div class="rounded-3xl border border-white/10 bg-[#151520] p-8">
          <h1 class="font-['Space_Grotesk'] text-2xl font-bold text-white">Profil sahifasi yopiq</h1>
          <p class="mt-2 text-sm text-slate-400">
            Sevimli animelar, ko‘rilgan ro‘yxat va rejalarni boshqarish uchun tizimga kiring yoki ro‘yxatdan o‘ting.
          </p>
          <div class="mt-6 flex justify-center gap-3">
            <button type="button" id="profilePromptLoginBtn" class="rounded-xl border border-white/15 bg-white/5 px-5 py-2.5 text-xs font-semibold text-white">
              Kirish
            </button>
            <button type="button" id="profilePromptRegisterBtn" class="rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 px-5 py-2.5 text-xs font-semibold text-white">
              Ro‘yxatdan o‘tish
            </button>
          </div>
        </div>
      </div>
    `;
  }

  const favList = ANIMES.filter((a) => (user.favorites || []).includes(a.id));
  const watchedList = ANIMES.filter((a) => (user.watched || []).includes(a.id));
  const plannedList = ANIMES.filter((a) => (user.planned || []).includes(a.id));

  const currentTabItems =
    state.profileTab === "watched"
      ? watchedList
      : state.profileTab === "planned"
      ? plannedList
      : favList;

  return `
    <div class="page-fade-enter mx-auto max-w-7xl px-4 pt-6 sm:px-6">
      <div class="grid gap-6 lg:grid-cols-12">
        <div class="rounded-2xl border border-white/10 bg-[#151520]/90 p-6 lg:col-span-4">
          <div class="flex items-center gap-4">
            <div class="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 to-cyan-400 text-2xl font-extrabold text-slate-950 shadow-lg">
              ${(user.name || user.username || "U").charAt(0).toUpperCase()}
            </div>
            <div>
              <h1 class="font-['Space_Grotesk'] text-xl font-bold text-white">${user.name}</h1>
              <p class="text-xs font-semibold text-cyan-300">@${user.username}</p>
              <p class="text-xs text-slate-400">${user.email}</p>
            </div>
          </div>

          <div class="mt-5 grid grid-cols-3 gap-2 text-center">
            <div class="rounded-xl border border-white/10 bg-[#09090F] p-2.5">
              <p class="text-base font-extrabold text-rose-400">${favList.length}</p>
              <p class="text-[11px] text-slate-400">Sevimli</p>
            </div>
            <div class="rounded-xl border border-white/10 bg-[#09090F] p-2.5">
              <p class="text-base font-extrabold text-emerald-400">${watchedList.length}</p>
              <p class="text-[11px] text-slate-400">Ko‘rilgan</p>
            </div>
            <div class="rounded-xl border border-white/10 bg-[#09090F] p-2.5">
              <p class="text-base font-extrabold text-violet-400">${plannedList.length}</p>
              <p class="text-[11px] text-slate-400">Rejada</p>
            </div>
          </div>

          <form id="profileEditForm" class="mt-6 space-y-3 border-t border-white/10 pt-5">
            <h2 class="text-xs font-bold uppercase tracking-wider text-slate-300">Ma'lumotlarni tahrirlash</h2>
            <div>
              <label class="mb-1 block text-xs text-slate-400">Ism</label>
              <input
                id="editProfileName"
                type="text"
                required
                value="${user.name}"
                class="w-full rounded-xl border border-white/10 bg-[#09090F] px-3 py-2 text-xs text-white outline-none focus:border-cyan-400"
              />
            </div>
            <div>
              <label class="mb-1 block text-xs text-slate-400">Username</label>
              <input
                id="editProfileUsername"
                type="text"
                required
                value="${user.username}"
                class="w-full rounded-xl border border-white/10 bg-[#09090F] px-3 py-2 text-xs text-white outline-none focus:border-cyan-400"
              />
            </div>
            <div>
              <label class="mb-1 block text-xs text-slate-400">Email</label>
              <input
                id="editProfileEmail"
                type="email"
                required
                value="${user.email}"
                class="w-full rounded-xl border border-white/10 bg-[#09090F] px-3 py-2 text-xs text-white outline-none focus:border-cyan-400"
              />
            </div>
            <div class="flex gap-2 pt-1">
              <button
                type="submit"
                class="flex-1 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 py-2.5 text-xs font-bold text-white hover:brightness-110"
              >
                Saqlash
              </button>
              <button
                type="button"
                id="logoutBtn"
                class="rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-2.5 text-xs font-semibold text-rose-300 hover:bg-rose-500/20"
              >
                Chiqish
              </button>
            </div>
          </form>
        </div>

        <div class="rounded-2xl border border-white/10 bg-[#151520]/90 p-6 lg:col-span-8">
          <div class="flex flex-wrap gap-2 border-b border-white/10 pb-4">
            <button
              type="button"
              data-profile-tab="favorites"
              class="rounded-xl px-4 py-2 text-xs font-bold transition ${
                state.profileTab === "favorites"
                  ? "bg-gradient-to-r from-violet-600 to-cyan-500 text-white"
                  : "bg-[#09090F] text-slate-300 hover:text-white"
              }"
            >
              ♥ Sevimli animelar (${favList.length})
            </button>
            <button
              type="button"
              data-profile-tab="watched"
              class="rounded-xl px-4 py-2 text-xs font-bold transition ${
                state.profileTab === "watched"
                  ? "bg-gradient-to-r from-violet-600 to-cyan-500 text-white"
                  : "bg-[#09090F] text-slate-300 hover:text-white"
              }"
            >
              ✓ Ko‘rilgan animelar (${watchedList.length})
            </button>
            <button
              type="button"
              data-profile-tab="planned"
              class="rounded-xl px-4 py-2 text-xs font-bold transition ${
                state.profileTab === "planned"
                  ? "bg-gradient-to-r from-violet-600 to-cyan-500 text-white"
                  : "bg-[#09090F] text-slate-300 hover:text-white"
              }"
            >
              📌 Rejalashtirilgan (${plannedList.length})
            </button>
          </div>

          <div class="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3">
            ${
              currentTabItems.length
                ? currentTabItems.map(renderAnimeCard).join("")
                : `<div class="col-span-full rounded-2xl border border-white/10 bg-[#09090F] p-10 text-center">
                     <p class="text-sm font-semibold text-slate-300">Bu ro‘yxat hozircha bo‘sh.</p>
                     <button type="button" data-nav="home" class="mt-3 rounded-xl bg-violet-600 px-4 py-2 text-xs font-semibold text-white">
                       Animelarni ko‘rish
                     </button>
                   </div>`
            }
          </div>
        </div>
      </div>
    </div>
  `;
}

// 404 SAHIFASI
function renderNotFoundPage() {
  return `
    <div class="page-fade-enter mx-auto max-w-2xl px-4 pt-16 text-center">
      <div class="rounded-3xl border border-white/10 bg-[#151520]/90 p-10 shadow-2xl">
        <p class="font-['Space_Grotesk'] text-6xl font-extrabold bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">
          404
        </p>
        <h1 class="mt-2 font-['Space_Grotesk'] text-2xl font-bold text-white">
          Sahifa topilmadi
        </h1>
        <p class="mt-2 text-sm text-slate-400">
          Siz qidirgan sahifa ko‘chirilgan yoki mavjud emas. Bosh sahifaga qaytib, 200 ta animedan birini tanlashingiz mumkin.
        </p>
        <button
          type="button"
          data-nav="home"
          class="mt-6 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-violet-600/25"
        >
          Bosh sahifaga qaytish
        </button>
      </div>
    </div>
  `;
}

// Asosiy render funksiyasi
function renderApp() {
  const root = document.getElementById("appRoot");
  if (!root) return;

  if (state.route === "catalog") {
    root.innerHTML = renderAllCatalogPage();
  } else if (state.route === "detail") {
    root.innerHTML = renderAnimeDetailPage();
  } else if (state.route === "profile") {
    root.innerHTML = renderProfilePage();
  } else if (state.route === "notfound") {
    root.innerHTML = renderNotFoundPage();
  } else {
    root.innerHTML = renderHomePage();
  }

  bindDynamicEvents();
}

// Dinamik tugma va formalarga hodisa biriktirish
function bindDynamicEvents() {
  document.querySelectorAll("[data-open-detail]").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.stopPropagation();
      const id = Number(el.getAttribute("data-open-detail"));
      navigateTo("detail", { animeId: id });
    });
  });

  document.querySelectorAll("[data-open-genre-catalog]").forEach((el) => {
    el.addEventListener("click", () => {
      const g = el.getAttribute("data-open-genre-catalog") || "Barchasi";
      navigateTo("catalog", { genre: g, page: 1 });
    });
  });

  document.getElementById("profilePromptLoginBtn")?.addEventListener("click", () => openAuthModal("login"));
  document.getElementById("profilePromptRegisterBtn")?.addEventListener("click", () => openAuthModal("register"));

  document.getElementById("prevSlideBtn")?.addEventListener("click", () => {
    state.carouselIndex = (state.carouselIndex - 1 + TOP_10_ANIMES.length) % TOP_10_ANIMES.length;
    renderApp();
    restartCarouselTimer();
  });

  document.getElementById("nextSlideBtn")?.addEventListener("click", () => {
    state.carouselIndex = (state.carouselIndex + 1) % TOP_10_ANIMES.length;
    renderApp();
    restartCarouselTimer();
  });

  document.querySelectorAll("[data-slide-idx]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.carouselIndex = Number(btn.getAttribute("data-slide-idx"));
      renderApp();
      restartCarouselTimer();
    });
  });

  document.querySelectorAll("[data-genre-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.selectedGenre = btn.getAttribute("data-genre-filter") || "Barchasi";
      state.isLoadingSection = true;
      renderApp();
      setTimeout(() => {
        state.isLoadingSection = false;
        renderApp();
      }, 180);
    });
  });

  document.querySelectorAll("[data-section-genre]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.activeSectionGenre = btn.getAttribute("data-section-genre") || "Action";
      renderApp();
    });
  });

  document.getElementById("homeSortSelect")?.addEventListener("change", (e) => {
    state.sortBy = e.target.value;
    renderApp();
  });

  document.getElementById("homeStatusSelect")?.addEventListener("change", (e) => {
    state.statusFilter = e.target.value;
    renderApp();
  });

  document.getElementById("catalogGenreSelect")?.addEventListener("change", (e) => {
    state.selectedGenre = e.target.value;
    state.catalogPage = 1;
    renderApp();
  });

  document.getElementById("catalogSortSelect")?.addEventListener("change", (e) => {
    state.sortBy = e.target.value;
    state.catalogPage = 1;
    renderApp();
  });

  document.getElementById("resetCatalogFiltersBtn")?.addEventListener("click", () => {
    state.searchQuery = "";
    state.selectedGenre = "Barchasi";
    state.statusFilter = "all";
    state.catalogPage = 1;
    const searchInput = document.getElementById("navbarSearchInput");
    if (searchInput) searchInput.value = "";
    renderApp();
  });

  document.getElementById("prevPageBtn")?.addEventListener("click", () => {
    if (state.catalogPage > 1) {
      state.catalogPage -= 1;
      renderApp();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  });

  document.getElementById("nextPageBtn")?.addEventListener("click", () => {
    state.catalogPage += 1;
    renderApp();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  document.querySelectorAll("[data-page-num]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.catalogPage = Number(btn.getAttribute("data-page-num"));
      renderApp();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  });

  document.getElementById("toggleFavBtn")?.addEventListener("click", (e) => {
    const id = Number(e.currentTarget.getAttribute("data-anime-id"));
    const ok = updateCurrentUser((u) => {
      const arr = new Set(u.favorites || []);
      if (arr.has(id)) {
        arr.delete(id);
        showToast("Sevimlilardan olib tashlandi", "info");
      } else {
        arr.add(id);
        showToast("Sevimlilar ro‘yxatiga qo‘shildi!", "success");
      }
      u.favorites = Array.from(arr);
      return u;
    });
    if (ok) renderApp();
  });

  document.getElementById("toggleWatchedBtn")?.addEventListener("click", (e) => {
    const id = Number(e.currentTarget.getAttribute("data-anime-id"));
    const ok = updateCurrentUser((u) => {
      const arr = new Set(u.watched || []);
      if (arr.has(id)) {
        arr.delete(id);
        showToast("Ko‘rilganlar ro‘yxatidan olib tashlandi", "info");
      } else {
        arr.add(id);
        showToast("Ko‘rilgan anime sifatida belgilandi!", "success");
      }
      u.watched = Array.from(arr);
      return u;
    });
    if (ok) renderApp();
  });

  document.getElementById("togglePlannedBtn")?.addEventListener("click", (e) => {
    const id = Number(e.currentTarget.getAttribute("data-anime-id"));
    const ok = updateCurrentUser((u) => {
      const arr = new Set(u.planned || []);
      if (arr.has(id)) {
        arr.delete(id);
        showToast("Rejadan olib tashlandi", "info");
      } else {
        arr.add(id);
        showToast("Ko‘rish rejasiga qo‘shildi!", "success");
      }
      u.planned = Array.from(arr);
      return u;
    });
    if (ok) renderApp();
  });

  document.getElementById("shareAnimeBtn")?.addEventListener("click", (e) => {
    const title = e.currentTarget.getAttribute("data-title") || "ANIUZ";
    const shareText = `ANIUZ platformasida "${title}" animesini ko‘ring!`;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(shareText).catch(() => {});
    }
    showToast(`"${title}" havolasi nusxalandi!`, "success");
  });

  document.querySelectorAll("[data-profile-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.profileTab = btn.getAttribute("data-profile-tab") || "favorites";
      renderApp();
    });
  });

  document.getElementById("profileEditForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const newName = document.getElementById("editProfileName")?.value.trim();
    const newUsername = document.getElementById("editProfileUsername")?.value.trim();
    const newEmail = document.getElementById("editProfileEmail")?.value.trim();

    if (!newName || !newUsername || !newEmail) {
      showToast("Barcha maydonlarni to‘ldiring!", "error");
      return;
    }

    const ok = updateCurrentUser((u) => ({
      ...u,
      name: newName,
      username: newUsername,
      email: newEmail
    }));
    if (ok) {
      showToast("Profil ma'lumotlari muvaffaqiyatli yangilandi!", "success");
      renderApp();
    }
  });

  document.getElementById("logoutBtn")?.addEventListener("click", () => {
    setSessionUserId(null);
    showToast("Tizimdan chiqdingiz", "info");
    navigateTo("home");
  });
}

// Karusel avtomatik almashinuvi
function restartCarouselTimer() {
  if (state.carouselTimer) clearInterval(state.carouselTimer);
  state.carouselTimer = setInterval(() => {
    if (state.route === "home") {
      state.carouselIndex = (state.carouselIndex + 1) % TOP_10_ANIMES.length;
      renderApp();
    }
  }, 5500);
}

// Qidiruv tizimi (yozish bilan jonli yangilanadi)
function setupSearch() {
  const input = document.getElementById("navbarSearchInput");
  const clearBtn = document.getElementById("clearSearchBtn");
  const dropdown = document.getElementById("liveSearchDropdown");
  if (!input || !dropdown) return;

  input.addEventListener("input", (e) => {
    state.searchQuery = e.target.value;
    const q = state.searchQuery.trim().toLowerCase();
    clearBtn?.classList.toggle("hidden", !q);

    if (!q) {
      dropdown.classList.add("hidden");
      if (state.route === "home" || state.route === "catalog") renderApp();
      return;
    }

    const matches = getFilteredAnimes().slice(0, 8);
    if (!matches.length) {
      dropdown.innerHTML = `<p class="p-3 text-xs text-slate-400">"${e.target.value}" bo‘yicha anime topilmadi.</p>`;
    } else {
      dropdown.innerHTML = matches
        .map(
          (item) => `
          <button
            type="button"
            data-search-pick="${item.id}"
            class="flex w-full items-center justify-between gap-3 rounded-xl p-2.5 text-left transition hover:bg-white/10"
          >
            <div>
              <p class="text-xs font-bold text-white">${item.title}</p>
              <p class="text-[11px] text-slate-400">${item.genre} • ${item.year}-yil • ${item.status}</p>
            </div>
            <span class="rounded-md bg-amber-500/15 px-2 py-0.5 text-xs font-bold text-amber-300">★ ${item.rating}</span>
          </button>
        `
        )
        .join("");

      dropdown.querySelectorAll("[data-search-pick]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const id = Number(btn.getAttribute("data-search-pick"));
          dropdown.classList.add("hidden");
          navigateTo("detail", { animeId: id });
        });
      });
    }

    dropdown.classList.remove("hidden");
    if (state.route === "home" || state.route === "catalog") {
      state.catalogPage = 1;
      renderApp();
    }
  });

  clearBtn?.addEventListener("click", () => {
    input.value = "";
    state.searchQuery = "";
    clearBtn.classList.add("hidden");
    dropdown.classList.add("hidden");
    renderApp();
  });

  document.addEventListener("click", (e) => {
    if (!input.contains(e.target) && !dropdown.contains(e.target)) {
      dropdown.classList.add("hidden");
    }
  });
}

// Autentifikatsiya modalini boshqarish
function openAuthModal(mode = "login") {
  const modal = document.getElementById("authModal");
  const tabLogin = document.getElementById("tabLoginBtn");
  const tabReg = document.getElementById("tabRegisterBtn");
  const loginForm = document.getElementById("loginForm");
  const regForm = document.getElementById("registerForm");
  if (!modal) return;

  modal.classList.remove("hidden");
  modal.classList.add("flex");

  if (mode === "register") {
    tabReg?.classList.add("bg-violet-600", "text-white");
    tabReg?.classList.remove("text-slate-400");
    tabLogin?.classList.remove("bg-violet-600", "text-white");
    tabLogin?.classList.add("text-slate-400");
    regForm?.classList.remove("hidden");
    loginForm?.classList.add("hidden");
  } else {
    tabLogin?.classList.add("bg-violet-600", "text-white");
    tabLogin?.classList.remove("text-slate-400");
    tabReg?.classList.remove("bg-violet-600", "text-white");
    tabReg?.classList.add("text-slate-400");
    loginForm?.classList.remove("hidden");
    regForm?.classList.add("hidden");
  }
}

function closeAuthModal() {
  const modal = document.getElementById("authModal");
  modal?.classList.add("hidden");
  modal?.classList.remove("flex");
}

function setupAuthModal() {
  document.getElementById("openLoginBtn")?.addEventListener("click", () => openAuthModal("login"));
  document.getElementById("openRegisterBtn")?.addEventListener("click", () => openAuthModal("register"));
  document.getElementById("mobileLoginBtn")?.addEventListener("click", () => openAuthModal("login"));
  document.getElementById("mobileRegisterBtn")?.addEventListener("click", () => openAuthModal("register"));
  document.getElementById("closeAuthModalBtn")?.addEventListener("click", closeAuthModal);
  document.getElementById("tabLoginBtn")?.addEventListener("click", () => openAuthModal("login"));
  document.getElementById("tabRegisterBtn")?.addEventListener("click", () => openAuthModal("register"));

  document.querySelectorAll("[data-toggle-pass]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const inputId = btn.getAttribute("data-toggle-pass");
      const inp = document.getElementById(inputId);
      if (!inp) return;
      const isPass = inp.type === "password";
      inp.type = isPass ? "text" : "password";
      btn.textContent = isPass ? "Yashir" : "Ko‘rsat";
    });
  });

  document.getElementById("registerForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const feedback = document.getElementById("registerFeedback");
    const showErr = (msg) => {
      if (!feedback) return;
      feedback.className = "rounded-lg border border-rose-500/30 bg-rose-500/15 px-3 py-2 text-xs text-rose-200";
      feedback.textContent = msg;
      feedback.classList.remove("hidden");
    };

    const name = document.getElementById("regName")?.value.trim() || "";
    const username = document.getElementById("regUsername")?.value.trim() || "";
    const email = document.getElementById("regEmail")?.value.trim().toLowerCase() || "";
    const password = document.getElementById("regPassword")?.value || "";
    const confirm = document.getElementById("regPasswordConfirm")?.value || "";

    if (name.length < 2) return showErr("Ism kamida 2 ta harfdan iborat bo‘lishi kerak.");
    if (username.length < 3) return showErr("Username kamida 3 ta belgidan iborat bo‘lishi kerak.");
    if (!email.includes("@")) return showErr("To‘g‘ri email manzil kiriting.");
    if (password.length < 6) return showErr("Parol kamida 6 ta belgidan iborat bo‘lishi kerak.");
    if (password !== confirm) return showErr("Parollar bir-biriga mos kelmadi!");

    const users = getUsers();
    if (users.some((u) => u.username.toLowerCase() === username.toLowerCase())) {
      return showErr("Bu username allaqachon band qilingan.");
    }
    if (users.some((u) => u.email.toLowerCase() === email)) {
      return showErr("Bu email allaqachon ro‘yxatdan o‘tgan.");
    }

    const newUser = {
      id: "usr_" + Date.now(),
      name,
      username,
      email,
      password,
      favorites: [1, 4, 7],
      watched: [6],
      planned: [3, 5]
    };

    users.push(newUser);
    saveUsers(users);
    setSessionUserId(newUser.id);
    showToast("Muvaffaqiyatli ro‘yxatdan o‘tdingiz! Xush kelibsiz, " + newUser.name + "!", "success");
    closeAuthModal();
    navigateTo("profile");
  });

  document.getElementById("loginForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const feedback = document.getElementById("loginFeedback");
    const showErr = (msg) => {
      if (!feedback) return;
      feedback.className = "rounded-lg border border-rose-500/30 bg-rose-500/15 px-3 py-2 text-xs text-rose-200";
      feedback.textContent = msg;
      feedback.classList.remove("hidden");
    };

    const identifier = document.getElementById("loginIdentifier")?.value.trim().toLowerCase() || "";
    const password = document.getElementById("loginPassword")?.value || "";

    if (!identifier || !password) {
      return showErr("Email/username va parolni kiriting.");
    }

    const users = getUsers();
    const found = users.find(
      (u) =>
        (u.email.toLowerCase() === identifier || u.username.toLowerCase() === identifier) &&
        u.password === password
    );

    if (!found) {
      return showErr("Login yoki parol noto‘g‘ri. Agar hisobingiz bo‘lmasa, ro‘yxatdan o‘ting.");
    }

    setSessionUserId(found.id);
    showToast("Tizimga muvaffaqiyatli kirdingiz!", "success");
    closeAuthModal();
    navigateTo("profile");
  });
}

// Global navigatsiya va footer admin havolalari
function setupGlobalControls() {
  document.getElementById("brandLogoBtn")?.addEventListener("click", () => navigateTo("home"));
  document.getElementById("profileNavBtn")?.addEventListener("click", () => navigateTo("profile"));

  document.querySelectorAll("[data-nav]").forEach((el) => {
    el.addEventListener("click", () => {
      const target = el.getAttribute("data-nav") || "home";
      navigateTo(target);
    });
  });

  document.getElementById("mobileMenuBtn")?.addEventListener("click", () => {
    document.getElementById("mobileDrawer")?.classList.toggle("hidden");
  });

  document.getElementById("toggleSocialEditBtn")?.addEventListener("click", () => {
    document.getElementById("socialAdminForm")?.classList.toggle("hidden");
  });

  document.getElementById("socialAdminForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const tgCh = document.getElementById("inputTelegramChannel")?.value.trim() || DEFAULT_SOCIALS.telegramChannel;
    const igUrl = document.getElementById("inputInstagramUrl")?.value.trim() || DEFAULT_SOCIALS.instagramUrl;
    const tgBot = document.getElementById("inputTelegramBot")?.value.trim() || DEFAULT_SOCIALS.telegramBot;

    localStorage.setItem(
      STORAGE_KEYS.SOCIALS,
      JSON.stringify({ telegramChannel: tgCh, instagramUrl: igUrl, telegramBot: tgBot })
    );
    applySocialLinks();
    document.getElementById("socialAdminForm")?.classList.add("hidden");
    showToast("Ijtimoiy tarmoq havolalari yangilandi!", "success");
  });
}

// Ilovani ishga tushirish
document.addEventListener("DOMContentLoaded", () => {
  applySocialLinks();
  syncAuthUI();
  setupSearch();
  setupAuthModal();
  setupGlobalControls();
  renderApp();
  restartCarouselTimer();

  setTimeout(() => {
    document.getElementById("pageLoader")?.classList.add("hidden-loader");
  }, 350);
});