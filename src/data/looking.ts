import { MinimalPairGroup, WordItem } from '../types/vocab';

export const LOOKING_THEATERS: MinimalPairGroup[] = [
  {
    id: 'look-brief',
    titleCn: '同句剧场 · 看一眼 vs 一直盯着看',
    before: 'Sam',
    after: 'at the stranger across the street.',
    options: [
      {
        wordId: 'glance',
        conjugated: 'glanced',
        feelingCn: '快速瞟了一眼就收回视线，礼貌又克制。',
        fullSentence: 'Sam glanced at the stranger across the street.',
      },
      {
        wordId: 'stare',
        conjugated: 'stared',
        feelingCn: '睁大眼睛一眨不眨地盯着看，带着惊讶或有点失礼。',
        fullSentence: 'Sam stared at the stranger across the street.',
      },
      {
        wordId: 'glare',
        conjugated: 'glared',
        feelingCn: '皱着眉、带着怒火瞪着对方看！',
        fullSentence: 'Sam glared at the stranger across the street.',
      },
      {
        wordId: 'gaze',
        conjugated: 'gazed',
        feelingCn: '温柔或出神地凝望，眼里满是喜爱或向往。',
        fullSentence: 'Sam gazed at the starry sky.',
      },
      {
        wordId: 'gape',
        conjugated: 'gaped',
        feelingCn: '震惊得嘴巴都合不拢，目瞪口呆地傻看。',
        fullSentence: 'Sam gaped at the giant whale.',
      },
      {
        wordId: "watch",
        conjugated: "watched",
        feelingCn: "专注盯着不断变化的画面或动作持续看。",
        feelingEn: "Following something moving attentively over time.",
        fullSentence: "We watched the exciting game together.",
      },
      {
        wordId: "spot",
        conjugated: "spotted",
        feelingCn: "视线像雷达锁定目标一样，一眼揪出来！",
        feelingEn: "Suddenly noticing a detail hiding in plain sight.",
        fullSentence: "She spotted her friend in the crowd.",
      },
      {
        wordId: "glimpse",
        conjugated: "glimpsed",
        feelingCn: "目标一闪而过，只来得及抓住一个瞬间画面。",
        feelingEn: "An accidental split-second sight rushing past.",
        fullSentence: "He glimpsed the train rushing past.",
      },
    ],
  },
  {
    id: 'look-effort',
    titleCn: '同句剧场 · 偷偷看 vs 费力看',
    before: 'Lily',
    after: 'into the dark room.',
    options: [
      {
        wordId: 'look',
        conjugated: 'looked',
        feelingCn: '最普通自然地往房间里看了一眼。',
        fullSentence: 'Lily looked into the dark room.',
      },
      {
        wordId: 'peek',
        conjugated: 'peeked',
        feelingCn: '躲在门后探出半个脑袋，好奇地偷偷瞄一眼。',
        fullSentence: 'Lily peeked into the dark room.',
      },
      {
        wordId: 'peer',
        conjugated: 'peered',
        feelingCn: '因为太暗看不清，凑近并眯起眼仔细辨认。',
        fullSentence: 'Lily peered into the dark room.',
      },
      {
        wordId: 'scan',
        conjugated: 'scanned',
        feelingCn: '眼睛像雷达一样快速从左到右扫视寻找东西。',
        fullSentence: 'Lily scanned the dark room for her keys.',
      },
      {
        wordId: "observe",
        conjugated: "observed",
        feelingCn: "拿放大镜静静观察，不漏掉每一个细节。",
        feelingEn: "Calm, systematic studying of tiny details.",
        fullSentence: "The kids observed the ants closely.",
      },
      {
        wordId: "browse",
        conjugated: "browsed",
        feelingCn: "没有特定目标，轻松滑过去随便逛逛看看。",
        feelingEn: "Relaxed casual scanning across books or pages.",
        fullSentence: "She browsed the shelves casually.",
      },
      {
        wordId: "overlook",
        conjugated: "overlooked",
        feelingCn: "眼神一滑而过，刚好漏掉了红圈里的细节！",
        feelingEn: "Skipping right past a tiny detail you meant to see.",
        fullSentence: "He accidentally overlooked one tiny typo.",
      },
    ],
  },
  {
    id: 'look-eyelid',
    titleCn: '同句剧场 · 眼皮与强光的小动作',
    before: 'Max',
    after: 'in the bright sunlight.',
    options: [
      {
        wordId: 'blink',
        conjugated: 'blinked',
        feelingCn: '双眼自然迅速地一开一合，眨了眨眼睛。',
        fullSentence: 'Max blinked in the bright sunlight.',
      },
      {
        wordId: 'squint',
        conjugated: 'squinted',
        feelingCn: '阳光太刺眼，把眼睛眯成两条缝挡光看。',
        fullSentence: 'Max squinted in the bright sunlight.',
      },
      {
        wordId: 'wink',
        conjugated: 'winked',
        feelingCn: '调皮地只眨一只眼睛，像在传递秘密暗号！',
        fullSentence: 'Max winked playfully at his friend.',
      },
    ],
  },
];

