// 翰林 4 模 (35-50) 題目2 互動語音教學資料集
// 包含 92 題完整題目解答、音標、原文例句、考點筆記，以及 4 篇完整閱讀文章與翻譯範文

window.STUDY_DATA = {
  meta: {
    title: "翰林 4 模 (35–50) 互動語音教學",
    subtitle: "閱讀測驗・混合題・中譯英 — 92 題完整解答與語音跟讀",
    storageKey: "hanlin4_part2_voice_study_v1",
    totalItems: 92
  },

  sections: [
    { id: "all", label: "全部題目", short: "全部", range: "1–92", color: "#2563eb" },
    { id: "read1", label: "閱讀測驗：阿米許人", short: "閱讀(阿米許)", range: "1–35", color: "#0d9488" },
    { id: "read2", label: "閱讀測驗：教宗選舉", short: "閱讀(教宗)", range: "36–49", color: "#4f46e5" },
    { id: "read3", label: "閱讀測驗：豬心移植", short: "閱讀(豬心)", range: "50–70", color: "#dc2626" },
    { id: "mixed", label: "混合題：沉默的價值", short: "混合題", range: "71–86", color: "#0284c7" },
    { id: "trans", label: "中譯英：網路詐騙", short: "翻譯題", range: "87–92", color: "#d97706" }
  ],

  items: [
    // ================= 一、閱讀測驗 35-38（阿米許人 The Amish）=================
    {
      id: "1",
      section: "read1",
      type: "fill",
      zh: "鄉村的 (adj.)",
      fullPhrase: "rural areas",
      speakText: "rural areas",
      ipa: "/ˈrʊrəl ˈɛriəz/",
      promptParts: [
        { blank: true, prefix: "r", answer: "rural", suffix: "" },
        { text: " areas" }
      ],
      sentence: "The Amish, primarily concentrated in rural areas of the United States and Canada, are known for their commitment to simple living.",
      sentenceZh: "阿米許人主要集中在美國與加拿大的鄉村地區，以致力於簡樸生活而聞名。",
      note: "rural (adj.) 鄉村的、農村的；反義詞為 urban（都市的）、suburban（郊區的）。"
    },
    {
      id: "2",
      section: "read1",
      type: "fill",
      zh: "致力於 (n.)",
      fullPhrase: "their commitment to simple living",
      speakText: "their commitment to simple living",
      ipa: "/ðɛr kəˈmɪtmənt tuː ˈsɪmpəl ˈlɪvɪŋ/",
      promptParts: [
        { text: "their " },
        { blank: true, prefix: "c", answer: "commitment", suffix: "" },
        { text: " to simple living" }
      ],
      sentence: "The Amish are known for their commitment to simple living, traditional practices, and strong sense of community.",
      sentenceZh: "阿米許人以致力於簡樸生活、傳統習俗與強烈的社群意識聞名。",
      note: "commitment to + N./V-ing 對……的承諾、投入、致力（動詞 commit to）。"
    },
    {
      id: "3",
      section: "read1",
      type: "fill",
      zh: "社群意識",
      fullPhrase: "a strong sense of community",
      speakText: "a strong sense of community",
      ipa: "/ə strɔːŋ sɛns ʌv kəˈmjuːnəti/",
      promptParts: [
        { text: "a strong sense of " },
        { blank: true, prefix: "c", answer: "community", suffix: "" }
      ],
      sentence: "The Amish are known for their commitment to simple living, traditional practices, and strong sense of community.",
      sentenceZh: "阿米許人以簡樸生活、傳統習俗和強烈的社群意識著稱。",
      note: "a sense of community 社群意識、社區歸屬感（對照 #25 a sense of belonging）。"
    },
    {
      id: "4",
      section: "read1",
      type: "meaning",
      zh: "宗教改革（基督新教改革運動）",
      fullPhrase: "the Protestant Reformation",
      speakText: "the Protestant Reformation",
      ipa: "/ðə ˈprɑːtɪstənt ˌrɛfərˈmeɪʃən/",
      promptDisplay: "the Protestant Reformation [　　　　　]",
      meaningChoices: [
        "宗教改革（基督新教改革運動）",
        "歐洲文藝復興運動",
        "工業革命時期",
        "美國獨立戰爭"
      ],
      sentence: "The Amish emerged as a distinct group in Europe during the Protestant Reformation, particularly in Switzerland and Alsace.",
      sentenceZh: "阿米許人在 16 世紀歐洲宗教改革時期成為一個獨特的群體，特別是在瑞士與阿爾薩斯地區。",
      note: "Protestant (adj./n.) 基督新教的／新教徒；Reformation (n.) 16 世紀歐洲宗教改革。"
    },
    {
      id: "5",
      section: "read1",
      type: "fill",
      zh: "迫害 (v.)",
      fullPhrase: "be persecuted for their beliefs",
      speakText: "be persecuted for their beliefs",
      ipa: "/biː ˈpɜːrsɪkjuːtɪd fɔːr ðɛr bɪˈliːfs/",
      promptParts: [
        { text: "be " },
        { blank: true, prefix: "p", answer: "persecut", fullWord: "persecuted", alts: ["persecute"], suffix: "ed" },
        { text: " for their beliefs" }
      ],
      sentence: "Persecuted for their beliefs, many Amish migrated to North America in the 18th and 19th centuries.",
      sentenceZh: "因信仰而遭受迫害，許多阿米許人在 18 與 19 世紀移居北美。",
      note: "小心易混淆字！persecute (v.) 迫害、虐待；prosecute (v.) 起訴、控告。"
    },
    {
      id: "6",
      section: "read1",
      type: "fill",
      zh: "與世俗隔絕",
      fullPhrase: "seek isolation from the secular world",
      speakText: "seek isolation from the secular world",
      ipa: "/siːk ˌaɪsəˈleɪʃən frʌm ðə ˈsɛkjələr wɜːrld/",
      promptParts: [
        { text: "seek " },
        { blank: true, prefix: "i", answer: "isolation", suffix: "" },
        { text: " from the " },
        { blank: true, prefix: "s", answer: "secular", suffix: "" },
        { text: " world" }
      ],
      sentence: "Many Amish migrated to North America in the 18th and 19th centuries, seeking religious freedom and isolation from the secular world.",
      sentenceZh: "許多阿米許人移居北美，尋求宗教自由並與世俗世界隔絕。",
      note: "isolation (n.) 隔絕、孤立；secular (adj.) 世俗的、非宗教的（反義詞 religious、sacred）。"
    },
    {
      id: "7",
      section: "read1",
      type: "fill",
      zh: "嚴格遵守",
      fullPhrase: "adhere strictly to",
      speakText: "adhere strictly to",
      ipa: "/ədˈhɪr ˈstrɪktli tuː/",
      promptParts: [
        { blank: true, prefix: "a", answer: "adhere", suffix: "" },
        { text: " strictly " },
        { blank: true, prefix: "", answer: "to", suffix: "" }
      ],
      sentence: "They adhere strictly to the teachings of the Bible and the Ordnung, a set of unwritten rules governing behavior, dress, and daily life.",
      sentenceZh: "他們嚴格遵守聖經教誨與《秩序規章》，這是一套規範行為、穿著與日常生活的成文外規定。",
      note: "adhere to + N. 遵守、堅持、附著於（同義片語：abide by、comply with、stick to）。"
    },
    {
      id: "8",
      section: "read1",
      type: "fill",
      zh: "教誨 (n.)",
      fullPhrase: "the teachings of the Bible",
      speakText: "the teachings of the Bible",
      ipa: "/ðə ˈtiːtʃɪŋz ʌv ðə ˈbaɪbəl/",
      promptParts: [
        { text: "the " },
        { blank: true, prefix: "t", answer: "teaching", fullWord: "teachings", suffix: "s" },
        { text: " of the Bible" }
      ],
      sentence: "They adhere strictly to the teachings of the Bible and the Ordnung.",
      sentenceZh: "他們嚴格遵守聖經的教誨與《秩序規章》。",
      note: "teachings (n. 常複數) 教義、教導、教誨。"
    },
    {
      id: "9",
      section: "read1",
      type: "fill",
      zh: "不成文的規定",
      fullPhrase: "unwritten rules",
      speakText: "unwritten rules",
      ipa: "/ʌnˈrɪtən ruːlz/",
      promptParts: [
        { blank: true, prefix: "u", answer: "unwritten", suffix: "" },
        { text: " " },
        { blank: true, prefix: "r", answer: "rule", fullWord: "rules", suffix: "s" }
      ],
      sentence: "The Ordnung is a set of unwritten rules governing behavior, dress, and daily life.",
      sentenceZh: "《秩序規章》是一套規範行為、穿著與日常生活的不成文規定。",
      note: "unwritten rule 不成文規定、潛規則（注意 written 有兩個 t）。"
    },
    {
      id: "10",
      section: "read1",
      type: "meaning",
      zh: "成人洗禮（成人受洗）",
      fullPhrase: "adult baptism",
      speakText: "adult baptism",
      ipa: "/əˈdʌlt ˈbæptɪzəm/",
      promptDisplay: "adult <b>baptism</b> [　　　　　]",
      meaningChoices: [
        "成人洗禮（成人受洗）",
        "成人職業訓練",
        "社區成年禮晚宴",
        "成人義務教育"
      ],
      sentence: "Practices such as adult baptism, foot washing, and promoting submission to God's will, are integral to their religious observance.",
      sentenceZh: "成人洗禮、洗腳禮與提倡順服上帝旨意等習俗，皆是他們宗教信仰實踐不可或缺的一環。",
      note: "baptism (n.) 洗禮、受洗（動詞 baptize）。阿米許人源於重浸派，主張成年後自主決定受洗。"
    },
    {
      id: "11",
      section: "read1",
      type: "fill",
      zh: "順從 (n.)",
      fullPhrase: "submission to God's will",
      speakText: "submission to God's will",
      ipa: "/səbˈmɪʃən tuː ɡɑːdz wɪl/",
      promptParts: [
        { blank: true, prefix: "s", answer: "submission", suffix: "" },
        { text: " to God's will" }
      ],
      sentence: "Practices such as adult baptism, foot washing, and promoting submission to God's will, are integral to their religious observance.",
      sentenceZh: "提倡順從上帝的旨意，是他們宗教實踐的重要部分。",
      note: "submission (n.) 順從、屈服；也可指「提交（作業／稿件）」（動詞 submit）。"
    },
    {
      id: "12",
      section: "read1",
      type: "fill",
      zh: "不可或缺的",
      fullPhrase: "are integral to",
      speakText: "are integral to",
      ipa: "/ɑːr ˈɪntɪɡrəl tuː/",
      promptParts: [
        { text: "are " },
        { blank: true, prefix: "i", answer: "integral", suffix: "" },
        { text: " to" }
      ],
      sentence: "Practices such as adult baptism, foot washing, and promoting submission to God's will, are integral to their religious observance.",
      sentenceZh: "這些習俗對他們的宗教實踐而言不可或缺。",
      note: "be integral to + N. 對……不可或缺、構成整體重要部分（同義詞：essential、indispensable）。"
    },
    {
      id: "13",
      section: "read1",
      type: "meaning",
      zh: "宗教儀式／宗教遵行（信仰實踐）",
      fullPhrase: "religious observance",
      speakText: "religious observance",
      ipa: "/rɪˈlɪdʒəs əbˈzɜːrvəns/",
      promptDisplay: "religious <b>observance</b> [　　　　　]",
      meaningChoices: [
        "宗教儀式／宗教遵行（信仰實踐）",
        "宗教建築的觀光導覽",
        "科學家對宗教的觀察報告",
        "跨宗教的辯論會議"
      ],
      sentence: "These practices are integral to their religious observance.",
      sentenceZh: "這些習俗是他們宗教遵行（儀式實踐）中不可或缺的部分。",
      note: "區分！observance (n.) 遵守（法律／習俗）、宗教儀式；observation (n.) 觀察、觀測。"
    },
    {
      id: "14",
      section: "read1",
      type: "fill",
      zh: "支持；偏好",
      fullPhrase: "in favor of",
      speakText: "in favor of",
      ipa: "/ɪn ˈfeɪvər ʌv/",
      promptParts: [
        { text: "in " },
        { blank: true, prefix: "f", answer: "favor", alts: ["favour"], suffix: "" },
        { text: " of" }
      ],
      sentence: "This includes abandoning electricity, automobiles, and telephones in favor of horse-drawn carriages, manual tools, and gas-powered appliances.",
      sentenceZh: "這包含捨棄電力、汽車與電話，轉而選擇馬車、手動工具與燃氣家電。",
      note: "abandon A in favor of B 捨棄 A 而選擇／偏好 B；in favor of 亦可表「贊成、支持」。"
    },
    {
      id: "15",
      section: "read1",
      type: "meaning",
      zh: "馬車（由馬匹拉動的馬車）",
      fullPhrase: "horse-drawn carriages",
      speakText: "horse-drawn carriages",
      ipa: "/hɔːrs drɔːn ˈkærɪdʒɪz/",
      promptDisplay: "horse-drawn carriages [　　　　　]",
      meaningChoices: [
        "馬車（由馬匹拉動的馬車）",
        "畫有駿馬圖案的車廂",
        "馬場裡的賽馬圍欄",
        "人力拉動的木製推車"
      ],
      sentence: "They abandon automobiles in favor of horse-drawn carriages.",
      sentenceZh: "他們捨棄汽車，選擇搭乘馬車。",
      note: "draw 在此為「拉、拖」（過去分詞 drawn）；horse-drawn = 由馬拉動的；carriage = 馬車、車廂。"
    },
    {
      id: "16",
      section: "read1",
      type: "fill",
      zh: "手動工具",
      fullPhrase: "manual tools",
      speakText: "manual tools",
      ipa: "/ˈmænjuəl tuːlz/",
      promptParts: [
        { blank: true, prefix: "m", answer: "manual", suffix: "" },
        { text: " tools" }
      ],
      sentence: "They use horse-drawn carriages, manual tools, and gas-powered appliances.",
      sentenceZh: "他們使用馬車、手動工具與燃氣家電。",
      note: "manual (adj.) 手動的、體力的（manual labor 體力勞動）；作名詞則指「使用手冊」。"
    },
    {
      id: "17",
      section: "read1",
      type: "fill",
      zh: "燃氣家電",
      fullPhrase: "gas-powered appliances",
      speakText: "gas-powered appliances",
      ipa: "/ɡæs ˈpaʊərd əˈplaɪənsɪz/",
      promptParts: [
        { text: "gas-powered " },
        { blank: true, prefix: "a", answer: "appliance", fullWord: "appliances", suffix: "s" }
      ],
      sentence: "This includes abandoning electricity in favor of manual tools and gas-powered appliances.",
      sentenceZh: "包含捨棄電力，改用手動工具與燃氣驅動的家電器具。",
      note: "appliance (n.) 家用電器、器具（household / electrical appliances 家電）。"
    },
    {
      id: "18",
      section: "read1",
      type: "fill",
      zh: "缺乏 (n.)",
      fullPhrase: "the absence of certain technologies",
      speakText: "the absence of certain technologies",
      ipa: "/ði ˈæbsəns ʌv ˈsɜːrtən tɛkˈnɑːlədʒiz/",
      promptParts: [
        { text: "the " },
        { blank: true, prefix: "a", answer: "absence", suffix: "" },
        { text: " of certain technologies" }
      ],
      sentence: "The absence of certain technologies is not a rejection of progress but a deliberate choice to preserve a way of life centered on family, community, and spiritual values.",
      sentenceZh: "缺乏某些科技並非拒絕進步，而是為了維護以家庭、社群與精神價值為核心的生活方式所做的刻意選擇。",
      note: "absence (n.) 缺乏、缺席（in the absence of 缺乏……時）；反義詞 presence。"
    },
    {
      id: "19",
      section: "read1",
      type: "fill",
      zh: "拒絕 (n.)",
      fullPhrase: "not a rejection of progress",
      speakText: "not a rejection of progress",
      ipa: "/nɑːt ə rɪˈdʒɛkʃən ʌv ˈprɑːɡrɛs/",
      promptParts: [
        { text: "not a " },
        { blank: true, prefix: "r", answer: "rejection", suffix: "" },
        { text: " of progress" }
      ],
      sentence: "The absence of certain technologies is not a rejection of progress but a deliberate choice.",
      sentenceZh: "缺乏某些科技並非對進步的拒絕，而是一種深思熟慮的選擇。",
      note: "rejection (n.) 拒絕、排斥（動詞 reject；第 58 題的 immune rejection 則指「免疫排斥」）。"
    },
    {
      id: "20",
      section: "read1",
      type: "fill",
      zh: "緊密團結的",
      fullPhrase: "tightly-knit",
      speakText: "tightly-knit",
      ipa: "/ˈtaɪtli nɪt/",
      promptParts: [
        { blank: true, prefix: "t", answer: "tightly", suffix: "" },
        { text: "-" },
        { blank: true, prefix: "k", answer: "knit", suffix: "" }
      ],
      sentence: "Amish communities, known as \"church districts,\" are tightly-knit, with close ties based on shared beliefs, traditions, and mutual support.",
      sentenceZh: "被稱為「教區」的阿米許社區緊密團結，彼此以共同信仰、傳統與互助為基礎維繫深厚情誼。",
      note: "tightly-knit / close-knit（複合形容詞）關係緊密的、團結的（knit 原意「編織」，k 不發音）。"
    },
    {
      id: "21",
      section: "read1",
      type: "fill",
      zh: "互助",
      fullPhrase: "mutual support",
      speakText: "mutual support",
      ipa: "/ˈmjuːtʃuəl səˈpɔːrt/",
      promptParts: [
        { blank: true, prefix: "m", answer: "mutual", suffix: "" },
        { text: " " },
        { blank: true, prefix: "s", answer: "support", suffix: "" }
      ],
      sentence: "Amish communities have close ties based on shared beliefs, traditions, and mutual support.",
      sentenceZh: "阿米許社區在共同信仰、傳統與彼此互助的基礎上維繫緊密連結。",
      note: "mutual (adj.) 相互的、共同的（mutual respect 互相尊重；mutual friend 共同朋友）。"
    },
    {
      id: "22",
      section: "read1",
      type: "fill",
      zh: "共同的 (adj.)",
      fullPhrase: "communal",
      speakText: "communal",
      ipa: "/kəˈmjuːnəl/",
      promptParts: [
        { blank: true, prefix: "c", answer: "communal", suffix: "" }
      ],
      sentence: "Decision-making is often communal, with church leaders, known as bishops, ministers, and deacons, guiding the community's spiritual and practical affairs.",
      sentenceZh: "決策通常是社群共同參與的，由主教、牧師與執事等教會領袖引導社區的精神與日常事務。",
      note: "communal (adj.) 社區共同的、公用的（來自 community 社區）。"
    },
    {
      id: "23",
      section: "read1",
      type: "fill",
      zh: "主教",
      fullPhrase: "bishops",
      speakText: "bishops",
      ipa: "/ˈbɪʃəps/",
      promptParts: [
        { blank: true, prefix: "b", answer: "bishop", fullWord: "bishops", suffix: "s" }
      ],
      sentence: "Church leaders, known as bishops, ministers, and deacons, guide the community's spiritual and practical affairs.",
      sentenceZh: "被稱為主教、牧師與執事的教會領袖引領著社區的靈性與實際事務。",
      note: "bishop (n.) 主教；西洋棋中的「主教（象）」也是 bishop。"
    },
    {
      id: "24",
      section: "read1",
      type: "meaning",
      zh: "齊心蓋穀倉活動（社區共同建穀倉）",
      fullPhrase: "barn raisings",
      speakText: "barn raisings",
      ipa: "/bɑːrn ˈreɪzɪŋz/",
      promptDisplay: "barn raisings [　　　　　]",
      meaningChoices: [
        "齊心蓋穀倉活動（社區共同建穀倉）",
        "穀倉裡的畜牧養殖比賽",
        "拍賣農作物的豐收市集",
        "拆除老舊農舍的工程"
      ],
      sentence: "Social events, such as weddings, barn raisings, and Sunday gatherings, strengthen bonds and foster a sense of belonging.",
      sentenceZh: "婚禮、齊心蓋穀倉與週日聚會等社交活動能強化情誼並培養歸屬感。",
      note: "barn (n.) 穀倉；raising 在此指「興建、豎立起來」，是阿米許社區極具代表性的集體互助傳統。"
    },
    {
      id: "25",
      section: "read1",
      type: "fill",
      zh: "培養歸屬感",
      fullPhrase: "foster a sense of belonging",
      speakText: "foster a sense of belonging",
      ipa: "/ˈfɔːstər ə sɛns ʌv bɪˈlɔːŋɪŋ/",
      promptParts: [
        { blank: true, prefix: "f", answer: "foster", suffix: "" },
        { text: " a sense of " },
        { blank: true, prefix: "b", answer: "belonging", suffix: "" }
      ],
      sentence: "Social events strengthen bonds and foster a sense of belonging.",
      sentenceZh: "社交活動強化彼此情誼，並培養歸屬感。",
      note: "foster (v.) 培養、促進、收養；a sense of belonging 歸屬感（學測作文極佳萬用片語！）。"
    },
    {
      id: "26",
      section: "read1",
      type: "fill",
      zh: "單間校舍",
      fullPhrase: "one-room schoolhouses",
      speakText: "one-room schoolhouses",
      ipa: "/wʌn ruːm ˈskuːlhaʊzɪz/",
      promptParts: [
        { text: "one-room " },
        { blank: true, prefix: "s", answer: "schoolhouse", fullWord: "schoolhouses", suffix: "s" }
      ],
      sentence: "Amish children typically attend one-room schoolhouses run by the community, focusing on basic education and practical skills.",
      sentenceZh: "阿米許兒童通常就讀社區經營的單間校舍，著重於基礎教育與實用技能。",
      note: "schoolhouse (n.) 校舍（過去鄉村常見不同年級學生共用一間教室的 one-room schoolhouse）。"
    },
    {
      id: "27",
      section: "read1",
      type: "fill",
      zh: "普遍不被鼓勵",
      fullPhrase: "is generally discouraged",
      speakText: "is generally discouraged",
      ipa: "/ɪz ˈdʒɛnrəli dɪsˈkʌrɪdʒd/",
      promptParts: [
        { text: "is generally " },
        { blank: true, prefix: "d", answer: "discourag", fullWord: "discouraged", alts: ["discourage"], suffix: "ed" }
      ],
      sentence: "Higher education beyond the eighth grade is generally discouraged, as it may lead to worldly influences contrary to Amish beliefs.",
      sentenceZh: "八年級以上的高等教育普遍不被鼓勵，因為那可能帶來與阿米許信仰相違背的世俗影響。",
      note: "discourage (v.) 勸阻、不鼓勵、使氣餒（反義詞 encourage）。"
    },
    {
      id: "28",
      section: "read1",
      type: "fill",
      zh: "與……相反",
      fullPhrase: "contrary to Amish beliefs",
      speakText: "contrary to Amish beliefs",
      ipa: "/ˈkɑːntrɛri tuː ˈɑːmɪʃ bɪˈliːfs/",
      promptParts: [
        { blank: true, prefix: "c", answer: "contrary", suffix: "" },
        { text: " " },
        { blank: true, prefix: "", answer: "to", suffix: "" },
        { text: " Amish beliefs" }
      ],
      sentence: "It may lead to worldly influences contrary to Amish beliefs.",
      sentenceZh: "這可能帶來與阿米許信仰相反的世俗影響。",
      note: "contrary to + N. 與……相反、違背（on the contrary 相反地）。"
    },
    {
      id: "29",
      section: "read1",
      type: "fill",
      zh: "手藝 (n.)",
      fullPhrase: "craftsmanship",
      speakText: "craftsmanship",
      ipa: "/ˈkræftsmənʃɪp/",
      promptParts: [
        { blank: true, prefix: "c", answer: "craftsmanship", suffix: "" }
      ],
      sentence: "Work is viewed as a form of worship, with most Amish engaged in farming, craftsmanship, or other trades that support their self-sufficient lifestyle.",
      sentenceZh: "工作被視為一種敬拜方式，大多數阿米許人從事農耕、手工藝或其他支持其自給自足生活方式的行業。",
      note: "craftsmanship (n.) 工藝、手藝、精湛技藝（craftsman 工匠 + -ship）。"
    },
    {
      id: "30",
      section: "read1",
      type: "fill",
      zh: "自給自足的生活方式",
      fullPhrase: "a self-sufficient lifestyle",
      speakText: "a self-sufficient lifestyle",
      ipa: "/ə ˌsɛlf səˈfɪʃənt ˈlaɪfstaɪl/",
      promptParts: [
        { text: "a self-" },
        { blank: true, prefix: "s", answer: "sufficient", suffix: "" },
        { text: " lifestyle" }
      ],
      sentence: "Most Amish engage in farming, craftsmanship, or other trades that support their self-sufficient lifestyle.",
      sentenceZh: "這些行業支撐著他們自給自足的生活方式。",
      note: "self-sufficient (adj.) 自給自足的（sufficient 足夠的）。"
    },
    {
      id: "31",
      section: "read1",
      type: "fill",
      zh: "證明；見證",
      fullPhrase: "is a testament to",
      speakText: "is a testament to",
      ipa: "/ɪz ə ˈtɛstəmənt tuː/",
      promptParts: [
        { text: "is a " },
        { blank: true, prefix: "t", answer: "testament", suffix: "" },
        { text: " to" }
      ],
      sentence: "The Amish culture in North America is a testament to the enduring values of faith, community, and simplicity.",
      sentenceZh: "北美的阿米許文化正是信仰、社群與簡樸這些恆久價值的見證。",
      note: "be a testament to + N. 是……的明證／見證（聖經的「舊約／新約」也是 Old / New Testament）。"
    },
    {
      id: "32",
      section: "read1",
      type: "fill",
      zh: "恆久的價值",
      fullPhrase: "enduring values",
      speakText: "enduring values",
      ipa: "/ɪnˈdʊrɪŋ ˈvæljuːz/",
      promptParts: [
        { blank: true, prefix: "e", answer: "enduring", suffix: "" },
        { text: " values" }
      ],
      sentence: "The Amish culture in North America is a testament to the enduring values of faith, community, and simplicity.",
      sentenceZh: "阿米許文化見證了信仰、社群與簡樸等歷久彌新的恆久價值。",
      note: "enduring (adj.) 持久的、恆久的、歷久不衰的（來自 endure 持續、忍耐）。"
    },
    {
      id: "33",
      section: "read1",
      type: "fill",
      zh: "簡樸 (n.)",
      fullPhrase: "simplicity",
      speakText: "simplicity",
      ipa: "/sɪmˈplɪsəti/",
      promptParts: [
        { blank: true, prefix: "s", answer: "simplicity", suffix: "" }
      ],
      sentence: "The Amish prioritize simplicity and reject many modern conveniences to maintain a focus on community and faith.",
      sentenceZh: "阿米許人重視簡樸，捨棄許多現代便利設施以專注於社群與信仰。",
      note: "simplicity (n.) 簡樸、簡單（形容詞 simple；動詞 simplify 簡化）。"
    },
    {
      id: "34",
      section: "read1",
      type: "fill",
      zh: "維護 (v.)",
      fullPhrase: "uphold their traditions",
      speakText: "uphold their traditions",
      ipa: "/ʌpˈhoʊld ðɛr trəˈdɪʃənz/",
      promptParts: [
        { blank: true, prefix: "u", answer: "uphold", suffix: "" },
        { text: " their traditions" }
      ],
      sentence: "Despite the challenges of modernity and external pressures, the Amish continue to uphold their traditions.",
      sentenceZh: "儘管面臨現代化與外在壓力的挑戰，阿米許人仍持續維護他們的傳統。",
      note: "uphold (v.) 維護、支持、堅守（傳統、法律、正義），三態：uphold / upheld / upheld。"
    },
    {
      id: "35",
      section: "read1",
      type: "fill",
      zh: "與……共鳴",
      fullPhrase: "resonates with",
      speakText: "resonates with",
      ipa: "/ˈrɛzəneɪts wɪð/",
      promptParts: [
        { blank: true, prefix: "r", answer: "resonate", fullWord: "resonates", suffix: "s" },
        { text: " with" }
      ],
      sentence: "They preserve a way of life that resonates with principles of humility, mutual support, and devotion to God.",
      sentenceZh: "他們保存了一種與謙遜、互助和虔誠事主原則相呼應共鳴的生活方式。",
      note: "resonate with + N. 與……產生共鳴、相呼應（名詞 resonance 共鳴）。"
    },

    // ================= 二、閱讀測驗 39-42（教宗選舉 Papal Conclave）=================
    {
      id: "36",
      section: "read2",
      type: "meaning",
      zh: "教宗（天主教羅馬教皇）",
      fullPhrase: "The Pope",
      speakText: "The Pope",
      ipa: "/ðə poʊp/",
      promptDisplay: "The Pope [　　　　　]",
      meaningChoices: [
        "教宗（天主教羅馬教皇）",
        "英國國教大主教",
        "羅馬帝國皇帝",
        "修道院院長"
      ],
      sentence: "The Pope is chosen through a process known as a papal conclave.",
      sentenceZh: "教宗是透過一種稱為「教宗選舉秘密會議」的程序選出來的。",
      note: "Pope (n.) 教宗；其形容詞形式為 papal（教宗的），conclave = 秘密會議。"
    },
    {
      id: "37",
      section: "read2",
      type: "fill",
      zh: "辭職 (v.)",
      fullPhrase: "when the Pope dies or resigns",
      speakText: "when the Pope dies or resigns",
      ipa: "/wɛn ðə poʊp daɪz ɔːr rɪˈzaɪnz/",
      promptParts: [
        { text: "when the Pope dies or " },
        { blank: true, prefix: "r", answer: "resign", fullWord: "resigns", suffix: "s" }
      ],
      sentence: "When the Pope dies or resigns (as happened with Pope Benedict XVI in 2013), the process to elect a new Pope begins.",
      sentenceZh: "當教宗逝世或退位辭職時（如同 2013 年教宗本篤十六世），選舉新教宗的程序便會啟動。",
      note: "resign (v.) 辭職、退位（注意 g 不發音 /rɪˈzaɪn/，名詞 resignation）。"
    },
    {
      id: "38",
      section: "read2",
      type: "fill",
      zh: "哀悼 (n.)",
      fullPhrase: "a period of mourning",
      speakText: "a period of mourning",
      ipa: "/ə ˈpɪriəd ʌv ˈmɔːrnɪŋ/",
      promptParts: [
        { text: "a period of " },
        { blank: true, prefix: "m", answer: "mourning", suffix: "" }
      ],
      sentence: "Before the conclave begins, there is a period of mourning and preparation.",
      sentenceZh: "在秘密會議開始之前，會有一段哀悼與籌備期。",
      note: "mourn (v.) 哀悼、悼念；mourning (n.) 哀悼（發音與 morning 相同，注意多一個 u！）。"
    },
    {
      id: "39",
      section: "read2",
      type: "meaning",
      zh: "樞機主教（紅衣主教）",
      fullPhrase: "the cardinals",
      speakText: "the cardinals",
      ipa: "/ðə ˈkɑːrdɪnəlz/",
      promptDisplay: "the cardinals [　　　　　]",
      meaningChoices: [
        "樞機主教（紅衣主教）",
        "梵蒂岡瑞士近衛隊",
        "世界各地的朝聖者",
        "大教堂的唱詩班成員"
      ],
      sentence: "Cardinals from around the world gather in Vatican City for a series of meetings known as General Congregations.",
      sentenceZh: "來自世界各地的樞機主教齊聚梵蒂岡城，參與稱為「全體樞機會議」的一系列會議。",
      note: "cardinal (n.) 樞機主教（亦指北美紅雀）；作形容詞時意為「最重要的、基本的」（如 cardinal rule）。"
    },
    {
      id: "40",
      section: "read2",
      type: "fill",
      zh: "居住於",
      fullPhrase: "reside in",
      speakText: "reside in",
      ipa: "/rɪˈzaɪd ɪn/",
      promptParts: [
        { blank: true, prefix: "r", answer: "reside", suffix: "" },
        { text: " in" }
      ],
      sentence: "They reside in a nearby residence called the Domus Sanctae Marthae.",
      sentenceZh: "他們居住在附近一棟名為聖瑪爾大之家的住所內。",
      note: "reside in = live in（較正式的「居住於」）；resident (n.) 居民。"
    },
    {
      id: "41",
      section: "read2",
      type: "fill",
      zh: "住所 (n.)",
      fullPhrase: "a nearby residence",
      speakText: "a nearby residence",
      ipa: "/ə ˈnɪrbaɪ ˈrɛzɪdəns/",
      promptParts: [
        { text: "a nearby " },
        { blank: true, prefix: "r", answer: "residence", suffix: "" }
      ],
      sentence: "They reside in a nearby residence called the Domus Sanctae Marthae.",
      sentenceZh: "他們住在鄰近名為聖瑪爾大之家的住所。",
      note: "residence (n.) 住所、官邸、居住；residential area 住宅區。"
    },
    {
      id: "42",
      section: "read2",
      type: "fill",
      zh: "例外 (n.)",
      fullPhrase: "with the exception of",
      speakText: "with the exception of",
      ipa: "/wɪð ði ɪkˈsɛpʃən ʌv/",
      promptParts: [
        { text: "with the " },
        { blank: true, prefix: "e", answer: "exception", suffix: "" },
        { text: " of" }
      ],
      sentence: "During this time, they vote once in the morning and once in the afternoon (with the exception of the first day, when only one vote is taken).",
      sentenceZh: "這段期間他們上午和下午各投一次票（第一天除外，當天只投一次票）。",
      note: "with the exception of = except (for)（除了……之外）。"
    },
    {
      id: "43",
      section: "read2",
      type: "fill",
      zh: "選票 (n.)",
      fullPhrase: "the ballots are burned",
      speakText: "the ballots are burned",
      ipa: "/ðə ˈbæləts ɑːr bɜːrnd/",
      promptParts: [
        { text: "the " },
        { blank: true, prefix: "b", answer: "ballot", fullWord: "ballots", suffix: "s" },
        { text: " are burned" }
      ],
      sentence: "After each vote, the ballots are burned. Chemicals are added to the ballots to produce either black smoke or white smoke.",
      sentenceZh: "每次投票後選票都會被焚毀，並加入化學物質產生黑煙（無結果）或白煙（已選出新教宗）。",
      note: "ballot (n.) 選票、投票（cast a ballot 投票；ballot box 投票箱）。"
    },
    {
      id: "44",
      section: "read2",
      type: "fill",
      zh: "有義務的 (adj.)",
      fullPhrase: "is not obligated to",
      speakText: "is not obligated to",
      ipa: "/ɪz nɑːt ˈɑːblɪɡeɪtɪd tuː/",
      promptParts: [
        { text: "is not " },
        { blank: true, prefix: "o", answer: "obligated", suffix: "" },
        { text: " to" }
      ],
      sentence: "If he does, he chooses a papal name (though he is not obligated to).",
      sentenceZh: "如果他接受當選，他會選擇一個教宗名號（儘管他並無義務必須這麼做）。",
      note: "be obligated to + V. 有義務做……（同義：be obliged to；名詞 obligation 義務）。"
    },
    {
      id: "45",
      section: "read2",
      type: "meaning",
      zh: "接受樞機主教們的敬意／致敬（宣誓效忠）",
      fullPhrase: "receives the homage of the cardinals",
      speakText: "receives the homage of the cardinals",
      ipa: "/rɪˈsiːvz ðə ˈhɑːmɪdʒ ʌv ðə ˈkɑːrdɪnəlz/",
      promptDisplay: "receives <b>the homage</b> of the cardinals [　　　　　]",
      meaningChoices: [
        "接受樞機主教們的敬意／致敬（宣誓效忠）",
        "接收樞機主教們的辭職信函",
        "接受樞機主教們贈送的權杖與金幣",
        "主持樞機主教們的公開辯論"
      ],
      sentence: "He is dressed in the white papal vestments and receives the homage of the cardinals.",
      sentenceZh: "他穿上白色教宗祭衣，並接受各位樞機主教的致敬效忠。",
      note: "homage (n.) 敬意、致敬（pay homage to sb. 向某人致敬；發音可念 /ˈhɑːmɪdʒ/ 或 /ˈɑːmɪdʒ/）。"
    },
    {
      id: "46",
      section: "read2",
      type: "fill",
      zh: "陽台 (n.)",
      fullPhrase: "the central balcony",
      speakText: "the central balcony",
      ipa: "/ðə ˈsɛntrəl ˈbælkəni/",
      promptParts: [
        { text: "the central " },
        { blank: true, prefix: "b", answer: "balcony", suffix: "" }
      ],
      sentence: "The new Pope then appears on the central balcony of St. Peter's Basilica to give his first blessing as Pope.",
      sentenceZh: "新教宗隨即出現在聖伯多祿大殿的中央陽台，以教宗身分給予首次祝福。",
      note: "balcony (n.) 陽台、露台、劇院樓座。"
    },
    {
      id: "47",
      section: "read2",
      type: "fill",
      zh: "保密 (n.)",
      fullPhrase: "its strict secrecy",
      speakText: "its strict secrecy",
      ipa: "/ɪts strɪkt ˈsiːkrəsi/",
      promptParts: [
        { text: "its strict " },
        { blank: true, prefix: "s", answer: "secrecy", suffix: "" }
      ],
      sentence: "While the conclave has evolved over time, its strict secrecy ultimately serves a timeless purpose.",
      sentenceZh: "雖然秘密會議隨時代有所演變，其嚴格的保密機制最終仍達成一個永恆不變的目的。",
      note: "secrecy (n.) 保密、隱秘狀態（in secrecy 秘密地；來自 secret）。"
    },
    {
      id: "48",
      section: "read2",
      type: "fill",
      zh: "達成永恆不變的目的",
      fullPhrase: "serves a timeless purpose",
      speakText: "serves a timeless purpose",
      ipa: "/sɜːrvz ə ˈtaɪmləs ˈpɜːrpəs/",
      promptParts: [
        { blank: true, prefix: "s", answer: "serve", fullWord: "serves", suffix: "s" },
        { text: " a " },
        { blank: true, prefix: "t", answer: "timeless", suffix: "" },
        { text: " purpose" }
      ],
      sentence: "Its strict secrecy ultimately serves a timeless purpose: allowing the cardinals to vote free from external pressures.",
      sentenceZh: "其嚴格的保密制度最終達成永恆不變的目的：讓樞機主教們能在不受外界壓力干擾下投票。",
      note: "serve a purpose 達成目的、發揮作用；timeless (adj.) 永恆的、不受時間限制的。"
    },
    {
      id: "49",
      section: "read2",
      type: "fill",
      zh: "外在壓力",
      fullPhrase: "external pressures",
      speakText: "external pressures",
      ipa: "/ɪkˈstɜːrnəl ˈprɛʃərz/",
      promptParts: [
        { blank: true, prefix: "e", answer: "external", suffix: "" },
        { text: " pressures" }
      ],
      sentence: "Allowing the cardinals to vote free from external pressures to choose a spiritual leader for the global church.",
      sentenceZh: "讓樞機主教免於外在壓力，為全球教會選出精神領袖。",
      note: "external (adj.) 外部的、外在的；反義詞為 internal（內部的）。"
    },

    // ================= 三、閱讀測驗 43-46（豬心移植 Xenotransplantation）=================
    {
      id: "50",
      section: "read3",
      type: "fill",
      zh: "領域 (n.)",
      fullPhrase: "in the realm of medical science",
      speakText: "in the realm of medical science",
      ipa: "/ɪn ðə rɛlm ʌv ˈmɛdɪkəl ˈsaɪəns/",
      promptParts: [
        { text: "in the " },
        { blank: true, prefix: "r", answer: "realm", suffix: "" },
        { text: " of medical science" }
      ],
      sentence: "In the realm of medical science, the boundaries of possibility are constantly shifting.",
      sentenceZh: "在醫學科學的領域中，可能性的界線正不斷推移。",
      note: "in the realm of... 在……領域中（同義詞：field、domain、sphere）；realm 亦可指「王國」。"
    },
    {
      id: "51",
      section: "read3",
      type: "fill",
      zh: "新領域；前沿 (n.)",
      fullPhrase: "one such frontier",
      speakText: "one such frontier",
      ipa: "/wʌn sʌtʃ frʌnˈtɪr/",
      promptParts: [
        { text: "one such " },
        { blank: true, prefix: "f", answer: "frontier", suffix: "" }
      ],
      sentence: "One such frontier is the transplantation of organs from animals to humans, known as xenotransplantation.",
      sentenceZh: "其中一項新領域便是將動物器官移植到人體，稱為異種移植。",
      note: "frontier (n.) （知識或科學的）新領域、尖端前沿；本意為「邊界、邊疆」。"
    },
    {
      id: "52",
      section: "read3",
      type: "fill",
      zh: "移植 (n.)",
      fullPhrase: "the transplantation of organs",
      speakText: "the transplantation of organs",
      ipa: "/ðə ˌtrænsplænˈteɪʃən ʌv ˈɔːrɡənz/",
      promptParts: [
        { text: "the " },
        { blank: true, prefix: "t", answer: "transplantation", suffix: "" },
        { text: " of organs" }
      ],
      sentence: "One such frontier is the transplantation of organs from animals to humans, known as xenotransplantation.",
      sentenceZh: "這項前沿技術是動物到人體的器官移植。",
      note: "transplantation (n.) 器官移植（動詞 transplant）；xeno- 字首表示「外來的、異種的」。"
    },
    {
      id: "53",
      section: "read3",
      type: "fill",
      zh: "嚴重短缺",
      fullPhrase: "the critical shortage",
      speakText: "the critical shortage",
      ipa: "/ðə ˈkrɪtɪkəl ˈʃɔːrtɪdʒ/",
      promptParts: [
        { text: "the " },
        { blank: true, prefix: "c", answer: "critical", suffix: "" },
        { text: " " },
        { blank: true, prefix: "s", answer: "shortage", suffix: "" }
      ],
      sentence: "Xenotransplantation offers a potential solution to the critical shortage of human organs available for transplantation.",
      sentenceZh: "異種移植為可供移植之人體器官的嚴重短缺提供了潛在解方。",
      note: "critical (adj.) 嚴重的、危急的、關鍵的（亦可指「批判性的」）；shortage (n.) 短缺。"
    },
    {
      id: "54",
      section: "read3",
      type: "fill",
      zh: "減輕負擔",
      fullPhrase: "alleviate this burden",
      speakText: "alleviate this burden",
      ipa: "/əˈliːvieɪt ðɪs ˈbɜːrdən/",
      promptParts: [
        { blank: true, prefix: "a", answer: "alleviate", suffix: "" },
        { text: " this " },
        { blank: true, prefix: "b", answer: "burden", suffix: "" }
      ],
      sentence: "With millions of patients worldwide awaiting life-saving organ transplants, the ability to utilize organs from other species could alleviate this burden and save countless lives.",
      sentenceZh: "全球有數百萬病患等待救命器官移植，使用其他物種器官的能力能減輕此負擔並拯救無數生命。",
      note: "alleviate (v.) 減輕、緩和（痛苦、壓力、負擔），同義詞：ease、relieve、mitigate。"
    },
    {
      id: "55",
      section: "read3",
      type: "meaning",
      zh: "極具吸引力的候選對象（理想選擇）",
      fullPhrase: "attractive candidates",
      speakText: "attractive candidates",
      ipa: "/əˈtræktɪv ˈkændɪdəts/",
      promptDisplay: "attractive <b>candidates</b> [　　　　　]",
      meaningChoices: [
        "極具吸引力的候選對象（理想選擇）",
        "外形俊美的政治候選人",
        "極具爭議性的實驗假說",
        "昂貴且罕見的醫療器材"
      ],
      sentence: "Pig hearts are particularly attractive candidates for transplantation due to their anatomical and physiological similarities to human hearts.",
      sentenceZh: "由於豬心在解剖學與生理學上與人類心臟相似，因此成為特別具吸引力的移植候選對象。",
      note: "candidate (n.) 不只指「候選人／應徵者」，在科技與醫學文章常指「合適的候選對象／選項」。"
    },
    {
      id: "56",
      section: "read3",
      type: "meaning",
      zh: "解剖學與生理學上的相似性",
      fullPhrase: "anatomical and physiological similarities",
      speakText: "anatomical and physiological similarities",
      ipa: "/ˌænəˈtɑːmɪkəl ænd ˌfɪziəˈlɑːdʒɪkəl ˌsɪməˈlærətiz/",
      promptDisplay: "<b>anatomical</b> and <b>physiological</b> similarities [　　　　　]",
      meaningChoices: [
        "解剖學與生理學上的相似性",
        "心理學與哲學上的相似性",
        "化學結構與基因序列的差異",
        "演化歷史與棲息環境的共通點"
      ],
      sentence: "Pig hearts are particularly attractive candidates due to their anatomical and physiological similarities to human hearts.",
      sentenceZh: "因豬心與人心的解剖結構與生理機能高度相似。",
      note: "anatomy 解剖學 → anatomical 解剖學的；physiology 生理學 → physiological 生理學的（區分 psychological 心理學的！）。"
    },
    {
      id: "57",
      section: "read3",
      type: "fill",
      zh: "相容的 (adj.)",
      fullPhrase: "more compatible with",
      speakText: "more compatible with",
      ipa: "/mɔːr kəmˈpætəbəl wɪð/",
      promptParts: [
        { text: "more " },
        { blank: true, prefix: "c", answer: "compatible", suffix: "" },
        { text: " with" }
      ],
      sentence: "Advancements in genetic engineering have enabled scientists to modify pig organs to be more compatible with the human immune system.",
      sentenceZh: "基因工程的進步讓科學家得以改造豬隻器官，使其更能與人體免疫系統相容。",
      note: "be compatible with + N. 與……相容、合得來（名詞為 #62 compatibility）。"
    },
    {
      id: "58",
      section: "read3",
      type: "fill",
      zh: "免疫排斥",
      fullPhrase: "immune rejection",
      speakText: "immune rejection",
      ipa: "/ɪˈmjuːn rɪˈdʒɛkʃən/",
      promptParts: [
        { blank: true, prefix: "i", answer: "immune", suffix: "" },
        { text: " " },
        { blank: true, prefix: "r", answer: "rejection", suffix: "" }
      ],
      sentence: "First, a suitable donor pig is selected, typically one that has been genetically modified to minimize the risk of immune rejection.",
      sentenceZh: "首先挑選合適的捐贈豬，通常是經過基因改造以將免疫排斥風險降至最低的豬隻。",
      note: "immune system 免疫系統；immune rejection 器官移植後的免疫排斥反應。"
    },
    {
      id: "59",
      section: "read3",
      type: "meaning",
      zh: "（心臟）接著被摘取／採集",
      fullPhrase: "The heart is then harvested",
      speakText: "The heart is then harvested",
      ipa: "/ðə hɑːrt ɪz ðɛn ˈhɑːrvɪstɪd/",
      promptDisplay: "The heart is then <b>harvested</b> [　　　　　]",
      meaningChoices: [
        "（心臟）接著被摘取／採集",
        "（心臟）接著進行農作培育",
        "（心臟）接著被冷凍銷毀",
        "（心臟）接著開始自動跳動"
      ],
      sentence: "The heart is then harvested and carefully preserved for transplantation.",
      sentenceZh: "心臟接著會被摘取並妥善保存以供移植使用。",
      note: "一字多義考點！harvest 一般指「收割農作物」，但在醫學領域專指「摘取／採集（移植用器官、細胞或組織）」。"
    },
    {
      id: "60",
      section: "read3",
      type: "fill",
      zh: "受贈者 (n.)",
      fullPhrase: "the recipient",
      speakText: "the recipient",
      ipa: "/ðə rɪˈsɪpiənt/",
      promptParts: [
        { text: "the " },
        { blank: true, prefix: "r", answer: "recipient", suffix: "" }
      ],
      sentence: "Prior to the surgery, the recipient undergoes rigorous screening and preparation.",
      sentenceZh: "手術前，器官受贈者會接受嚴格的篩檢與準備。",
      note: "recipient (n.) 受贈者、收件人、獲獎者（對應 donor 捐贈者）。"
    },
    {
      id: "61",
      section: "read3",
      type: "fill",
      zh: "嚴格篩檢",
      fullPhrase: "rigorous screening",
      speakText: "rigorous screening",
      ipa: "/ˈrɪɡərəs ˈskriːnɪŋ/",
      promptParts: [
        { blank: true, prefix: "r", answer: "rigorous", suffix: "" },
        { text: " " },
        { blank: true, prefix: "s", answer: "screening", suffix: "" }
      ],
      sentence: "Prior to the surgery, the recipient undergoes rigorous screening and preparation to ensure compatibility.",
      sentenceZh: "術前受贈者必須接受嚴格的篩檢與術前準備以確保相容性。",
      note: "rigorous (adj.) 嚴格的、嚴謹的；screening (n.) 醫學篩檢、審查（亦可指電影放映）。"
    },
    {
      id: "62",
      section: "read3",
      type: "fill",
      zh: "相容性 (n.)",
      fullPhrase: "ensure compatibility",
      speakText: "ensure compatibility",
      ipa: "/ɪnˈʃʊr kəmˌpætəˈbɪləti/",
      promptParts: [
        { text: "ensure " },
        { blank: true, prefix: "c", answer: "compatibility", suffix: "" }
      ],
      sentence: "The recipient undergoes rigorous screening and preparation to ensure compatibility and minimize the risk of complications.",
      sentenceZh: "受贈者接受嚴格篩檢以確保相容性，並將併發症風險降至最低。",
      note: "ensure (v.) 確保；compatibility (n.) 相容性（形容詞為 #57 compatible）。"
    },
    {
      id: "63",
      section: "read3",
      type: "fill",
      zh: "併發症 (n.)",
      fullPhrase: "the risk of complications",
      speakText: "the risk of complications",
      ipa: "/ðə rɪsk ʌv ˌkɑːmpləˈkeɪʃənz/",
      promptParts: [
        { text: "the risk of " },
        { blank: true, prefix: "c", answer: "complication", fullWord: "complications", suffix: "s" }
      ],
      sentence: "Preparation helps minimize the risk of complications.",
      sentenceZh: "準備工作有助於將併發症的風險降到最低。",
      note: "complication (n.) 醫學上指「併發症」，一般語境亦指「複雜情況、難題」。"
    },
    {
      id: "64",
      section: "read3",
      type: "fill",
      zh: "複雜精細的手術",
      fullPhrase: "a highly intricate procedure",
      speakText: "a highly intricate procedure",
      ipa: "/ə ˈhaɪli ˈɪntrɪkət prəˈsiːdʒər/",
      promptParts: [
        { text: "a highly " },
        { blank: true, prefix: "i", answer: "intricate", suffix: "" },
        { text: " " },
        { blank: true, prefix: "p", answer: "procedure", suffix: "" }
      ],
      sentence: "The transplantation surgery itself is a highly intricate procedure performed by a skilled surgical team.",
      sentenceZh: "移植手術本身是一項高度複雜精細的醫療程序，由技術精湛的外科團隊執行。",
      note: "intricate (adj.) 錯綜複雜的、精細的；procedure (n.) 程序、醫療手術。"
    },
    {
      id: "65",
      section: "read3",
      type: "fill",
      zh: "外科團隊",
      fullPhrase: "a skilled surgical team",
      speakText: "a skilled surgical team",
      ipa: "/ə skɪld ˈsɜːrdʒɪkəl tiːm/",
      promptParts: [
        { text: "a skilled " },
        { blank: true, prefix: "s", answer: "surgical", suffix: "" },
        { text: " team" }
      ],
      sentence: "The surgery is performed by a skilled surgical team.",
      sentenceZh: "這項手術由熟練的外科團隊執行。",
      note: "surgical (adj.) 外科的、手術的（名詞 surgery 外科手術；surgeon 外科醫師）。"
    },
    {
      id: "66",
      section: "read3",
      type: "meaning",
      zh: "胸腔",
      fullPhrase: "the chest cavity",
      speakText: "the chest cavity",
      ipa: "/ðə tʃɛst ˈkævəti/",
      promptDisplay: "<b>the chest cavity</b> [　　　　　]",
      meaningChoices: [
        "胸腔",
        "牙齒蛀洞",
        "腹腔手術室",
        "心臟瓣膜"
      ],
      sentence: "The pig heart is implanted into the recipient's chest cavity, replacing their damaged or failing heart.",
      sentenceZh: "豬心會被植入受贈者的胸腔中，取代原本受損或衰竭的心臟。",
      note: "cavity (n.) （身體的）腔、空洞；日常英文也常指「蛀牙」（tooth cavity）。"
    },
    {
      id: "67",
      section: "read3",
      type: "meaning",
      zh: "適當的血管連接",
      fullPhrase: "proper vascular connections",
      speakText: "proper vascular connections",
      ipa: "/ˈprɑːpər ˈvæskjələr kəˈnɛkʃənz/",
      promptDisplay: "proper <b>vascular connections</b> [　　　　　]",
      meaningChoices: [
        "適當的血管連接",
        "適當的神經訊號傳導",
        "正確的呼吸管路接駁",
        "穩定的醫療電源連線"
      ],
      sentence: "Careful attention is paid to ensure proper vascular connections and minimize the risk of bleeding or infection.",
      sentenceZh: "醫師會格外謹慎以確保血管連接正確，並將出血或感染風險降至最低。",
      note: "vascular (adj.) 血管的（cardiovascular 心血管的）。"
    },
    {
      id: "68",
      section: "read3",
      type: "meaning",
      zh: "展現極大潛力／前景看好",
      fullPhrase: "shows great promise",
      speakText: "shows great promise",
      ipa: "/ʃoʊz ɡreɪt ˈprɑːmɪs/",
      promptDisplay: "shows great <b>promise</b> [　　　　　]",
      meaningChoices: [
        "展現極大潛力／前景看好",
        "許下嚴肅的口頭承諾",
        "面臨極高的失敗風險",
        "獲得政府全額經費保證"
      ],
      sentence: "While the concept of pig-to-human heart transplantation shows great promise, significant challenges remain.",
      sentenceZh: "儘管豬心移植到人體的概念展現極大潛力，重大的挑戰依然存在。",
      note: "熟詞僻義！promise 在此不是「承諾」，而是「成功潛力、希望、前景」（形容詞 promising 有前途的）。"
    },
    {
      id: "69",
      section: "read3",
      type: "fill",
      zh: "病原體 (n.)",
      fullPhrase: "viruses or other pathogens",
      speakText: "viruses or other pathogens",
      ipa: "/ˈvaɪrəsɪz ɔːr ˈʌðər ˈpæθədʒənz/",
      promptParts: [
        { text: "viruses or other " },
        { blank: true, prefix: "p", answer: "pathogen", fullWord: "pathogens", suffix: "s" }
      ],
      sentence: "One of the primary concerns is the risk of cross-species transmission of viruses or other pathogens, known as xenozoonosis.",
      sentenceZh: "主要隱憂之一是病毒或其他病原體跨物種傳播的風險，稱為異種人畜共通傳染病。",
      note: "pathogen (n.) 病原體、病菌（字根 patho- 疾病 + -gen 產生者）。"
    },
    {
      id: "70",
      section: "read3",
      type: "fill",
      zh: "病毒傳播",
      fullPhrase: "viral transmission",
      speakText: "viral transmission",
      ipa: "/ˈvaɪrəl trænzˈmɪʃən/",
      promptParts: [
        { blank: true, prefix: "v", answer: "viral", suffix: "" },
        { text: " " },
        { blank: true, prefix: "t", answer: "transmission", suffix: "" }
      ],
      sentence: "Efforts to address this risk include thorough screening of donor pigs and ongoing research into developing methods to prevent viral transmission.",
      sentenceZh: "應對這項風險的努力包括徹底篩檢捐贈豬隻，以及持續研究防止病毒傳播的方法。",
      note: "viral (adj.) 病毒的（來自 virus；網路爆紅 go viral）；transmission (n.) 傳播、傳染（動詞 transmit）。"
    },

    // ================= 四、混合題 47-50（沉默的價值 The Value of Silence）=================
    {
      id: "71",
      section: "mixed",
      type: "meaning",
      zh: "源源不絕的聲音／持續不斷的聲音",
      fullPhrase: "a steady stream of sounds",
      speakText: "a steady stream of sounds",
      ipa: "/ə ˈstɛdi striːm ʌv saʊndz/",
      promptDisplay: "<b>a steady stream of</b> sounds [　　　　　]",
      meaningChoices: [
        "源源不絕的聲音／持續不斷的聲音",
        "微弱而平靜的溪水聲",
        "斷斷續續的雜音干擾",
        "單一頻率的白噪音"
      ],
      sentence: "When people are exposed to a steady stream of sounds and messages, their attention must repeatedly shift from one stimulus to another.",
      sentenceZh: "當人們暴露在源源不絕的聲音與訊息中時，注意力必須反覆從一個刺激轉移到另一個刺激。",
      note: "a steady stream of + N. 源源不斷的、接連不斷的……（stream 本意「小溪、水流」）。"
    },
    {
      id: "72",
      section: "mixed",
      type: "fill",
      zh: "刺激 (n.)",
      fullPhrase: "from one stimulus to another",
      speakText: "from one stimulus to another",
      ipa: "/frʌm wʌn ˈstɪmjələs tuː əˈnʌðər/",
      promptParts: [
        { text: "from one " },
        { blank: true, prefix: "s", answer: "stimulus", suffix: "" },
        { text: " to another" }
      ],
      sentence: "Their attention must repeatedly shift from one stimulus to another.",
      sentenceZh: "他們的注意力必須反覆地從一個刺激物轉移到另一個。",
      note: "stimulus (n. 單數) 刺激、刺激物；不規則複數為 stimuli（見第 50 題選項 B！）。"
    },
    {
      id: "73",
      section: "mixed",
      type: "fill",
      zh: "無害的 (adj.)",
      fullPhrase: "seem harmless",
      speakText: "seem harmless",
      ipa: "/siːm ˈhɑːrmləs/",
      promptParts: [
        { text: "seem " },
        { blank: true, prefix: "h", answer: "harmless", suffix: "" }
      ],
      sentence: "Even when these distractions seem harmless, they can slowly drain the mental energy and exhaust the resources required for concentration.",
      sentenceZh: "即使這些干擾看似無害，它們仍會慢慢消耗心智精力並耗盡專注所需的資源。",
      note: "harmless (adj.) 無害的（harm + -less）；反義詞為 harmful（有害的）。"
    },
    {
      id: "74",
      section: "mixed",
      type: "fill",
      zh: "消耗 (v.)",
      fullPhrase: "drain the mental energy",
      speakText: "drain the mental energy",
      ipa: "/dreɪn ðə ˈmɛntəl ˈɛnərdʒi/",
      promptParts: [
        { blank: true, prefix: "d", answer: "drain", suffix: "" },
        { text: " the mental energy" }
      ],
      sentence: "They can slowly drain the mental energy and exhaust the resources required for concentration.",
      sentenceZh: "它們會慢慢消耗心智精力並耗盡專注所需的資源。",
      note: "drain (v.) 消耗、抽乾、排空（亦可作名詞「消耗」，見 #84；對照上卷 #31 brain drain）。"
    },
    {
      id: "75",
      section: "mixed",
      type: "fill",
      zh: "耗盡資源",
      fullPhrase: "exhaust the resources",
      speakText: "exhaust the resources",
      ipa: "/ɪɡˈzɔːst ðə ˈriːsɔːrsɪz/",
      promptParts: [
        { blank: true, prefix: "e", answer: "exhaust", suffix: "" },
        { text: " the " },
        { blank: true, prefix: "r", answer: "resource", fullWord: "resources", suffix: "s" }
      ],
      sentence: "They can slowly drain the mental energy and exhaust the resources required for concentration.",
      sentenceZh: "耗盡維持專注力所需的資源。",
      note: "exhaust (v.) 耗盡、使精疲力竭（名詞為 #85 exhaustion）。"
    },
    {
      id: "76",
      section: "mixed",
      type: "fill",
      zh: "濾除",
      fullPhrase: "filter out competing signals",
      speakText: "filter out competing signals",
      ipa: "/ˈfɪltər aʊt kəmˈpiːtɪŋ ˈsɪɡnəlz/",
      promptParts: [
        { blank: true, prefix: "f", answer: "filter", suffix: "" },
        { text: " out competing signals" }
      ],
      sentence: "A quiet environment, by contrast, may help the brain filter out competing signals that interfere with sustained attention.",
      sentenceZh: "相較之下，安靜的環境能幫助大腦濾除會干擾持續專注力的競爭訊號。",
      note: "filter out 過濾掉、濾除（與上卷 #48 藍鯨濾出磷蝦 filtering out 完全相同！）。"
    },
    {
      id: "77",
      section: "mixed",
      type: "fill",
      zh: "干擾 (vi.)",
      fullPhrase: "interfere",
      speakText: "interfere",
      ipa: "/ˌɪntərˈfɪr/",
      promptParts: [
        { blank: true, prefix: "i", answer: "interfere", suffix: "" }
      ],
      sentence: "It may help the brain filter out competing signals that interfere with sustained attention.",
      sentenceZh: "幫助大腦濾除干擾持續專注力的訊號。",
      note: "interfere with + N. 干擾、妨礙（不及物動詞，必須搭配介系詞 with）；名詞 interference。"
    },
    {
      id: "78",
      section: "mixed",
      type: "fill",
      zh: "反思",
      fullPhrase: "reflect on",
      speakText: "reflect on",
      ipa: "/rɪˈflɛkt ɑːn/",
      promptParts: [
        { blank: true, prefix: "r", answer: "reflect", suffix: "" },
        { text: " on" }
      ],
      sentence: "When external stimulation is reduced, people have more opportunities to reflect on their experiences, organize their thoughts, and examine problems from different perspectives.",
      sentenceZh: "當外在刺激減少時，人們有更多機會反思自身經歷、整理思緒並從不同角度審視問題。",
      note: "reflect on / upon + N. 反思、沉思（名詞為 #86 reflection）。"
    },
    {
      id: "79",
      section: "mixed",
      type: "meaning",
      zh: "想出／得出有創意的點子",
      fullPhrase: "arrive at creative ideas",
      speakText: "arrive at creative ideas",
      ipa: "/əˈraɪv æt kriˈeɪtɪv aɪˈdiːəz/",
      promptDisplay: "<b>arrive at</b> creative ideas [　　　　　]",
      meaningChoices: [
        "想出／得出有創意的點子",
        "抵達創意展覽的會場",
        "抄襲他人的創意構想",
        "延後提出創意企劃案"
      ],
      sentence: "This may explain why some people unexpectedly arrive at creative ideas while walking alone or sitting quietly.",
      sentenceZh: "這或許能解釋為什麼有些人在獨自散步或靜坐時，會出乎意料地想出創意點子。",
      note: "arrive at + conclusion / decision / idea 得出（結論）、做出（決定）、想到（點子）。"
    },
    {
      id: "80",
      section: "mixed",
      type: "fill",
      zh: "開始起作用",
      fullPhrase: "come into play",
      speakText: "come into play",
      ipa: "/kʌm ˈɪntuː pleɪ/",
      promptParts: [
        { blank: true, prefix: "c", answer: "come", suffix: "" },
        { text: " into " },
        { blank: true, prefix: "p", answer: "play", suffix: "" }
      ],
      sentence: "In such moments, unconscious mental processes may come into play, allowing connections that are difficult to make during intense concentration to emerge naturally.",
      sentenceZh: "在這樣的時刻，無意識的心智運作可能開始發揮作用，讓高度專注時難以建立的連結自然浮現。",
      note: "第 49 題簡答題正解！come into play = 開始起作用、開始發揮影響力。"
    },
    {
      id: "81",
      section: "mixed",
      type: "fill",
      zh: "適度的 (adj.)",
      fullPhrase: "moderate background noise",
      speakText: "moderate background noise",
      ipa: "/ˈmɑːdərət ˈbækɡraʊnd nɔɪz/",
      promptParts: [
        { blank: true, prefix: "m", answer: "moderate", suffix: "" },
        { text: " background noise" }
      ],
      sentence: "Others may find moderate background noise more comfortable and productive.",
      sentenceZh: "其他人則可能覺得適度的背景噪音更舒適且有效率。",
      note: "moderate (adj.) 適度的、溫和的、中等的（作動詞時念 /ˈmɑːdəreɪt/，意為「主持、緩和」）。"
    },
    {
      id: "82",
      section: "mixed",
      type: "fill",
      zh: "消除 (v.)",
      fullPhrase: "eliminate noise",
      speakText: "eliminate noise",
      ipa: "/ɪˈlɪməneɪt nɔɪz/",
      promptParts: [
        { blank: true, prefix: "e", answer: "eliminate", suffix: "" },
        { text: " noise" }
      ],
      sentence: "The important point is not that people should eliminate noise from their lives.",
      sentenceZh: "重點並不是人們應該把噪音從生活中徹底消除。",
      note: "eliminate (v.) 消除、排除、淘汰（同義：get rid of、remove）。"
    },
    {
      id: "83",
      section: "mixed",
      type: "meaning",
      zh: "相反地／而是（他們反而可能受益於……）",
      fullPhrase: "Rather, they may benefit from...",
      speakText: "Rather, they may benefit from",
      ipa: "/ˈræðər ðeɪ meɪ ˈbɛnəfɪt frʌm/",
      promptDisplay: "<b>Rather,</b> they may benefit from... [　　　　　]",
      meaningChoices: [
        "相反地／而是（他們反而可能受益於……）",
        "此外／除此之外（他們還可能受益於……）",
        "因此／所以（他們必然會受益於……）",
        "幸好／還好（他們最終仍受益於……）"
      ],
      sentence: "The important point is not that people should eliminate noise from their lives. Rather, they may benefit from deliberately creating short periods in which they are not required to respond to anything.",
      sentenceZh: "重點不在於徹底消除噪音；相反地，人們可以刻意營造短暫不需回應任何事的時刻，並從中受益。",
      note: "Rather, 置於否定句後的句首，作轉折副詞，表示「相反地、反而、而是」（= Instead,）。"
    },
    {
      id: "84",
      section: "mixed",
      type: "fill",
      zh: "消耗 (n.)",
      fullPhrase: "cause mental drain",
      speakText: "cause mental drain",
      ipa: "/kɔːz ˈmɛntəl dreɪn/",
      promptParts: [
        { text: "cause mental " },
        { blank: true, prefix: "d", answer: "drain", suffix: "" }
      ],
      sentence: "The passage points out that constantly dealing with information or other forms of stimulation may gradually cause mental drain.",
      sentenceZh: "文章指出，不斷處理資訊或其他形式的刺激可能會逐漸造成心智消耗。",
      note: "混合題第 47 題填空參考答案之一：將文中動詞 drain 轉作名詞「消耗」使用。"
    },
    {
      id: "85",
      section: "mixed",
      type: "fill",
      zh: "精疲力竭 (n.)",
      fullPhrase: "cause mental exhaustion",
      speakText: "cause mental exhaustion",
      ipa: "/kɔːz ˈmɛntəl ɪɡˈzɔːstʃən/",
      promptParts: [
        { text: "cause mental " },
        { blank: true, prefix: "e", answer: "exhaustion", suffix: "" }
      ],
      sentence: "Constantly dealing with information or other forms of stimulation may gradually cause mental exhaustion.",
      sentenceZh: "不斷處理資訊或其他刺激會逐漸導致心智精疲力竭。",
      note: "混合題第 47 題填空參考答案之二：將文中動詞 exhaust（#75）改為名詞 exhaustion！"
    },
    {
      id: "86",
      section: "mixed",
      type: "fill",
      zh: "反思 (n.)",
      fullPhrase: "opportunities for deeper reflection",
      speakText: "opportunities for deeper reflection",
      ipa: "/ˌɑːpərˈtuːnətiz fɔːr ˈdiːpər rɪˈflɛkʃən/",
      promptParts: [
        { text: "opportunities for deeper " },
        { blank: true, prefix: "r", answer: "reflection", suffix: "" }
      ],
      sentence: "While quiet moments can provide opportunities for deeper reflection and clearer thinking.",
      sentenceZh: "而安靜的片刻則能提供更深層反思與更清晰思考的機會。",
      note: "混合題第 48 題填空正解！將文中動詞 reflect（#78）依語法改為名詞 reflection。"
    },

    // ================= 五、翻譯（中譯英：網路詐騙）=================
    {
      id: "87",
      section: "trans",
      type: "fill",
      zh: "網路詐騙",
      fullPhrase: "online scams",
      speakText: "online scams",
      ipa: "/ˈɑːnlaɪn skæmz/",
      promptParts: [
        { blank: true, prefix: "o", answer: "online", suffix: "" },
        { text: " " },
        { blank: true, prefix: "s", answer: "scam", fullWord: "scams", suffix: "s" }
      ],
      sentence: "Online scams often use fake websites, attractive advertisements, and urgent messages to trick people into revealing their personal data.",
      sentenceZh: "網路詐騙經常利用假網站、吸引人的廣告和緊急訊息，誘騙民眾洩漏個人資料。",
      note: "中譯英第 1 題核心詞彙！online scams = Internet scams = cyber scams（網路詐騙）。"
    },
    {
      id: "88",
      section: "trans",
      type: "fill",
      zh: "假網站",
      fullPhrase: "fake websites",
      speakText: "fake websites",
      ipa: "/feɪk ˈwɛbsaɪts/",
      promptParts: [
        { blank: true, prefix: "f", answer: "fake", alts: ["fraudulent", "false"], suffix: "" },
        { text: " websites" }
      ],
      sentence: "Online scams often use fake websites, attractive ads, and urgent messages to deceive the public.",
      sentenceZh: "網路詐騙經常利用假網站、吸引人的廣告和緊急訊息來欺騙大眾。",
      note: "fake websites 假網站（進階同義字：fraudulent websites 詐騙網站、phishing websites 釣魚網站）。"
    },
    {
      id: "89",
      section: "trans",
      type: "fill",
      zh: "洩漏個資",
      fullPhrase: "reveal personal data",
      speakText: "reveal personal data",
      ipa: "/rɪˈviːl ˈpɜːrsənəl ˈdeɪtə/",
      promptParts: [
        { blank: true, prefix: "", answer: "reveal", alts: ["leak", "disclose", "divulge", "expose", "give away"], suffix: "" },
        { text: " " },
        { blank: true, prefix: "p", answer: "personal", suffix: "" },
        { text: " " },
        { blank: true, prefix: "d", answer: "data", suffix: "" }
      ],
      sentence: "Scammers trick people into revealing their personal data.",
      sentenceZh: "詐騙者誘騙民眾洩漏個人資料。",
      note: "「洩漏」可用 reveal / leak / disclose / give away；搭配 trick sb. into V-ing（誘騙某人做某事）超加分！"
    },
    {
      id: "90",
      section: "trans",
      type: "fill",
      zh: "查證資訊",
      fullPhrase: "verify information",
      speakText: "verify information",
      ipa: "/ˈvɛrəfaɪ ˌɪnfərˈmeɪʃən/",
      promptParts: [
        { blank: true, prefix: "v", answer: "verify", suffix: "" },
        { text: " information" }
      ],
      sentence: "Learning to verify information and watch out for warning signs can greatly reduce the risk of falling victim to Internet fraud.",
      sentenceZh: "學會查證資訊並注意警訊，可以大幅降低成為網路詐騙受害者的風險。",
      note: "verify (v.) 查證、核實、驗證（名詞 verification；同義片語 fact-check）。"
    },
    {
      id: "91",
      section: "trans",
      type: "fill",
      zh: "注意警訊",
      fullPhrase: "watch out for warning signs",
      speakText: "watch out for warning signs",
      ipa: "/wɑːtʃ aʊt fɔːr ˈwɔːrnɪŋ saɪnz/",
      promptParts: [
        { blank: true, prefix: "", answer: "watch out for", alts: ["pay attention to", "look out for", "be alert to", "heed", "notice"], suffix: "" },
        { text: " " },
        { blank: true, prefix: "w", answer: "warning", suffix: "" },
        { text: " " },
        { blank: true, prefix: "s", answer: "signs", alts: ["signals", "sign"], suffix: "" }
      ],
      sentence: "Learning to verify information and watch out for warning signs can greatly reduce the risk.",
      sentenceZh: "學會查證資訊並留意警訊能大幅降低風險。",
      note: "「注意」可寫 watch out for / pay attention to / be alert to / heed；「警訊」可寫 warning signs 或 warning signals。"
    },
    {
      id: "92",
      section: "trans",
      type: "fill",
      zh: "（成為）網路詐騙受害者",
      fullPhrase: "fall victim to Internet fraud",
      speakText: "fall victim to Internet fraud",
      ipa: "/fɔːl ˈvɪktɪm tuː ˈɪntərnɛt frɔːd/",
      promptParts: [
        { blank: true, prefix: "f", answer: "fall", alts: ["falling"], suffix: "" },
        { text: " " },
        { blank: true, prefix: "v", answer: "victim", suffix: "" },
        { text: " " },
        { blank: true, prefix: "", answer: "to", suffix: "" },
        { text: " Internet " },
        { blank: true, prefix: "f", answer: "fraud", suffix: "" }
      ],
      sentence: "Learning to verify information and watch out for warning signs can greatly reduce the risk of falling victim to Internet fraud.",
      sentenceZh: "學會查證資訊並注意警訊，可以大幅降低淪為網路詐騙受害者的風險。",
      note: "大考必背高分片語！fall victim to + N. = 成為……的受害者；fraud (n.) 詐欺、詐騙。"
    }
  ],

  // ================= 原文精讀文章（含句讀同步與片語點擊詳解） =================
  passages: [
    {
      id: "read1",
      title: "閱讀測驗（第 35–38 題）：阿米許人的信仰與生活",
      subtitle: "The Amish Culture in North America",
      badge: "閱讀測驗 35–38",
      sentences: [
        {
          en: "The Amish culture in North America is a distinctive and well-known community that traces its roots back to the Anabaptist movement of the 16th century. The Amish, primarily concentrated in rural areas of the United States and Canada, are known for their commitment to simple living, traditional practices, and strong sense of community.",
          zh: "北美的阿米許文化是一個獨特而著名的社群，其淵源可追溯至 16 世紀的重浸派運動。阿米許人主要聚集在美國與加拿大的鄉村地區，以致力於簡樸生活、傳統習俗和強烈的社群意識著稱。",
          highlights: [
            { text: "rural areas", itemId: "1" },
            { text: "their commitment to simple living", itemId: "2" },
            { text: "strong sense of community", itemId: "3" }
          ]
        },
        {
          en: "The Amish emerged as a distinct group in Europe during the Protestant Reformation, particularly in Switzerland and Alsace. Persecuted for their beliefs, many Amish migrated to North America in the 18th and 19th centuries, seeking religious freedom and isolation from the secular world.",
          zh: "阿米許人於宗教改革期間在歐洲形成獨特群體，尤以瑞士與阿爾薩斯為主。因信仰遭受迫害，許多阿米許人於 18 至 19 世紀移居北美，尋求宗教自由並與世俗世界隔絕。",
          highlights: [
            { text: "the Protestant Reformation", itemId: "4" },
            { text: "Persecuted for their beliefs", itemId: "5" },
            { text: "isolation from the secular world", itemId: "6" }
          ]
        },
        {
          en: "Central to Amish life is a deep commitment to the Christian faith, emphasizing humility, pacifism, and community. They adhere strictly to the teachings of the Bible and the Ordnung, a set of unwritten rules governing behavior, dress, and daily life.",
          zh: "阿米許生活的核心是對基督教信仰的深厚投入，強調謙遜、和平主義與社群精神。他們嚴格遵守聖經教誨與規範行為、服飾與日常生活的成文外規章《秩序規章》。",
          highlights: [
            { text: "adhere strictly to", itemId: "7" },
            { text: "the teachings of the Bible", itemId: "8" },
            { text: "unwritten rules", itemId: "9" }
          ]
        },
        {
          en: "Practices such as adult baptism, foot washing, and promoting submission to God's will, are integral to their religious observance.",
          zh: "成人洗禮、洗腳禮與提倡順從上帝旨意等習俗，是他們宗教實踐中不可或缺的部分。",
          highlights: [
            { text: "adult baptism", itemId: "10" },
            { text: "submission to God's will", itemId: "11" },
            { text: "are integral to", itemId: "12" },
            { text: "religious observance", itemId: "13" }
          ]
        },
        {
          en: "The Amish prioritize simplicity and reject many modern conveniences to maintain a focus on community and faith. This includes abandoning electricity, automobiles, and telephones in favor of horse-drawn carriages, manual tools, and gas-powered appliances.",
          zh: "阿米許人將簡樸置於首位，捨棄許多現代便利設施以專注於社群與信仰。這包括放棄電力、汽車與電話，改用馬車、手動工具與燃氣家電。",
          highlights: [
            { text: "simplicity", itemId: "33" },
            { text: "in favor of", itemId: "14" },
            { text: "horse-drawn carriages", itemId: "15" },
            { text: "manual tools", itemId: "16" },
            { text: "gas-powered appliances", itemId: "17" }
          ]
        },
        {
          en: "The absence of certain technologies is not a rejection of progress but a deliberate choice to preserve a way of life centered on family, community, and spiritual values.",
          zh: "缺乏某些科技並非拒絕進步，而是為了保存以家庭、社群與精神價值為核心的生活方式所做出的刻意選擇。",
          highlights: [
            { text: "The absence of certain technologies", itemId: "18" },
            { text: "not a rejection of progress", itemId: "19" }
          ]
        },
        {
          en: "Amish communities, known as \"church districts,\" are tightly-knit, with close ties based on shared beliefs, traditions, and mutual support. Decision-making is often communal, with church leaders, known as bishops, ministers, and deacons, guiding the community's spiritual and practical affairs.",
          zh: "被稱為「教區」的阿米許社區緊密團結，彼此以共同信仰、傳統與互助為基石。決策多由社群共同進行，由主教、牧師與執事引導社區的靈性與實際事務。",
          highlights: [
            { text: "tightly-knit", itemId: "20" },
            { text: "mutual support", itemId: "21" },
            { text: "communal", itemId: "22" },
            { text: "bishops", itemId: "23" }
          ]
        },
        {
          en: "Social events, such as weddings, barn raisings, and Sunday gatherings, strengthen bonds and foster a sense of belonging.",
          zh: "婚禮、齊心蓋穀倉活動與週日聚會等社交活動能強化情誼並培養歸屬感。",
          highlights: [
            { text: "barn raisings", itemId: "24" },
            { text: "foster a sense of belonging", itemId: "25" }
          ]
        },
        {
          en: "Amish children typically attend one-room schoolhouses run by the community, focusing on basic education and practical skills. Higher education beyond the eighth grade is generally discouraged, as it may lead to worldly influences contrary to Amish beliefs.",
          zh: "阿米許孩童通常就讀社區經營的單間校舍，注重基礎教育與實用技能。八年級以上的高等教育普遍不被鼓勵，因可能帶來違背阿米許信仰的世俗影響。",
          highlights: [
            { text: "one-room schoolhouses", itemId: "26" },
            { text: "is generally discouraged", itemId: "27" },
            { text: "contrary to Amish beliefs", itemId: "28" }
          ]
        },
        {
          en: "Work is viewed as a form of worship, with most Amish engaged in farming, craftsmanship, or other trades that support their self-sufficient lifestyle.",
          zh: "工作被視為一種敬拜，多數阿米許人從事農耕、手工藝或其他支撐其自給自足生活方式的行業。",
          highlights: [
            { text: "craftsmanship", itemId: "29" },
            { text: "self-sufficient lifestyle", itemId: "30" }
          ]
        },
        {
          en: "The Amish culture in North America is a testament to the enduring values of faith, community, and simplicity. Despite the challenges of modernity and external pressures, the Amish continue to uphold their traditions, preserving a way of life that resonates with principles of humility, mutual support, and devotion to God.",
          zh: "北美阿米許文化正是信仰、社群與簡樸這些恆久價值的見證。儘管面臨現代性挑戰與外在壓力，他們仍持續維護傳統，保存與謙遜、互助及虔誠奉獻原則產生共鳴的生活方式。",
          highlights: [
            { text: "is a testament to", itemId: "31" },
            { text: "enduring values", itemId: "32" },
            { text: "uphold their traditions", itemId: "34" },
            { text: "resonates with", itemId: "35" }
          ]
        }
      ]
    },
    {
      id: "read2",
      title: "閱讀測驗（第 39–42 題）：教宗選舉秘密會議",
      subtitle: "How the Pope Is Elected (Papal Conclave)",
      badge: "閱讀測驗 39–42",
      sentences: [
        {
          en: "The Pope is chosen through a process known as a papal conclave. When the Pope dies or resigns (as happened with Pope Benedict XVI in 2013), the process to elect a new Pope begins.",
          zh: "教宗是透過稱為「教宗選舉秘密會議」的程序選出來的。當教宗過世或辭職退位時（如 2013 年教宗本篤十六世），選出新教宗的程序便隨之展開。",
          highlights: [
            { text: "The Pope", itemId: "36" },
            { text: "When the Pope dies or resigns", itemId: "37" }
          ]
        },
        {
          en: "Before the conclave begins, there is a period of mourning and preparation. Cardinals from around the world gather in Vatican City for a series of meetings known as General Congregations.",
          zh: "秘密會議開始前，會有一段哀悼與籌備期。來自全球的樞機主教齊聚梵蒂岡城，參與稱為「全體樞機會議」的一系列會議。",
          highlights: [
            { text: "a period of mourning", itemId: "38" },
            { text: "Cardinals", itemId: "39" }
          ]
        },
        {
          en: "After that, the conclave officially begins with a Mass called the \"Pro Eligendo Romano Pontifice.\" The cardinals then enter the Sistine Chapel, where the conclave takes place.",
          zh: "隨後，秘密會議以一場名為「為選舉羅馬教宗」的彌撒正式揭開序幕，樞機主教接著進入西斯汀禮拜堂舉行秘密會議。",
          highlights: [
            { text: "The cardinals", itemId: "39" }
          ]
        },
        {
          en: "They reside in a nearby residence called the Domus Sanctae Marthae. During this time, they vote once in the morning and once in the afternoon (with the exception of the first day, when only one vote is taken).",
          zh: "他們住在鄰近的聖瑪爾大之家住所。期間每天上午、下午各投票一次（首日除外，僅投票一次）。",
          highlights: [
            { text: "reside in", itemId: "40" },
            { text: "a nearby residence", itemId: "41" },
            { text: "with the exception of", itemId: "42" }
          ]
        },
        {
          en: "To be elected Pope, a candidate must receive a two-thirds majority of the votes. After each vote, the ballots are burned. Chemicals are added to the ballots to produce either black smoke (indicating no result) or white smoke (indicating the election of a Pope).",
          zh: "候選人必須獲得三分之二多數票才能當選教宗。每次投票後選票會被焚毀，並添加化學物質產生黑煙（尚無結果）或白煙（已選出教宗）。",
          highlights: [
            { text: "the ballots are burned", itemId: "43" }
          ]
        },
        {
          en: "Once a Pope is elected, the senior cardinal deacon announces \"Habemus Papam!\" (\"We have a Pope!\"). If he accepts, he chooses a papal name (though he is not obligated to).",
          zh: "一旦新教宗選出，資深執事級樞機會宣布「我們有教宗了！」。若他接受當選，便會選取一個教宗名號（儘管並非義務）。",
          highlights: [
            { text: "is not obligated to", itemId: "44" }
          ]
        },
        {
          en: "He is dressed in the white papal vestments and receives the homage of the cardinals. The new Pope then appears on the central balcony of St. Peter's Basilica to give his first blessing as Pope and to introduce himself to the world.",
          zh: "他換上白色教宗祭衣並接受樞機主教們的致敬，隨後現身聖伯多祿大殿中央陽台，給予首次教宗祝福並向世人亮相。",
          highlights: [
            { text: "receives the homage of the cardinals", itemId: "45" },
            { text: "the central balcony", itemId: "46" }
          ]
        },
        {
          en: "While the conclave has evolved over time, its strict secrecy ultimately serves a timeless purpose: allowing the cardinals to vote free from external pressures to choose a spiritual leader for the global church.",
          zh: "儘管秘密會議隨時代演變，其嚴格保密最終仍達成一個永恆不變的目的：讓樞機主教免於外在壓力，為全球教會選出精神領袖。",
          highlights: [
            { text: "its strict secrecy", itemId: "47" },
            { text: "serves a timeless purpose", itemId: "48" },
            { text: "external pressures", itemId: "49" }
          ]
        }
      ]
    },
    {
      id: "read3",
      title: "閱讀測驗（第 43–46 題）：異種器官移植（豬心移植）",
      subtitle: "Xenotransplantation: Pig Hearts to Humans",
      badge: "閱讀測驗 43–46",
      sentences: [
        {
          en: "In the realm of medical science, the boundaries of possibility are constantly shifting. One such frontier is the transplantation of organs from animals to humans, known as xenotransplantation.",
          zh: "在醫學科學領域中，可能性的界線正不斷拓展。其中一項前沿領域便是將動物器官移植到人體，稱為異種移植。",
          highlights: [
            { text: "In the realm of medical science", itemId: "50" },
            { text: "One such frontier", itemId: "51" },
            { text: "the transplantation of organs", itemId: "52" }
          ]
        },
        {
          en: "Xenotransplantation offers a potential solution to the critical shortage of human organs available for transplantation. With millions of patients worldwide awaiting life-saving organ transplants, the ability to utilize organs from other species could alleviate this burden and save countless lives.",
          zh: "異種移植為人體器官嚴重短缺帶來潛在解方。全球數百萬病患等待救命器官，運用其他物種器官的能力可減輕這項負擔並拯救無數性命。",
          highlights: [
            { text: "the critical shortage", itemId: "53" },
            { text: "alleviate this burden", itemId: "54" }
          ]
        },
        {
          en: "Pig hearts are particularly attractive candidates for transplantation due to their anatomical and physiological similarities to human hearts. Advancements in genetic engineering have enabled scientists to modify pig organs to be more compatible with the human immune system, reducing the risk of rejection.",
          zh: "由於解剖學與生理學上的高度相似性，豬心成為特別具吸引力的移植候選對象。基因工程的進展讓科學家得以改造豬隻器官，使其更能與人體免疫系統相容，降低排斥風險。",
          highlights: [
            { text: "attractive candidates", itemId: "55" },
            { text: "anatomical and physiological similarities", itemId: "56" },
            { text: "more compatible with", itemId: "57" }
          ]
        },
        {
          en: "First, a suitable donor pig is selected, typically one that has been genetically modified to minimize the risk of immune rejection. The heart is then harvested and carefully preserved for transplantation.",
          zh: "首先會挑選合適的捐贈豬，通常是經過基因改造以降低免疫排斥風險的個體。接著心臟會被摘取並妥善保存以供移植。",
          highlights: [
            { text: "immune rejection", itemId: "58" },
            { text: "The heart is then harvested", itemId: "59" }
          ]
        },
        {
          en: "Prior to the surgery, the recipient undergoes rigorous screening and preparation to ensure compatibility and minimize the risk of complications.",
          zh: "手術前，受贈者會接受嚴格篩檢與準備，以確保相容性並將併發症風險降至最低。",
          highlights: [
            { text: "the recipient", itemId: "60" },
            { text: "rigorous screening", itemId: "61" },
            { text: "ensure compatibility", itemId: "62" },
            { text: "the risk of complications", itemId: "63" }
          ]
        },
        {
          en: "The transplantation surgery itself is a highly intricate procedure performed by a skilled surgical team. The pig heart is implanted into the recipient's chest cavity, replacing their damaged or failing heart.",
          zh: "移植手術本身是由專業外科團隊執行的高度複雜精細程序。豬心被植入受贈者的胸腔，取代原本受損或衰竭的心臟。",
          highlights: [
            { text: "a highly intricate procedure", itemId: "64" },
            { text: "a skilled surgical team", itemId: "65" },
            { text: "chest cavity", itemId: "66" }
          ]
        },
        {
          en: "Careful attention is paid to ensure proper vascular connections and minimize the risk of bleeding or infection.",
          zh: "醫療團隊會細心確保適當的血管連接，並把出血或感染風險降到最低。",
          highlights: [
            { text: "proper vascular connections", itemId: "67" }
          ]
        },
        {
          en: "While the concept of pig-to-human heart transplantation shows great promise, significant challenges remain. One of the primary concerns is the risk of cross-species transmission of viruses or other pathogens, known as xenozoonosis. Efforts to address this risk include thorough screening of donor pigs and ongoing research into developing methods to prevent viral transmission.",
          zh: "儘管豬心人體移植的概念前景看好，仍面臨重大挑戰。主要隱憂之一是病毒或其他病原體跨物種傳播（異種人畜共通傳染病）的風險，因此必須徹底篩檢捐贈豬隻並持續研發防止病毒傳播的方法。",
          highlights: [
            { text: "shows great promise", itemId: "68" },
            { text: "viruses or other pathogens", itemId: "69" },
            { text: "viral transmission", itemId: "70" }
          ]
        }
      ]
    },
    {
      id: "mixed",
      title: "混合題（第 47–50 題）＋中譯英範文：沉默的價值與防詐翻譯",
      subtitle: "The Value of Silence & Online Scam Translation",
      badge: "混合題＋翻譯",
      sentences: [
        {
          en: "In a world filled with constant notifications, conversations, and background noise, silence has become surprisingly difficult to find. Yet researchers have increasingly suggested that periods of quiet may play an important role in maintaining mental well-being and improving our ability to think.",
          zh: "在充滿不間斷通知、對話與背景噪音的世界裡，安靜已變得令人意外地難以尋得。然而研究人員越來越傾向認為，安靜的時刻對維持心理健康與提升思考能力扮演重要角色。",
          highlights: []
        },
        {
          en: "When people are exposed to a steady stream of sounds and messages, their attention must repeatedly shift from one stimulus to another. Even when these distractions seem harmless, they can slowly drain the mental energy and exhaust the resources required for concentration.",
          zh: "當人們暴露在源源不絕的聲音與訊息中時，注意力必須反覆在各個刺激之間切換。即使這些干擾看似無害，它們仍會慢慢消耗心智精力並耗盡專注所需資源。",
          highlights: [
            { text: "a steady stream of sounds", itemId: "71" },
            { text: "from one stimulus to another", itemId: "72" },
            { text: "seem harmless", itemId: "73" },
            { text: "drain the mental energy", itemId: "74" },
            { text: "exhaust the resources", itemId: "75" }
          ]
        },
        {
          en: "A quiet environment, by contrast, may help the brain filter out competing signals that interfere with sustained attention.",
          zh: "相較之下，安靜的環境能幫助大腦濾除會干擾持續專注力的競爭訊號。",
          highlights: [
            { text: "filter out competing signals", itemId: "76" },
            { text: "interfere", itemId: "77" }
          ]
        },
        {
          en: "When external stimulation is reduced, people have more opportunities to reflect on their experiences, organize their thoughts, and examine problems from different perspectives.",
          zh: "當外在刺激降低時，人們有更多機會反思經歷、整理思緒並從不同角度審視問題。",
          highlights: [
            { text: "reflect on", itemId: "78" }
          ]
        },
        {
          en: "This may explain why some people unexpectedly arrive at creative ideas while walking alone or sitting quietly rather than actively searching for a solution. In such moments, unconscious mental processes may come into play, allowing connections that are difficult to make during intense concentration to emerge naturally.",
          zh: "這或許能解釋為什麼有些人在獨自散步或靜坐時會意外想出創意點子，而非刻意苦尋解答。在這些時刻，無意識的心智過程開始起作用，讓高度專注時難以形成的連結自然浮現。",
          highlights: [
            { text: "arrive at creative ideas", itemId: "79" },
            { text: "come into play", itemId: "80" }
          ]
        },
        {
          en: "However, this does not mean that silence is always beneficial. Others may find moderate background noise more comfortable and productive.",
          zh: "然而這並不代表安靜永遠都有益處，有些人反而覺得適度的背景噪音更自在且具生產力。",
          highlights: [
            { text: "moderate background noise", itemId: "81" }
          ]
        },
        {
          en: "The important point is not that people should eliminate noise from their lives. Rather, they may benefit from deliberately creating short periods in which they are not required to respond to anything.",
          zh: "重點並不是人們該徹底消除生活中的噪音；相反地，人們可以刻意創造短暫不需回應任何訊息的時段，從中獲得益處。",
          highlights: [
            { text: "eliminate noise", itemId: "82" },
            { text: "Rather, they may benefit from", itemId: "83" }
          ]
        },
        {
          en: "Summary (Q47–48): Constantly dealing with stimulation may gradually cause mental drain or exhaustion, while quiet moments can provide opportunities for deeper reflection and clearer thinking.",
          zh: "（混合題 47–48 摘要題）持續面對刺激會逐漸導致心智消耗／精疲力竭，而安靜時刻能提供更深入反思與清晰思考的機會。",
          highlights: [
            { text: "cause mental drain", itemId: "84" },
            { text: "opportunities for deeper reflection", itemId: "86" }
          ]
        },
        {
          en: "Translation 1: Online scams often use fake websites, attractive advertisements, and urgent messages to trick people into revealing their personal data.",
          zh: "（中譯英第 1 題）網路詐騙經常利用假網站、吸引人的廣告和緊急訊息，誘騙民眾洩漏個人資料。",
          highlights: [
            { text: "Online scams", itemId: "87" },
            { text: "fake websites", itemId: "88" }
          ]
        },
        {
          en: "Translation 2: Learning to verify information and watch out for warning signs can greatly reduce the risk of falling victim to Internet fraud.",
          zh: "（中譯英第 2 題）學會查證資訊並注意警訊，可以大幅降低成為網路詐騙受害者的風險。",
          highlights: [
            { text: "verify information", itemId: "90" },
            { text: "watch out for warning signs", itemId: "91" }
          ]
        }
      ]
    }
  ]
};
