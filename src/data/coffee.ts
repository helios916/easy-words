import { MinimalPairGroup, WordItem } from '../types/vocab';

export const COFFEE_THEATERS: MinimalPairGroup[] = [
  {
    id: 'coffee-black',
    titleCn: '同句剧场 · 黑咖啡的浓度与冰热变化',
    titleEn: 'Sentence Theater · Pure & Iced Black Coffee',
    before: 'To wake up in the morning, Sam ordered an',
    after: 'at the counter.',
    options: [
      {
        wordId: 'espresso',
        conjugated: 'espresso',
        feelingCn: '小小一杯极浓浓缩咖啡，一口提神醒脑！',
        feelingEn: 'One tiny, intense pure coffee shot.',
        fullSentence: 'To wake up in the morning, Sam ordered an espresso at the counter.',
      },
      {
        wordId: 'americano',
        conjugated: 'americano',
        feelingCn: '浓缩咖啡加满热水稀释，清爽顺口最耐喝。',
        feelingEn: 'Espresso topped up with hot water for a smooth black cup.',
        fullSentence: 'To wake up in the morning, Sam ordered an americano at the counter.',
      },
      {
        wordId: 'cold-brew',
        conjugated: 'iced cold brew',
        feelingCn: '用冷水浸泡 12 小时以上慢萃的冰黑咖，一点也不酸涩！',
        feelingEn: 'Slow-steeped in cold water for smooth, low-acid flavor.',
        fullSentence: 'To cool down, Sam ordered an iced cold brew at the counter.',
      },
      {
        wordId: "decaf",
        conjugated: "a decaf coffee",
        feelingCn: "保留香气、去掉咖啡因，下午晚上放心喝。",
        feelingEn: "Full coffee taste with almost no caffeine left.",
        fullSentence: "I’ll take a decaf coffee so I sleep well tonight.",
      },
    ],
  },
  {
    id: 'coffee-milk',
    titleCn: '同句剧场 · 拿铁、卡布、澳白、玛奇朵与摩卡的区别',
    titleEn: 'Sentence Theater · Milk, Foam & Chocolate Ratios',
    before: 'Maya loves milky coffee, so she picked a',
    after: 'today.',
    options: [
      {
        wordId: 'latte',
        conjugated: 'warm latte',
        feelingCn: '大杯温热牛奶 + 一份浓缩 + 薄薄微奶泡，奶香最温柔！',
        feelingEn: 'Lots of steamed milk, a shot of espresso, and thin foam.',
        fullSentence: 'Maya loves milky coffee, so she picked a warm latte today.',
      },
      {
        wordId: 'cappuccino',
        conjugated: 'foamy cappuccino',
        feelingCn: '浓缩、牛奶、厚厚绵密奶泡各占 1/3，撒点可可粉超满足！',
        feelingEn: 'Equal thirds of espresso, milk, and thick fluffy foam.',
        fullSentence: 'Maya loves thick foam, so she picked a foamy cappuccino today.',
      },
      {
        wordId: 'flat-white',
        conjugated: 'silky flat white',
        feelingCn: '比拿铁杯小、牛奶更少、奶泡极薄丝滑，咖啡味更浓厚！',
        feelingEn: 'Smaller cup with velvety microfoam — stronger coffee kick than latte.',
        fullSentence: 'Maya loves silky texture, so she picked a flat white today.',
      },
      {
        wordId: 'macchiato',
        conjugated: 'espresso macchiato',
        feelingCn: '在浓缩咖啡上仅点缀一小朵奶泡，咖啡浓度依然爆表。',
        feelingEn: 'Pure espresso "stained" with just a dollop of milk foam.',
        fullSentence: 'Maya wanted a bold kick, so she picked an espresso macchiato today.',
      },
      {
        wordId: 'mocha',
        conjugated: 'sweet mocha',
        feelingCn: '浓缩 + 牛奶 + 浓浓巧克力酱，像在喝咖啡味热可可！',
        feelingEn: 'Espresso + steamed milk + rich chocolate syrup.',
        fullSentence: 'Maya has a sweet tooth, so she picked a sweet mocha today.',
      },
    ],
  },
  {
    id: 'coffee-other',
    titleCn: '同句剧场 · 不喝咖啡时的常见饮品点单',
    titleEn: 'Sentence Theater · Non-Coffee Cafe Favorites',
    before: 'For an afternoon treat, Leo ordered a',
    after: 'from the menu.',
    options: [
      {
        wordId: 'matcha',
        conjugated: 'creamy matcha latte',
        feelingCn: '翠绿日式抹茶粉配绵密牛奶，清香微甜不含咖啡豆。',
        feelingEn: 'Earthy green tea whisked smoothly into steamed milk.',
        fullSentence: 'For an afternoon treat, Leo ordered a creamy matcha latte from the menu.',
      },
      {
        wordId: 'smoothie',
        conjugated: 'mango berry smoothie',
        feelingCn: '新鲜水果加酸奶冰块打成的浓稠果昔，超健康饱腹！',
        feelingEn: 'Thick blended fruit & yogurt drink — icy and fruity.',
        fullSentence: 'For an afternoon treat, Leo ordered a mango berry smoothie from the menu.',
      },
      {
        wordId: 'sparkling',
        conjugated: 'sparkling lemonade',
        feelingCn: '带着细密跳动气泡的碳酸气泡水或气泡柠檬饮！',
        feelingEn: 'Crisp bubbly fizzy drink bursting with tiny sparkling bubbles.',
        fullSentence: 'For an afternoon treat, Leo ordered a sparkling lemonade from the menu.',
      },
      {
        wordId: 'on-the-rocks',
        conjugated: 'iced tea on the rocks',
        feelingCn: '直接倒在满满大冰块（rocks）上面冰镇饮用！',
        feelingEn: 'Served chilled directly over big ice cubes ("rocks").',
        fullSentence: 'For an afternoon treat, Leo ordered an iced tea on the rocks from the menu.',
      },
      {
        wordId: "affogato",
        conjugated: "an affogato",
        feelingCn: "滚烫浓缩淋在香草冰淇淋球上的意式冷热碰撞。",
        feelingEn: "Hot espresso poured straight over a scoop of gelato.",
        fullSentence: "She treated herself to an affogato after dinner.",
      },
      {
        wordId: "frappe",
        conjugated: "a caramel frappe",
        feelingCn: "打碎成细腻冰沙、顶着奶油山的甜爽咖啡。",
        feelingEn: "Icy blended coffee topped with fluffy whipped cream.",
        fullSentence: "He grabbed a caramel frappe to cool down outside.",
      },
      {
        wordId: "boba",
        conjugated: "a boba tea",
        feelingCn: "杯底铺满 Q 弹黑糖珍珠、用粗吸管边喝边嚼！",
        feelingEn: "Milk tea filled with chewy dark tapioca pearls.",
        fullSentence: "She picked a boba tea with chewy pearls.",
      },
      {
        wordId: "iced-tea",
        conjugated: "an iced tea",
        feelingCn: "加满冰块配柠檬片，清爽透凉的冰茶。",
        feelingEn: "Chilled amber tea over ice with a wedge of lemon.",
        fullSentence: "He ordered an iced tea with fresh lemon.",
      },
      {
        wordId: "milkshake",
        conjugated: "a milkshake",
        feelingCn: "用冰淇淋打出的超浓厚复古甜奶昔。",
        feelingEn: "Thick, sweet ice-cream shake crowned with a cherry.",
        fullSentence: "They shared a milkshake at the sunny cafe.",
      },
    ],
  },
];

