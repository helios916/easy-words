import { MinimalPairGroup, WordItem } from '../types/vocab';

export const TEXTURES_THEATERS: MinimalPairGroup[] = [
  {
    id: 'tex-crisp',
    titleCn: '同句剧场 · 脆、软、湿塌与起酥的差别',
    titleEn: 'Sentence Theater · Crisp, Chewy, Flaky & Soggy',
    before: 'When you bite into the pastry, it feels',
    after: 'in your mouth.',
    options: [
      {
        wordId: 'crispy',
        conjugated: 'light and crispy',
        feelingCn: '外皮薄薄一层酥脆，一咬就碎（炸鸡皮、薯片）。',
        feelingEn: 'Thin, delicate, golden crispness on the surface.',
        fullSentence: 'When you bite into the chicken, the skin feels light and crispy.',
      },
      {
        wordId: 'crunchy',
        conjugated: 'hard and crunchy',
        feelingCn: '从里到外都很硬实脆爽，咀嚼咔嚓响（生胡萝卜、坚果）。',
        feelingEn: 'Solid, loud crunch all the way through like nuts or carrots.',
        fullSentence: 'When you bite into the apple, it feels hard and crunchy in your mouth.',
      },
      {
        wordId: 'flaky',
        conjugated: 'buttery and flaky',
        feelingCn: '一层一层薄酥起层，一咬直掉金黄碎渣（牛角包）。',
        feelingEn: 'Thin buttery pastry layers that flake apart gently.',
        fullSentence: 'When you bite into the croissant, it feels buttery and flaky in your mouth.',
      },
      {
        wordId: 'chewy',
        conjugated: 'soft and chewy',
        feelingCn: '很有弹性和嚼劲，需要多嚼几口（珍珠、软糖、贝果）。',
        feelingEn: 'Pleasantly bouncy and elastic — fun to keep chewing.',
        fullSentence: 'When you bite into the mochi, it feels soft and chewy in your mouth.',
      },
      {
        wordId: 'soggy',
        conjugated: 'wet and soggy',
        feelingCn: '泡在汤里或受潮太久，变得软趴趴湿哒哒不好吃了！',
        feelingEn: 'Over-soaked and limp — lost all its crunch!',
        fullSentence: 'When cereal sits in milk too long, it turns wet and soggy.',
      },
      {
        wordId: "stale",
        conjugated: "stale bread",
        feelingCn: "放久变干硬、失去新鲜松软的面包。",
        feelingEn: "Dry, rock-hard bread that sat out too long.",
        fullSentence: "Skip the stale bread and grab a fresh roll.",
      },
      {
        wordId: "crumbly",
        conjugated: "crumbly shortbread",
        feelingCn: "松散干爽，一掰就掉满细碎饼干渣。",
        feelingEn: "Breaks easily into small, buttery dry crumbs.",
        fullSentence: "I love the buttery snap of crumbly shortbread.",
      },
    ],
  },
  {
    id: 'tex-rich',
    titleCn: '同句剧场 · 多汁、绵密、拉丝还是油腻？',
    titleEn: 'Sentence Theater · Tender, Juicy, Creamy & Gooey',
    before: 'Everyone loved the dish because it was',
    after: 'from the first bite.',
    options: [
      {
        wordId: 'tender',
        conjugated: 'super tender',
        feelingCn: '肉质鲜嫩到轻轻一咬就散开，毫不塞牙！',
        feelingEn: 'So soft and well-cooked it breaks apart easily.',
        fullSentence: 'Everyone loved the steak because it was super tender from the first bite.',
      },
      {
        wordId: 'juicy',
        conjugated: 'bursting and juicy',
        feelingCn: '咬下去汁水饱满四溢（牛排、蜜桃、灌汤包）！',
        feelingEn: 'Packed with delicious natural juice on every bite.',
        fullSentence: 'Everyone loved the peach because it was bursting and juicy from the first bite.',
      },
      {
        wordId: 'creamy',
        conjugated: 'rich and creamy',
        feelingCn: '像冰淇淋或浓汤一样丝滑绵密、入口融化。',
        feelingEn: 'Velvety, thick, and silky smooth on the tongue.',
        fullSentence: 'Everyone loved the ice cream because it was rich and creamy from the first bite.',
      },
      {
        wordId: 'gooey',
        conjugated: 'warm and gooey',
        feelingCn: '热芝士或熔岩巧克力一样黏黏糯糯还能拉丝！',
        feelingEn: 'Warm, melty, and delightfully stretchy like hot cheese.',
        fullSentence: 'Everyone loved the pizza because the cheese was warm and gooey.',
      },
      {
        wordId: 'greasy',
        conjugated: 'way too greasy',
        feelingCn: '贬义预警！油放太多了，摸起来嘴上全是油。',
        feelingEn: 'Too oily and heavy — leaves shine on your fingers.',
        fullSentence: 'Nobody finished the fries because they felt way too greasy.',
      },
      {
        wordId: "mushy",
        conjugated: "mushy peas",
        feelingCn: "一按就塌、软烂到失去原本形状的糊状感。",
        feelingEn: "Overly soft and pulpy, losing all firmness.",
        fullSentence: "Boil it less so you don’t end up with mushy peas.",
      },
    ],
  },
  {
    id: 'tex-taste',
    titleCn: '同句剧场 · 味道是清淡、咸香、酸爽还是辣？',
    titleEn: 'Sentence Theater · Bland, Savory, Tangy & Spicy',
    before: 'The homemade soup tasted',
    after: 'to everyone at the table.',
    options: [
      {
        wordId: 'bland',
        conjugated: 'a bit bland',
        feelingCn: '没放够盐和香料，淡而无味平平无奇。',
        feelingEn: 'Lacking seasoning — mild, flat, and unexciting.',
        fullSentence: 'The plain porridge tasted a bit bland to everyone at the table.',
      },
      {
        wordId: 'savory',
        conjugated: 'deeply savory',
        feelingCn: '不是甜的，而是充满了肉香、鲜味和咸香的满足感！',
        feelingEn: 'Richly salty, umami, and mouthwatering (not sweet).',
        fullSentence: 'The mushroom broth tasted deeply savory to everyone at the table.',
      },
      {
        wordId: 'tangy',
        conjugated: 'bright and tangy',
        feelingCn: '带着柠檬、酸奶或百香果那种醒神又爽口的酸香！',
        feelingEn: 'Bright, sharp, citrusy zing that wakes up your tongue.',
        fullSentence: 'The lemon tart tasted bright and tangy to everyone at the table.',
      },
      {
        wordId: 'spicy',
        conjugated: 'fiery and spicy',
        feelingCn: '辣椒和香料感扑面而来，嘴巴热辣辣冒汗！',
        feelingEn: 'Hot and peppery with a warming chili kick.',
        fullSentence: 'The chili noodles tasted fiery and spicy to everyone at the table.',
      },
      {
        wordId: "fizzy",
        conjugated: "fizzy soda",
        feelingCn: "无数小气泡不断往上冒，入口嘶嘶跳动！",
        feelingEn: "Lively bubbles popping and tingling on your tongue.",
        fullSentence: "Nothing beats an ice-cold fizzy soda in summer.",
      },
      {
        wordId: "bitter",
        conjugated: "bitter dark chocolate",
        feelingCn: "不带甜味、像黑巧或浓咖那样清醒锐利的苦味。",
        feelingEn: "Sharp, unsweetened bite of 90% dark cacao.",
        fullSentence: "Some people enjoy the sharp bite of bitter dark chocolate.",
      },
      {
        wordId: "sour",
        conjugated: "sour lemon",
        feelingCn: "酸到让人瞬间眯眼皱脸的强烈柠檬酸味！",
        feelingEn: "Sharp, puckering acidity straight from a lemon.",
        fullSentence: "The kid made a funny face after tasting sour lemon.",
      },
    ],
  },
];

