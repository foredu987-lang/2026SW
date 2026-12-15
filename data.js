// 翰林 4 模 (1-34) 互動語音教學資料集
// 包含 86 題完整題目解答、音標、原文例句、考點筆記，以及 4 篇完整閱讀文章

window.STUDY_DATA = {
  meta: {
    title: "翰林 4 模 (1–34) 互動語音教學",
    subtitle: "詞彙題・綜合測驗・文意選填・篇章結構 — 86 題完整解答與語音跟讀",
    totalItems: 86
  },

  sections: [
    { id: "all", label: "全部題目", short: "全部", range: "1–82", color: "#2563eb" },
    { id: "vocab", label: "詞彙題 1–10", short: "詞彙題", range: "1–10-1", color: "#0d9488" },
    { id: "cloze1", label: "綜合測驗：AI 與人類", short: "綜合(AI)", range: "11–31", color: "#4f46e5" },
    { id: "cloze2", label: "綜合測驗：挑選西瓜", short: "綜合(西瓜)", range: "32–44", color: "#d97706" },
    { id: "fillin", label: "文意選填：南極藍鯨", short: "文意選填", range: "45–60", color: "#0284c7" },
    { id: "structure", label: "篇章結構：芮氏地震規模", short: "篇章結構", range: "61–82", color: "#dc2626" }
  ],

  items: [
    // ================= 一、詞彙題 1-10 =================
    {
      id: "1",
      section: "vocab",
      type: "fill",
      zh: "忍受 (v.)",
      fullPhrase: "tolerate the heat",
      speakText: "tolerate the heat",
      ipa: "/ˈtɑːləreɪt ðə hiːt/",
      promptParts: [
        { blank: true, prefix: "t", answer: "tolerate", suffix: "" },
        { text: " the heat" }
      ],
      sentence: "David's bedroom is not air-conditioned, so he has to tolerate the heat during hot summer days.",
      sentenceZh: "大衛的臥室沒有冷氣，所以在炎熱的夏日他必須忍受高溫。",
      note: "tolerate (v.) 忍受、容忍，近義詞：bear、endure、put up with。"
    },
    {
      id: "2",
      section: "vocab",
      type: "fill",
      zh: "絆倒 (v.)",
      fullPhrase: "trip over wet rocks",
      speakText: "trip over wet rocks",
      ipa: "/trɪp ˈoʊvər wɛt rɑːks/",
      promptParts: [
        { blank: true, prefix: "t", answer: "trip", alts: ["tripped"], suffix: "" },
        { text: " over wet rocks" }
      ],
      sentence: "The tired hiker tripped over wet rocks while climbing the mountain and was badly injured.",
      sentenceZh: "疲憊的登山客在爬山時被濕滑的岩石絆倒而受重傷。",
      note: "trip over... 被……絆倒；考題原文使用過去式 tripped（重複字尾 p 加 ed）。"
    },
    {
      id: "3",
      section: "vocab",
      type: "fill",
      zh: "優於…… (adj.)",
      fullPhrase: "be superior to",
      speakText: "be superior to",
      ipa: "/biː suːˈpɪriər tuː/",
      promptParts: [
        { text: "be " },
        { blank: true, prefix: "s", answer: "superior", suffix: "" },
        { text: " to" }
      ],
      sentence: "This new smartphone is superior to the old one because it has many new features.",
      sentenceZh: "這支新智慧型手機優於舊款，因為它有許多新功能。",
      note: "be superior to 優於……（注意介系詞用 to，不用 than）；反義詞為 be inferior to。"
    },
    {
      id: "4",
      section: "vocab",
      type: "fill",
      zh: "責罵 (v.)",
      fullPhrase: "be scolded by",
      speakText: "be scolded by",
      ipa: "/biː ˈskoʊldɪd baɪ/",
      promptParts: [
        { text: "be " },
        { blank: true, prefix: "s", answer: "scold", fullWord: "scolded", suffix: "ed" },
        { text: " by" }
      ],
      sentence: "Steve has been scolded by his teacher for over 20 minutes. Obviously, she is unhappy with his repeated mistakes on the exam.",
      sentenceZh: "史蒂夫已經被老師責罵超過二十分鐘了。顯然她對他在考試中一再犯錯很不滿。",
      note: "scold (v.) 責罵、訓斥，常用被動 be scolded by sb. for sth.。"
    },
    {
      id: "4-1",
      section: "vocab",
      type: "fill",
      zh: "準時地 (adv.)",
      fullPhrase: "punctually",
      speakText: "punctually",
      ipa: "/ˈpʌŋktʃuəli/",
      promptParts: [
        { blank: true, prefix: "p", answer: "punctually", suffix: "" }
      ],
      sentence: "All participants are expected to arrive punctually for the morning briefing.",
      sentenceZh: "所有參與者都應準時抵達參加晨間簡報。",
      note: "出自第 4 題選項 (C) Punctually；形容詞 punctual（準時的），名詞 punctuality。"
    },
    {
      id: "5",
      section: "vocab",
      type: "fill",
      zh: "通貨膨脹 (n.)",
      fullPhrase: "inflation",
      speakText: "inflation",
      ipa: "/ɪnˈfleɪʃən/",
      promptParts: [
        { blank: true, prefix: "i", answer: "inflation", suffix: "" }
      ],
      sentence: "Rising food and energy prices have pushed inflation to a ten-year high.",
      sentenceZh: "不斷上漲的食物與能源價格將通貨膨脹推向十年新高。",
      note: "出自第 5 題選項 (B) inflation；動詞 inflate（充氣、使膨脹）。"
    },
    {
      id: "5-1",
      section: "vocab",
      type: "fill",
      zh: "匹敵者；相似物 (n.)",
      fullPhrase: "has no other parallel in the world",
      speakText: "has no other parallel in the world",
      ipa: "/hæz noʊ ˈʌðər ˈpærəlɛl ɪn ðə wɜːrld/",
      promptParts: [
        { text: "has no other " },
        { blank: true, prefix: "p", answer: "parallel", suffix: "" },
        { text: " in the world" }
      ],
      sentence: "The world-class museum has no other parallel in the world. There is nothing else like it.",
      sentenceZh: "這座世界級博物館舉世無雙，世上再無其他可與之匹敵或相似之處。",
      note: "parallel (n.) 匹敵者、相似物；have no parallel / without parallel = 舉世無雙。"
    },
    {
      id: "6",
      section: "vocab",
      type: "fill",
      zh: "易受網路攻擊",
      fullPhrase: "remained vulnerable to cyberattacks",
      speakText: "remained vulnerable to cyberattacks",
      ipa: "/rɪˈmeɪnd ˈvʌlnərəbəl tuː ˈsaɪbərəˌtæks/",
      promptParts: [
        { text: "remained " },
        { blank: true, prefix: "v", answer: "vulnerable", suffix: "" },
        { text: " to " },
        { blank: true, prefix: "c", answer: "cyberattack", fullWord: "cyberattacks", suffix: "s" }
      ],
      sentence: "The company remained vulnerable to cyberattacks because its employees still reused weak passwords daily.",
      sentenceZh: "由於員工每天仍重複使用弱密碼，這家公司依然容易受到網路攻擊。",
      note: "be/remain vulnerable to + N. 易受……傷害／攻擊的；cyber- 字首表示「網路的」。"
    },
    {
      id: "7",
      section: "vocab",
      type: "fill",
      zh: "做出小讓步",
      fullPhrase: "make concessions",
      speakText: "make concessions",
      ipa: "/meɪk kənˈsɛʃənz/",
      promptParts: [
        { text: "make " },
        { blank: true, prefix: "c", answer: "concession", fullWord: "concessions", suffix: "s" }
      ],
      sentence: "To end the long argument, both friends made small concessions and finally reached a peaceful and happy agreement.",
      sentenceZh: "為了結束漫長的爭執，兩位朋友各自做出小讓步，最後達成和平愉快的協議。",
      note: "make a concession / make concessions 做出讓步；動詞為 concede（讓步、承認）。"
    },
    {
      id: "7-1",
      section: "vocab",
      type: "fill",
      zh: "協議 (n.) / 補充品 (n.) / 尺寸；層面 (n.)",
      fullPhrase: "reached a peaceful agreement / supplement / dimension",
      speakText: "reached a peaceful agreement, supplement, dimension",
      ipa: "/əˈɡriːmənt / ˈsʌplɪmənt / dɪˈmɛnʃən/",
      promptParts: [
        { text: "reached a peaceful " },
        { blank: true, prefix: "a", answer: "agreement", suffix: "" },
        { text: " / 補充品(n) " },
        { blank: true, prefix: "s", answer: "supplement", alts: ["supplements"], suffix: "" },
        { text: " / 尺寸；層面(n) " },
        { blank: true, prefix: "d", answer: "dimension", alts: ["dimensions"], suffix: "" }
      ],
      sentence: "Both friends finally reached a peaceful agreement. (Options: supplements / dimensions)",
      sentenceZh: "兩位朋友最終達成和平協議。（第 7 題延伸選項：supplement 補充品、dimension 尺寸／層面）",
      note: "reach an agreement 達成協議；dietary supplement 營養補充品；3D = three-dimensional。"
    },
    {
      id: "8",
      section: "vocab",
      type: "fill",
      zh: "丟棄 (v.) / 轉移 (v.)",
      fullPhrase: "discard / transfer funds",
      speakText: "discard, transfer funds",
      ipa: "/dɪsˈkɑːrd / trænsˈfɜːr fʌndz/",
      promptParts: [
        { text: "丟棄(v) " },
        { blank: true, prefix: "d", answer: "discard", suffix: "" },
        { text: " / 轉移(v) " },
        { blank: true, prefix: "t", answer: "transfer", suffix: "" },
        { text: " funds" }
      ],
      sentence: "You must transfer funds from your old account to your new one if you want to move your money.",
      sentenceZh: "如果你想轉移資金，必須把款項從舊帳戶轉到新帳戶。",
      note: "transfer funds 轉帳、轉移資金；discard (v.) 丟棄、拋棄（第 8 題選項 B）。"
    },
    {
      id: "9",
      section: "vocab",
      type: "fill",
      zh: "笨拙的 (adj.)",
      fullPhrase: "clumsy movements",
      speakText: "clumsy movements",
      ipa: "/ˈklʌmzi ˈmuːvmənts/",
      promptParts: [
        { blank: true, prefix: "c", answer: "clumsy", suffix: "" },
        { text: " movements" }
      ],
      sentence: "Since Eric felt nervous carrying the wedding cake upstairs, his clumsy movements almost caused the cake to drop.",
      sentenceZh: "艾瑞克端著結婚蛋糕上樓時很緊張，他笨拙的動作差點讓蛋糕掉下去。",
      note: "clumsy (adj.) 笨拙的、不靈巧的，反義詞為 graceful、agile、nimble。"
    },
    {
      id: "10",
      section: "vocab",
      type: "fill",
      zh: "不懈的研究",
      fullPhrase: "tireless research",
      speakText: "tireless research",
      ipa: "/ˈtaɪərləs rɪˈsɜːrtʃ/",
      promptParts: [
        { blank: true, prefix: "t", answer: "tireless", suffix: "" },
        { text: " research" }
      ],
      sentence: "After years of tireless research, scientists celebrated a major breakthrough in finding treatment for the rare but deadly disease.",
      sentenceZh: "經過多年孜孜不倦的研究，科學家們慶祝在尋找這種罕見致命疾病的療法上取得重大突破。",
      note: "tireless (adj.) 不知疲倦的、孜孜不倦的（tire + -less）。"
    },
    {
      id: "10-1",
      section: "vocab",
      type: "fill",
      zh: "突破 (n.)",
      fullPhrase: "a breakthrough",
      speakText: "a breakthrough",
      ipa: "/ə ˈbreɪkθruː/",
      promptParts: [
        { text: "a " },
        { blank: true, prefix: "b", answer: "breakthrough", suffix: "" }
      ],
      sentence: "Scientists celebrated a major breakthrough in finding treatment for the rare but deadly disease.",
      sentenceZh: "科學家慶祝在尋找該罕見致命疾病的療法上取得重大突破。",
      note: "make / achieve a major breakthrough 取得重大突破。"
    },

    // ================= 二、綜合測驗 11-15 (AI 與人類) =================
    {
      id: "11",
      section: "cloze1",
      type: "fill",
      zh: "日以繼夜地工作",
      fullPhrase: "work around the clock",
      speakText: "work around the clock",
      ipa: "/wɜːrk əˈraʊnd ðə klɑːk/",
      promptParts: [
        { text: "work " },
        { blank: true, prefix: "a", answer: "around", suffix: "" },
        { text: " the " },
        { blank: true, prefix: "c", answer: "clock", suffix: "" }
      ],
      sentence: "While AI can work around the clock without breaking a sweat, humans bring creativity, empathy, and moral judgment to the table.",
      sentenceZh: "雖然人工智慧可以毫不費力地日以繼夜工作，但人類能帶來創造力、同理心與道德判斷。",
      note: "around the clock / round the clock = 24 小時不間斷地、日以繼夜地。"
    },
    {
      id: "12",
      section: "cloze1",
      type: "fill",
      zh: "道德判斷",
      fullPhrase: "moral judgment",
      speakText: "moral judgment",
      ipa: "/ˈmɔːrəl ˈdʒʌdʒmənt/",
      promptParts: [
        { blank: true, prefix: "m", answer: "moral", suffix: "" },
        { text: " " },
        { blank: true, prefix: "j", answer: "judgment", alts: ["judgement"], suffix: "" }
      ],
      sentence: "Humans bring creativity, empathy, and moral judgment to the table — qualities machines cannot fully replicate.",
      sentenceZh: "人類帶來創造力、同理心與道德判斷——這些都是機器無法完全複製的特質。",
      note: "bring ... to the table 貢獻出、帶來（優勢或資源）；注意美式拼法為 judgment。"
    },
    {
      id: "13",
      section: "cloze1",
      type: "fill",
      zh: "複製 (v.)",
      fullPhrase: "replicate",
      speakText: "replicate",
      ipa: "/ˈrɛplɪkeɪt/",
      promptParts: [
        { blank: true, prefix: "r", answer: "replicate", suffix: "" }
      ],
      sentence: "Humans bring creativity, empathy, and moral judgment to the table — qualities machines cannot fully replicate.",
      sentenceZh: "這些特質是機器無法完全複製的。",
      note: "replicate (v.) 複製、重現（實驗結果或特質），名詞 replica（複製品）。"
    },
    {
      id: "14",
      section: "cloze1",
      type: "fill",
      zh: "擅長診斷 (v.)",
      fullPhrase: "excel at diagnosing diseases",
      speakText: "excel at diagnosing diseases",
      ipa: "/ɪkˈsɛl æt ˌdaɪəɡˈnoʊsɪŋ dɪˈziːzɪz/",
      promptParts: [
        { blank: true, prefix: "e", answer: "excel at", alts: ["excels at", "excel"], suffix: "" },
        { text: " " },
        { blank: true, prefix: "d", answer: "diagnos", fullWord: "diagnosing", suffix: "ing" },
        { text: " diseases" }
      ],
      sentence: "For instance, in healthcare, AI excels at diagnosing diseases based on patterns.",
      sentenceZh: "例如在醫療領域，人工智慧非常擅長根據模式來診斷疾病。",
      note: "excel at + V-ing / N. 擅長於……；diagnose (v.) 診斷（名詞 diagnosis）。"
    },
    {
      id: "15",
      section: "cloze1",
      type: "fill",
      zh: "無可比擬的 (adj.)",
      fullPhrase: "unmatched",
      speakText: "unmatched",
      ipa: "/ʌnˈmætʃt/",
      promptParts: [
        { blank: true, prefix: "u", answer: "unmatched", suffix: "" }
      ],
      sentence: "Doctors' ability to connect with patients and provide emotional support remains unmatched.",
      sentenceZh: "醫師與病患建立連結並提供情感支持的能力仍是無可比擬的。",
      note: "unmatched (adj.) 無可匹敵的、無與倫比的，同義詞：unrivaled、unparalleled。"
    },
    {
      id: "16",
      section: "cloze1",
      type: "fill",
      zh: "產生 (v.)",
      fullPhrase: "generate content",
      speakText: "generate content",
      ipa: "/ˈdʒɛnəreɪt ˈkɑːntɛnt/",
      promptParts: [
        { blank: true, prefix: "g", answer: "generate", suffix: "" },
        { text: " content" }
      ],
      sentence: "Similarly, in creative fields like writing or art, AI can generate content in the blink of an eye.",
      sentenceZh: "同樣地，在寫作或藝術等創意領域，人工智慧能在一眨眼之間生成內容。",
      note: "generate (v.) 產生、生成（generative AI 即「生成式人工智慧」）。"
    },
    {
      id: "17",
      section: "cloze1",
      type: "fill",
      zh: "一眨眼之間",
      fullPhrase: "in the blink of an eye",
      speakText: "in the blink of an eye",
      ipa: "/ɪn ðə blɪŋk ʌv ən aɪ/",
      promptParts: [
        { text: "in the " },
        { blank: true, prefix: "b", answer: "blink", suffix: "" },
        { text: " of an " },
        { blank: true, prefix: "e", answer: "eye", suffix: "" }
      ],
      sentence: "AI can generate content in the blink of an eye, but it often lacks the soul and originality that human creators put into their work.",
      sentenceZh: "AI 能在一眨眼之間產生內容，但它往往缺乏人類創作者投入作品中的靈魂與原創性。",
      note: "in the blink of an eye = 極迅速地、轉眼之間。"
    },
    {
      id: "18",
      section: "cloze1",
      type: "fill",
      zh: "靈魂與原創性",
      fullPhrase: "the soul and originality",
      speakText: "the soul and originality",
      ipa: "/ðə soʊl ænd əˌrɪdʒəˈnæləti/",
      promptParts: [
        { text: "the " },
        { blank: true, prefix: "s", answer: "soul", suffix: "" },
        { text: " and " },
        { blank: true, prefix: "o", answer: "originality", suffix: "" }
      ],
      sentence: "It often lacks the soul and originality that human creators put into their work.",
      sentenceZh: "它往往缺乏人類創作者灌注在作品裡的靈魂與原創性。",
      note: "originality (n.) 原創性、獨創性（形容詞 original）。"
    },
    {
      id: "19",
      section: "cloze1",
      type: "fill",
      zh: "另一方面",
      fullPhrase: "on the flip side",
      speakText: "on the flip side",
      ipa: "/ɑːn ðə flɪp saɪd/",
      promptParts: [
        { text: "on the " },
        { blank: true, prefix: "f", answer: "flip", suffix: "" },
        { text: " side" }
      ],
      sentence: "On the flip side, some worry that the rapid development of AI is a double-edged sword.",
      sentenceZh: "另一方面，有些人擔心人工智慧的快速發展是一把雙面刃。",
      note: "on the flip side = on the other hand，表示轉折「另一方面、從反面來看」。"
    },
    {
      id: "20",
      section: "cloze1",
      type: "fill",
      zh: "雙面刃",
      fullPhrase: "a double-edged sword",
      speakText: "a double-edged sword",
      ipa: "/ə ˌdʌbəl ɛdʒd sɔːrd/",
      promptParts: [
        { text: "a " },
        { blank: true, prefix: "d", answer: "double", suffix: "" },
        { text: "-" },
        { blank: true, prefix: "e", answer: "edged", suffix: "" },
        { text: " " },
        { blank: true, prefix: "s", answer: "sword", suffix: "" }
      ],
      sentence: "Some worry that the rapid development of AI is a double-edged sword.",
      sentenceZh: "有些人擔心 AI 的迅速發展是一把有利也有弊的雙面刃。",
      note: "注意 sword 中的 w 不發音 /sɔːrd/！"
    },
    {
      id: "21",
      section: "cloze1",
      type: "fill",
      zh: "如履薄冰",
      fullPhrase: "walk on thin ice",
      speakText: "walk on thin ice",
      ipa: "/wɔːk ɑːn θɪn aɪs/",
      promptParts: [
        { text: "walk on " },
        { blank: true, prefix: "t", answer: "thin", suffix: "" },
        { text: " ice" }
      ],
      sentence: "Automation has already led to job cuts in industries like manufacturing and customer service, leaving many people feeling like they are walking on thin ice.",
      sentenceZh: "自動化已經導致製造業與客服業出現裁員，讓許多人覺得自己如履薄冰。",
      note: "walk / skate on thin ice 比喻處境危險、如履薄冰。"
    },
    {
      id: "22",
      section: "cloze1",
      type: "fill",
      zh: "補足 (v.)",
      fullPhrase: "skills complement AI",
      speakText: "skills complement AI",
      ipa: "/skɪlz ˈkɑːmplɪmɛnt ˌeɪˈaɪ/",
      promptParts: [
        { text: "skills " },
        { blank: true, prefix: "c", answer: "complement", suffix: "" },
        { text: " AI" }
      ],
      sentence: "The key lies in adapting to the changing landscape by embracing lifelong learning and developing skills that complement AI rather than compete with it.",
      sentenceZh: "關鍵在於擁抱終身學習，培養能與 AI 互補而非競爭的技能，以適應瞬息萬變的局勢。",
      note: "小心易混淆字！complement (v.) 補足、相輔相成；compliment (v./n.) 讚美、稱讚。"
    },
    {
      id: "23",
      section: "cloze1",
      type: "fill",
      zh: "流汗；費力",
      fullPhrase: "break a sweat",
      speakText: "break a sweat",
      ipa: "/breɪk ə swɛt/",
      promptParts: [
        { blank: true, prefix: "b", answer: "break", alts: ["breaking"], suffix: "" },
        { text: " a " },
        { blank: true, prefix: "s", answer: "sweat", suffix: "" }
      ],
      sentence: "While AI can work around the clock without breaking a sweat, humans bring creativity to the table.",
      sentenceZh: "AI 可以不費吹灰之力地日以繼夜工作。",
      note: "without breaking a sweat 毫不費力地、輕而易舉地（第 11 題正解 B）。"
    },
    {
      id: "24",
      section: "cloze1",
      type: "fill",
      zh: "捲土重來",
      fullPhrase: "make a comeback",
      speakText: "make a comeback",
      ipa: "/meɪk ə ˈkʌmbæk/",
      promptParts: [
        { blank: true, prefix: "m", answer: "make", alts: ["making"], suffix: "" },
        { text: " a " },
        { blank: true, prefix: "c", answer: "comeback", suffix: "" }
      ],
      sentence: "Vinyl records have made a surprising comeback among young music lovers.",
      sentenceZh: "黑膠唱片在年輕樂迷之間出人意料地捲土重來。",
      note: "出自第 11 題選項 (C) making a comeback。"
    },
    {
      id: "25",
      section: "cloze1",
      type: "fill",
      zh: "熬夜",
      fullPhrase: "burn the midnight oil",
      speakText: "burn the midnight oil",
      ipa: "/bɜːrn ðə ˈmɪdnaɪt ɔɪl/",
      promptParts: [
        { blank: true, prefix: "b", answer: "burn", alts: ["burning"], suffix: "" },
        { text: " the " },
        { blank: true, prefix: "m", answer: "midnight", suffix: "" },
        { text: " " },
        { blank: true, prefix: "o", answer: "oil", suffix: "" }
      ],
      sentence: "Many students burn the midnight oil preparing for their college entrance exams.",
      sentenceZh: "許多學生熬夜苦讀準備大學入學考試。",
      note: "出自第 11 題選項 (D) burning the midnight oil，指熬夜工作或讀書（開夜車）。"
    },
    {
      id: "26",
      section: "cloze1",
      type: "fill",
      zh: "撤離 (v.)",
      fullPhrase: "evacuate",
      speakText: "evacuate",
      ipa: "/ɪˈvækjueɪt/",
      promptParts: [
        { blank: true, prefix: "e", answer: "evacuat", fullWord: "evacuate", alts: ["evacuate"], suffix: "e" }
      ],
      sentence: "Residents were ordered to evacuate the coastal area before the typhoon made landfall.",
      sentenceZh: "居民被命令在颱風登陸前撤離沿海地區。",
      note: "出自第 12 題選項 (D) evacuating；名詞 evacuation（撤離、疏散）。"
    },
    {
      id: "27",
      section: "cloze1",
      type: "fill",
      zh: "放大 (v.)",
      fullPhrase: "magnify",
      speakText: "magnify",
      ipa: "/ˈmæɡnɪfaɪ/",
      promptParts: [
        { blank: true, prefix: "m", answer: "magnify", suffix: "" }
      ],
      sentence: "A microscope can magnify tiny cells hundreds of times.",
      sentenceZh: "顯微鏡可以將微小的細胞放大數百倍。",
      note: "出自第 13 題選項 (D) magnify；magnifying glass 放大鏡。"
    },
    {
      id: "28",
      section: "cloze1",
      type: "fill",
      zh: "裁員",
      fullPhrase: "job cuts",
      speakText: "job cuts",
      ipa: "/dʒɑːb kʌts/",
      promptParts: [
        { blank: true, prefix: "j", answer: "job", suffix: "" },
        { text: " " },
        { blank: true, prefix: "c", answer: "cut", fullWord: "cuts", suffix: "s" }
      ],
      sentence: "Automation has already led to job cuts in industries like manufacturing and customer service.",
      sentenceZh: "自動化已在製造業與客服等產業造成裁員。",
      note: "第 14 題正解 (B) job cuts，同義詞：layoffs、downsizing。"
    },
    {
      id: "29",
      section: "cloze1",
      type: "fill",
      zh: "加薪",
      fullPhrase: "pay raise",
      speakText: "pay raise",
      ipa: "/peɪ reɪz/",
      promptParts: [
        { blank: true, prefix: "p", answer: "pay", suffix: "" },
        { text: " " },
        { blank: true, prefix: "r", answer: "raise", suffix: "" }
      ],
      sentence: "After exceeding her sales targets, she received a well-deserved pay raise.",
      sentenceZh: "在超越銷售目標後，她獲得了實至名歸的加薪。",
      note: "出自第 14 題選項 (C) pay raise（英式英文常說 pay rise）。"
    },
    {
      id: "30",
      section: "cloze1",
      type: "fill",
      zh: "停電",
      fullPhrase: "power failure",
      speakText: "power failure",
      ipa: "/ˈpaʊər ˈfeɪljər/",
      promptParts: [
        { blank: true, prefix: "p", answer: "power", suffix: "" },
        { text: " " },
        { blank: true, prefix: "f", answer: "failure", suffix: "" }
      ],
      sentence: "A sudden power failure plunged the entire neighborhood into darkness.",
      sentenceZh: "突如其來的停電讓整個社區陷入一片漆黑。",
      note: "出自第 14 題選項 (D) power failure，同義詞：power outage、blackout。"
    },
    {
      id: "31",
      section: "cloze1",
      type: "fill",
      zh: "人才外流",
      fullPhrase: "brain drain",
      speakText: "brain drain",
      ipa: "/breɪn dreɪn/",
      promptParts: [
        { blank: true, prefix: "b", answer: "brain", suffix: "" },
        { text: " " },
        { blank: true, prefix: "d", answer: "drain", suffix: "" }
      ],
      sentence: "Low wages have caused a severe brain drain as skilled engineers move abroad.",
      sentenceZh: "低薪導致嚴重的人才外流，許多專業工程師紛紛移居海外。",
      note: "出自第 15 題選項 (C) brain drain；drain 本意為「排水、流失」。"
    },

    // ================= 二、綜合測驗 16-20 (挑選西瓜) =================
    {
      id: "32",
      section: "cloze2",
      type: "fill",
      zh: "成熟的 (adj.)",
      fullPhrase: "a ripe watermelon",
      speakText: "a ripe watermelon",
      ipa: "/ə raɪp ˈwɔːtərmɛlən/",
      promptParts: [
        { text: "a " },
        { blank: true, prefix: "r", answer: "ripe", suffix: "" },
        { text: " watermelon" }
      ],
      sentence: "Selecting a ripe and tasty watermelon can sometimes feel like a wild goose chase.",
      sentenceZh: "挑選一顆成熟又香甜的西瓜有時感覺像是白費力氣。",
      note: "ripe (adj.) （水果、穀物）成熟的；under-ripe 未熟的；overripe 過熟的。"
    },
    {
      id: "33",
      section: "cloze2",
      type: "meaning",
      zh: "感覺像徒勞無功的追尋／白費力氣",
      fullPhrase: "feel like a wild goose chase",
      speakText: "feel like a wild goose chase",
      ipa: "/fiːl laɪk ə waɪld ɡuːs tʃeɪs/",
      promptDisplay: "feel like a wild goose chase [　　　　　]",
      meaningChoices: [
        "感覺像徒勞無功的追尋／白費力氣",
        "感覺像一場令人振奮的冒險",
        "感覺像輕而易舉就能達成的事",
        "感覺像一場充滿歡笑的野餐"
      ],
      sentence: "Selecting a ripe and tasty watermelon can sometimes feel like a wild goose chase.",
      sentenceZh: "挑選一顆成熟又美味的西瓜，有時讓人覺得像是徒勞無功的追尋。",
      note: "a wild goose chase 習語：徒勞無功的追尋、白費力氣（像在野外徒手追野鵝一樣）。"
    },
    {
      id: "34",
      section: "cloze2",
      type: "fill",
      zh: "中大獎；大獲成功",
      fullPhrase: "hit the jackpot",
      speakText: "hit the jackpot",
      ipa: "/hɪt ðə ˈdʒækpɑːt/",
      promptParts: [
        { blank: true, prefix: "h", answer: "hit", suffix: "" },
        { text: " the " },
        { blank: true, prefix: "j", answer: "jackpot", suffix: "" }
      ],
      sentence: "But, with some tips and tricks, you can hit the jackpot every time.",
      sentenceZh: "但是只要掌握一些秘訣與技巧，你每次都能挑中極品（中大獎）。",
      note: "hit the jackpot 原指拉霸中頭獎，引申為「大獲成功、抽到上上籤」。"
    },
    {
      id: "35",
      section: "cloze2",
      type: "fill",
      zh: "一致的形狀",
      fullPhrase: "a consistent shape",
      speakText: "a consistent shape",
      ipa: "/ə kənˈsɪstənt ʃeɪp/",
      promptParts: [
        { text: "a " },
        { blank: true, prefix: "c", answer: "consistent", suffix: "" },
        { text: " " },
        { blank: true, prefix: "s", answer: "shape", suffix: "" }
      ],
      sentence: "First, find a watermelon with a consistent shape; irregularities might indicate poor growth affecting taste.",
      sentenceZh: "首先，找一顆形狀均勻一致的西瓜；形狀不規則可能代表生長不良而影響口感。",
      note: "第 16 題正解 (B) consistent shape；consistent (adj.) 一致的、均勻的。"
    },
    {
      id: "36",
      section: "cloze2",
      type: "fill",
      zh: "質地 (n.)",
      fullPhrase: "texture",
      speakText: "texture",
      ipa: "/ˈtɛkstʃər/",
      promptParts: [
        { blank: true, prefix: "t", answer: "texture", suffix: "" }
      ],
      sentence: "Next, examine the watermelon's color and texture.",
      sentenceZh: "接著，檢查西瓜的顏色與質地。",
      note: "texture (n.) 質地、口感、紋理。"
    },
    {
      id: "37",
      section: "cloze2",
      type: "meaning",
      zh: "田地斑點／貼地黃斑",
      fullPhrase: "a field spot",
      speakText: "a field spot",
      ipa: "/ə fiːld spɑːt/",
      promptDisplay: "a field spot [　　　　　]",
      meaningChoices: [
        "田地斑點／貼地黃斑",
        "農田裡的野餐地點",
        "水果表皮的蟲咬痕跡",
        "陽光直曬造成的焦斑"
      ],
      sentence: "The underside should have a creamy yellow spot, called a field spot, which shows it ripened naturally on the ground.",
      sentenceZh: "西瓜底部應該有一塊奶油黃色的斑點，稱為「貼地黃斑」，代表它是在地上自然成熟的。",
      note: "field spot 指西瓜在田裡貼著地面生長、曬不到太陽所形成的奶油黃色斑塊。"
    },
    {
      id: "38",
      section: "cloze2",
      type: "fill",
      zh: "成熟 (v.)",
      fullPhrase: "ripened naturally",
      speakText: "ripened naturally",
      ipa: "/ˈraɪpənd ˈnætʃrəli/",
      promptParts: [
        { blank: true, prefix: "r", answer: "ripen", fullWord: "ripened", suffix: "ed" },
        { text: " naturally" }
      ],
      sentence: "The underside should have a creamy yellow spot, called a field spot, which shows it ripened naturally on the ground.",
      sentenceZh: "這顯示它在地面上自然熟成。",
      note: "ripen (v.) 使成熟／變熟（形容詞 ripe + 動詞字尾 -en）。"
    },
    {
      id: "39",
      section: "cloze2",
      type: "meaning",
      zh: "無光澤的；暗沉的",
      fullPhrase: "The skin should appear dull",
      speakText: "The skin should appear dull",
      ipa: "/ðə skɪn ʃʊd əˈpɪr dʌl/",
      promptDisplay: "The skin should appear <b>dull</b> [　　　　　]",
      meaningChoices: [
        "無光澤的；暗沉的",
        "堅硬粗糙的",
        "光滑發亮的",
        "無聊乏味的"
      ],
      sentence: "The skin should appear dull; a shiny one could mean it's under-ripe.",
      sentenceZh: "表皮看起來應該暗沉無光澤；發亮的表皮可能表示它還沒成熟。",
      note: "一字多義重點！此處 dull 修飾外觀，意為「暗沉無光澤的」（反義詞 shiny）；請對照第 43 題的 sound dull。"
    },
    {
      id: "40",
      section: "cloze2",
      type: "fill",
      zh: "輕敲 (n.)",
      fullPhrase: "a gentle tap",
      speakText: "a gentle tap",
      ipa: "/ə ˈdʒɛntəl tæp/",
      promptParts: [
        { text: "a gentle " },
        { blank: true, prefix: "t", answer: "tap", suffix: "" }
      ],
      sentence: "Give the watermelon a gentle tap with your knuckles.",
      sentenceZh: "用你的指關節輕輕敲一下西瓜。",
      note: "give sth. a gentle tap 輕拍／輕敲某物。"
    },
    {
      id: "41",
      section: "cloze2",
      type: "fill",
      zh: "指關節 (n.)",
      fullPhrase: "knuckles",
      speakText: "knuckles",
      ipa: "/ˈnʌkəlz/",
      promptParts: [
        { blank: true, prefix: "k", answer: "knuckle", fullWord: "knuckles", suffix: "s" }
      ],
      sentence: "Give the watermelon a gentle tap with your knuckles.",
      sentenceZh: "用你的指關節輕敲西瓜。",
      note: "注意字首 k 不發音 /ˈnʌkəlz/！crack one's knuckles 掰指關節發出響聲。"
    },
    {
      id: "42",
      section: "cloze2",
      type: "hybrid",
      zh: "空洞的 (adj.)；tone = 音調；聲音",
      fullPhrase: "a deep, hollow tone",
      speakText: "a deep, hollow tone",
      ipa: "/ə diːp ˈhɑːloʊ toʊn/",
      promptParts: [
        { text: "a deep, " },
        { blank: true, prefix: "h", answer: "hollow", suffix: "" },
        { text: " tone" }
      ],
      meaningTarget: "tone",
      meaningAnswer: "音調；聲音",
      meaningChoices: [
        "音調；聲音",
        "外觀；色澤",
        "重量；份量",
        "條紋；花紋"
      ],
      sentence: "A ripe one will produce a deep, hollow tone, while an unripe or overripe melon will sound dull.",
      sentenceZh: "成熟的西瓜會發出低沉、空洞的聲音，而未熟或過熟的瓜聽起來會沉悶無回音。",
      note: "hollow (adj.) 中空的、空洞的；tone (n.) 音調、聲音（第 19 題正解 A）。"
    },
    {
      id: "43",
      section: "cloze2",
      type: "meaning",
      zh: "聽起來沉悶（低沉無回音）",
      fullPhrase: "sound dull",
      speakText: "sound dull",
      ipa: "/saʊnd dʌl/",
      promptDisplay: "<b>sound dull</b> [　　　　　]",
      meaningChoices: [
        "聽起來沉悶（沒有回音）",
        "聽起來清脆響亮",
        "聽起來無聊老套",
        "聽起來暗沉無光"
      ],
      sentence: "A ripe one will produce a deep, hollow tone, while an unripe or overripe melon will sound dull.",
      sentenceZh: "未熟或過熟的西瓜敲起來聲音會顯得沉悶。",
      note: "一字多義比較！#39 appear dull（視覺：無光澤、暗沉）vs. #43 sound dull（聽覺：沉悶、不清脆）。"
    },
    {
      id: "44",
      section: "cloze2",
      type: "meaning",
      zh: "棕色斑塊／褐色斑點",
      fullPhrase: "brown patches",
      speakText: "brown patches",
      ipa: "/braʊn ˈpætʃɪz/",
      promptDisplay: "<b>brown patches</b> [　　　　　]",
      meaningChoices: [
        "棕色斑塊／褐色斑點",
        "棕色條紋／深色瓜藤",
        "棕色果籽／瓜瓤纖維",
        "棕色裂痕／破損外皮"
      ],
      sentence: "Lastly, check for sugar spots and webbing on the skin. These brown patches indicate sweetness and high sugar content.",
      sentenceZh: "最後，檢查表皮上的糖斑與網紋。這些棕色斑塊代表西瓜很甜、含糖量高。",
      note: "patch (n.) 斑塊、小片區域、補丁。"
    },

    // ================= 三、文意選填 21-30 (南極藍鯨) =================
    {
      id: "45",
      section: "fillin",
      type: "fill",
      zh: "棲息於 (v.)",
      fullPhrase: "inhabit",
      speakText: "inhabit",
      ipa: "/ɪnˈhæbɪt/",
      promptParts: [
        { blank: true, prefix: "i", answer: "inhabit", suffix: "" }
      ],
      sentence: "As their name indicates, Antarctic blue whales primarily inhabit the waters of the Southern Hemisphere, particularly around Antarctica.",
      sentenceZh: "正如其名所示，南極藍鯨主要棲息於南半球海域，特別是南極洲周圍。",
      note: "第 21 題正解 (E) inhabit；為及物動詞，直接接受詞（不加 in）。名詞 habitat（棲息地）、inhabitant（居民）。"
    },
    {
      id: "46",
      section: "fillin",
      type: "meaning",
      zh: "磷蝦",
      fullPhrase: "krill",
      speakText: "krill",
      ipa: "/krɪl/",
      promptDisplay: "krill [　　　　　]",
      meaningChoices: [
        "磷蝦",
        "海藻",
        "浮冰",
        "鯨鬚"
      ],
      sentence: "They are specialized feeders that primarily consume krill, which are tiny, shrimp-like crustaceans.",
      sentenceZh: "牠們是專食性動物，主要攝食磷蝦——一種微小、像蝦一樣的甲殼類動物。",
      note: "krill 單複數同形，是南極生態系最關鍵的基礎食物來源。"
    },
    {
      id: "47",
      section: "fillin",
      type: "fill",
      zh: "過濾 (v.)",
      fullPhrase: "strain vast amounts of water",
      speakText: "strain vast amounts of water",
      ipa: "/streɪn væst əˈmaʊnts ʌv ˈwɔːtər/",
      promptParts: [
        { blank: true, prefix: "s", answer: "strain", suffix: "" },
        { text: " vast amounts of water" }
      ],
      sentence: "As filter feeders, they use baleen plates in their mouths to strain vast amounts of water, filtering out and swallowing the krill.",
      sentenceZh: "身為濾食動物，牠們利用嘴裡的鯨鬚板過濾大量海水，濾出並吞下磷蝦。",
      note: "strain (v.) 過濾（液體中的固體）、拉緊、使過度勞累；strainer 濾網。"
    },
    {
      id: "48",
      section: "fillin",
      type: "fill",
      zh: "濾出",
      fullPhrase: "filtering out",
      speakText: "filtering out",
      ipa: "/ˈfɪltərɪŋ aʊt/",
      promptParts: [
        { blank: true, prefix: "f", answer: "filter", fullWord: "filtering", suffix: "ing" },
        { text: " out" }
      ],
      sentence: "They use baleen plates in their mouths to strain vast amounts of water, filtering out and swallowing the krill.",
      sentenceZh: "過濾大量海水，濾出並吞嚥磷蝦。",
      note: "filter out 過濾掉、篩選出。"
    },
    {
      id: "49",
      section: "fillin",
      type: "fill",
      zh: "吞嚥 (v.)",
      fullPhrase: "swallow",
      speakText: "swallow",
      ipa: "/ˈswɑːloʊ/",
      promptParts: [
        { blank: true, prefix: "s", answer: "swallow", alts: ["swallowing"], suffix: "" }
      ],
      sentence: "They use baleen plates in their mouths to strain vast amounts of water, filtering out and swallowing the krill.",
      sentenceZh: "濾出並吞下磷蝦。",
      note: "第 24 題正解 (C) swallowing；swallow 作動詞為「吞嚥」，作名詞則是「燕子」。"
    },
    {
      id: "50",
      section: "fillin",
      type: "fill",
      zh: "進行長途遷徙",
      fullPhrase: "undertake long-distance migrations",
      speakText: "undertake long-distance migrations",
      ipa: "/ˌʌndərˈteɪk lɔːŋ ˈdɪstəns maɪˈɡreɪʃənz/",
      promptParts: [
        { blank: true, prefix: "u", answer: "undertake", suffix: "" },
        { text: " long-distance " },
        { blank: true, prefix: "m", answer: "migration", fullWord: "migrations", suffix: "s" }
      ],
      sentence: "Antarctic blue whales are known to undertake long-distance migrations between their feeding and breeding grounds.",
      sentenceZh: "南極藍鯨以在覓食地與繁殖地之間進行長途遷徙而聞名。",
      note: "undertake (v.) 進行、承擔（任務或旅程）；migration (n.) 遷徙。"
    },
    {
      id: "51",
      section: "fillin",
      type: "fill",
      zh: "繁殖地",
      fullPhrase: "breeding grounds",
      speakText: "breeding grounds",
      ipa: "/ˈbriːdɪŋ ɡraʊndz/",
      promptParts: [
        { blank: true, prefix: "b", answer: "breeding", suffix: "" },
        { text: " " },
        { blank: true, prefix: "g", answer: "ground", fullWord: "grounds", suffix: "s" }
      ],
      sentence: "Antarctic blue whales are known to undertake long-distance migrations between their feeding and breeding grounds.",
      sentenceZh: "在牠們的覓食地與繁殖地之間進行長途遷徙。",
      note: "breeding grounds 繁殖地；feeding grounds 覓食地；常以複數 grounds 表示「區域、場所」。"
    },
    {
      id: "52",
      section: "fillin",
      type: "fill",
      zh: "低緯度的",
      fullPhrase: "lower-latitude waters",
      speakText: "lower-latitude waters",
      ipa: "/ˌloʊər ˈlætɪtuːd ˈwɔːtərz/",
      promptParts: [
        { text: "lower-" },
        { blank: true, prefix: "l", answer: "latitude", suffix: "" },
        { text: " waters" }
      ],
      sentence: "They travel to the Antarctic waters to feed during the austral summer and may migrate to warmer, lower-latitude waters for breeding and calving during the austral winter.",
      sentenceZh: "牠們在南半球夏季前往南極海域覓食，並在南半球冬季遷徙到較溫暖的低緯度海域繁殖與產仔。",
      note: "latitude (n.) 緯度；longitude (n.) 經度；altitude (n.) 海拔高度（三者常一起考！）。"
    },
    {
      id: "53",
      section: "fillin",
      type: "meaning",
      zh: "繁殖與產仔（分娩幼鯨）",
      fullPhrase: "breeding and calving",
      speakText: "breeding and calving",
      ipa: "/ˈbriːdɪŋ ænd ˈkævɪŋ/",
      promptDisplay: "breeding and <b>calving</b> [　　　　　]",
      meaningChoices: [
        "繁殖與產仔（分娩幼鯨）",
        "覓食與冬眠",
        "群聚與求偶歌唱",
        "潛水與換氣"
      ],
      sentence: "They may migrate to warmer, lower-latitude waters for breeding and calving during the austral winter.",
      sentenceZh: "牠們可能會在南半球冬季遷徙至溫暖的低緯度海域進行繁殖與產仔。",
      note: "calf 指小牛或幼鯨，動詞 calve 意為「產仔、生小牛／幼鯨」（注意 l 不發音 /kæv/）。"
    },
    {
      id: "54",
      section: "fillin",
      type: "meaning",
      zh: "南半球的冬季",
      fullPhrase: "the austral winter",
      speakText: "the austral winter",
      ipa: "/ði ˈɔːstrəl ˈwɪntər/",
      promptDisplay: "the <b>austral</b> winter [　　　　　]",
      meaningChoices: [
        "南半球的冬季",
        "北極圈的嚴冬",
        "極端漫長的冬季",
        "澳洲內陸的乾季"
      ],
      sentence: "They may migrate to warmer, lower-latitude waters for breeding and calving during the austral winter.",
      sentenceZh: "在南半球的冬季（約 6 至 8 月）遷徙至低緯度水域。",
      note: "austral (adj.) 南方的、南半球的（Australia 澳洲字源亦來自此字根「南方大陸」）。"
    },
    {
      id: "55",
      section: "fillin",
      type: "fill",
      zh: "商業捕鯨",
      fullPhrase: "commercial whaling",
      speakText: "commercial whaling",
      ipa: "/kəˈmɜːrʃəl ˈweɪlɪŋ/",
      promptParts: [
        { blank: true, prefix: "c", answer: "commercial", suffix: "" },
        { text: " " },
        { blank: true, prefix: "w", answer: "whaling", suffix: "" }
      ],
      sentence: "Antarctic blue whales were heavily hunted during the 20th century, particularly during the era of commercial whaling.",
      sentenceZh: "南極藍鯨在二十世紀遭到大量獵捕，特別是在商業捕鯨時代。",
      note: "commercial (adj.) 商業的；whaling (n.) 捕鯨業。"
    },
    {
      id: "56",
      section: "fillin",
      type: "fill",
      zh: "瀕臨絕種的 (adj.)",
      fullPhrase: "endangered",
      speakText: "endangered",
      ipa: "/ɪnˈdeɪndʒərd/",
      promptParts: [
        { blank: true, prefix: "e", answer: "endangered", suffix: "" }
      ],
      sentence: "As a result, their populations were severely reduced, and they are currently listed as endangered on the IUCN Red List.",
      sentenceZh: "結果牠們的族群數量大幅減少，目前在世界自然保育聯盟紅皮書中被列為瀕臨絕種。",
      note: "第 27 題正解 (H) endangered；endangered species 瀕危物種。"
    },
    {
      id: "57",
      section: "fillin",
      type: "fill",
      zh: "保育行動",
      fullPhrase: "conservation efforts",
      speakText: "conservation efforts",
      ipa: "/ˌkɑːnsərˈveɪʃən ˈɛfərts/",
      promptParts: [
        { blank: true, prefix: "c", answer: "conservation", suffix: "" },
        { text: " " },
        { blank: true, prefix: "e", answer: "effort", fullWord: "efforts", suffix: "s" }
      ],
      sentence: "Conservation efforts, including international bans on whaling and protected areas, aim to support the recovery of these magnificent creatures.",
      sentenceZh: "包括國際捕鯨禁令與保護區在內的保育行動，旨在協助這些壯麗生物恢復族群數量。",
      note: "conservation (n.) 保育、節約（區分 conversation 對話！）。"
    },
    {
      id: "58",
      section: "fillin",
      type: "fill",
      zh: "導航 (n.)",
      fullPhrase: "navigation",
      speakText: "navigation",
      ipa: "/ˌnævɪˈɡeɪʃən/",
      promptParts: [
        { blank: true, prefix: "n", answer: "navigation", suffix: "" }
      ],
      sentence: "Like other whales, Antarctic blue whales use sound for communication, navigation, and locating potential mates.",
      sentenceZh: "和其他鯨魚一樣，南極藍鯨利用聲音進行溝通、導航與尋找潛在伴侶。",
      note: "navigate (v.) 導航、航行、瀏覽；navigation (n.) 導航。"
    },
    {
      id: "59",
      section: "fillin",
      type: "fill",
      zh: "低頻發聲",
      fullPhrase: "low-frequency vocalizations",
      speakText: "low-frequency vocalizations",
      ipa: "/loʊ ˈfriːkwənsi ˌvoʊkələˈzeɪʃənz/",
      promptParts: [
        { text: "low-" },
        { blank: true, prefix: "f", answer: "frequency", suffix: "" },
        { text: " vocalizations" }
      ],
      sentence: "They produce low-frequency vocalizations, often referred to as \"songs,\" which can travel long distances underwater.",
      sentenceZh: "牠們會發出常被稱為「歌聲」的低頻發聲，能在水下傳播很長的距離。",
      note: "frequency (n.) 頻率、次數；vocalization (n.) 發聲（vocal 聲音的）。"
    },
    {
      id: "60",
      section: "fillin",
      type: "fill",
      zh: "找出……的位置 (v.)",
      fullPhrase: "locate potential mates",
      speakText: "locate potential mates",
      ipa: "/ˈloʊkeɪt pəˈtɛnʃəl meɪts/",
      promptParts: [
        { blank: true, prefix: "l", answer: "locate", suffix: "" },
        { text: " potential mates" }
      ],
      sentence: "These vocalizations play a role in social interactions and may also help individuals locate potential mates.",
      sentenceZh: "這些發聲在社交互動中扮演重要角色，也可能幫助個體定位潛在伴侶。",
      note: "locate (v.) 找出……的位置、定位；mate (n.) （動物的）配偶、伴侶。"
    },

    // ================= 四、篇章結構 31-34 (芮氏地震規模) =================
    {
      id: "61",
      section: "structure",
      type: "fill",
      zh: "顫抖 (v.)",
      fullPhrase: "shake and tremble",
      speakText: "shake and tremble",
      ipa: "/ʃeɪk ænd ˈtrɛmbəl/",
      promptParts: [
        { text: "shake and " },
        { blank: true, prefix: "t", answer: "tremble", suffix: "" }
      ],
      sentence: "When the ground beneath our feet starts to shake and tremble, we know that Mother Nature is throwing a tantrum.",
      sentenceZh: "當我們腳下的大地開始搖晃顫抖時，我們就知道大自然母親正在發脾氣了。",
      note: "tremble (v.) 顫抖、發抖（常用於因恐懼、寒冷或地震而震動）。"
    },
    {
      id: "62",
      section: "structure",
      type: "fill",
      zh: "發脾氣",
      fullPhrase: "throwing a tantrum",
      speakText: "throwing a tantrum",
      ipa: "/ˈθroʊɪŋ ə ˈtæntrəm/",
      promptParts: [
        { blank: true, prefix: "t", answer: "throw", fullWord: "throwing", suffix: "ing" },
        { text: " a " },
        { blank: true, prefix: "t", answer: "tantrum", suffix: "" }
      ],
      sentence: "When the ground beneath our feet starts to shake and tremble, we know that Mother Nature is throwing a tantrum.",
      sentenceZh: "我們就知道大自然母親正在大發脾氣。",
      note: "throw a tantrum 鬧脾氣、大發雷霆（原多指小孩無理取鬧，此處擬人化形容地震）。"
    },
    {
      id: "63",
      section: "structure",
      type: "fill",
      zh: "地殼 (n.)",
      fullPhrase: "the Earth's crust",
      speakText: "the Earth's crust",
      ipa: "/ði ɜːrθs krʌst/",
      promptParts: [
        { text: "the Earth's " },
        { blank: true, prefix: "c", answer: "crust", suffix: "" }
      ],
      sentence: "Earthquakes, those sudden and often violent movements of the Earth's crust, are nature's way of letting off steam.",
      sentenceZh: "地震——地殼突如其來且往往劇烈的運動——是大自然宣洩能量的方式。",
      note: "crust (n.) 地殼；也可指麵包皮、披薩餅皮（pizza crust）。"
    },
    {
      id: "64",
      section: "structure",
      type: "fill",
      zh: "發洩情緒",
      fullPhrase: "letting off steam",
      speakText: "letting off steam",
      ipa: "/ˈlɛtɪŋ ɔːf stiːm/",
      promptParts: [
        { blank: true, prefix: "l", answer: "lett", fullWord: "letting", alts: ["let"], suffix: "ing" },
        { text: " off " },
        { blank: true, prefix: "s", answer: "steam", suffix: "" }
      ],
      sentence: "Earthquakes are nature's way of letting off steam.",
      sentenceZh: "地震是大自然宣洩情緒（釋放壓力）的方式。",
      note: "let off steam 發洩情緒、釋放壓力（注意 let 加 -ing 須重複字尾 t → letting）。"
    },
    {
      id: "65",
      section: "structure",
      type: "fill",
      zh: "地震爆發的強度",
      fullPhrase: "the intensity of these seismic outbursts",
      speakText: "the intensity of these seismic outbursts",
      ipa: "/ði ɪnˈtɛnsəti ʌv ðiːz ˈsaɪzmɪk ˈaʊtbɜːrsts/",
      promptParts: [
        { text: "the " },
        { blank: true, prefix: "i", answer: "intensity", suffix: "" },
        { text: " of these seismic " },
        { blank: true, prefix: "o", answer: "outburst", fullWord: "outbursts", suffix: "s" }
      ],
      sentence: "But how do we measure the intensity of these seismic outbursts?",
      sentenceZh: "但我們要如何測量這些地震爆發的強度呢？",
      note: "intensity (n.) 強度、劇烈程度；seismic (adj.) 地震的；outburst (n.) 爆發、發作。"
    },
    {
      id: "66",
      section: "structure",
      type: "meaning",
      zh: "改變遊戲規則的事物／顛覆性的突破",
      fullPhrase: "a game-changer",
      speakText: "a game-changer",
      ipa: "/ə ˈɡeɪm ˌtʃeɪndʒər/",
      promptDisplay: "a game-changer [　　　　　]",
      meaningChoices: [
        "改變遊戲規則的事物／顛覆性的突破",
        "喜歡修改規則的玩家",
        "過時且不再實用的舊工具",
        "一場勢均力敵的競賽"
      ],
      sentence: "Enter the Richter scale, a game-changer in the world of seismology.",
      sentenceZh: "芮氏規模就此登場，成為地震學界徹底改變遊戲規則的重大突破。",
      note: "game-changer 指徹底改變某領域現況的關鍵創新或轉折點。"
    },
    {
      id: "67",
      section: "structure",
      type: "fill",
      zh: "規模；震級 (n.)",
      fullPhrase: "the magnitude of earthquakes",
      speakText: "the magnitude of earthquakes",
      ipa: "/ðə ˈmæɡnɪtuːd ʌv ˈɜːrθkweɪks/",
      promptParts: [
        { text: "the " },
        { blank: true, prefix: "m", answer: "magnitude", suffix: "" },
        { text: " of earthquakes" }
      ],
      sentence: "Developed in 1935 by Charles F. Richter, an American seismologist, the Richter scale is a logarithmic scale that measures the magnitude of earthquakes.",
      sentenceZh: "由美國地震學家查爾斯・芮克特於 1935 年開發，芮氏規模是一種測量地震規模的對數尺度。",
      note: "magnitude (n.) 地震規模、震級、巨大／重要性（與 #27 magnify 同字根 magn-「大」）。"
    },
    {
      id: "68",
      section: "structure",
      type: "meaning",
      zh: "重點來了／最關鍵（令人驚訝）的是",
      fullPhrase: "Here's the kicker",
      speakText: "Here's the kicker",
      ipa: "/hɪrz ðə ˈkɪkər/",
      promptDisplay: "Here's the <b>kicker</b> [　　　　　]",
      meaningChoices: [
        "重點來了／最關鍵（出人意料）的是",
        "這就是最後的結論與總結",
        "這裡有一個最常見的錯誤",
        "以下是反對者的主要論點"
      ],
      sentence: "Here's the kicker: the Richter scale is a relative scale, meaning that each whole number increase represents a tenfold increase in the amplitude of the seismic waves.",
      sentenceZh: "重點來了：芮氏規模是一種相對尺度，意味著每增加一個整數，地震波的振幅就增加十倍。",
      note: "Here's the kicker（口語常用）用來引出令人意想不到的關鍵事實或轉折重點。"
    },
    {
      id: "69",
      section: "structure",
      type: "meaning",
      zh: "十倍的 / 振幅 / 地震波（地震波振幅增加十倍）",
      fullPhrase: "a tenfold increase in the amplitude of the seismic waves",
      speakText: "a tenfold increase in the amplitude of the seismic waves",
      ipa: "/ə ˈtɛnfoʊld ˈɪnkriːs ɪn ði ˈæmplɪtuːd ʌv ðə ˈsaɪzmɪk weɪvz/",
      promptDisplay: "a <b>tenfold</b> [十倍的] increase in the <b>amplitude</b> [振幅] of the <b>seismic waves</b> [地震波]",
      promptHiddenDisplay: "a <b>tenfold</b> [　　] increase in the <b>amplitude</b> [　　] of the <b>seismic waves</b> [　　]",
      meaningChoices: [
        "十倍的 ／ 振幅 ／ 地震波",
        "十分之一的 ／ 頻率 ／ 海嘯波",
        "雙倍的 ／ 深度 ／ 地殼板塊",
        "百倍的 ／ 速度 ／ 震央半徑"
      ],
      sentence: "Each whole number increase represents a tenfold increase in the amplitude of the seismic waves.",
      sentenceZh: "每增加一個整數代表地震波的振幅增加十倍。",
      note: "字尾 -fold 表示「倍」（twofold 兩倍、tenfold 十倍）；amplitude 振幅；seismic waves 地震波。"
    },
    {
      id: "70",
      section: "structure",
      type: "meaning",
      zh: "差別有如天壤之別／截然不同",
      fullPhrase: "the difference is night and day",
      speakText: "the difference is night and day",
      ipa: "/ðə ˈdɪfrəns ɪz naɪt ænd deɪ/",
      promptDisplay: "the difference is night and day [　　　　　]",
      meaningChoices: [
        "差別有如天壤之別／截然不同",
        "白天和晚上的地震頻率不同",
        "兩者之間的差異微乎其微",
        "這種現象日復一日不斷重複"
      ],
      sentence: "It's like comparing a gentle breeze to a full-blown hurricane — the difference is night and day.",
      sentenceZh: "這就像把微風拿來和全面成形的颶風相比——差別簡直是天壤之別。",
      note: "night and day / like night and day 形容兩者截然不同、天差地遠。"
    },
    {
      id: "71",
      section: "structure",
      type: "meaning",
      zh: "（指針）開始緩緩逼近／逐漸攀升至 7",
      fullPhrase: "the needle starts creeping towards 7",
      speakText: "the needle starts creeping towards seven",
      ipa: "/ðə ˈniːdəl stɑːrts ˈkriːpɪŋ tɔːrdz ˈsɛvən/",
      promptDisplay: "the needle starts <b>creeping towards</b> 7 [　　　　　]",
      meaningChoices: [
        "（指針）開始緩緩逼近／逐漸攀升至 7",
        "（指針）突然斷裂並停止在 7",
        "（指針）快速下降並遠離 7",
        "（指針）來回擺動超過 7 次"
      ],
      sentence: "However, when the needle starts creeping towards 7 or higher, it's an entirely different matter.",
      sentenceZh: "然而，當地震儀指針開始緩緩逼近 7 或更高時，那就是截然不同的情況了。",
      note: "creep (v.) 悄悄爬行、緩慢移動；creep towards 緩慢逼近、逐漸攀升向……。"
    },
    {
      id: "72",
      section: "structure",
      type: "meaning",
      zh: "能讓城市陷入癱瘓／屈服崩潰",
      fullPhrase: "can bring cities to their knees",
      speakText: "can bring cities to their knees",
      ipa: "/kæn brɪŋ ˈsɪtiz tuː ðɛr niːz/",
      promptDisplay: "can bring cities <b>to their knees</b> [　　　　　]",
      meaningChoices: [
        "能讓城市陷入癱瘓／屈服崩潰",
        "能讓城市居民跪地祈福",
        "能讓城市迅速完成災後重建",
        "能讓城市建築更加穩固"
      ],
      sentence: "These high-magnitude quakes can bring cities to their knees, toppling buildings and infrastructure like a house of cards.",
      sentenceZh: "這些大規模強震能讓城市陷入癱瘓，把建築物和基礎設施像紙牌屋一樣推倒。",
      note: "bring sb./sth. to one's knees 使……屈服、重創使其癱瘓（字面：迫使其雙膝跪地）。"
    },
    {
      id: "73",
      section: "structure",
      type: "fill",
      zh: "推倒 (v.)",
      fullPhrase: "toppling buildings",
      speakText: "toppling buildings",
      ipa: "/ˈtɑːplɪŋ ˈbɪldɪŋz/",
      promptParts: [
        { blank: true, prefix: "t", answer: "toppl", fullWord: "toppling", alts: ["topple"], suffix: "ing" },
        { text: " buildings" }
      ],
      sentence: "These high-magnitude quakes can bring cities to their knees, toppling buildings and infrastructure like a house of cards.",
      sentenceZh: "將建築物與基礎設施像紙牌屋般推倒。",
      note: "topple (v.) 推倒、傾覆、倒塌（去 e 加 -ing → toppling）。"
    },
    {
      id: "74",
      section: "structure",
      type: "fill",
      zh: "考慮",
      fullPhrase: "takes ... into account",
      speakText: "takes into account",
      ipa: "/teɪks ˈɪntuː əˈkaʊnt/",
      promptParts: [
        { blank: true, prefix: "t", answer: "take", fullWord: "takes", suffix: "s" },
        { text: " ... into " },
        { blank: true, prefix: "a", answer: "account", suffix: "" }
      ],
      sentence: "Modern seismologists also rely on other scales, like the Moment Magnitude Scale, which takes into account the actual size of the fault rupture and the amount of energy released.",
      sentenceZh: "現代地震學家也會仰賴其他尺度，例如矩震級，它將斷層破裂的實際面積與釋放的能量納入考量。",
      note: "take ... into account = take ... into consideration（將……納入考慮）。"
    },
    {
      id: "75",
      section: "structure",
      type: "fill",
      zh: "基石 (n.)",
      fullPhrase: "a cornerstone",
      speakText: "a cornerstone",
      ipa: "/ə ˈkɔːrnərstoʊn/",
      promptParts: [
        { text: "a " },
        { blank: true, prefix: "c", answer: "cornerstone", suffix: "" }
      ],
      sentence: "But the Richter scale remains a cornerstone in our understanding of these earth-shaking events, helping us stay one step ahead of nature's most powerful tantrums.",
      sentenceZh: "但芮氏規模在我們理解這些震撼大地的事件上，依然是一塊重要基石。",
      note: "cornerstone (n.) 奠基石、基石、最重要的基礎。"
    },
    {
      id: "76",
      section: "structure",
      type: "fill",
      zh: "幾乎沒引起波瀾",
      fullPhrase: "barely cause a ripple",
      speakText: "barely cause a ripple",
      ipa: "/ˈbɛrli kɔːz ə ˈrɪpəl/",
      promptParts: [
        { text: "barely cause a " },
        { blank: true, prefix: "r", answer: "ripple", suffix: "" }
      ],
      sentence: "A magnitude 2 or 3 earthquake might barely cause a ripple.",
      sentenceZh: "規模 2 或 3 的地震可能幾乎不會引起任何波瀾。",
      note: "出自選項 (A)；ripple (n.) 漣漪、波瀾；ripple effect 連鎖反應／漣漪效應。"
    },
    {
      id: "77",
      section: "structure",
      type: "fill",
      zh: "威力強大",
      fullPhrase: "packs a punch",
      speakText: "packs a punch",
      ipa: "/pæks ə pʌntʃ/",
      promptParts: [
        { blank: true, prefix: "p", answer: "pack", fullWord: "packs", suffix: "s" },
        { text: " a " },
        { blank: true, prefix: "p", answer: "punch", suffix: "" }
      ],
      sentence: "That is, a magnitude 6 earthquake packs a punch ten times more potent than a magnitude 5 quake.",
      sentenceZh: "也就是說，規模 6 地震的威力比規模 5 地震強大十倍。",
      note: "出自選項 (B)；pack a punch（習語）極具威力、衝擊力十足。"
    },
    {
      id: "78",
      section: "structure",
      type: "fill",
      zh: "強而有力的 (adj.)",
      fullPhrase: "potent",
      speakText: "potent",
      ipa: "/ˈpoʊtənt/",
      promptParts: [
        { blank: true, prefix: "p", answer: "potent", suffix: "" }
      ],
      sentence: "That is, a magnitude 6 earthquake packs a punch ten times more potent than a magnitude 5 quake.",
      sentenceZh: "規模 6 地震的威力比規模 5 地震強大十倍。",
      note: "出自選項 (B)；potent (adj.) 強而有力的、效力強的（近義詞：powerful、effective）。"
    },
    {
      id: "79",
      section: "structure",
      type: "fill",
      zh: "量化 (v.)",
      fullPhrase: "quantify the strength",
      speakText: "quantify the strength",
      ipa: "/ˈkwɑːntɪfaɪ ðə strɛŋθ/",
      promptParts: [
        { blank: true, prefix: "q", answer: "quantify", suffix: "" },
        { text: " the strength" }
      ],
      sentence: "It's a tool that helps us quantify the strength of these earth-shattering events.",
      sentenceZh: "這是一個幫助我們量化這些驚天動地事件強度的工具。",
      note: "出自選項 (C)；quantify (v.) 量化（來自 quantity 數量）。"
    },
    {
      id: "80",
      section: "structure",
      type: "fill",
      zh: "驚天動地的事件",
      fullPhrase: "earth-shattering events",
      speakText: "earth-shattering events",
      ipa: "/ɜːrθ ˈʃætərɪŋ ɪˈvɛnts/",
      promptParts: [
        { text: "earth-" },
        { blank: true, prefix: "s", answer: "shattering", alts: ["shaking"], suffix: "" },
        { text: " events" }
      ],
      sentence: "It's a tool that helps us quantify the strength of these earth-shattering events.",
      sentenceZh: "幫助我們量化這些驚天動地事件的工具。",
      note: "出自選項 (C) earth-shattering events（驚天動地的）；另原文末段亦有 earth-shaking events（震撼大地的），兩者皆可記！"
    },
    {
      id: "81",
      section: "structure",
      type: "meaning",
      zh: "在重大地震事件期間",
      fullPhrase: "during a major seismic event",
      speakText: "during a major seismic event",
      ipa: "/ˈdʊrɪŋ ə ˈmeɪdʒər ˈsaɪzmɪk ɪˈvɛnt/",
      promptDisplay: "during a major <b>seismic event</b> [　　　　　]",
      meaningChoices: [
        "在重大地震事件期間",
        "在大型氣象災害期間",
        "在火山灰噴發事件期間",
        "在歷史性科學會議期間"
      ],
      sentence: "It is impossible to avoid injuries entirely during a major seismic event.",
      sentenceZh: "在重大地震事件期間，要完全避免人員受傷是不可能的。",
      note: "出自選項 (D)；seismic (adj.) 地震的，seismic event = 地震事件。"
    },
    {
      id: "82",
      section: "structure",
      type: "fill",
      zh: "家喻戶曉的名字",
      fullPhrase: "a household name",
      speakText: "a household name",
      ipa: "/ə ˈhaʊshoʊld neɪm/",
      promptParts: [
        { text: "a " },
        { blank: true, prefix: "h", answer: "household", suffix: "" },
        { text: " " },
        { blank: true, prefix: "n", answer: "name", suffix: "" }
      ],
      sentence: "While the Richter scale has become a household name, it's not the only game in town.",
      sentenceZh: "雖然芮氏規模已經成為家喻戶曉的名字，但它並不是唯一的方法。",
      note: "出自選項 (E)；a household name / word = 家喻戶曉的人或事物；the only game in town = 唯一的選擇。"
    }
  ],

  // ================= 原文精讀文章（含句讀同步與片語點擊詳解） =================
  passages: [
    {
      id: "cloze1",
      title: "綜合測驗（第 11–15 題）：AI 與人類的未來",
      subtitle: "The Rise of Artificial Intelligence",
      badge: "綜合測驗 11–15",
      sentences: [
        {
          en: "The rise of artificial intelligence (AI) has sparked heated debates about its potential to replace humans in various industries.",
          zh: "人工智慧（AI）的崛起引發了關於它是否有潛力在各行各業取代人類的熱烈爭論。",
          highlights: []
        },
        {
          en: "While AI can work around the clock without breaking a sweat, humans bring creativity, empathy, and moral judgment to the table — qualities machines cannot fully replicate.",
          zh: "雖然 AI 可以毫不費力地日以繼夜工作，但人類能帶來創造力、同理心與道德判斷——這些都是機器無法完全複製的特質。",
          highlights: [
            { text: "work around the clock", itemId: "11" },
            { text: "breaking a sweat", itemId: "23" },
            { text: "moral judgment", itemId: "12" },
            { text: "replicate", itemId: "13" }
          ]
        },
        {
          en: "For instance, in healthcare, AI excels at diagnosing diseases based on patterns, but doctors' ability to connect with patients and provide emotional support remains unmatched.",
          zh: "舉例來說，在醫療領域中，AI 擅長根據資料模式診斷疾病，但醫師與病患連結及提供情感支持的能力仍是無可比擬的。",
          highlights: [
            { text: "excels at diagnosing diseases", itemId: "14" },
            { text: "unmatched", itemId: "15" }
          ]
        },
        {
          en: "Similarly, in creative fields like writing or art, AI can generate content in the blink of an eye, but it often lacks the soul and originality that human creators put into their work.",
          zh: "同樣地，在寫作或藝術等創意領域，AI 能在一眨眼之間生成內容，但它往往缺乏人類創作者灌注於作品的靈魂與原創性。",
          highlights: [
            { text: "generate content", itemId: "16" },
            { text: "in the blink of an eye", itemId: "17" },
            { text: "the soul and originality", itemId: "18" }
          ]
        },
        {
          en: "While AI may transform how tasks are performed, replacing humans entirely seems unlikely.",
          zh: "雖然 AI 可能會改變任務執行的方式，但要完全取代人類似乎不太可能。",
          highlights: []
        },
        {
          en: "On the flip side, some worry that the rapid development of AI is a double-edged sword.",
          zh: "另一方面，有些人擔心 AI 的快速發展是一把雙面刃。",
          highlights: [
            { text: "On the flip side", itemId: "19" },
            { text: "a double-edged sword", itemId: "20" }
          ]
        },
        {
          en: "Automation has already led to job cuts in industries like manufacturing and customer service, leaving many people feeling like they are walking on thin ice.",
          zh: "自動化已經在製造業與客服等產業導致裁員，讓許多人感覺如履薄冰。",
          highlights: [
            { text: "job cuts", itemId: "28" },
            { text: "walking on thin ice", itemId: "21" }
          ]
        },
        {
          en: "However, history shows that technological advancements also create new opportunities.",
          zh: "然而，歷史顯示科技進步也會創造出新的機會。",
          highlights: []
        },
        {
          en: "The key lies in adapting to the changing landscape by embracing lifelong learning and developing skills that complement AI rather than compete with it.",
          zh: "關鍵在於透過擁抱終身學習，培養能與 AI 互補而非競爭的技能，以適應不斷變化的局勢。",
          highlights: [
            { text: "complement AI", itemId: "22" }
          ]
        },
        {
          en: "Instead of fearing the rise of machines, humans can focus on roles that require uniquely human traits.",
          zh: "與其畏懼機器的崛起，人類可以專注於那些需要獨特人類特質的角色。",
          highlights: []
        }
      ]
    },
    {
      id: "cloze2",
      title: "綜合測驗（第 16–20 題）：如何挑選完美西瓜",
      subtitle: "Selecting a Ripe and Tasty Watermelon",
      badge: "綜合測驗 16–20",
      sentences: [
        {
          en: "Selecting a ripe and tasty watermelon can sometimes feel like a wild goose chase.",
          zh: "挑選一顆成熟又香甜的西瓜，有時感覺像是徒勞無功的追尋。",
          highlights: [
            { text: "ripe", itemId: "32" },
            { text: "feel like a wild goose chase", itemId: "33" }
          ]
        },
        {
          en: "But, with some tips and tricks, you can hit the jackpot every time.",
          zh: "不過，只要掌握幾個小訣竅，你每次都能挑中極品。",
          highlights: [
            { text: "hit the jackpot", itemId: "34" }
          ]
        },
        {
          en: "First, find a watermelon with a consistent shape; irregularities might indicate poor growth affecting taste.",
          zh: "首先，找一顆形狀均勻一致的西瓜；不規則的外型可能代表生長不良而影響味道。",
          highlights: [
            { text: "a consistent shape", itemId: "35" }
          ]
        },
        {
          en: "A good watermelon should be heavy for its size, indicating it's full of water and juice, and not a dry disappointment.",
          zh: "好西瓜拿起來應該與體積相比顯得沉重，代表富含水分與果汁，不會令人失望地乾巴巴。",
          highlights: []
        },
        {
          en: "Next, examine the watermelon's color and texture.",
          zh: "接著，仔細檢查西瓜的顏色與質地。",
          highlights: [
            { text: "texture", itemId: "36" }
          ]
        },
        {
          en: "The underside should have a creamy yellow spot, called a field spot, which shows it ripened naturally on the ground.",
          zh: "底部應該有一塊稱為「貼地黃斑」的奶油黃色斑點，代表它是在地上自然成熟的。",
          highlights: [
            { text: "a field spot", itemId: "37" },
            { text: "ripened naturally", itemId: "38" }
          ]
        },
        {
          en: "If this spot is white or missing, the fruit might have been picked too early. The skin should appear dull; a shiny one could mean it's under-ripe.",
          zh: "如果這塊斑點是白色或沒有斑點，代表西瓜可能過早採收。表皮應看起來暗沉無光澤；發亮可能表示尚未成熟。",
          highlights: [
            { text: "The skin should appear dull", itemId: "39" }
          ]
        },
        {
          en: "Give the watermelon a gentle tap with your knuckles.",
          zh: "用你的指關節輕輕敲一下西瓜。",
          highlights: [
            { text: "a gentle tap", itemId: "40" },
            { text: "knuckles", itemId: "41" }
          ]
        },
        {
          en: "A ripe one will produce a deep, hollow tone, while an unripe or overripe melon will sound dull.",
          zh: "成熟的西瓜會發出低沉、空洞的聲音，而未熟或過熟的瓜聽起來則會顯得沉悶。",
          highlights: [
            { text: "a deep, hollow tone", itemId: "42" },
            { text: "sound dull", itemId: "43" }
          ]
        },
        {
          en: "Lastly, check for sugar spots and webbing on the skin. These brown patches indicate sweetness and high sugar content, showing the watermelon has developed its flavor well.",
          zh: "最後，檢查表皮上的糖斑與網紋。這些棕色斑塊代表甜度與高含糖量，顯示這顆西瓜的風味已經充分熟成。",
          highlights: [
            { text: "brown patches", itemId: "44" }
          ]
        }
      ]
    },
    {
      id: "fillin",
      title: "文意選填（第 21–30 題）：南極藍鯨",
      subtitle: "The Antarctic Blue Whale",
      badge: "文意選填 21–30",
      sentences: [
        {
          en: "The Antarctic blue whale, a subspecies of the blue whale, is one of the largest animals ever to have lived on Earth.",
          zh: "南極藍鯨是藍鯨的一個亞種，也是地球有史以來體型最龐大的動物之一。",
          highlights: []
        },
        {
          en: "As their name indicates, Antarctic blue whales primarily inhabit the waters of the Southern Hemisphere, particularly around Antarctica.",
          zh: "顧名思義，南極藍鯨主要棲息於南半球海域，特別是南極洲周邊。",
          highlights: [
            { text: "inhabit", itemId: "45" }
          ]
        },
        {
          en: "They are often found in the Southern Ocean, feeding in the rich, krill-filled waters near the edge of the Antarctic ice pack.",
          zh: "牠們常出沒於南冰洋，在南極浮冰邊緣富含磷蝦的海域覓食。",
          highlights: [
            { text: "krill", itemId: "46" }
          ]
        },
        {
          en: "They are specialized feeders that primarily consume krill, which are tiny, shrimp-like crustaceans.",
          zh: "牠們是專食性動物，主要攝食磷蝦——一種微小如蝦的甲殼類動物。",
          highlights: [
            { text: "krill", itemId: "46" }
          ]
        },
        {
          en: "As filter feeders, they use baleen plates in their mouths to strain vast amounts of water, filtering out and swallowing the krill.",
          zh: "作為濾食動物，牠們利用口中的鯨鬚板過濾大量海水，濾出並吞嚥磷蝦。",
          highlights: [
            { text: "strain vast amounts of water", itemId: "47" },
            { text: "filtering out", itemId: "48" },
            { text: "swallowing", itemId: "49" }
          ]
        },
        {
          en: "Antarctic blue whales are known to undertake long-distance migrations between their feeding and breeding grounds.",
          zh: "南極藍鯨以在覓食地與繁殖地之間進行長途遷徙聞名。",
          highlights: [
            { text: "undertake long-distance migrations", itemId: "50" },
            { text: "breeding grounds", itemId: "51" }
          ]
        },
        {
          en: "They travel to the Antarctic waters to feed during the austral summer and may migrate to warmer, lower-latitude waters for breeding and calving during the austral winter.",
          zh: "牠們在南半球夏季前往南極海域覓食，在南半球冬季則會遷徙至較溫暖的低緯度海域進行繁殖與產仔。",
          highlights: [
            { text: "lower-latitude waters", itemId: "52" },
            { text: "breeding and calving", itemId: "53" },
            { text: "the austral winter", itemId: "54" }
          ]
        },
        {
          en: "Antarctic blue whales were heavily hunted during the 20th century, particularly during the era of commercial whaling.",
          zh: "南極藍鯨在二十世紀遭到大量獵捕，尤其是在商業捕鯨時代。",
          highlights: [
            { text: "commercial whaling", itemId: "55" }
          ]
        },
        {
          en: "As a result, their populations were severely reduced, and they are currently listed as endangered on the IUCN Red List.",
          zh: "因此牠們的數量大幅銳減，目前在 IUCN 紅皮書中被列為瀕臨絕種。",
          highlights: [
            { text: "endangered", itemId: "56" }
          ]
        },
        {
          en: "Conservation efforts, including international bans on whaling and protected areas, aim to support the recovery of these magnificent creatures.",
          zh: "包含國際捕鯨禁令與保護區在內的保育行動，目標是協助這些壯麗的生物恢復族群數量。",
          highlights: [
            { text: "Conservation efforts", itemId: "57" }
          ]
        },
        {
          en: "Like other whales, Antarctic blue whales use sound for communication, navigation, and locating potential mates.",
          zh: "如同其他鯨魚，南極藍鯨運用聲音溝通、導航與找出潛在伴侶的位置。",
          highlights: [
            { text: "navigation", itemId: "58" }
          ]
        },
        {
          en: "They produce low-frequency vocalizations, often referred to as \"songs,\" which can travel long distances underwater. These vocalizations play a role in social interactions and may also help individuals locate potential mates.",
          zh: "牠們會發出常被稱為「歌聲」的低頻發聲，能在水下傳播極遠距離，在社交互動中扮演重要角色，並有助於尋找潛在伴侶。",
          highlights: [
            { text: "low-frequency vocalizations", itemId: "59" },
            { text: "locate potential mates", itemId: "60" }
          ]
        }
      ]
    },
    {
      id: "structure",
      title: "篇章結構（第 31–34 題）：芮氏地震規模",
      subtitle: "Understanding the Richter Scale",
      badge: "篇章結構 31–34",
      sentences: [
        {
          en: "When the ground beneath our feet starts to shake and tremble, we know that Mother Nature is throwing a tantrum.",
          zh: "當我們腳下的大地開始搖晃顫抖，我們就知道大自然母親正在發脾氣了。",
          highlights: [
            { text: "shake and tremble", itemId: "61" },
            { text: "throwing a tantrum", itemId: "62" }
          ]
        },
        {
          en: "Earthquakes, those sudden and often violent movements of the Earth's crust, are nature's way of letting off steam.",
          zh: "地震——地殼突如其來且往往劇烈的運動——是大自然宣洩情緒的方式。",
          highlights: [
            { text: "the Earth's crust", itemId: "63" },
            { text: "letting off steam", itemId: "64" }
          ]
        },
        {
          en: "But how do we measure the intensity of these seismic outbursts? Enter the Richter scale, a game-changer in the world of seismology.",
          zh: "但我們該如何測量這些地震爆發的強度？於是芮氏規模登場了，成為地震學界改變遊戲規則的重大突破。",
          highlights: [
            { text: "the intensity of these seismic outbursts", itemId: "65" },
            { text: "a game-changer", itemId: "66" }
          ]
        },
        {
          en: "Developed in 1935 by Charles F. Richter, an American seismologist, the Richter scale is a logarithmic scale that measures the magnitude of earthquakes.",
          zh: "由美國地震學家查爾斯・芮克特於 1935 年開發，芮氏規模是一種測量地震規模的對數尺度。",
          highlights: [
            { text: "the magnitude of earthquakes", itemId: "67" }
          ]
        },
        {
          en: "It's a tool that helps us quantify the strength of these earth-shattering events. Thus, it gives us a better understanding of their potential for destruction.",
          zh: "（第 31 題選項 C）這個工具能幫助我們量化這些驚天動地事件的強度，讓我們更能理解它們的破壞潛力。",
          highlights: [
            { text: "quantify the strength", itemId: "79" },
            { text: "earth-shattering events", itemId: "80" }
          ]
        },
        {
          en: "Here's the kicker: the Richter scale is a relative scale, meaning that each whole number increase represents a tenfold increase in the amplitude of the seismic waves.",
          zh: "重點來了：芮氏規模是一種相對尺度，代表每增加一個整數，地震波的振幅就會增加十倍。",
          highlights: [
            { text: "Here's the kicker", itemId: "68" },
            { text: "a tenfold increase in the amplitude of the seismic waves", itemId: "69" }
          ]
        },
        {
          en: "That is, a magnitude 6 earthquake packs a punch ten times more potent than a magnitude 5 quake. It's like comparing a gentle breeze to a full-blown hurricane — the difference is night and day.",
          zh: "（第 32 題選項 B）也就是說，規模 6 地震的威力比規模 5 強大十倍。這就像微風與強烈颶風相比——差別簡直天壤之別。",
          highlights: [
            { text: "packs a punch", itemId: "77" },
            { text: "potent", itemId: "78" },
            { text: "the difference is night and day", itemId: "70" }
          ]
        },
        {
          en: "But the Richter scale isn't just about numbers; it's also about the impact on our lives. A magnitude 2 or 3 earthquake might barely cause a ripple.",
          zh: "但芮氏規模不只是數字，也關乎它對我們生活的影響。（第 33 題選項 A）規模 2 或 3 的地震可能幾乎沒引起任何波瀾。",
          highlights: [
            { text: "barely cause a ripple", itemId: "76" }
          ]
        },
        {
          en: "However, when the needle starts creeping towards 7 or higher, it's an entirely different matter. These high-magnitude quakes can bring cities to their knees, toppling buildings and infrastructure like a house of cards.",
          zh: "然而，當指針開始緩緩逼近 7 或更高時，就完全是另一回事了。這些大規模強震能讓城市陷入癱瘓，將建築物與基礎設施像紙牌屋般推倒。",
          highlights: [
            { text: "the needle starts creeping towards 7", itemId: "71" },
            { text: "can bring cities to their knees", itemId: "72" },
            { text: "toppling buildings", itemId: "73" }
          ]
        },
        {
          en: "While the Richter scale has become a household name, it's not the only game in town. Modern seismologists also rely on other scales, like the Moment Magnitude Scale, which takes into account the actual size of the fault rupture and the amount of energy released.",
          zh: "（第 34 題選項 E）雖然芮氏規模已成為家喻戶曉的名字，但它並非唯一選擇。現代地震學家也仰賴矩震級等其他尺度，將斷層破裂的實際大小與釋放能量納入考量。",
          highlights: [
            { text: "a household name", itemId: "82" },
            { text: "takes into account", itemId: "74" }
          ]
        },
        {
          en: "But the Richter scale remains a cornerstone in our understanding of these earth-shaking events, helping us stay one step ahead of nature's most powerful tantrums.",
          zh: "但芮氏規模在我們理解這些震撼大地的事件上，依然是重要的基石，幫助我們比大自然最強大的脾氣領先一步。",
          highlights: [
            { text: "a cornerstone", itemId: "75" }
          ]
        }
      ]
    }
  ]
};
