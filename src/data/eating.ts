import { MinimalPairGroup, WordItem } from '../types/vocab';

export const EATING_THEATERS: MinimalPairGroup[] = [
  {
    id: 'eat-bite',
    titleCn: '同句剧场 · 咬、啃与咀嚼的细微差别',
    before: 'The little rabbit',
    after: 'the fresh carrot.',
    options: [
      {
        wordId: 'nibble',
        conjugated: 'nibbled',
        feelingCn: '用门牙小心翼翼、一小口一小口地轻啃。',
        fullSentence: 'The little rabbit nibbled the fresh carrot.',
      },
      {
        wordId: 'bite',
        conjugated: 'bit',
        feelingCn: '张嘴直接用力咬下一口。',
        fullSentence: 'The little rabbit bit the fresh carrot.',
      },
      {
        wordId: 'crunch',
        conjugated: 'crunched',
        feelingCn: '咬碎脆脆的胡萝卜，发出响亮清脆的咔嚓声！',
        fullSentence: 'The little rabbit crunched the fresh carrot.',
      },
      {
        wordId: 'munch',
        conjugated: 'munched',
        feelingCn: '一口接一口有节奏地开心嚼着吃。',
        fullSentence: 'The little rabbit munched the fresh carrot.',
      },
      {
        wordId: "taste",
        conjugated: "tasted",
        feelingCn: "轻轻舀一小口放嘴里细细感受咸淡味道。",
        feelingEn: "Sampling a tiny spoonful to check the seasoning.",
        fullSentence: "She tasted the warm soup first.",
      },
      {
        wordId: "gnaw",
        conjugated: "gnawed",
        feelingCn: "咬住硬邦邦的骨头或玉米一点点来回啃磨。",
        feelingEn: "Stubborn, repeated biting on something tough.",
        fullSentence: "The puppy gnawed happily on a bone.",
      },
    ],
  },
  {
    id: 'eat-drink',
    titleCn: '同句剧场 · 喝饮品的三种速度与礼仪',
    before: 'Leo',
    after: 'from his mug.',
    options: [
      {
        wordId: 'sip',
        conjugated: 'sipped the hot cocoa',
        feelingCn: '太烫了，凑近杯口轻轻抿一小口慢品。',
        fullSentence: 'Leo sipped the hot cocoa from his mug.',
      },
      {
        wordId: 'slurp',
        conjugated: 'slurped the noodles',
        feelingCn: '连汤带面吸溜出大声，痛快但有点不够文雅！',
        fullSentence: 'Leo slurped the noodles from his bowl.',
      },
      {
        wordId: 'gulp',
        conjugated: 'gulped down the water',
        feelingCn: '渴坏了，仰头咕咚咕咚大口吞咽下去！',
        fullSentence: 'Leo gulped down the water from his mug.',
      },
      {
        wordId: 'blow',
        conjugated: 'blew on the hot soup',
        feelingCn: '嘴唇嘟起对着热汤呼呼吹气降温。',
        fullSentence: 'Leo blew on the hot soup in his mug.',
      },
      {
        wordId: "gargle",
        conjugated: "gargled",
        feelingCn: "喉咙里鼓起一串清脆的水泡咕噜噜漱口。",
        feelingEn: "Bubbling water playfully in the back of the throat.",
        fullSentence: "She gargled with warm salt water.",
      },
      {
        wordId: "spit",
        conjugated: "spat",
        feelingCn: "嘴唇一抿，“噗”地把籽或漱口水吐出去。",
        feelingEn: "Quick forceful puff pushing a seed or liquid out.",
        fullSentence: "He spat out the watermelon seeds.",
      },
    ],
  },
  {
    id: 'eat-quick',
    titleCn: '同句剧场 · 细嚼慢咽 vs 狼吞虎咽',
    before: 'After soccer practice, Sam',
    after: 'his sandwich.',
    options: [
      {
        wordId: 'chew',
        conjugated: 'chewed',
        feelingCn: '耐心地把食物在嘴里充分咀嚼磨碎。',
        fullSentence: 'After soccer practice, Sam chewed his sandwich slowly.',
      },
      {
        wordId: 'swallow',
        conjugated: 'swallowed',
        feelingCn: '喉咙一动，把嘴里的食物咽进肚子里。',
        fullSentence: 'After soccer practice, Sam swallowed a big bite of his sandwich.',
      },
      {
        wordId: 'devour',
        conjugated: 'devoured',
        feelingCn: '饿极了！像小老虎一样三两口狼吞虎咽吃光光。',
        fullSentence: 'After soccer practice, Sam devoured his sandwich.',
      },
      {
        wordId: 'lick',
        conjugated: 'licked',
        feelingCn: '伸出舌头把嘴角和手指上的酱料舔干净。',
        fullSentence: 'After soccer practice, Sam licked the sauce off his fingers.',
      },
      {
        wordId: "gobble",
        conjugated: "gobbled",
        feelingCn: "饿极了顾不上细嚼，飞快张大嘴连吞带咽！",
        feelingEn: "Speedy, eager gulping down in record time.",
        fullSentence: "The hungry kid gobbled up the pizza.",
      },
      {
        wordId: "choke",
        conjugated: "choked",
        feelingCn: "吞太快卡住喉咙，憋得咳呛脸色发红。",
        feelingEn: "Food stuck briefly, making you gasp and cough.",
        fullSentence: "He nearly choked from eating too fast.",
      },
    ],
  },
];