export const TEXTURES_WORDS: WordItem[] = [
  {
    id: 'bland',
    sceneId: 'textures',
    word: 'bland',
    phonetic: '/blænd/',
    pos: 'adj.',
    meaningCn: '清淡无味的；平淡的',
    meaningEn: 'having very little flavor, salt, or spice',
    nuanceTipCn: '带一点“太淡了缺少调料”的吐槽意味（白水煮鸡胸肉），清淡健康可以说 light。',
    nuanceTipEn: 'Mild to a fault — needs a pinch of salt, herbs, or sauce.',
    spectrumScore: 8,
    tags: ['味道风味'],
    dimensions: [
      { label: '风味刺激', value: 5 },
      { label: '酥脆硬度', value: 15 },
      { label: '湿润顺滑', value: 55 },
    ],
    collocations: ['taste bland', 'bland food', 'a bit bland'],
    exampleEn: 'Add a pinch of salt and pepper if the soup tastes bland.',
    exampleCn: '如果汤喝起来太淡没味，就加一小撮盐和黑胡椒。',
    theaterGroupId: 'tex-taste',
  },
  {
    id: 'soggy',
    sceneId: 'textures',
    word: 'soggy',
    phonetic: '/ˈsɒɡ.i/',
    pos: 'adj.',
    meaningCn: '泡软的；湿哒哒的',
    meaningEn: 'unpleasantly wet, soft, and limp from absorbing too much liquid',
    nuanceTipCn: '原本该脆的东西（麦片、薯条、面包）吸水过多塌掉变软，是最常见负面口感词！',
    nuanceTipEn: 'Once crisp, now ruined by soaking up too much milk, oil, or rain.',
    spectrumScore: 15,
    tags: ['软嫩顺滑'],
    dimensions: [
      { label: '湿润顺滑', value: 95 },
      { label: '酥脆硬度', value: 0 },
      { label: '负面油湿', value: 88 },
    ],
    collocations: ['soggy cereal', 'soggy fries', 'get soggy'],
    exampleEn: 'Eat your cereal quickly before the flakes turn soggy in the milk.',
    exampleCn: '快把麦片吃掉，不然泡在牛奶里要变软塌啦。',
    theaterGroupId: 'tex-crisp',
  },
  {
    id: 'creamy',
    sceneId: 'textures',
    word: 'creamy',
    phonetic: '/ˈkriː.mi/',
    pos: 'adj.',
    meaningCn: '绵密顺滑的；奶香浓郁的',
    meaningEn: 'smooth, thick, and soft like fresh cream',
    nuanceTipCn: '用来夸奶油浓汤、牛油果、土豆泥、冰淇淋入口零颗粒感、像丝绸一样化开！',
    nuanceTipEn: 'Silky, rich, and velvety smooth without any lumps.',
    spectrumScore: 22,
    tags: ['软嫩顺滑'],
    dimensions: [
      { label: '湿润顺滑', value: 98 },
      { label: '酥脆硬度', value: 0 },
      { label: '愉悦满足', value: 96 },
    ],
    collocations: ['creamy soup', 'creamy avocado', 'rich and creamy'],
    exampleEn: 'The pumpkin soup was delightfully warm, velvety, and creamy.',
    exampleCn: '这碗南瓜汤温暖醇厚，喝起来绵密又顺滑。',
    theaterGroupId: 'tex-rich',
  },
  {
    id: 'gooey',
    sceneId: 'textures',
    word: 'gooey',
    phonetic: '/ˈɡuː.i/',
    pos: 'adj.',
    meaningCn: '黏糯拉丝的（热芝士/软心）',
    meaningEn: 'soft, sticky, and delightfully melty like warm cheese or brownie',
    nuanceTipCn: '几乎是正面夸奖！形容刚出炉披萨能拉长丝的芝士、流心布朗尼或烤棉花糖。',
    nuanceTipEn: 'Warm, sticky, stretchy melt — the best part of hot pizza or s’mores.',
    spectrumScore: 29,
    tags: ['软嫩顺滑'],
    dimensions: [
      { label: '拉丝黏糯', value: 100 },
      { label: '湿润顺滑', value: 85 },
      { label: '愉悦满足', value: 95 },
    ],
    collocations: ['gooey cheese', 'gooey chocolate center', 'warm and gooey'],
    exampleEn: 'Pulling apart the hot pizza revealed long strands of gooey cheese.',
    exampleCn: '掰开热披萨，拉出了长长的黏糯芝士丝。',
    theaterGroupId: 'tex-rich',
  },
  {
    id: 'tender',
    sceneId: 'textures',
    word: 'tender',
    phonetic: '/ˈten.dər/',
    pos: 'adj.',
    meaningCn: '鲜嫩的；一咬就烂的',
    meaningEn: 'soft and easy to chew or cut, especially of cooked meat',
    nuanceTipCn: '形容肉、鸡胸肉、牛排或芦笋最理想的“软嫩好咬不塞牙”状态（和 tough 老韧相反）。',
    nuanceTipEn: 'Opposite of tough — meat or greens cooked so softly they melt easily.',
    spectrumScore: 36,
    tags: ['软嫩顺滑'],
    dimensions: [
      { label: '软嫩好咬', value: 100 },
      { label: '湿润顺滑', value: 80 },
      { label: '酥脆硬度', value: 10 },
    ],
    collocations: ['tender steak', 'fork-tender', 'juicy and tender'],
    exampleEn: 'Slow-cooked for three hours, the lamb became wonderfully tender.',
    exampleCn: '慢炖三小时后，羊肉变得无比鲜嫩。',
    theaterGroupId: 'tex-rich',
  },
  {
    id: 'juicy',
    sceneId: 'textures',
    word: 'juicy',
    phonetic: '/ˈdʒuː.si/',
    pos: 'adj.',
    meaningCn: '多汁的；汁水丰盈的',
    meaningEn: 'containing plenty of delicious liquid when bitten into',
    nuanceTipCn: '一口咬下去嘴巴里瞬间溢满汁水！橘子、水蜜桃、汉堡肉饼或小笼包都超适用。',
    nuanceTipEn: 'Full of flavorful juice that bursts out on the first bite.',
    spectrumScore: 43,
    tags: ['软嫩顺滑'],
    dimensions: [
      { label: '汁水饱满', value: 100 },
      { label: '湿润顺滑', value: 94 },
      { label: '愉悦满足', value: 96 },
    ],
    collocations: ['juicy peach', 'juicy burger', 'sweet and juicy'],
    exampleEn: 'Nothing beats biting into a cold, juicy watermelon in July.',
    exampleCn: '七月里没有什么比咬一口冰镇多汁的西瓜更爽了。',
    theaterGroupId: 'tex-rich',
  },
  {
    id: 'greasy',
    sceneId: 'textures',
    word: 'greasy',
    phonetic: '/ˈɡriː.si/',
    pos: 'adj.',
    meaningCn: '油腻的；油乎乎的',
    meaningEn: 'covered with or containing too much oil or fat',
    nuanceTipCn: '贬义预警词！手指摸上去亮晶晶全是油、吃两口就腻得慌，就说太 greasy 了。',
    nuanceTipEn: 'Too much oil — leaves shiny grease on your plate and fingers.',
    spectrumScore: 50,
    tags: ['味道风味'],
    dimensions: [
      { label: '油腻感', value: 100 },
      { label: '湿润顺滑', value: 78 },
      { label: '愉悦满足', value: 20 },
    ],
    collocations: ['greasy fingers', 'greasy pizza', 'too greasy'],
    exampleEn: 'Wipe your greasy fingers with a napkin after eating fried chicken.',
    exampleCn: '吃完炸鸡记得用纸巾擦擦油乎乎的手指。',
    theaterGroupId: 'tex-rich',
  },
  {
    id: 'chewy',
    sceneId: 'textures',
    word: 'chewy',
    phonetic: '/ˈtʃuː.i/',
    pos: 'adj.',
    meaningCn: '有嚼劲的；Q弹软糯的',
    meaningEn: 'needing to be chewed several times because it is springy or dense',
    nuanceTipCn: '像奶茶珍珠、年糕、麻薯、软曲奇饼干那种 Q 弹耐嚼的满足感（太老嚼不动叫 tough）。',
    nuanceTipEn: 'Springy and satisfying to chew — like boba pearls, mochi, or bagels.',
    spectrumScore: 58,
    tags: ['酥脆嚼劲'],
    dimensions: [
      { label: '弹性嚼劲', value: 100 },
      { label: '酥脆硬度', value: 35 },
      { label: '软嫩好咬', value: 65 },
    ],
    collocations: ['chewy boba pearls', 'soft and chewy', 'chewy cookies'],
    exampleEn: 'These homemade chocolate chip cookies are crisp outside and chewy inside.',
    exampleCn: '这些自制巧克力曲奇外皮酥脆，里面却软糯有嚼劲。',
    theaterGroupId: 'tex-crisp',
  },
  {
    id: 'flaky',
    sceneId: 'textures',
    word: 'flaky',
    phonetic: '/ˈfleɪ.ki/',
    pos: 'adj.',
    meaningCn: '起酥掉渣的；多层薄脆的',
    meaningEn: 'breaking easily into thin, light, crisp layers',
    nuanceTipCn: '牛角包、蛋挞皮、葱油饼的绝佳形容词！咬下去能看见一层层薄酥皮啪嗒掉渣。',
    nuanceTipEn: 'Thin, buttery pastry layers that shatter into delicate golden flakes.',
    spectrumScore: 66,
    tags: ['酥脆嚼劲'],
    dimensions: [
      { label: '起酥掉渣', value: 100 },
      { label: '酥脆硬度', value: 72 },
      { label: '轻盈层感', value: 98 },
    ],
    collocations: ['flaky croissant', 'flaky crust', 'buttery and flaky'],
    exampleEn: 'A fresh French croissant should be airy, buttery, and wonderfully flaky.',
    exampleCn: '新鲜法式可颂就该充满空气感、黄油香浓且层层掉渣。',
    theaterGroupId: 'tex-crisp',
  },
  {
    id: 'crispy',
    sceneId: 'textures',
    word: 'crispy',
    phonetic: '/ˈkrɪs.pi/',
    pos: 'adj.',
    meaningCn: '薄脆酥脆的（外皮）',
    meaningEn: 'pleasantly thin, dry, and easily broken on the surface',
    nuanceTipCn: '最常和 crunchy 对比：crispy 偏“薄而脆的外壳、轻咬就碎”，如薯片、烤鸭皮、炸鸡脆壳！',
    nuanceTipEn: 'Thin, airy surface crackle (fries, fried chicken skin, potato chips).',
    spectrumScore: 74,
    tags: ['酥脆嚼劲'],
    dimensions: [
      { label: '酥脆硬度', value: 84 },
      { label: '轻薄脆壳', value: 98 },
      { label: '声响度', value: 82 },
    ],
    collocations: ['crispy fried chicken', 'crispy bacon', 'golden and crispy'],
    exampleEn: 'The oven-baked fries came out golden, light, and super crispy.',
    exampleCn: '烤箱烤出来的薯条金黄轻盈，外皮超级酥脆。',
    theaterGroupId: 'tex-crisp',
  },
  {
    id: 'crunchy',
    sceneId: 'textures',
    word: 'crunchy',
    phonetic: '/ˈkrʌn.tʃi/',
    pos: 'adj.',
    meaningCn: '硬脆响亮的（从里到外）',
    meaningEn: 'firm and making a loud crushing noise when you bite it',
    nuanceTipCn: '比 crispy 更厚实坚硬、咬下去“咔嚓咔嚓”巨响！生胡萝卜、花生米、苹果、格兰诺拉麦片都用 crunchy。',
    nuanceTipEn: 'Thicker, firmer crunch through the whole bite — carrots, nuts, apples.',
    spectrumScore: 82,
    tags: ['酥脆嚼劲'],
    dimensions: [
      { label: '酥脆硬度', value: 100 },
      { label: '声响度', value: 100 },
      { label: '厚度坚实', value: 92 },
    ],
    collocations: ['crunchy peanut butter', 'crunchy carrots', 'crunchy granola'],
    exampleEn: 'I prefer crunchy peanut butter with real roasted nut bits inside.',
    exampleCn: '我更喜欢里面带真坚果颗粒的硬脆颗粒花生酱。',
    theaterGroupId: 'tex-crisp',
  },
  {
    id: 'savory',
    sceneId: 'textures',
    word: 'savory',
    phonetic: '/ˈseɪ.vər.i/',
    pos: 'adj.',
    meaningCn: '咸香鲜美的（非甜口）',
    meaningEn: 'having a rich salty, meaty, or umami taste rather than sweet',
    nuanceTipCn: '英语点餐超级好用！“想吃咸口的还是甜口的？”就是 “savory or sweet?”，涵盖鲜香肉汁味。',
    nuanceTipEn: 'The savory vs. sweet pair: salty, umami, herby richness (not dessert).',
    spectrumScore: 88,
    tags: ['味道风味'],
    dimensions: [
      { label: '鲜香厚度', value: 98 },
      { label: '风味刺激', value: 72 },
      { label: '甜度', value: 5 },
    ],
    collocations: ['savory pie', 'sweet or savory', 'savory broth'],
    exampleEn: 'Do you feel like a sweet muffin or a savory cheese scone?',
    exampleCn: '你想吃甜玛芬蛋糕，还是咸香口的芝士司康？',
    theaterGroupId: 'tex-taste',
  },
  {
    id: 'tangy',
    sceneId: 'textures',
    word: 'tangy',
    phonetic: '/ˈtæŋ.i/',
    pos: 'adj.',
    meaningCn: '酸爽醒神的（果酸/微酸）',
    meaningEn: 'having a sharp, bright, pleasantly sour flavor like lemon or yogurt',
    nuanceTipCn: '比单纯酸 sour 更活泼好听！形容柠檬、橙子、希腊酸奶、BBQ 酱里那种让人胃口大开的酸爽。',
    nuanceTipEn: 'Brighter and tastier than plain "sour" — lively citrus or yogurt zing.',
    spectrumScore: 93,
    tags: ['味道风味'],
    dimensions: [
      { label: '酸爽明亮', value: 98 },
      { label: '风味刺激', value: 84 },
      { label: '开胃清爽', value: 95 },
    ],
    collocations: ['tangy lemon', 'tangy yogurt', 'sweet and tangy'],
    exampleEn: 'Fresh passionfruit gives the cheesecake a bright, tangy kick.',
    exampleCn: '新鲜百香果给芝士蛋糕带来了一抹明快的酸爽果香。',
    theaterGroupId: 'tex-taste',
  },
  {
    id: 'spicy',
    sceneId: 'textures',
    word: 'spicy',
    phonetic: '/ˈspaɪ.si/',
    pos: 'adj.',
    meaningCn: '辛辣的；香辣刺激的',
    meaningEn: 'flavored strongly with hot chili peppers or aromatic spices',
    nuanceTipCn: '国外餐厅标小辣椒图标时最常用的词！可以按程度说 mild（微辣）、medium（中辣）、extra spicy（特辣）。',
    nuanceTipEn: 'Packed with chili heat or warm spices — ask for mild or extra spicy!',
    spectrumScore: 99,
    tags: ['味道风味'],
    dimensions: [
      { label: '风味刺激', value: 100 },
      { label: '热辣度', value: 100 },
      { label: '愉悦满足', value: 85 },
    ],
    collocations: ['too spicy', 'mild or spicy', 'spicy noodles'],
    exampleEn: 'Careful — that red curry looks mild, but it is surprisingly spicy!',
    exampleCn: '小心——那份红咖喱看着挺温和，其实出乎意料地辣！',
    theaterGroupId: 'tex-taste',
  },
  {
    "id": "stale",
    "word": "stale",
    "phonetic": "/steɪl/",
    "pos": "adj.",
    "sceneId": "textures",
    "meaningCn": "不新鲜的；干硬的",
    "meaningEn": "no longer fresh; hard, dry, or flat from sitting out too long",
    "nuanceTipCn": "面包放久变硬咬不动、薯片受潮不脆了，都可以用 stale。",
    "nuanceTipEn": "Old bread or snacks that turned rock-hard or lost freshness.",
    "exampleEn": "This baguette has gone stale—we can use it for toast crumbs.",
    "exampleCn": "这根法棍放硬不新鲜了，正好打成面包糠。",
    "collocations": [
      "stale bread",
      "go stale",
      "stale chips"
    ],
    "spectrumScore": 38,
    "dimensions": [
      {
        "label": "酥脆硬度",
        "value": 88
      },
      {
        "label": "湿润顺滑",
        "value": 10
      },
      {
        "label": "愉悦满足",
        "value": 15
      }
    ],
    "tags": [
      "酥脆嚼劲"
    ],
    "theaterGroupId": "tex-crisp"
  },
  {
    "id": "mushy",
    "word": "mushy",
    "phonetic": "/ˈmʊʃ.i/",
    "pos": "adj.",
    "sceneId": "textures",
    "meaningCn": "软烂糊状的",
    "meaningEn": "overly soft and pulpy, having lost its firm shape",
    "nuanceTipCn": "常含贬义：比如菜煮过头烂成糊、香蕉熟过头软塌塌。",
    "nuanceTipEn": "Too soft and pulpy—often from overcooking veggies or rice.",
    "exampleEn": "If you boil peas too long, they turn soft and mushy.",
    "exampleCn": "豌豆煮太久就会变得软烂发糊。",
    "collocations": [
      "mushy peas",
      "mushy banana",
      "turn mushy"
    ],
    "spectrumScore": 18,
    "dimensions": [
      {
        "label": "湿润顺滑",
        "value": 88
      },
      {
        "label": "软糯质感",
        "value": 95
      },
      {
        "label": "酥脆硬度",
        "value": 5
      }
    ],
    "tags": [
      "软嫩顺滑"
    ],
    "theaterGroupId": "tex-rich"
  },
  {
    "id": "crumbly",
    "word": "crumbly",
    "phonetic": "/ˈkrʌm.bli/",
    "pos": "adj.",
    "sceneId": "textures",
    "meaningCn": "易掉渣碎的",
    "meaningEn": "breaking easily into lots of tiny dry crumbs when touched or bitten",
    "nuanceTipCn": "和 flaky（一层层起酥）不同，crumbly 是干燥松散、一捏碎成渣。",
    "nuanceTipEn": "Breaks into tiny dry crumbs rather than airy flaky layers.",
    "exampleEn": "The shortbread cookie is rich, buttery, and wonderfully crumbly.",
    "exampleCn": "这块黄油曲奇香浓酥松，轻轻一咬直掉渣。",
    "collocations": [
      "crumbly cookie",
      "crumbly cheese",
      "fall into crumbs"
    ],
    "spectrumScore": 72,
    "dimensions": [
      {
        "label": "酥脆度",
        "value": 75
      },
      {
        "label": "颗粒感",
        "value": 88
      },
      {
        "label": "软糯质感",
        "value": 25
      }
    ],
    "tags": [
      "酥脆嚼劲"
    ],
    "theaterGroupId": "tex-crisp"
  },
  {
    "id": "fizzy",
    "word": "fizzy",
    "phonetic": "/ˈfɪz.i/",
    "pos": "adj.",
    "sceneId": "textures",
    "meaningCn": "冒气泡的；嘶嘶作响的",
    "meaningEn": "full of lively tiny gas bubbles that pop and tingle on the tongue",
    "nuanceTipCn": "描述汽水、气泡水或香槟入口那一阵跳跃的微小气泡感。",
    "nuanceTipEn": "Packed with lively popping bubbles that tingle on your tongue.",
    "exampleEn": "I love an ice-cold fizzy soda on a sunny afternoon.",
    "exampleCn": "大太阳午后来一杯冒着小气泡的冰汽水太爽了。",
    "collocations": [
      "fizzy drink",
      "fizzy bubbles",
      "sparkling and fizzy"
    ],
    "spectrumScore": 80,
    "dimensions": [
      {
        "label": "气泡跳动",
        "value": 98
      },
      {
        "label": "清爽度",
        "value": 92
      },
      {
        "label": "爆发瞬间",
        "value": 75
      }
    ],
    "tags": [
      "味道风味"
    ],
    "theaterGroupId": "tex-taste"
  },
  {
    "id": "bitter",
    "word": "bitter",
    "phonetic": "/ˈbɪt.ər/",
    "pos": "adj.",
    "sceneId": "textures",
    "meaningCn": "苦涩的",
    "meaningEn": "having a sharp, unsweet taste like dark cocoa or strong espresso",
    "nuanceTipCn": "不加糖的黑巧、浓浓缩或苦瓜那种醒神微涩的味觉。",
    "nuanceTipEn": "Sharp, intense, unsweet flavor like 90% dark chocolate.",
    "exampleEn": "This ninety-percent dark chocolate is pleasantly bitter.",
    "exampleCn": "这块 90% 黑巧克力带着令人回甘的微苦。",
    "collocations": [
      "bitter coffee",
      "dark and bitter",
      "bitter taste"
    ],
    "spectrumScore": 66,
    "dimensions": [
      {
        "label": "风味刺激",
        "value": 88
      },
      {
        "label": "甜度",
        "value": 10
      },
      {
        "label": "鲜香厚度",
        "value": 70
      }
    ],
    "tags": [
      "味道风味"
    ],
    "theaterGroupId": "tex-taste"
  },
  {
    "id": "sour",
    "word": "sour",
    "phonetic": "/saʊər/",
    "pos": "adj.",
    "sceneId": "textures",
    "meaningCn": "酸得皱眉的",
    "meaningEn": "having a sharp, biting acidic taste like straight lemon juice",
    "nuanceTipCn": "比 tangy（酸爽开胃）更猛烈，直接咬柠檬那种酸到眯眼的感觉！",
    "nuanceTipEn": "Sharp biting acidity strong enough to make you pucker up.",
    "exampleEn": "One lick of the raw lemon made the baby pull a sour face.",
    "exampleCn": "宝宝舔了一口生柠檬，瞬间酸得眯眼皱鼻子。",
    "collocations": [
      "sour lemon",
      "sour candy",
      "turn sour"
    ],
    "spectrumScore": 78,
    "dimensions": [
      {
        "label": "酸爽明亮",
        "value": 98
      },
      {
        "label": "风味刺激",
        "value": 92
      },
      {
        "label": "甜度",
        "value": 12
      }
    ],
    "tags": [
      "味道风味"
    ],
    "theaterGroupId": "tex-taste"
  },
];
