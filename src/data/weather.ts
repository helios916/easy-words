import { MinimalPairGroup, WordItem } from '../types/vocab';

export const WEATHER_THEATERS: MinimalPairGroup[] = [
  {
    id: 'weather-rain',
    titleCn: '同句剧场 · 雨势风力的强弱变化',
    before: 'Outside the window, it began to',
    after: 'suddenly.',
    options: [
      {
        wordId: 'drizzle',
        conjugated: 'drizzle',
        feelingCn: '天空飘起细细密密的毛毛雨，几乎听不见雨声。',
        fullSentence: 'Outside the window, it began to drizzle.',
      },
      {
        wordId: 'downpour',
        conjugated: 'pour in a downpour',
        feelingCn: '豆大的雨点倾盆而下，瞬间变成暴雨！',
        fullSentence: 'Outside the window, rain fell in a sudden downpour.',
      },
      {
        wordId: 'hail',
        conjugated: 'hail',
        feelingCn: '天上掉下一颗颗白色小冰粒，噼里啪啦砸在地上！',
        fullSentence: 'Outside the window, it began to hail.',
      },
      {
        wordId: 'gust',
        conjugated: 'gust fiercely',
        feelingCn: '一阵强风呼啸着刮过，把树枝吹得猛烈摇晃。',
        fullSentence: 'Outside the window, the wind began to gust.',
      },
      {
        wordId: "breeze",
        conjugated: "a gentle breeze",
        feelingCn: "轻柔舒服的小风吹过，树叶轻轻摇曳。",
        feelingEn: "Pleasant light wind fluttering a single leaf.",
        fullSentence: "A gentle breeze cooled the evening park.",
      },
      {
        wordId: "gale",
        conjugated: "a fierce gale",
        feelingCn: "持续呼啸猛吹、把树枝都压弯的大强风！",
        feelingEn: "Fierce howling wind bending trees sideways.",
        fullSentence: "A fierce gale bent the tall trees.",
      },
    ],
  },
  {
    id: 'weather-light',
    titleCn: '同句剧场 · 四种完全不同的发光方式',
    before: 'In the dark night, the lantern',
    after: 'softly.',
    options: [
      {
        wordId: 'glow',
        conjugated: 'glowed',
        feelingCn: '灯笼发出温暖、平稳、不刺眼的柔光。',
        fullSentence: 'In the dark night, the lantern glowed softly.',
      },
      {
        wordId: 'flicker',
        conjugated: 'flickered',
        feelingCn: '火苗被风吹得一明一暗地闪烁，好像随时会灭。',
        fullSentence: 'In the dark night, the candle flame flickered.',
      },
      {
        wordId: 'flash',
        conjugated: 'flashed',
        feelingCn: '咔嚓一声！一道极其明亮的强光瞬间闪过。',
        fullSentence: 'In the dark night, the lightning flashed brightly.',
      },
      {
        wordId: 'shimmer',
        conjugated: 'shimmered',
        feelingCn: '水面或星光像洒了碎钻一样微微波动闪烁。',
        fullSentence: 'In the moonlight, the lake shimmered gently.',
      },
      {
        wordId: "frost",
        conjugated: "morning frost",
        feelingCn: "寒冷清晨悄然铺开的雪白精致冰花结晶。",
        feelingEn: "Sparkling ice crystals decorating a cold window.",
        fullSentence: "Morning frost sparkled across the glass.",
      },
      {
        wordId: "sparkle",
        conjugated: "sparkled",
        feelingCn: "像碎钻一样一粒粒明快闪耀的清亮星光！",
        feelingEn: "Crisp tiny flashes dancing brightly in the sun.",
        fullSentence: "The fresh snow sparkled in the sun.",
      },
    ],
  },
  {
    id: 'weather-water',
    titleCn: '同句剧场 · 水滴与水面的微动态',
    before: 'Watch how the water',
    after: 'in the quiet pond.',
    options: [
      {
        wordId: 'drip',
        conjugated: 'dripped',
        feelingCn: '水珠一小滴、一小滴有节奏地垂直往下落。',
        fullSentence: 'Watch how the raindrop dripped from the leaf.',
      },
      {
        wordId: 'ripple',
        conjugated: 'rippled',
        feelingCn: '水滴落入水面，一圈一圈向外荡开温柔的波纹。',
        fullSentence: 'Watch how the water rippled across the quiet pond.',
      },
      {
        wordId: 'shimmer',
        conjugated: 'shimmered',
        feelingCn: '阳光照在轻轻晃动的水面上，泛出碎碎的微光。',
        fullSentence: 'Watch how the water shimmered in the sunlight.',
      },
      {
        wordId: "mist",
        conjugated: "soft mist",
        feelingCn: "像薄纱一样在低空轻盈飘散的朦胧水雾。",
        feelingEn: "Light, dreamy veil of vapor drifting smoothly.",
        fullSentence: "Soft mist drifted over the lake.",
      },
      {
        wordId: "splash",
        conjugated: "splashed",
        feelingCn: "踩进水洼那一瞬水花欢快地向四周飞溅！",
        feelingEn: "Lively spray of water bursting outward.",
        fullSentence: "The kids splashed joyfully in the puddle.",
      },
    ],
  },
];