export const LOOKING_WORDS: WordItem[] = [
  {
    id: 'blink',
    sceneId: 'looking',
    word: 'blink',
    phonetic: '/blɪŋk/',
    pos: 'v.',
    meaningCn: '眨眼（双眼）',
    meaningEn: 'to close and open both eyes very quickly',
    nuanceTipCn: '两只眼睛同时快速闭合又睁开，通常是下意识的生理动作或因为惊讶呆住。',
    spectrumScore: 8,
    tags: ['快速一瞥'],
    dimensions: [
      { label: '停留时长', value: 10 },
      { label: '双眼同步', value: 100 },
      { label: '刻意程度', value: 20 },
    ],
    collocations: ['without blinking', 'in the blink of an eye', 'blink back tears'],
    exampleEn: 'He blinked twice when he stepped out into the bright snow.',
    exampleCn: '他走出门看到刺眼的白雪时，眨了两次眼。',
    theaterGroupId: 'look-eyelid',
  },
  {
    id: 'wink',
    sceneId: 'looking',
    word: 'wink',
    phonetic: '/wɪŋk/',
    pos: 'v.',
    meaningCn: '眨单眼（使眼色）',
    meaningEn: 'to close and open just one eye quickly as a friendly signal or joke',
    nuanceTipCn: '只闭一只眼！传递友好、调皮或“咱俩懂的”暗号，和 blink 形成最经典的对比。',
    spectrumScore: 14,
    tags: ['情绪眼神'],
    dimensions: [
      { label: '停留时长', value: 15 },
      { label: '趣味/暗号感', value: 96 },
      { label: '单眼控制', value: 100 },
    ],
    collocations: ['wink at someone', 'give a cheeky wink', 'not sleep a wink'],
    exampleEn: 'Grandpa winked at me before handing over a hidden cookie.',
    exampleCn: '爷爷递给我藏好的饼干前，调皮地朝我眨了眨一只眼。',
    theaterGroupId: 'look-eyelid',
  },
  {
    id: 'glance',
    sceneId: 'looking',
    word: 'glance',
    phonetic: '/ɡlɑːns/',
    pos: 'v.',
    meaningCn: '瞥一眼；匆匆一看',
    meaningEn: 'to look quickly at someone or something and then look away',
    nuanceTipCn: '“看的时间极短”！比如开会时偷偷瞄一眼手表，就是 glance at the watch。',
    spectrumScore: 22,
    tags: ['快速一瞥'],
    dimensions: [
      { label: '停留时长', value: 15 },
      { label: '速度感', value: 94 },
      { label: '情绪强度', value: 25 },
    ],
    collocations: ['glance at one’s watch', 'at first glance', 'steal a glance'],
    exampleEn: 'She glanced at the clock and realized she was late.',
    exampleCn: '她瞥了一眼时钟，发现自己要迟到了。',
    theaterGroupId: 'look-brief',
  },
  {
    id: 'peek',
    sceneId: 'looking',
    word: 'peek',
    phonetic: '/piːk/',
    pos: 'v.',
    meaningCn: '偷看；探头瞄一眼',
    meaningEn: 'to look quickly and secretly, often from behind something',
    nuanceTipCn: '关键词是“偷偷地 + 带着一点小好奇或恶作剧”，小朋友玩捉迷藏偷看就是 peek。',
    spectrumScore: 30,
    tags: ['好奇窥探'],
    dimensions: [
      { label: '停留时长', value: 26 },
      { label: '隐蔽/好奇', value: 92 },
      { label: '可爱/顽皮', value: 85 },
    ],
    collocations: ['peek through', 'take a quick peek', 'peek-a-boo'],
    exampleEn: 'No peeking before you open your birthday present!',
    exampleCn: '拆开生日礼物之前可不许偷看哦！',
    theaterGroupId: 'look-effort',
  },
  {
    id: 'look',
    sceneId: 'looking',
    word: 'look',
    phonetic: '/lʊk/',
    pos: 'v.',
    meaningCn: '看（通用）',
    meaningEn: 'to direct your eyes toward something so you can see it',
    nuanceTipCn: '最基础中性的“看”，本身不交代你看了多久、用什么情绪在看。',
    spectrumScore: 42,
    tags: ['快速一瞥', '专注观察'],
    dimensions: [
      { label: '停留时长', value: 45 },
      { label: '专注度', value: 50 },
      { label: '情绪色彩', value: 20 },
    ],
    collocations: ['look at', 'look around', 'have a look'],
    exampleEn: 'Look at the rainbow outside the window!',
    exampleCn: '快看窗外的彩虹！',
    theaterGroupId: 'look-effort',
  },
  {
    id: 'scan',
    sceneId: 'looking',
    word: 'scan',
    phonetic: '/skæn/',
    pos: 'v.',
    meaningCn: '扫视；快速浏览',
    meaningEn: 'to look quickly across a place or page to find something specific',
    nuanceTipCn: '像扫描仪一样，视线有目的、快速地来回移动寻找目标（人海找朋友、菜单找菜名）。',
    spectrumScore: 52,
    tags: ['专注观察'],
    dimensions: [
      { label: '停留时长', value: 45 },
      { label: '视线移动', value: 96 },
      { label: '目的性', value: 94 },
    ],
    collocations: ['scan the crowd', 'scan a menu', 'scan the headlines'],
    exampleEn: 'He scanned the crowded station to find his sister.',
    exampleCn: '他在拥挤的车站里快速扫视寻找姐姐。',
    theaterGroupId: 'look-effort',
  },
  {
    id: 'squint',
    sceneId: 'looking',
    word: 'squint',
    phonetic: '/skwɪnt/',
    pos: 'v.',
    meaningCn: '眯着眼睛看',
    meaningEn: 'to look with your eyes partly closed because of bright light or blur',
    nuanceTipCn: '重点在于眼皮动作：把眼睛眯成一条缝，常因为阳光太刺眼或没戴眼镜看黑板。',
    spectrumScore: 60,
    tags: ['好奇窥探'],
    dimensions: [
      { label: '停留时长', value: 60 },
      { label: '眯眼程度', value: 96 },
      { label: '费力程度', value: 82 },
    ],
    collocations: ['squint in the sun', 'squint at the screen', 'squint one’s eyes'],
    exampleEn: 'I had to squint to read the tiny letters on the sign.',
    exampleCn: '我得眯起眼睛才能看清牌子上的小字。',
    theaterGroupId: 'look-eyelid',
  },
  {
    id: 'peer',
    sceneId: 'looking',
    word: 'peer',
    phonetic: '/pɪər/',
    pos: 'v.',
    meaningCn: '凑近仔细看；端详',
    meaningEn: 'to look very closely or with difficulty when something is hard to see',
    nuanceTipCn: '不仅看，还会身体往前凑、仔细辨认（比如透过起雾的窗户或黑暗处看东西）。',
    spectrumScore: 68,
    tags: ['好奇窥探', '专注观察'],
    dimensions: [
      { label: '停留时长', value: 72 },
      { label: '前倾凑近', value: 92 },
      { label: '专注度', value: 90 },
    ],
    collocations: ['peer into the dark', 'peer through the fog', 'peer over glasses'],
    exampleEn: 'She peered through the foggy window to see who was outside.',
    exampleCn: '她凑近起雾的窗户，仔细看外面是谁。',
    theaterGroupId: 'look-effort',
  },
  {
    id: 'gape',
    sceneId: 'looking',
    word: 'gape',
    phonetic: '/ɡeɪp/',
    pos: 'v.',
    meaningCn: '目瞪口呆地看',
    meaningEn: 'to stare with your mouth wide open in shock or amazement',
    nuanceTipCn: '最显著的画面特征：不仅睁大眼睛，嘴巴还震惊地张成 O 形！',
    spectrumScore: 76,
    tags: ['情绪眼神'],
    dimensions: [
      { label: '停留时长', value: 76 },
      { label: '震惊张嘴', value: 100 },
      { label: '失神程度', value: 90 },
    ],
    collocations: ['gape in amazement', 'gape at the screen', 'stand gaping'],
    exampleEn: 'The tourists gaped at the towering waterfall.',
    exampleCn: '游客们望着高耸的瀑布，惊讶得合不拢嘴。',
    theaterGroupId: 'look-brief',
  },
  {
    id: 'glare',
    sceneId: 'looking',
    word: 'glare',
    phonetic: '/ɡleər/',
    pos: 'v.',
    meaningCn: '怒视；瞪眼看',
    meaningEn: 'to look angrily at someone for a long time',
    nuanceTipCn: '火气很足！眉毛倒竖、眼神像射出冷箭一样盯住惹你不开心的人。',
    spectrumScore: 84,
    tags: ['情绪眼神'],
    dimensions: [
      { label: '停留时长', value: 82 },
      { label: '愤怒程度', value: 98 },
      { label: '攻击性', value: 94 },
    ],
    collocations: ['glare angrily at', 'give a cold glare', 'glare back'],
    exampleEn: 'The librarian glared at the boys who were shouting.',
    exampleCn: '图书管理员瞪着那几个大喊大叫的男孩。',
    theaterGroupId: 'look-brief',
  },
  {
    id: 'stare',
    sceneId: 'looking',
    word: 'stare',
    phonetic: '/steər/',
    pos: 'v.',
    meaningCn: '盯着看；凝视',
    meaningEn: 'to look steadily at someone or something with wide-open eyes',
    nuanceTipCn: '眼睛睁得大大的、一眨不眨一直盯着，常带有一点惊讶、发呆或不礼貌的感觉。',
    spectrumScore: 92,
    tags: ['专注观察'],
    dimensions: [
      { label: '停留时长', value: 94 },
      { label: '专注度', value: 92 },
      { label: '眨眼频率', value: 5 },
    ],
    collocations: ['stare at', 'stare in disbelief', 'It’s rude to stare'],
    exampleEn: 'It is not polite to stare at strangers on the subway.',
    exampleCn: '在地铁上一直盯着陌生人看不太礼貌。',
    theaterGroupId: 'look-brief',
  },
  {
    id: 'gaze',
    sceneId: 'looking',
    word: 'gaze',
    phonetic: '/ɡeɪz/',
    pos: 'v.',
    meaningCn: '深深凝望（带着喜爱或出神）',
    meaningEn: 'to look steadily at something with wonder, love, or deep thought',
    nuanceTipCn: '同样是长时间一直看，stare 偏发呆或失礼，而 gaze 充满诗意、喜欢或憧憬（比如看星空、看爱人）。',
    spectrumScore: 98,
    tags: ['情绪眼神', '专注观察'],
    dimensions: [
      { label: '停留时长', value: 98 },
      { label: '温柔/惊叹', value: 96 },
      { label: '专注度', value: 90 },
    ],
    collocations: ['gaze at the stars', 'gaze out the window', 'gaze in wonder'],
    exampleEn: 'They sat on the hill and gazed at the sunset.',
    exampleCn: '他们坐在山坡上，静静凝望着日落。',
    theaterGroupId: 'look-brief',
  },
  {
    "id": "watch",
    "word": "watch",
    "phonetic": "/wɒtʃ/",
    "pos": "v.",
    "sceneId": "looking",
    "meaningCn": "观看（动态过程）",
    "meaningEn": "to look attentively at something moving or changing over time",
    "nuanceTipCn": "看电影、看球赛、看孩子玩耍这种会动的过程都用 watch。",
    "nuanceTipEn": "Following moving action—movies, sports, or kids—over time.",
    "exampleEn": "We curled up on the sofa to watch a funny movie.",
    "exampleCn": "我们窝在沙发上看了一部搞笑电影。",
    "collocations": [
      "watch a movie",
      "watch closely",
      "watch the game"
    ],
    "spectrumScore": 68,
    "dimensions": [
      {
        "label": "停留时长",
        "value": 88
      },
      {
        "label": "专注度",
        "value": 85
      },
      {
        "label": "动态位移",
        "value": 70
      }
    ],
    "tags": [
      "专注观察"
    ],
    "theaterGroupId": "look-brief"
  },
  {
    "id": "spot",
    "word": "spot",
    "phonetic": "/spɒt/",
    "pos": "v.",
    "sceneId": "looking",
    "meaningCn": "一眼发现；认出",
    "meaningEn": "to suddenly notice someone or something hard to see in a crowd",
    "nuanceTipCn": "在人海里一眼瞄到朋友，或在树丛中突然发现一只松鼠。",
    "nuanceTipEn": "Suddenly catching sight of something hidden in a crowd.",
    "exampleEn": "Can you spot the red bird hiding in the tall pine tree?",
    "exampleCn": "你能一眼找出藏在高高松树里的红鸟吗？",
    "collocations": [
      "spot a friend",
      "easy to spot",
      "hard to spot"
    ],
    "spectrumScore": 42,
    "dimensions": [
      {
        "label": "突然爆发",
        "value": 92
      },
      {
        "label": "精准度",
        "value": 94
      },
      {
        "label": "停留时长",
        "value": 25
      }
    ],
    "tags": [
      "快速一瞥"
    ],
    "theaterGroupId": "look-brief"
  },
  {
    "id": "glimpse",
    "word": "glimpse",
    "phonetic": "/ɡlɪmps/",
    "pos": "v.",
    "sceneId": "looking",
    "meaningCn": "瞥见（一闪而过）",
    "meaningEn": "to catch a very quick, incomplete sight of something moving past",
    "nuanceTipCn": "坐在飞驰列车上窗外一闪而过的彩虹或背影，比 glance 更偶然。",
    "nuanceTipEn": "An accidental, split-second view of something rushing by.",
    "exampleEn": "I only glimpsed her wave before the subway doors shut.",
    "exampleCn": "地铁门合上前，我只一闪而过瞥见她挥了挥手。",
    "collocations": [
      "catch a glimpse",
      "brief glimpse",
      "glimpse through"
    ],
    "spectrumScore": 18,
    "dimensions": [
      {
        "label": "停留时长",
        "value": 12
      },
      {
        "label": "突然爆发",
        "value": 88
      },
      {
        "label": "清晰度",
        "value": 35
      }
    ],
    "tags": [
      "快速一瞥"
    ],
    "theaterGroupId": "look-brief"
  },
  {
    "id": "observe",
    "word": "observe",
    "phonetic": "/əbˈzɜːrv/",
    "pos": "v.",
    "sceneId": "looking",
    "meaningCn": "仔细观察",
    "meaningEn": "to examine something calmly and carefully, often to learn or study",
    "nuanceTipCn": "像科学家拿放大镜研究叶片或老师观察学生表现一样系统认真。",
    "nuanceTipEn": "Calm, careful watching to understand details or patterns.",
    "exampleEn": "The kids used a magnifying glass to observe the busy ants.",
    "exampleCn": "孩子们拿着放大镜认真观察忙碌的小蚂蚁。",
    "collocations": [
      "observe closely",
      "observe nature",
      "carefully observe"
    ],
    "spectrumScore": 82,
    "dimensions": [
      {
        "label": "专注度",
        "value": 96
      },
      {
        "label": "精准度",
        "value": 92
      },
      {
        "label": "停留时长",
        "value": 90
      }
    ],
    "tags": [
      "专注观察"
    ],
    "theaterGroupId": "look-effort"
  },
  {
    "id": "browse",
    "word": "browse",
    "phonetic": "/braʊz/",
    "pos": "v.",
    "sceneId": "looking",
    "meaningCn": "随意浏览；闲逛",
    "meaningEn": "to look casually through books, shops, or web pages with no rush",
    "nuanceTipCn": "没有非买不可的目标，在书店架子间随便翻翻看看。",
    "nuanceTipEn": "Looking casually through shelves or websites with no rush.",
    "exampleEn": "I like to browse the neighborhood bookstore on rainy Sundays.",
    "exampleCn": "下雨的周日我喜欢去街角书店随便逛逛翻翻书。",
    "collocations": [
      "browse books",
      "browse online",
      "just browsing"
    ],
    "spectrumScore": 52,
    "dimensions": [
      {
        "label": "随意度",
        "value": 92
      },
      {
        "label": "放松程度",
        "value": 90
      },
      {
        "label": "视线移动",
        "value": 84
      }
    ],
    "tags": [
      "好奇窥探"
    ],
    "theaterGroupId": "look-effort"
  },
  {
    "id": "overlook",
    "word": "overlook",
    "phonetic": "/ˌoʊ.vərˈlʊk/",
    "pos": "v.",
    "sceneId": "looking",
    "meaningCn": "漏看；忽略",
    "meaningEn": "to fail to notice a detail or mistake while scanning quickly",
    "nuanceTipCn": "校对邮件时没看到那个小错别字，视线直接从上面滑过去了。",
    "nuanceTipEn": "Missing a small mistake right in front of your eyes.",
    "exampleEn": "In my rush, I overlooked one typo on the first page.",
    "exampleCn": "我太赶了，把第一页的一个错别字给漏看了。",
    "collocations": [
      "overlook a detail",
      "easily overlooked",
      "overlook a typo"
    ],
    "spectrumScore": 34,
    "dimensions": [
      {
        "label": "专注度",
        "value": 20
      },
      {
        "label": "视线移动",
        "value": 85
      },
      {
        "label": "精准度",
        "value": 25
      }
    ],
    "tags": [
      "专注观察"
    ],
    "theaterGroupId": "look-effort"
  },
];