export const COFFEE_WORDS: WordItem[] = [
  {
    id: 'espresso',
    sceneId: 'coffee',
    word: 'espresso',
    phonetic: '/eˈspres.əʊ/',
    pos: 'n.',
    meaningCn: '意式浓缩咖啡',
    meaningEn: 'a small, very strong shot of pure coffee brewed under pressure',
    nuanceTipCn: '所有意式咖啡的“基底母液”！只有 30ml 左右一小杯，顶部带着一层金棕油脂（crema）。',
    nuanceTipEn: 'The 30ml pure concentrated shot at the heart of every espresso drink.',
    spectrumScore: 8,
    tags: ['纯咖基底'],
    dimensions: [
      { label: '咖啡浓度', value: 100 },
      { label: '牛奶比例', value: 0 },
      { label: '奶泡/冰凉', value: 0 },
    ],
    collocations: ['double espresso', 'espresso shot', 'espresso machine'],
    exampleEn: 'He drank a quick single espresso before catching the morning train.',
    exampleCn: '赶早班火车前，他快速喝了一小杯意式浓缩。',
    theaterGroupId: 'coffee-black',
  },
  {
    id: 'macchiato',
    sceneId: 'coffee',
    word: 'macchiato',
    phonetic: '/ˌmæk.iˈɑː.təʊ/',
    pos: 'n.',
    meaningCn: '玛奇朵（浓缩点缀奶泡）',
    meaningEn: 'an espresso shot topped with just a small spoonful of milk foam',
    nuanceTipCn: '意大利语原意是“印上斑点”！真·玛奇朵几乎全是浓缩，只在顶上点一勺小奶泡中和苦味。',
    nuanceTipEn: 'Italian for "spotted" — mostly bold espresso with just a tiny dot of foam.',
    spectrumScore: 18,
    tags: ['奶咖家族'],
    dimensions: [
      { label: '咖啡浓度', value: 88 },
      { label: '牛奶比例', value: 15 },
      { label: '奶泡厚度', value: 35 },
    ],
    collocations: ['espresso macchiato', 'caramel macchiato', 'order a macchiato'],
    exampleEn: 'A traditional macchiato is mostly espresso kissed with a dot of foam.',
    exampleCn: '传统玛奇朵几乎全是浓缩，只在表面点缀一勺奶泡。',
    theaterGroupId: 'coffee-milk',
  },
  {
    id: 'americano',
    sceneId: 'coffee',
    word: 'americano',
    phonetic: '/əˌmer.ɪˈkɑː.nəʊ/',
    pos: 'n.',
    meaningCn: '美式咖啡（浓缩+水）',
    meaningEn: 'espresso diluted with hot or cold water for a lighter black coffee',
    nuanceTipCn: '1 份浓缩 + 3 份清水，零牛奶零糖热量极低！冰美式就是 iced americano。',
    nuanceTipEn: 'Just espresso + water — light, clean, zero milk, hot or iced.',
    spectrumScore: 26,
    tags: ['纯咖基底'],
    dimensions: [
      { label: '咖啡浓度', value: 65 },
      { label: '牛奶比例', value: 0 },
      { label: '清爽解渴', value: 90 },
    ],
    collocations: ['iced americano', 'hot americano', 'black coffee'],
    exampleEn: 'An iced americano is light, crisp, and has zero added milk or sugar.',
    exampleCn: '冰美式清爽顺口，不加任何牛奶和糖。',
    theaterGroupId: 'coffee-black',
  },
  {
    id: 'cold-brew',
    sceneId: 'coffee',
    word: 'cold brew',
    phonetic: '/kəʊld bruː/',
    pos: 'n.',
    meaningCn: '冷萃咖啡（冷水慢泡）',
    meaningEn: 'coffee steeped slowly in cold water for 12+ hours for smooth taste',
    nuanceTipCn: '不是拿冰块冰镇热美式！而是咖啡粉在冷水里泡一夜慢萃出来，苦酸味大幅降低、带自然甜感！',
    nuanceTipEn: 'Steeped overnight in cold water (never heated!), yielding sweet smoothness.',
    spectrumScore: 34,
    tags: ['纯咖基底', '冰饮气泡'],
    dimensions: [
      { label: '咖啡浓度', value: 74 },
      { label: '冰凉顺滑', value: 98 },
      { label: '牛奶比例', value: 0 },
    ],
    collocations: ['nitro cold brew', 'smooth cold brew', 'steep overnight'],
    exampleEn: 'Cold brew tastes naturally sweeter and less sour than regular iced coffee.',
    exampleCn: '冷萃喝起来比普通冰美式更顺滑微甜，几乎不酸涩。',
    theaterGroupId: 'coffee-black',
  },
  {
    id: 'flat-white',
    sceneId: 'coffee',
    word: 'flat white',
    phonetic: '/flæt waɪt/',
    pos: 'n.',
    meaningCn: '澳白（小杯丝滑浓奶咖）',
    meaningEn: 'espresso with velvety steamed milk and a very thin layer of microfoam',
    nuanceTipCn: '拿铁和卡布奇诺的中间黄金比例：杯量较小、奶泡极平极薄（flat），既丝滑又能尝到浓郁咖啡香！',
    nuanceTipEn: 'Smaller than a latte with paper-thin microfoam — rich coffee meets silk milk.',
    spectrumScore: 44,
    tags: ['奶咖家族'],
    dimensions: [
      { label: '咖啡浓度', value: 72 },
      { label: '牛奶比例', value: 55 },
      { label: '奶泡厚度', value: 18 },
    ],
    collocations: ['silky flat white', 'double-shot flat white', 'microfoam'],
    exampleEn: 'Order a flat white when you want silky milk without too much foam.',
    exampleCn: '想要牛奶丝滑又不想奶泡太厚、咖啡味还浓的话，就点澳白！',
    theaterGroupId: 'coffee-milk',
  },
  {
    id: 'cappuccino',
    sceneId: 'coffee',
    word: 'cappuccino',
    phonetic: '/ˌkæp.ʊˈtʃiː.nəʊ/',
    pos: 'n.',
    meaningCn: '卡布奇诺（厚奶泡）',
    meaningEn: 'espresso topped with steamed milk and a thick cap of airy milk foam',
    nuanceTipCn: '最经典“1/3 浓缩 + 1/3 热奶 + 1/3 厚奶泡”！顶上一大层云朵般的绵密泡沫，常撒肉桂或可可粉。',
    nuanceTipEn: 'Famous 1:1:1 ratio — crowned with a tall, fluffy cloud of milk foam.',
    spectrumScore: 54,
    tags: ['奶咖家族'],
    dimensions: [
      { label: '奶泡厚度', value: 100 },
      { label: '牛奶比例', value: 50 },
      { label: '咖啡浓度', value: 62 },
    ],
    collocations: ['dry cappuccino', 'dust with cocoa', 'frothy foam'],
    exampleEn: 'A fluffy white foam mustache always comes with a good cappuccino.',
    exampleCn: '喝卡布奇诺时嘴唇上总会留下一圈绵密的白胡子奶泡。',
    theaterGroupId: 'coffee-milk',
  },
  {
    id: 'latte',
    sceneId: 'coffee',
    word: 'latte',
    phonetic: '/ˈlɑː.teɪ/',
    pos: 'n.',
    meaningCn: '拿铁（大杯多牛奶）',
    meaningEn: 'espresso mixed with lots of steamed milk and a light foam top',
    nuanceTipCn: '意大利语 latte 就是“牛奶”的意思！奶量最多（约 70% 都是温热牛奶），入口温润不苦，最适合新手。',
    nuanceTipEn: 'Italian for "milk" — mostly creamy steamed milk, gentle and beginner-friendly.',
    spectrumScore: 64,
    tags: ['奶咖家族'],
    dimensions: [
      { label: '牛奶比例', value: 92 },
      { label: '咖啡浓度', value: 40 },
      { label: '奶泡厚度', value: 30 },
    ],
    collocations: ['iced latte', 'oat milk latte', 'latte art'],
    exampleEn: 'The barista poured a cute little heart into my warm morning latte.',
    exampleCn: '咖啡师在我的热拿铁上面拉出了一颗可爱的小爱心。',
    theaterGroupId: 'coffee-milk',
  },
  {
    id: 'mocha',
    sceneId: 'coffee',
    word: 'mocha',
    phonetic: '/ˈmɒk.ə/',
    pos: 'n.',
    meaningCn: '摩卡（巧克力奶咖）',
    meaningEn: 'a sweet coffee drink mixing espresso, steamed milk, and chocolate',
    nuanceTipCn: '最讨喜的入门甜咖啡：浓缩 + 牛奶 + 浓香巧克力酱，顶部常常挤满奶油！',
    nuanceTipEn: 'Latte meets hot chocolate — sweet, chocolaty, and dessert-like.',
    spectrumScore: 72,
    tags: ['奶咖家族'],
    dimensions: [
      { label: '甜香可可', value: 98 },
      { label: '牛奶比例', value: 78 },
      { label: '咖啡浓度', value: 38 },
    ],
    collocations: ['iced mocha', 'dark chocolate mocha', 'whipped cream'],
    exampleEn: 'If you love hot cocoa, you will fall in love with a warm mocha.',
    exampleCn: '如果你喜欢热可可，那一定会爱上香甜的热摩卡。',
    theaterGroupId: 'coffee-milk',
  },
  {
    id: 'matcha',
    sceneId: 'coffee',
    word: 'matcha',
    phonetic: '/ˈmætʃ.ə/',
    pos: 'n.',
    meaningCn: '抹茶拿铁/抹茶饮',
    meaningEn: 'bright green Japanese powdered green tea whisked with milk or water',
    nuanceTipCn: '注意 matcha latte 里没有咖啡！是翠绿石磨抹茶粉用茶筅刷匀后倒进牛奶里，茶香清雅。',
    nuanceTipEn: 'Vibrant emerald green tea powder — a matcha latte has tea, not coffee!',
    spectrumScore: 80,
    tags: ['无咖/果昔'],
    dimensions: [
      { label: '牛奶比例', value: 75 },
      { label: '清新茶香', value: 98 },
      { label: '咖啡浓度', value: 0 },
    ],
    collocations: ['iced matcha latte', 'ceremonial matcha', 'whisk matcha'],
    exampleEn: 'An iced matcha latte with oat milk has a fresh, earthy green tea flavor.',
    exampleCn: '加燕麦奶的冰抹茶拿铁有着清新醇厚的绿茶香气。',
    theaterGroupId: 'coffee-other',
  },
  {
    id: 'smoothie',
    sceneId: 'coffee',
    word: 'smoothie',
    phonetic: '/ˈsmuː.ði/',
    pos: 'n.',
    meaningCn: '水果冰沙/奶昔果昔',
    meaningEn: 'a thick, cold, creamy drink made by blending fresh fruit and yogurt or milk',
    nuanceTipCn: '鲜果（草莓、芒果、香蕉）+ 酸奶/冰块一起搅打成浓稠顺滑（smooth）的饮品，健康又饱腹。',
    nuanceTipEn: 'Blended real fruit + yogurt/ice — thick, cold, and naturally sweet.',
    spectrumScore: 87,
    tags: ['无咖/果昔'],
    dimensions: [
      { label: '浓稠果感', value: 100 },
      { label: '冰凉顺滑', value: 92 },
      { label: '咖啡浓度', value: 0 },
    ],
    collocations: ['strawberry banana smoothie', 'green smoothie', 'berry smoothie'],
    exampleEn: 'We blended frozen mangoes and yogurt into a sunny smoothie.',
    exampleCn: '我们把冻芒果和酸奶打成了一杯阳光般的芒果果昔。',
    theaterGroupId: 'coffee-other',
  },
  {
    id: 'sparkling',
    sceneId: 'coffee',
    word: 'sparkling',
    phonetic: '/ˈspɑː.klɪŋ/',
    pos: 'adj.',
    meaningCn: '带气泡的（气泡水/汽水）',
    meaningEn: 'containing many tiny, lively fizzy bubbles of gas',
    nuanceTipCn: '国外餐厅点水必考：“Still or sparkling?”（要不带气的纯净水 still，还是带气泡的气泡水 sparkling？）。',
    nuanceTipEn: 'Menu essential: "Still or sparkling?" means flat water vs. fizzy bubbles!',
    spectrumScore: 93,
    tags: ['冰饮气泡'],
    dimensions: [
      { label: '气泡跳动', value: 100 },
      { label: '清爽解渴', value: 98 },
      { label: '牛奶比例', value: 0 },
    ],
    collocations: ['sparkling water', 'still or sparkling', 'sparkling apple cider'],
    exampleEn: 'I’d love a cold glass of sparkling water with a slice of lemon.',
    exampleCn: '我想要一杯加一片柠檬的冰镇气泡水。',
    theaterGroupId: 'coffee-other',
  },
  {
    id: 'on-the-rocks',
    sceneId: 'coffee',
    word: 'on the rocks',
    phonetic: '/ɒn ðə rɒks/',
    pos: 'phr.',
    meaningCn: '加冰块的（直倒大冰块上）',
    meaningEn: 'served cold poured directly over solid ice cubes',
    nuanceTipCn: '并不是加石头！把大块晶莹冰块形象地比作 rocks，意思是“别打成冰沙，直接加冰块喝”。',
    nuanceTipEn: 'Not actual stones! Means poured chilled right over solid ice cubes.',
    spectrumScore: 99,
    tags: ['冰饮气泡'],
    dimensions: [
      { label: '冰凉解暑', value: 100 },
      { label: '冰块存在', value: 100 },
      { label: '牛奶比例', value: 0 },
    ],
    collocations: ['served on the rocks', 'iced tea on the rocks', 'cold espresso on the rocks'],
    exampleEn: 'In hot summer weather, even cold brew tastes great on the rocks.',
    exampleCn: '大热天里，连冷萃咖啡直接加满大冰块喝都爽极了。',
    theaterGroupId: 'coffee-other',
  },
  {
    "id": "affogato",
    "word": "affogato",
    "phonetic": "/ˌæf.əˈɡɑː.toʊ/",
    "pos": "n.",
    "sceneId": "coffee",
    "meaningCn": "阿芙佳朵",
    "meaningEn": "a hot shot of espresso poured directly over a scoop of vanilla ice cream",
    "nuanceTipCn": "意大利词义为“淹没”：冷热碰撞、苦甜交融的甜品咖啡。",
    "nuanceTipEn": "Hot espresso \"drowns\" cold vanilla gelato for a sweet-bitter treat.",
    "exampleEn": "She ordered an affogato as both dessert and coffee.",
    "exampleCn": "她点了一杯阿芙佳朵，既当甜品又当咖啡。",
    "collocations": [
      "vanilla affogato",
      "pour over gelato",
      "hot espresso shot"
    ],
    "spectrumScore": 62,
    "dimensions": [
      {
        "label": "咖啡浓度",
        "value": 75
      },
      {
        "label": "甜度",
        "value": 72
      },
      {
        "label": "冰凉解暑",
        "value": 70
      }
    ],
    "tags": [
      "奶咖家族"
    ],
    "theaterGroupId": "coffee-other"
  },
  {
    "id": "frappe",
    "word": "frappe",
    "phonetic": "/fræˈpeɪ/",
    "pos": "n.",
    "sceneId": "coffee",
    "meaningCn": "星冰乐；冰沙咖啡",
    "meaningEn": "an iced, blended sweet coffee drink often topped with whipped cream",
    "nuanceTipCn": "咖啡+冰块+牛奶打成细腻冰沙，顶部通常挤一圈奶油淋焦糖。",
    "nuanceTipEn": "Icy blended sweet coffee crowned with whipped cream and drizzle.",
    "exampleEn": "On hot afternoons, a caramel frappe beats hot coffee.",
    "exampleCn": "炎热午后，一杯焦糖冰沙咖啡比热咖啡更解暑。",
    "collocations": [
      "caramel frappe",
      "blended frappe",
      "whipped cream"
    ],
    "spectrumScore": 78,
    "dimensions": [
      {
        "label": "冰凉解暑",
        "value": 95
      },
      {
        "label": "甜度",
        "value": 84
      },
      {
        "label": "牛奶比例",
        "value": 70
      }
    ],
    "tags": [
      "冰饮气泡"
    ],
    "theaterGroupId": "coffee-other"
  },
  {
    "id": "boba",
    "word": "boba",
    "phonetic": "/ˈboʊ.bə/",
    "pos": "n.",
    "sceneId": "coffee",
    "meaningCn": "珍珠奶茶；波霸",
    "meaningEn": "iced milk tea filled with chewy dark tapioca pearls and a wide straw",
    "nuanceTipCn": "杯底藏着Q弹黑糖珍珠，一定要配大号斜口吸管边喝边嚼。",
    "nuanceTipEn": "Creamy milk tea packed with chewy tapioca pearls at the bottom.",
    "exampleEn": "Stir the boba well so the sweet syrup mixes with the milk tea.",
    "exampleCn": "把珍珠奶茶摇匀，让底下的黑糖浆和奶茶融合。",
    "collocations": [
      "boba milk tea",
      "tapioca pearls",
      "wide straw"
    ],
    "spectrumScore": 82,
    "dimensions": [
      {
        "label": "甜度",
        "value": 82
      },
      {
        "label": "弹性嚼劲",
        "value": 95
      },
      {
        "label": "冰凉解暑",
        "value": 80
      }
    ],
    "tags": [
      "无咖/果昔"
    ],
    "theaterGroupId": "coffee-other"
  },
  {
    "id": "iced-tea",
    "word": "iced tea",
    "phonetic": "/ˌaɪst ˈtiː/",
    "pos": "n.",
    "sceneId": "coffee",
    "meaningCn": "冰茶；冰柠檬茶",
    "meaningEn": "chilled brewed tea served over ice, often with lemon or mint",
    "nuanceTipCn": "夏日最解渴的无奶饮品，酸甜柠檬片和冰块让人瞬间清爽。",
    "nuanceTipEn": "Crisp chilled tea over ice, brightened with lemon and mint.",
    "exampleEn": "Fresh iced tea with lemon tastes so refreshing after a walk.",
    "exampleCn": "散步回来喝一杯冰柠檬茶太清爽解渴了。",
    "collocations": [
      "lemon iced tea",
      "peach iced tea",
      "unsweetened iced tea"
    ],
    "spectrumScore": 70,
    "dimensions": [
      {
        "label": "清爽度",
        "value": 96
      },
      {
        "label": "冰凉解暑",
        "value": 92
      },
      {
        "label": "咖啡浓度",
        "value": 15
      }
    ],
    "tags": [
      "冰饮气泡"
    ],
    "theaterGroupId": "coffee-other"
  },
  {
    "id": "milkshake",
    "word": "milkshake",
    "phonetic": "/ˈmɪlk.ʃeɪk/",
    "pos": "n.",
    "sceneId": "coffee",
    "meaningCn": "奶昔",
    "meaningEn": "a thick, sweet cold drink made by blending milk and ice cream",
    "nuanceTipCn": "比 smoothie 更奶更浓厚，常见复古高杯配奶油与樱桃。",
    "nuanceTipEn": "Extra-thick blended ice-cream drink topped with a cherry.",
    "exampleEn": "They shared a strawberry milkshake with two striped straws.",
    "exampleCn": "他们插了两根条纹吸管分喝一杯草莓奶昔。",
    "collocations": [
      "strawberry milkshake",
      "chocolate milkshake",
      "thick shake"
    ],
    "spectrumScore": 86,
    "dimensions": [
      {
        "label": "浓稠度",
        "value": 92
      },
      {
        "label": "甜度",
        "value": 90
      },
      {
        "label": "牛奶比例",
        "value": 95
      }
    ],
    "tags": [
      "无咖/果昔"
    ],
    "theaterGroupId": "coffee-other"
  },
  {
    "id": "decaf",
    "word": "decaf",
    "phonetic": "/ˈdiː.kæf/",
    "pos": "n./adj.",
    "sceneId": "coffee",
    "meaningCn": "低因/无因咖啡",
    "meaningEn": "coffee that has had almost all of its caffeine removed",
    "nuanceTipCn": "怕晚上睡不着就点 decaf，保留咖啡香气但几乎不含咖啡因。",
    "nuanceTipEn": "All the roasted coffee flavor with virtually zero caffeine.",
    "exampleEn": "I switched to decaf after 4 p.m. so I can sleep soundly.",
    "exampleCn": "我下午四点后就改喝低因咖啡，晚上睡得踏实。",
    "collocations": [
      "decaf latte",
      "order decaf",
      "caffeine-free"
    ],
    "spectrumScore": 28,
    "dimensions": [
      {
        "label": "咖啡浓度",
        "value": 10
      },
      {
        "label": "放松程度",
        "value": 92
      },
      {
        "label": "柔和度",
        "value": 85
      }
    ],
    "tags": [
      "纯咖基底"
    ],
    "theaterGroupId": "coffee-black"
  },
];