export const WEATHER_WORDS: WordItem[] = [
  {
    id: 'glow',
    sceneId: 'weather',
    word: 'glow',
    phonetic: '/ɡləʊ/',
    pos: 'v.',
    meaningCn: '发出柔和稳定的光',
    meaningEn: 'to shine with a soft, warm, steady light without flames',
    nuanceTipCn: '光感非常温和稳定、不刺眼也不乱跳，比如夜灯、萤火虫或烧红的炭火。',
    spectrumScore: 10,
    tags: ['光影变化'],
    dimensions: [
      { label: '亮度强度', value: 45 },
      { label: '变化节奏', value: 20 },
      { label: '柔和温暖', value: 98 },
    ],
    collocations: ['glow in the dark', 'glow softly', 'a warm glow'],
    exampleEn: 'Little fireflies glowed gently in the summer garden.',
    exampleCn: '夏夜的花园里，小萤火虫发出了柔和的微光。',
    theaterGroupId: 'weather-light',
  },
  {
    id: 'drizzle',
    sceneId: 'weather',
    word: 'drizzle',
    phonetic: '/ˈdrɪz.əl/',
    pos: 'v.',
    meaningCn: '下毛毛细雨',
    meaningEn: 'to rain very lightly with tiny, fine drops',
    nuanceTipCn: '雨丝极细极轻，有时甚至不用打伞，和倾盆大雨 downpour 处于雨势两端。',
    spectrumScore: 18,
    tags: ['雨雪风'],
    dimensions: [
      { label: '强度', value: 20 },
      { label: '雨滴大小', value: 15 },
      { label: '轻柔度', value: 94 },
    ],
    collocations: ['a light drizzle', 'start to drizzle', 'drizzle all morning'],
    exampleEn: 'It only drizzled a little, so we kept walking in the park.',
    exampleCn: '只是飘了点毛毛雨，所以我们继续在公园里散步。',
    theaterGroupId: 'weather-rain',
  },
  {
    id: 'drip',
    sceneId: 'weather',
    word: 'drip',
    phonetic: '/drɪp/',
    pos: 'v.',
    meaningCn: '滴落；一滴滴漏水',
    meaningEn: 'to fall in small single drops one after another',
    nuanceTipCn: '不是连续水流，而是“一滴…一滴…”落下来，比如没拧紧的水龙头或树叶上的露珠。',
    spectrumScore: 26,
    tags: ['水面动态'],
    dimensions: [
      { label: '强度', value: 25 },
      { label: '节奏间隔', value: 85 },
      { label: '水滴聚拢', value: 92 },
    ],
    collocations: ['a dripping tap', 'drip down', 'drip onto the floor'],
    exampleEn: 'Water dripped slowly from the leaky kitchen faucet.',
    exampleCn: '漏水的厨房水龙头正一滴滴往下滴水。',
    theaterGroupId: 'weather-water',
  },
  {
    id: 'ripple',
    sceneId: 'weather',
    word: 'ripple',
    phonetic: '/ˈrɪp.əl/',
    pos: 'v.',
    meaningCn: '泛起涟漪；荡漾',
    meaningEn: 'to form small gentle waves across the surface of water',
    nuanceTipCn: '石子或雨滴落水后，同心圆波纹一圈一圈往外扩散开来的温柔画面。',
    spectrumScore: 34,
    tags: ['水面动态'],
    dimensions: [
      { label: '强度', value: 30 },
      { label: '扩散范围', value: 90 },
      { label: '柔和韵律', value: 95 },
    ],
    collocations: ['ripple across the pond', 'tiny ripples', 'ripple effect'],
    exampleEn: 'The pond rippled outward where the pebble landed.',
    exampleCn: '小石子落水的地方，池塘泛起了一圈圈涟漪。',
    theaterGroupId: 'weather-water',
  },
  {
    id: 'shimmer',
    sceneId: 'weather',
    word: 'shimmer',
    phonetic: '/ˈʃɪm.ər/',
    pos: 'v.',
    meaningCn: '闪烁微光；波光粼粼',
    meaningEn: 'to shine with a soft, gently shaking, sparkling light',
    nuanceTipCn: '像阳光洒在微风吹拂的湖面或丝绸上，细碎、浪漫、轻盈地闪着微光。',
    spectrumScore: 44,
    tags: ['光影变化', '水面动态'],
    dimensions: [
      { label: '亮度强度', value: 62 },
      { label: '微闪频率', value: 78 },
      { label: '浪漫柔光', value: 94 },
    ],
    collocations: ['shimmer in the sun', 'shimmering water', 'shimmer like gold'],
    exampleEn: 'The calm sea shimmered under the golden afternoon sun.',
    exampleCn: '午后的金色阳光下，平静的海面波光粼粼。',
    theaterGroupId: 'weather-light',
  },
  {
    id: 'flicker',
    sceneId: 'weather',
    word: 'flicker',
    phonetic: '/ˈflɪk.ər/',
    pos: 'v.',
    meaningCn: '闪烁不定；忽明忽暗',
    meaningEn: 'to shine with an unsteady light that goes brighter and dimmer rapidly',
    nuanceTipCn: '不稳定、快灭了或接触不良！像蜡烛被风吹、老式灯泡闪两下那种忽明忽暗。',
    spectrumScore: 56,
    tags: ['光影变化'],
    dimensions: [
      { label: '亮度波动', value: 92 },
      { label: '不稳定性', value: 96 },
      { label: '变化节奏', value: 84 },
    ],
    collocations: ['flicker in the wind', 'a flickering candle', 'lights flickered'],
    exampleEn: 'The old hallway lamp flickered before turning off.',
    exampleCn: '走廊里的旧台灯忽明忽暗地闪了几下就熄灭了。',
    theaterGroupId: 'weather-light',
  },
  {
    id: 'gust',
    sceneId: 'weather',
    word: 'gust',
    phonetic: '/ɡʌst/',
    pos: 'v.',
    meaningCn: '突然刮起阵风',
    meaningEn: 'to blow suddenly in a strong, brief rush of wind',
    nuanceTipCn: '不是一直匀速吹的风，而是一阵一阵突然扑面而来、把树叶和帽子吹跑的阵风。',
    spectrumScore: 68,
    tags: ['雨雪风'],
    dimensions: [
      { label: '风力强度', value: 82 },
      { label: '突然爆发', value: 90 },
      { label: '方向冲力', value: 94 },
    ],
    collocations: ['a sudden gust of wind', 'gust up to 50 km/h', 'wind gusted'],
    exampleEn: 'A strong wind gusted across the hill and blew my hat off.',
    exampleCn: '山坡上突然刮起一阵大风，把我的帽子吹飞了。',
    theaterGroupId: 'weather-rain',
  },
  {
    id: 'downpour',
    sceneId: 'weather',
    word: 'downpour',
    phonetic: '/ˈdaʊn.pɔːr/',
    pos: 'n.',
    meaningCn: '倾盆大雨；骤雨',
    meaningEn: 'a sudden, very heavy fall of rain',
    nuanceTipCn: '顾名思义 down（向下）+ pour（倒水），像整桶水从天上哗啦倒下来一样！',
    spectrumScore: 80,
    tags: ['雨雪风'],
    dimensions: [
      { label: '降雨强度', value: 96 },
      { label: '密度覆盖', value: 95 },
      { label: '急促感', value: 88 },
    ],
    collocations: ['caught in a downpour', 'a heavy downpour', 'sudden downpour'],
    exampleEn: 'We ran into a bookstore to escape the sudden downpour.',
    exampleCn: '为了躲避突如其来的倾盆大雨，我们跑进了书店。',
    theaterGroupId: 'weather-rain',
  },
  {
    id: 'hail',
    sceneId: 'weather',
    word: 'hail',
    phonetic: '/heɪl/',
    pos: 'v.',
    meaningCn: '下冰雹',
    meaningEn: 'when small hard balls of ice fall from the sky like rain',
    nuanceTipCn: '掉下来的不是水滴也不是软雪花，而是硬邦邦、砸在地上还会弹跳的小冰球。',
    spectrumScore: 88,
    tags: ['雨雪风'],
    dimensions: [
      { label: '冲击力度', value: 94 },
      { label: '颗粒感', value: 100 },
      { label: '弹跳动感', value: 92 },
    ],
    collocations: ['hail stones', 'begin to hail', 'hail heavily'],
    exampleEn: 'It started to hail, and tiny ice balls bounced on the roof.',
    exampleCn: '天上下起了冰雹，一颗颗小冰球在屋顶上砰砰弹跳。',
    theaterGroupId: 'weather-rain',
  },
  {
    id: 'flash',
    sceneId: 'weather',
    word: 'flash',
    phonetic: '/flæʃ/',
    pos: 'v.',
    meaningCn: '闪耀；突然亮起强光',
    meaningEn: 'to shine very brightly for a very short moment',
    nuanceTipCn: '关键词是“极亮 + 极短”！相机闪光灯、警灯或暴雨夜空划过的闪电都用 flash。',
    spectrumScore: 96,
    tags: ['光影变化'],
    dimensions: [
      { label: '瞬间亮度', value: 100 },
      { label: '爆发速度', value: 100 },
      { label: '持续时间', value: 12 },
    ],
    collocations: ['lightning flashed', 'in a flash', 'camera flash'],
    exampleEn: 'A bright bolt of lightning flashed across the dark sky.',
    exampleCn: '一道刺眼的闪电划破了漆黑的夜空。',
    theaterGroupId: 'weather-light',
  },
  {
    "id": "breeze",
    "word": "breeze",
    "phonetic": "/briːz/",
    "pos": "n.",
    "sceneId": "weather",
    "meaningCn": "微风；和风",
    "meaningEn": "a light, gentle, refreshing wind that softly moves leaves",
    "nuanceTipCn": "夏天傍晚吹在脸上最舒服的温柔小风，树叶轻轻摇晃。",
    "nuanceTipEn": "A soft, pleasant gentle wind that cools your face.",
    "exampleEn": "A cool evening breeze rustled the leaves in the park.",
    "exampleCn": "凉爽的晚风轻轻吹拂着公园里的树叶。",
    "collocations": [
      "cool breeze",
      "sea breeze",
      "gentle breeze"
    ],
    "spectrumScore": 24,
    "dimensions": [
      {
        "label": "风力强度",
        "value": 28
      },
      {
        "label": "轻柔度",
        "value": 95
      },
      {
        "label": "清爽度",
        "value": 96
      }
    ],
    "tags": [
      "雨雪风"
    ],
    "theaterGroupId": "weather-rain"
  },
  {
    "id": "gale",
    "word": "gale",
    "phonetic": "/ɡeɪl/",
    "pos": "n.",
    "sceneId": "weather",
    "meaningCn": "强风；大风",
    "meaningEn": "a very strong, fierce wind capable of bending trees sideways",
    "nuanceTipCn": "比 gust（一阵阵风）更持久更猛烈，伞都容易被吹翻的大风。",
    "nuanceTipEn": "Fierce sustained wind strong enough to bend branches.",
    "exampleEn": "The coastal gale blew fiercely across the empty pier.",
    "exampleCn": "海边的猛烈强风呼啸着刮过空荡荡的码头。",
    "collocations": [
      "strong gale",
      "gale-force wind",
      "coastal gale"
    ],
    "spectrumScore": 92,
    "dimensions": [
      {
        "label": "风力强度",
        "value": 96
      },
      {
        "label": "强度",
        "value": 94
      },
      {
        "label": "安全警示",
        "value": 86
      }
    ],
    "tags": [
      "雨雪风"
    ],
    "theaterGroupId": "weather-rain"
  },
  {
    "id": "frost",
    "word": "frost",
    "phonetic": "/frɒst/",
    "pos": "n.",
    "sceneId": "weather",
    "meaningCn": "霜；结霜冰晶",
    "meaningEn": "a thin sparkling white layer of ice crystals forming on cold surfaces",
    "nuanceTipCn": "深秋或冬天清晨窗玻璃和草坪上铺着的那层闪亮冰花。",
    "nuanceTipEn": "Delicate white ice crystals forming on cold mornings.",
    "exampleEn": "Thin white frost sparkled across the car windshield at dawn.",
    "exampleCn": "清晨薄薄的白霜在汽车挡风玻璃上闪闪发亮。",
    "collocations": [
      "morning frost",
      "light frost",
      "frost on grass"
    ],
    "spectrumScore": 32,
    "dimensions": [
      {
        "label": "温度火力",
        "value": 5
      },
      {
        "label": "亮度强度",
        "value": 70
      },
      {
        "label": "精细度",
        "value": 90
      }
    ],
    "tags": [
      "光影变化"
    ],
    "theaterGroupId": "weather-light"
  },
  {
    "id": "mist",
    "word": "mist",
    "phonetic": "/mɪst/",
    "pos": "n.",
    "sceneId": "weather",
    "meaningCn": "薄雾；水汽",
    "meaningEn": "a light cloud of tiny water droplets floating gently near the ground",
    "nuanceTipCn": "比浓雾（fog）更薄更诗意，清晨山谷或瀑布旁朦胧的薄纱。",
    "nuanceTipEn": "Delicate veil of soft water vapor drifting low.",
    "exampleEn": "Soft silver mist drifted quietly over the morning lake.",
    "exampleCn": "柔和的银色薄雾静静飘荡在清晨的湖面上。",
    "collocations": [
      "morning mist",
      "light mist",
      "shrouded in mist"
    ],
    "spectrumScore": 28,
    "dimensions": [
      {
        "label": "密度覆盖",
        "value": 65
      },
      {
        "label": "柔和度",
        "value": 96
      },
      {
        "label": "清晰度",
        "value": 42
      }
    ],
    "tags": [
      "水面动态"
    ],
    "theaterGroupId": "weather-water"
  },
  {
    "id": "sparkle",
    "word": "sparkle",
    "phonetic": "/ˈspɑːr.kəl/",
    "pos": "v.",
    "sceneId": "weather",
    "meaningCn": "闪闪发光；闪烁",
    "meaningEn": "to shine with many tiny bright crisp flashes of light like diamonds or snow",
    "nuanceTipCn": "阳光照在新鲜积雪、钻石或清澈眼睛上那种一粒粒跳动的光点。",
    "nuanceTipEn": "Crisp tiny diamond-like pinpoints flashing brightly.",
    "exampleEn": "Fresh snow began to sparkle in the bright winter sunshine.",
    "exampleCn": "新鲜的白雪在明媚冬日阳光下开始闪闪发光。",
    "collocations": [
      "sparkle brightly",
      "sparkling eyes",
      "snow sparkles"
    ],
    "spectrumScore": 60,
    "dimensions": [
      {
        "label": "微闪频率",
        "value": 96
      },
      {
        "label": "亮度强度",
        "value": 85
      },
      {
        "label": "可爱活泼",
        "value": 88
      }
    ],
    "tags": [
      "光影变化"
    ],
    "theaterGroupId": "weather-light"
  },
  {
    "id": "splash",
    "word": "splash",
    "phonetic": "/splæʃ/",
    "pos": "v./n.",
    "sceneId": "weather",
    "meaningCn": "溅起水花；泼水",
    "meaningEn": "to scatter water upward in lively messy drops from a sudden hit",
    "nuanceTipCn": "小朋友穿着雨靴啪嗒踩进水洼，水花四面八方飞溅！",
    "nuanceTipEn": "Sudden lively burst of flying water droplets.",
    "exampleEn": "Kids laughed loudly as they splashed through the puddle.",
    "exampleCn": "孩子们笑着在水洼里踩得水花四溅。",
    "collocations": [
      "make a splash",
      "splash water",
      "splash in puddles"
    ],
    "spectrumScore": 78,
    "dimensions": [
      {
        "label": "突然爆发",
        "value": 88
      },
      {
        "label": "动态位移",
        "value": 90
      },
      {
        "label": "愉悦度",
        "value": 92
      }
    ],
    "tags": [
      "水面动态"
    ],
    "theaterGroupId": "weather-water"
  },
];