export const EATING_WORDS: WordItem[] = [
  {
    id: 'blow',
    sceneId: 'eating',
    word: 'blow',
    phonetic: '/bləʊ/',
    pos: 'v.',
    meaningCn: '吹气（吹凉食物）',
    meaningEn: 'to push air out of your mouth to cool hot food or drink',
    nuanceTipCn: '吃饭前常见的预备动作：把嘴嘟成小圆圈，对着热汤或热茶吹气降温。',
    spectrumScore: 8,
    tags: ['喝与吹', '细品轻吃'],
    dimensions: [
      { label: '进食速度', value: 15 },
      { label: '咬合力度', value: 0 },
      { label: '气流动作', value: 96 },
    ],
    collocations: ['blow on hot soup', 'blow out candles', 'blow gently'],
    exampleEn: 'Blow gently on the hot soup before you taste it.',
    exampleCn: '尝之前先对着热汤轻轻吹一吹气。',
    theaterGroupId: 'eat-drink',
  },
  {
    id: 'sip',
    sceneId: 'eating',
    word: 'sip',
    phonetic: '/sɪp/',
    pos: 'v.',
    meaningCn: '小口抿；啜饮',
    meaningEn: 'to drink a liquid in very small amounts at a time',
    nuanceTipCn: '和 gulp 正好相反！喝热咖啡、品热茶时一小口一小口地慢慢喝，安静优雅。',
    spectrumScore: 16,
    tags: ['喝与吹', '细品轻吃'],
    dimensions: [
      { label: '饮用速度', value: 18 },
      { label: '每口分量', value: 15 },
      { label: '优雅程度', value: 95 },
    ],
    collocations: ['sip hot tea', 'take a sip', 'sip through a straw'],
    exampleEn: 'She sat by the window and sipped warm honey tea.',
    exampleCn: '她坐在窗边，小口抿着温热的蜂蜜茶。',
    theaterGroupId: 'eat-drink',
  },
  {
    id: 'lick',
    sceneId: 'eating',
    word: 'lick',
    phonetic: '/lɪk/',
    pos: 'v.',
    meaningCn: '舔',
    meaningEn: 'to move your tongue across something to taste or eat it',
    nuanceTipCn: '不用牙齿也不用嘴唇包住，而是直接伸出舌头去舔（舔冰淇淋球、棒棒糖）。',
    spectrumScore: 24,
    tags: ['细品轻吃'],
    dimensions: [
      { label: '进食速度', value: 25 },
      { label: '舌头动作', value: 100 },
      { label: '咬合力度', value: 0 },
    ],
    collocations: ['lick an ice cream', 'lick one’s lips', 'lick clean'],
    exampleEn: 'The boy licked his strawberry ice cream before it melted.',
    exampleCn: '在草莓冰淇淋融化前，小男孩赶快舔了一口。',
    theaterGroupId: 'eat-quick',
  },
  {
    id: 'nibble',
    sceneId: 'eating',
    word: 'nibble',
    phonetic: '/ˈnɪb.əl/',
    pos: 'v.',
    meaningCn: '小口轻咬；一点点啃',
    meaningEn: 'to eat something by taking very small, gentle bites',
    nuanceTipCn: '像小白兔或仓鼠一样用门牙快速轻轻啃掉一点点边角，常见于吃饼干或试探口味。',
    spectrumScore: 32,
    tags: ['细品轻吃'],
    dimensions: [
      { label: '进食速度', value: 30 },
      { label: '每口分量', value: 18 },
      { label: '可爱/谨慎', value: 92 },
    ],
    collocations: ['nibble on crackers', 'nibble like a mouse', 'take a nibble'],
    exampleEn: 'The hamster nibbled happily on a tiny piece of cheese.',
    exampleCn: '小仓鼠开心地一小口一小口啃着一小块奶酪。',
    theaterGroupId: 'eat-bite',
  },
  {
    id: 'bite',
    sceneId: 'eating',
    word: 'bite',
    phonetic: '/baɪt/',
    pos: 'v.',
    meaningCn: '咬（下一口）',
    meaningEn: 'to use your teeth to cut into or hold onto something',
    nuanceTipCn: '最基础的“咬”（过去式 bit）：上下牙合拢把苹果或汉堡咬下一大块。',
    spectrumScore: 42,
    tags: ['咬嚼日常'],
    dimensions: [
      { label: '进食速度', value: 50 },
      { label: '咬合力度', value: 82 },
      { label: '每口分量', value: 65 },
    ],
    collocations: ['take a bite', 'bite into an apple', 'bite off'],
    exampleEn: 'He bit into the juicy red apple with a happy smile.',
    exampleCn: '他开心地咬了一大口多汁的红苹果。',
    theaterGroupId: 'eat-bite',
  },
  {
    id: 'chew',
    sceneId: 'eating',
    word: 'chew',
    phonetic: '/tʃuː/',
    pos: 'v.',
    meaningCn: '咀嚼',
    meaningEn: 'to crush food repeatedly with your teeth before swallowing',
    nuanceTipCn: '咬下来之后在口腔里反复磨碎的过程，强调“仔细嚼烂”（chewing gum 就是口香糖）。',
    spectrumScore: 50,
    tags: ['咬嚼日常'],
    dimensions: [
      { label: '进食速度', value: 42 },
      { label: '重复咀嚼', value: 96 },
      { label: '声响度', value: 25 },
    ],
    collocations: ['chew thoroughly', 'chew gum', 'chew on'],
    exampleEn: 'Remember to chew your food well before swallowing.',
    exampleCn: '吞下去之前记得把食物充分嚼碎哦。',
    theaterGroupId: 'eat-quick',
  },
  {
    id: 'munch',
    sceneId: 'eating',
    word: 'munch',
    phonetic: '/mʌntʃ/',
    pos: 'v.',
    meaningCn: '大口津津有味地嚼',
    meaningEn: 'to eat something steadily and cheerfully with visible chewing',
    nuanceTipCn: '嘴里塞着食物很有满足感地嚼，节奏平稳又带点小声音，比如边看电影边吃爆米花。',
    spectrumScore: 60,
    tags: ['咬嚼日常'],
    dimensions: [
      { label: '进食速度', value: 62 },
      { label: '声响度', value: 70 },
      { label: '满足感', value: 94 },
    ],
    collocations: ['munch on popcorn', 'munch happily', 'munch an apple'],
    exampleEn: 'We munched on crunchy popcorn while watching the cartoon.',
    exampleCn: '我们一边看动画片，一边津津有味地嚼着爆米花。',
    theaterGroupId: 'eat-bite',
  },
  {
    id: 'crunch',
    sceneId: 'eating',
    word: 'crunch',
    phonetic: '/krʌntʃ/',
    pos: 'v.',
    meaningCn: '咔嚓咔嚓地咬碎（脆物）',
    meaningEn: 'to bite hard food loudly with a crisp cracking sound',
    nuanceTipCn: '自带音效的拟声动词！专门形容咬薯片、生胡萝卜、脆饼干时那种“咔嚓咔嚓”响声。',
    spectrumScore: 68,
    tags: ['咬嚼日常'],
    dimensions: [
      { label: '咬合力度', value: 88 },
      { label: '清脆声响', value: 100 },
      { label: '酥脆感', value: 98 },
    ],
    collocations: ['crunch potato chips', 'crunch noisily', 'crunchy snack'],
    exampleEn: 'You could hear him crunching crispy chips across the room.',
    exampleCn: '隔着房间都能听见他咔嚓咔嚓嚼薯片的声音。',
    theaterGroupId: 'eat-bite',
  },
  {
    id: 'slurp',
    sceneId: 'eating',
    word: 'slurp',
    phonetic: '/slɜːrp/',
    pos: 'v.',
    meaningCn: '吸溜出声地喝/吃面',
    meaningEn: 'to drink or eat soup or noodles with a loud sucking sound',
    nuanceTipCn: '吃拉面或喝最后一口饮料时发出“嘶溜”的吸气声，在餐桌礼仪里常提醒孩子别太响。',
    spectrumScore: 76,
    tags: ['喝与吹'],
    dimensions: [
      { label: '进食速度', value: 74 },
      { label: '声响度', value: 96 },
      { label: '吸吮动作', value: 95 },
    ],
    collocations: ['slurp noodles', 'slurp soup', 'slurp through a straw'],
    exampleEn: 'Try not to slurp your noodle soup so loudly at the table.',
    exampleCn: '在餐桌上吃汤面时尽量别吸溜得那么大声哦。',
    theaterGroupId: 'eat-drink',
  },
  {
    id: 'swallow',
    sceneId: 'eating',
    word: 'swallow',
    phonetic: '/ˈswɒl.əʊ/',
    pos: 'v.',
    meaningCn: '吞；咽下',
    meaningEn: 'to make food or drink go down your throat into your stomach',
    nuanceTipCn: '嘴里嚼完之后的“咽下去”这个核心动作，喉结会上下动一下（也用于吃药咽下）。',
    spectrumScore: 84,
    tags: ['咬嚼日常', '大口快吃'],
    dimensions: [
      { label: '咽下速度', value: 76 },
      { label: '喉部动作', value: 98 },
      { label: '咀嚼时间', value: 10 },
    ],
    collocations: ['swallow a pill', 'hard to swallow', 'swallow whole'],
    exampleEn: 'Drink some warm water to help swallow the vitamin tablet.',
    exampleCn: '喝点温水把维生素片咽下去。',
    theaterGroupId: 'eat-quick',
  },
  {
    id: 'gulp',
    sceneId: 'eating',
    word: 'gulp',
    phonetic: '/ɡʌlp/',
    pos: 'v.',
    meaningCn: '咕咚大口吞咽',
    meaningEn: 'to swallow food or drink very quickly in large mouthfuls',
    nuanceTipCn: '重点在“大口 + 急促 + 发出咕咚声”，常见于跑完步极度口渴时猛灌冰水。',
    spectrumScore: 92,
    tags: ['喝与吹', '大口快吃'],
    dimensions: [
      { label: '饮用速度', value: 95 },
      { label: '每口分量', value: 96 },
      { label: '急促感', value: 92 },
    ],
    collocations: ['gulp down water', 'in one gulp', 'gulp nervously'],
    exampleEn: 'After the race, she gulped down half a bottle of water.',
    exampleCn: '赛跑结束后，她咕咚咕咚一口气喝下半瓶水。',
    theaterGroupId: 'eat-drink',
  },
  {
    id: 'devour',
    sceneId: 'eating',
    word: 'devour',
    phonetic: '/dɪˈvaʊər/',
    pos: 'v.',
    meaningCn: '狼吞虎咽；瞬间吃光',
    meaningEn: 'to eat something very quickly and eagerly because you are starving',
    nuanceTipCn: '吃的速度天花板！几乎顾不上细嚼，带着极度饥饿或超爱吃的渴望把食物风卷残云般吃完。',
    spectrumScore: 99,
    tags: ['大口快吃'],
    dimensions: [
      { label: '进食速度', value: 100 },
      { label: '饥饿/渴望', value: 100 },
      { label: '每口分量', value: 98 },
    ],
    collocations: ['devour a burger', 'devour greedily', 'devour a book'],
    exampleEn: 'The hungry hikers devoured three whole pizzas in minutes.',
    exampleCn: '饿坏了的徒步者们几分钟就把三大张披萨风卷残云般吃光了。',
    theaterGroupId: 'eat-quick',
  },
  {
    "id": "taste",
    "word": "taste",
    "phonetic": "/teɪst/",
    "pos": "v.",
    "sceneId": "eating",
    "meaningCn": "品尝；尝一口",
    "meaningEn": "to eat or drink a tiny amount on a spoon to check the flavor",
    "nuanceTipCn": "做汤快出锅时拿勺子舀一小口试试咸淡味道对不对。",
    "nuanceTipEn": "Sampling a small spoonful carefully to judge flavor.",
    "exampleEn": "Taste the soup first to see if it needs a pinch of salt.",
    "exampleCn": "先尝一口汤，看看要不要再加一小撮盐。",
    "collocations": [
      "taste the soup",
      "have a taste",
      "taste test"
    ],
    "spectrumScore": 18,
    "dimensions": [
      {
        "label": "每口分量",
        "value": 20
      },
      {
        "label": "优雅程度",
        "value": 85
      },
      {
        "label": "专注度",
        "value": 88
      }
    ],
    "tags": [
      "细品轻吃"
    ],
    "theaterGroupId": "eat-bite"
  },
  {
    "id": "gobble",
    "word": "gobble",
    "phonetic": "/ˈɡɒb.əl/",
    "pos": "v.",
    "sceneId": "eating",
    "meaningCn": "狼吞虎咽（快吃）",
    "meaningEn": "to eat a large amount super quickly and greedily without pausing",
    "nuanceTipCn": "比 devour 更带点可爱急切感，比如放学饿极了一口气扒光薯条。",
    "nuanceTipEn": "Eagerly chomping food down super fast without slowing.",
    "exampleEn": "Hungry after soccer, Tim gobbled down two slices of pizza.",
    "exampleCn": "踢完球饿坏了，蒂姆三两口就把两块披萨扒光了。",
    "collocations": [
      "gobble up",
      "gobble down",
      "hungry gobble"
    ],
    "spectrumScore": 92,
    "dimensions": [
      {
        "label": "进食速度",
        "value": 96
      },
      {
        "label": "饥饿/渴望",
        "value": 94
      },
      {
        "label": "优雅程度",
        "value": 12
      }
    ],
    "tags": [
      "大口快吃"
    ],
    "theaterGroupId": "eat-quick"
  },
  {
    "id": "gnaw",
    "word": "gnaw",
    "phonetic": "/nɔː/",
    "pos": "v.",
    "sceneId": "eating",
    "meaningCn": "啃；反复咬磨",
    "meaningEn": "to bite and chew persistently on something hard like a bone or corn",
    "nuanceTipCn": "像小狗抱着骨头、或者我们啃玉米棒那样一点点磨着咬。",
    "nuanceTipEn": "Persistent chewing on something tough like a bone or cob.",
    "exampleEn": "The puppy happily gnawed on its favorite chew bone.",
    "exampleCn": "小狗开心地抱着它最爱的磨牙骨头使劲啃。",
    "collocations": [
      "gnaw on a bone",
      "gnaw carefully",
      "persistent bite"
    ],
    "spectrumScore": 52,
    "dimensions": [
      {
        "label": "咬合力度",
        "value": 88
      },
      {
        "label": "重复咀嚼",
        "value": 95
      },
      {
        "label": "进食速度",
        "value": 28
      }
    ],
    "tags": [
      "咬嚼日常"
    ],
    "theaterGroupId": "eat-bite"
  },
  {
    "id": "choke",
    "word": "choke",
    "phonetic": "/tʃoʊk/",
    "pos": "v.",
    "sceneId": "eating",
    "meaningCn": "噎住；呛到",
    "meaningEn": "to struggle to breathe when food or drink goes down the wrong pipe",
    "nuanceTipCn": "吃太急没嚼碎突然卡在喉咙咳个不停。",
    "nuanceTipEn": "Food getting briefly stuck so you cough and gasp.",
    "exampleEn": "Slow down and chew well so you do not choke on the bread.",
    "exampleCn": "慢点吃多嚼两下，别被面包给噎到了。",
    "collocations": [
      "choke on food",
      "drink slowly",
      "nearly choke"
    ],
    "spectrumScore": 74,
    "dimensions": [
      {
        "label": "突然爆发",
        "value": 90
      },
      {
        "label": "安全警示",
        "value": 92
      },
      {
        "label": "喉部动作",
        "value": 95
      }
    ],
    "tags": [
      "大口快吃"
    ],
    "theaterGroupId": "eat-quick"
  },
  {
    "id": "gargle",
    "word": "gargle",
    "phonetic": "/ˈɡɑːr.ɡəl/",
    "pos": "v.",
    "sceneId": "eating",
    "meaningCn": "咕噜咕噜漱口",
    "meaningEn": "to tilt your head back and blow air bubbles through water in your throat",
    "nuanceTipCn": "刷完牙或嗓子不舒服用温盐水仰头漱喉咙的声音动作。",
    "nuanceTipEn": "Bubbling water in the back of the throat with a hum.",
    "exampleEn": "Gargle with warm salt water to soothe a scratchy throat.",
    "exampleCn": "用温盐水仰头漱漱喉咙，能舒服不少。",
    "collocations": [
      "gargle with water",
      "salt water gargle",
      "morning gargle"
    ],
    "spectrumScore": 46,
    "dimensions": [
      {
        "label": "喉部动作",
        "value": 92
      },
      {
        "label": "气泡强度",
        "value": 96
      },
      {
        "label": "清爽度",
        "value": 85
      }
    ],
    "tags": [
      "喝与吹"
    ],
    "theaterGroupId": "eat-drink"
  },
  {
    "id": "spit",
    "word": "spit",
    "phonetic": "/spɪt/",
    "pos": "v.",
    "sceneId": "eating",
    "meaningCn": "吐出来（籽/水）",
    "meaningEn": "to force liquid or a hard seed cleanly out of your mouth",
    "nuanceTipCn": "吃西瓜吐籽、或刷完牙把泡沫水吐进洗手池。",
    "nuanceTipEn": "Quickly pushing a seed or rinse water out of the mouth.",
    "exampleEn": "Don’t forget to spit out the hard watermelon seeds.",
    "exampleCn": "吃西瓜时别忘了把硬籽吐出来。",
    "collocations": [
      "spit out seeds",
      "spit into sink",
      "past: spat"
    ],
    "spectrumScore": 62,
    "dimensions": [
      {
        "label": "方向冲力",
        "value": 88
      },
      {
        "label": "突然爆发",
        "value": 82
      },
      {
        "label": "优雅程度",
        "value": 18
      }
    ],
    "tags": [
      "喝与吹"
    ],
    "theaterGroupId": "eat-drink"
  },
];
