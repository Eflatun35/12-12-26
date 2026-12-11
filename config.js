// ============================================================
// SİTE AYARLARI — Zeynep & Hüseyin • 12.12.2026
// Tüm kişisel metinleri, şifreyi, fotoğrafları ve müziği buradan yönetebilirsiniz.
// ============================================================
window.SITE_CONFIG = {
  // 1. ŞİFRE AYARLARI (Büyük/küçük harf duyarlı değildir)
  password: "121226",
  passwordEyebrow: "12 • 12 • 2026",
  passwordTitle: "Zeynep'im",
  passwordPrompt: "Bazı kapılar yalnızca tek bir kalbe açılır, sevdiğim. İçeri geçmek için şifreyi yaz.",
  passwordHint: "İpucu: Bizim tarihimiz (GGAAYY)",

  // 2. İSİMLER & AÇILIŞ
  herName: "Zeynep'im",
  myName: "Hüseyin",
  heroEyebrow: "12 Aralık 2026 • Zeynep & Hüseyin",
  heroTitle: "Acele Etmeden Oku, Zeynep'im.",
  heroSubtitle:
    "Sana tek nefeste söylenip geçilecek bir şey değil bu, sevdiğim; satır aralarında biraz dur, çünkü her kelimesi yalnızca senin için yerini buldu.",
  heroScrollCue: "Aşağı doğru ilerle",

  // 3. SAYAÇ TARİHİ (12 Aralık 2026 — Türkiye saati +03:00)
  // 12 Aralık'tan önce açılırsa o ana geri sayar,
  // 12 Aralık 2026 itibarıyla birlikte geçen süreyi ileriye doğru sayar.
  startDateISO: "2026-12-12T00:00:00+03:00",
  counterKicker: "Bir Takvim Yaprağından Fazlası",
  counterTitleBefore: "12 Aralık'a Kalan Süre",
  counterTitleAfter: "12 Aralık'tan Beri",
  counterNoteBefore:
    "Kışın ortasında, yalnızca ikimizin bildiği bir başlangıca çok az kaldı.",
  counterNoteAfter:
    "Zaman herkes için aynı hızda akmıyor; seninle başladığı günden beri saatlerin bile tonu değişti.",

  // 4. ARKA PLAN MÜZİĞİ
  // MP3 dosyasını public/assets/music/sarkimiz.mp3 olarak kaydedin.
  music: {
    src: "assets/music/sarkimiz.mp3",
    title: "Bir Sana Yandım",
    artist: "Emre Fel",
    volume: 0.65,
  },

  // 5. UZUN OKUMA AKIŞI — EDEBİ DÜZ YAZI BÖLÜMLERİ VE ARA DURAKLAR
  // Her bölüm sayfa aşağı kaydırıldıkça sırayla belirir.
  chapters: [
    {
      roman: "I",
      kicker: "İlk Durak",
      title: "Gürültünün İçinde Bir Sessizlik",
      paragraphs: [
        "İnsan çoğu zaman birine ne zaman alıştığını fark etmiyor. Bir bakıyorsun, gün içinde gördüğün sıradan bir ayrıntıyı bile aklından 'bunu Zeynep'ime anlatayım' diye geçiriyorsun. Ne büyük bir söz var ortada ne de gösterişli bir an; sadece yerini bulmuş bir his.",
        "Seninle konuşurken cümleleri süsleme gereği duymuyorum, sevdiğim. Bazı insanların yanında insan kendi sesine bile yabancılaşır; senin yanında ise insan en yalın hâliyle kalabiliyor. Belki de beni sana en çok yaklaştıran şey bu oldu: hiçbir şeyi zorlamadan, olduğumuz gibi denk düşmek.",
      ],
      whisper: "Biraz daha aşağıda, söyleyemediğim birkaç satır daha var...",
    },
    {
      roman: "II",
      kicker: "İkinci Durak",
      title: "Aralık Ayazında Kalan Bir Cümle",
      paragraphs: [
        "Kış günlerinin tuhaf bir dürüstlüğü vardır; hava erken kararır, sokaklar tenhalaşır, insan ister istemez içine döner. İşte tam o sessizlikte aklıma düşen tek şey, sesinin tonu oluyor. Bir şehrin bütün soğuğunu tek bir cümlenin sıcaklığıyla dağıtabileceğini senden önce bilmezdim, balım.",
        "Sana baktığımda acele etmek istemiyorum, hayatımın anlamı. İyi bir romanı hemen bitirmeye kıyamamak gibi; her sayfasında biraz oyalanmak, aynı satırı bir kez daha okumak, kenarına küçük bir çizgi bırakmak istiyorum.",
      ],
      whisper: "Şimdi küçük bir mola: aşağıda yalnızca senin açabileceğin üç mühürlü not var.",
    },
  ],

  // 6. MERAK UYANDIRAN ÜÇ MÜHÜRLÜ NOT (Tıklayınca açılır)
  sealedNotesHeading: "Açılmayı Bekleyen Üç Küçük Not",
  sealedNotesSub: "Her birine sırayla dokun; hepsinin içinde senden bir iz var.",
  sealedNotes: [
    {
      badge: "Not I",
      prompt: "Sende ilk fark ettiğim şey",
      text: "Bir şeye gerçekten odaklandığında yüzüne gelen o sakin ifade. Etraf ne kadar kalabalık olursa olsun, kendi dünyanı koruyabilen bir inceliğin var; insan o inceliğe bakınca istemsizce yavaşlıyor.",
    },
    {
      badge: "Not II",
      prompt: "Aklımda en çok kalan an",
      text: "Konuşmanın ortasında sustuğumuz hâlde hiç tuhaf gelmeyen o anlar. Bazı insanlar suskunluğu doldurmak için konuşur; seninle susmak bile bir sohbetin devamı gibi duruyor.",
    },
    {
      badge: "Not III",
      prompt: "Sana dair en dürüst cümlem",
      text: "Hayatın kusursuz olacağına inanmam ama yanında yürüdüğün insan doğruysa en sıradan günün bile bir anlamı olur. Ben o günleri seninle paylaşmak istiyorum, sevgilim.",
    },
  ],

  // 7. FOTOĞRAF SLAYT GÖSTERİSİ
  galleryKicker: "Üçüncü Durak • Senden Kareler",
  galleryTitle: "Kelimelerin Yetmediği Beş Kare",
  galleryIntro:
    "Bazı anlar anlatılmaz, sadece saklanır. Her biri ayrı bir ışık, ayrı bir dinginlik...",
  slideshowIntervalMs: 5200,
  photos: [
    {
      src: "assets/photos/1.jpg",
      caption: "Gün ışığının yüzüne en çok yakıştığı o sakin an...",
      date: "Kare I",
    },
    {
      src: "assets/photos/2.jpg",
      caption: "Bulutlu bir gökyüzünün altında bile insanın içini açan duruluk.",
      date: "Kare II",
    },
    {
      src: "assets/photos/3.jpg",
      caption: "Sade, kendiliğinden ve hiç çaba harcamadan zarif.",
      date: "Kare III",
    },
    {
      src: "assets/photos/4.jpg",
      caption: "Bir tebessümün bütün günün yorgunluğunu dağıttığı o bakış.",
      date: "Kare IV",
    },
    {
      src: "assets/photos/5.jpg",
      caption: "12 Aralık ayazında bile insanın içini ısıtan o kış karesi.",
      date: "Kare V",
    },
  ],

  // 7.5 ZEYNEP'E ÖZEL MİNİ OYUN (Eşleştirme + Bizim Hikâyemiz Testi)
  game: {
    kicker: "Küçük Bir Mola • Sana Özel Oyun",
    title: "İkimizin İzlerini Bul, Sevdiğim",
    subtitle:
      "Aşağıdaki iki küçük oyunu oyna; her doğru eşleşmede ve her cevapta yalnızca ikimizin bildiği gizli bir satır açılacak.",
    memoryPairs: [
      {
        id: "bir-aralik",
        icon: "✦",
        label: "1 Aralık",
        reveal:
          "Sosyal medyadan başlayan konuşmamız, 1 Aralık'tan beri günümün en güzel alışkanlığı oldu. İyi ki o ilk büyük adımı sen attın, Zeynep'im.",
      },
      {
        id: "gulusun",
        icon: "♥",
        label: "Gözlerin & Gülüşün",
        reveal:
          "Gülüşün ayrı güzel, gözlerin ayrı, sesine zaten bayılıyorum. En çok da o tatlı yüreğine hayranım, balım.",
      },
      {
        id: "siir-kadini",
        icon: "✒",
        label: "Şiir Kadını",
        reveal:
          "Küçücük bir hediyeyle bile mutlu olabilen, kelimelere incelik katan gerçek bir şiir kadınısın, sevdiğim.",
      },
      {
        id: "vera",
        icon: "✿",
        label: "Vera",
        reveal:
          "İleride bir gün kızımız olursa adı Vera olacak... Bir şiir kadınının hayaline bundan daha güzel bir isim yakışamazdı.",
      },
    ],
    quizQuestions: [
      {
        question: "İkimizin de konuşmaya başlangıç olarak belirlediği tarih hangisi?",
        options: ["15 Kasım", "1 Aralık", "10 Aralık"],
        correctIndex: 1,
        correctFeedback:
          "Tam isabet, sevdiğim! Sosyal medyadan başlayan o hikâye 1 Aralık'tan beri kalbimde büyüyor.",
        wrongFeedback:
          "Yaklaştın balım, ama ikimizin de aklında kazılı olan o tarih 1 Aralık!",
      },
      {
        question: "Dürüst olalım; bizim olmamız için o ilk büyük adımı kim attı, en çok kim çabaladı?",
        options: ["Tabii ki Zeynep", "Hüseyin", "Tamamen tesadüf"],
        correctIndex: 0,
        correctFeedback:
          "İyi ki o cesur ilk adımı sen attın, Zeynep'im. O çaban olmasa bugün bu satırlar da olmazdı.",
        wrongFeedback:
          "Mütevazı olma sevgilim, dürüst olalım: ilk büyük adımı atan da en çok çabalayan da sendin!",
      },
      {
        question: "Hüseyin'e göre seni en doğru anlatan ifade hangisi?",
        options: [
          "Sadece kahverengi seven biri",
          "Gerçek bir şiir kadını",
          "Çok mesafeli biri",
        ],
        correctIndex: 1,
        correctFeedback:
          "Kesinlikle gerçek bir şiir kadınısın; ufak bir sürprizle bile gözleri ışıldayan çok özel bir kalbin var.",
        wrongFeedback:
          "Kahverengiyi çok sevdiğin doğru ama Hüseyin için sen her şeyden önce gerçek bir şiir kadınısın!",
      },
      {
        question: "Hüseyin sende en çok hangisine hayran?",
        options: [
          "Gülüşüne",
          "Gözlerine ve sesine",
          "Tatlı yüreğine",
          "Hepsi birden, seçmek imkânsız",
        ],
        correctIndex: 3,
        correctFeedback:
          "Gülüşün, gözlerin, sesin, kendin ve o güzel kalbin... Birini diğerinden ayırmak mümkün değil, hayatımın anlamı.",
        wrongFeedback:
          "Ona da bayılıyorum ama tek başına eksik kalır — doğrusu hepsi birden, balım!",
      },
      {
        question: "Bir gün kızımız olursa adını ne koyacağız?",
        options: ["Defne", "Masal", "Vera"],
        correctIndex: 2,
        correctFeedback:
          "Vera... 1 Aralık'ta başlayan hikâyemizin en güzel hayali. Seninle böyle bir geleceği düşlemek bile içimi ısıtıyor.",
        wrongFeedback:
          "Güzel isim ama bizim kızımızın adı çoktan belli, sevgilim: Vera!",
      },
    ],
    rewardBadge: "Gizli Hayal Açıldı",
    rewardTitle: "1 Aralık'tan Vera'ya Uzanan Bir Hikâye",
    rewardText:
      "Sosyal medyada attığın o ilk adımdan, 1 Aralık'taki ilk konuşmamıza; 12 Aralık 2026'daki başlangıcımızdan bir gün adını Vera koyacağımız o güzel hayale kadar... En küçük hediyeyle bile mutlu olan tatlı yüreğine, gülüşüne ve şiir gibi ruhuna ömür boyu eşlik etmek istiyorum, Zeynep'im.",
  },

  // 8. EDEBİ ŞİİR & DÜZ YAZI BÖLÜMÜ
  poetryKicker: "Dördüncü Durak • Sana Yazdığım",
  poetryTitle: "Bir Kış Akşamı İçin",
  poemStanzas: [
    [
      "Bir pencere kenarında üşürken aralık,",
      "Adın geçiyor içimden, kimse duymadan.",
      "Ne bir fazlalık var sesinde ne bir eksiklik,",
      "Sanki eksik kalmış bir cümle tamamlanıyor",
      "Sen konuşmaya başladığın an.",
    ],
    [
      "Ben büyük sözler bilmem, gösterişli yeminler de,",
      "Bir çayın buğusunda göz göze gelmeyi bilirim,",
      "Aynı şarkının ortasında gülümsemeyi,",
      "Yorulduğunda elini sessizce tutabilmeyi.",
    ],
    [
      "Eğer bir tarih seçilecekse bütün takvimden,",
      "On iki aralık olsun, soğuğu bize yakışır.",
      "Çünkü insan en çok üşürken anlar",
      "Kimin yanında ısındığını.",
    ],
  ],
  closingProseTitle: "Son Satırlara Gelirken",
  closingProse: [
    "Bu sayfayı buraya kadar okuduysan, aslında en başından beri ne söylemek istediğimi hissetmişsindir, sevdiğim. Şiirler güzeldir, müzik güzeldir, fotoğraflar da güzeldir; ama bütün bunları bir araya getiren tek şey sensin.",
    "Sana sadece bugünü değil; birlikte yürüyebileceğimiz bütün yarınları emanet etmek istiyorum, balım.",
  ],

  // 9. MÜHÜRLÜ SON ZARF — 12.12.2026 FİNALİ
  finalSealKicker: "Son Durak",
  finalSealPrompt: "Son bir sözüm kaldı, Zeynep'im.",
  finalSealButton: "Mührü Aç",
  finalProposalEyebrow: "12 Aralık 2026",
  finalProposalQuestion:
    "Her şeye rağmen, bütün zorluklara birlikte göğüs gerip sonuna kadar yanımda yürümeye, benimle olmaya var mısın, hayatımın anlamı?",
  finalProposalSub:
    "Senden yalnızca kolay günleri değil; omuz omuza mücadele edip birbirimizden hiç vazgeçmeyeceğimiz bir ömür istiyorum, sevdiğim.",
  finalAcceptButton: "Sonuna Kadar Varım • 12.12.2026",
  finalAcceptedTitle: "12.12.2026 • Birlikte, Sonuna Kadar",
  finalAcceptedNote:
    "İyi ki varsın Zeynep'im, iyi ki varsın balım. Bundan sonra karşımıza ne çıkarsa çıksın, elini hiç bırakmadan yanındayım.",

  // 10. ALT İMZA
  footerNote: "12.12.2026 • Hüseyin'den Zeynep'ine.",
};
