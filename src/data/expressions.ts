import { MinimalPairGroup, WordItem } from '../types/vocab';

export const EXPRESSIONS_THEATERS: MinimalPairGroup[] = [
  {
    id: 'expr-laugh',
    titleCn: '同句剧场 · 笑声与表情的轻重区别',
    before: 'Emma',
    after: 'at the funny joke.',
    options: [
      {
        wordId: 'smile',
        conjugated: 'smiled',
        feelingCn: '嘴角温柔上扬，安静优雅地微笑。',
        fullSentence: 'Emma smiled at the funny joke.',
      },
      {
        wordId: 'grin',
        conjugated: 'grinned',
        feelingCn: '咧开大嘴露出一排白牙，藏不住的开心！',
        fullSentence: 'Emma grinned at the funny joke.',
      },
      {
        wordId: 'chuckle',
        conjugated: 'chuckled',
        feelingCn: '喉咙里发出低沉愉快的轻声暗笑。',
        fullSentence: 'Emma chuckled at the funny joke.',
      },
      {
        wordId: 'giggle',
        conjugated: 'giggled',
        feelingCn: '忍不住捂嘴咯咯轻笑，带着俏皮和孩子气。',
        fullSentence: 'Emma giggled at the funny joke.',
      },
      {
        wordId: 'roar',
        conjugated: 'roared with laughter',
        feelingCn: '完全放飞！仰头哈哈放声大笑。',
        fullSentence: 'Emma roared with laughter at the funny joke.',
      },
      {
        wordId: "sneer",
        conjugated: "sneered",
        feelingCn: "一侧嘴角不屑地撇起，带着嘲讽与轻蔑。",
        feelingEn: "Mocking, scornful half-smile curling one lip.",
        fullSentence: "The rival sneered across the table.",
      },
      {
        wordId: "beam",
        conjugated: "beamed",
        feelingCn: "笑容灿烂到整张脸像小太阳一样发光！",
        feelingEn: "Warm, radiant smile glowing with pure pride.",
        fullSentence: "The teacher beamed warmly at the class.",
      },
    ],
  },
  {
    id: 'expr-cry',
    titleCn: '同句剧场 · 委屈与哭泣的不同程度',
    before: 'The little boy',
    after: 'when his balloon flew away.',
    options: [
      {
        wordId: 'frown',
        conjugated: 'frowned',
        feelingCn: '紧紧皱起眉头，有点不开心或困惑。',
        fullSentence: 'The little boy frowned when his balloon flew away.',
      },
      {
        wordId: 'pout',
        conjugated: 'pouted',
        feelingCn: '鼓起腮帮子、撅起小嘴赌气撒娇。',
        fullSentence: 'The little boy pouted when his balloon flew away.',
      },
      {
        wordId: 'weep',
        conjugated: 'wept',
        feelingCn: '安安静静地掉眼泪，悲伤但没有大声哭闹。',
        fullSentence: 'The little boy wept quietly when his balloon flew away.',
      },
      {
        wordId: 'sob',
        conjugated: 'sobbed',
        feelingCn: '一抽一搭地大哭起来，肩膀都在跟着抖。',
        fullSentence: 'The little boy sobbed when his balloon flew away.',
      },
      {
        wordId: "scowl",
        conjugated: "scowled",
        feelingCn: "眉毛狠狠拧紧嘴角下沉，写满不悦与怒气。",
        feelingEn: "Deep stormy frown full of clear displeasure.",
        fullSentence: "He scowled at the muddy footprints.",
      },
      {
        wordId: "grimace",
        conjugated: "grimaced",
        feelingCn: "眼睛挤成 > < 嘴巴咧开，痛苦或嫌弃地拧脸。",
        feelingEn: "Twisted scrunched face reacting to pain or cringe.",
        fullSentence: "He grimaced after stepping on a toy.",
      },
    ],
  },
  {
    id: 'expr-subtle',
    titleCn: '同句剧场 · 藏在脸上的小信号',
    before: 'Tom',
    after: 'during the morning meeting.',
    options: [
      {
        wordId: 'smirk',
        conjugated: 'smirked',
        feelingCn: '一边嘴角微微翘起，带着点得意或坏笑。',
        fullSentence: 'Tom smirked during the morning meeting.',
      },
      {
        wordId: 'blush',
        conjugated: 'blushed',
        feelingCn: '被夸奖或点名时，脸颊刷地一下泛起红晕。',
        fullSentence: 'Tom blushed when everyone praised him.',
      },
      {
        wordId: 'yawn',
        conjugated: 'yawned',
        feelingCn: '太困了！张大嘴巴忍不住打了个哈欠。',
        fullSentence: 'Tom yawned during the morning meeting.',
      },
      {
        wordId: "sigh",
        conjugated: "sighed",
        feelingCn: "长长呼出一口柔和的气，无奈或终于放松。",
        feelingEn: "A long slow exhale showing relief or weariness.",
        fullSentence: "She sighed quietly in relief.",
      },
      {
        wordId: "gasp",
        conjugated: "gasped",
        feelingCn: "突然受惊或惊艳，睁大双眼倒吸一口气！",
        feelingEn: "Sudden wide-eyed inhale of shock or wonder.",
        fullSentence: "The audience gasped in amazement.",
      },
    ],
  },
];

export const EXPRESSIONS_WORDS: WordItem[] = [
  {
    id: 'smirk',
    sceneId: 'expressions',
    word: 'smirk',
    phonetic: '/smɜːrk/',
    pos: 'v.',
    meaningCn: '得意地笑；抿嘴假笑',
    meaningEn: 'to smile in a proud, self-satisfied, or slightly smug way',
    nuanceTipCn: '特点是“嘴角歪向一侧微扬”，常带有一点自鸣得意或看热闹的俏皮感。',
    spectrumScore: 12,
    tags: ['微笑/暗笑'],
    dimensions: [
      { label: '情绪外放', value: 25 },
      { label: '声音强度', value: 5 },
      { label: '嘴角歪斜', value: 92 },
    ],
    collocations: ['smirk at', 'a sly smirk', 'wipe the smirk off'],
    exampleEn: 'He smirked proudly after winning the chess match.',
    exampleCn: '赢下国际象棋比赛后，他得意地抿嘴一笑。',
    theaterGroupId: 'expr-subtle',
  },
  {
    id: 'smile',
    sceneId: 'expressions',
    word: 'smile',
    phonetic: '/smaɪl/',
    pos: 'v.',
    meaningCn: '微笑',
    meaningEn: 'to raise the corners of your mouth to show happiness or warmth',
    nuanceTipCn: '最友好、最暖心的笑，不出声、不露夸张表情，传达善意与愉悦。',
    spectrumScore: 22,
    tags: ['微笑/暗笑'],
    dimensions: [
      { label: '情绪外放', value: 45 },
      { label: '声音强度', value: 0 },
      { label: '友好温度', value: 98 },
    ],
    collocations: ['smile warmly', 'smile at the camera', 'a bright smile'],
    exampleEn: 'She smiled warmly when she saw her old friend.',
    exampleCn: '看到老朋友时，她露出了温暖的微笑。',
    theaterGroupId: 'expr-laugh',
  },
  {
    id: 'blush',
    sceneId: 'expressions',
    word: 'blush',
    phonetic: '/blʌʃ/',
    pos: 'v.',
    meaningCn: '害羞；脸红',
    meaningEn: 'to turn pink or red in the face from shyness or embarrassment',
    nuanceTipCn: '关键画面是两颊迅速泛红发热，通常出现在被夸奖、害羞或不好意思时。',
    spectrumScore: 28,
    tags: ['害羞/犯困'],
    dimensions: [
      { label: '情绪外放', value: 40 },
      { label: '脸颊红度', value: 96 },
      { label: '害羞程度', value: 94 },
    ],
    collocations: ['blush deeply', 'make someone blush', 'blush with pride'],
    exampleEn: 'Lucy blushed when the whole class sang happy birthday.',
    exampleCn: '全班给她唱生日歌时，露西害羞得脸都红了。',
    theaterGroupId: 'expr-subtle',
  },
  {
    id: 'frown',
    sceneId: 'expressions',
    word: 'frown',
    phonetic: '/fraʊn/',
    pos: 'v.',
    meaningCn: '皱眉（表示不满或困惑）',
    meaningEn: 'to bring your eyebrows together to show worry, confusion, or anger',
    nuanceTipCn: '重点在上半张脸：两条眉毛往中间拧成八字，表示疑惑、担心或不太高兴。',
    spectrumScore: 36,
    tags: ['不开心/哭泣'],
    dimensions: [
      { label: '情绪外放', value: 38 },
      { label: '皱眉力度', value: 95 },
      { label: '声音强度', value: 0 },
    ],
    collocations: ['frown at', 'frown in confusion', 'wear a frown'],
    exampleEn: 'Dad frowned as he read the confusing puzzle.',
    exampleCn: '爸爸看着那道让人费解的谜题皱起了眉头。',
    theaterGroupId: 'expr-cry',
  },
  {
    id: 'pout',
    sceneId: 'expressions',
    word: 'pout',
    phonetic: '/paʊt/',
    pos: 'v.',
    meaningCn: '撅嘴；赌气鼓腮',
    meaningEn: 'to push out your lips to show annoyance or disappointment',
    nuanceTipCn: '小朋友最常见的生闷气动作：嘴唇往前翘起、脸颊鼓鼓的，常带有一点撒娇意味。',
    spectrumScore: 44,
    tags: ['不开心/哭泣'],
    dimensions: [
      { label: '情绪外放', value: 58 },
      { label: '撅嘴幅度', value: 96 },
      { label: '可爱/赌气', value: 90 },
    ],
    collocations: ['pout one’s lips', 'pout in disappointment', 'give a little pout'],
    exampleEn: 'The toddler pouted because bedtime came too soon.',
    exampleCn: '小宝宝觉得这么快就到睡觉时间了，委屈地撅起了嘴。',
    theaterGroupId: 'expr-cry',
  },
  {
    id: 'yawn',
    sceneId: 'expressions',
    word: 'yawn',
    phonetic: '/jɔːn/',
    pos: 'v.',
    meaningCn: '打哈欠',
    meaningEn: 'to open your mouth wide and breathe in deeply when sleepy or bored',
    nuanceTipCn: '眼皮半耷拉、嘴巴张成大椭圆吸气——而且打哈欠超容易传染！',
    spectrumScore: 52,
    tags: ['害羞/犯困'],
    dimensions: [
      { label: '情绪外放', value: 50 },
      { label: '张嘴幅度', value: 95 },
      { label: '困倦指数', value: 100 },
    ],
    collocations: ['yawn widely', 'stifle a yawn', 'yawn with boredom'],
    exampleEn: 'Even the puppy yawned after a long afternoon walk.',
    exampleCn: '下午散完长步后，连小狗都打起了哈欠。',
    theaterGroupId: 'expr-subtle',
  },
  {
    id: 'chuckle',
    sceneId: 'expressions',
    word: 'chuckle',
    phonetic: '/ˈtʃʌk.əl/',
    pos: 'v.',
    meaningCn: '轻声笑；暗自发笑',
    meaningEn: 'to laugh quietly to yourself, often with your mouth mostly closed',
    nuanceTipCn: '比 giggle 低沉温和，像老爷爷看书看到会心处，从喉咙里发出轻轻的“呵呵”声。',
    spectrumScore: 60,
    tags: ['微笑/暗笑'],
    dimensions: [
      { label: '情绪外放', value: 52 },
      { label: '声音强度', value: 38 },
      { label: '温和从容', value: 92 },
    ],
    collocations: ['chuckle softly', 'chuckle to oneself', 'a warm chuckle'],
    exampleEn: 'Grandpa chuckled softly while reading the comic strip.',
    exampleCn: '爷爷看连环画时，忍不住轻轻呵呵笑了起来。',
    theaterGroupId: 'expr-laugh',
  },
  {
    id: 'giggle',
    sceneId: 'expressions',
    word: 'giggle',
    phonetic: '/ˈɡɪɡ.əl/',
    pos: 'v.',
    meaningCn: '咯咯地笑；傻笑',
    meaningEn: 'to laugh repeatedly in a light, high, silly, or excited way',
    nuanceTipCn: '声音清脆、一串接一串“咯咯咯”停不下来，常见于小朋友玩闹或说悄悄话时。',
    spectrumScore: 68,
    tags: ['开怀大笑'],
    dimensions: [
      { label: '情绪外放', value: 76 },
      { label: '声音强度', value: 65 },
      { label: '轻快跳跃', value: 96 },
    ],
    collocations: ['giggle nervously', 'burst into giggles', 'a fit of giggles'],
    exampleEn: 'The two sisters giggled behind the sofa during hide-and-seek.',
    exampleCn: '玩捉迷藏时，两姐妹躲在沙发后面咯咯直笑。',
    theaterGroupId: 'expr-laugh',
  },
  {
    id: 'grin',
    sceneId: 'expressions',
    word: 'grin',
    phonetic: '/ɡrɪn/',
    pos: 'v.',
    meaningCn: '咧嘴大笑（露齿）',
    meaningEn: 'to smile very widely so that your teeth show',
    nuanceTipCn: '和 smile 的核心区别：smile 往往闭嘴微笑，grin 则是整个嘴角咧到耳根、露出大白牙！',
    spectrumScore: 76,
    tags: ['开怀大笑'],
    dimensions: [
      { label: '情绪外放', value: 84 },
      { label: '面部幅度', value: 95 },
      { label: '露齿程度', value: 100 },
    ],
    collocations: ['grin from ear to ear', 'a broad grin', 'grin happily'],
    exampleEn: 'He grinned from ear to ear when he unwrapped the new bike.',
    exampleCn: '拆开新自行车的包装时，他开心得咧嘴大笑。',
    theaterGroupId: 'expr-laugh',
  },
  {
    id: 'weep',
    sceneId: 'expressions',
    word: 'weep',
    phonetic: '/wiːp/',
    pos: 'v.',
    meaningCn: '流泪；低泣',
    meaningEn: 'to cry quietly with tears flowing down your cheeks',
    nuanceTipCn: '画面偏安静、克制或文艺（过去式 wept）：泪水顺着脸颊滑落，但很少发出吵闹声。',
    spectrumScore: 84,
    tags: ['不开心/哭泣'],
    dimensions: [
      { label: '情绪外放', value: 78 },
      { label: '声音强度', value: 25 },
      { label: '泪水流量', value: 90 },
    ],
    collocations: ['weep silently', 'weep with joy', 'bitterly weep'],
    exampleEn: 'She wept silently during the touching final scene of the movie.',
    exampleCn: '电影结尾那一幕太感人了，她默默地流下了眼泪。',
    theaterGroupId: 'expr-cry',
  },
  {
    id: 'sob',
    sceneId: 'expressions',
    word: 'sob',
    phonetic: '/sɒb/',
    pos: 'v.',
    meaningCn: '抽泣；痛哭',
    meaningEn: 'to cry noisily while taking short, sudden breaths',
    nuanceTipCn: '比 weep 强烈得多！哭得一抽一抽、喘不上气，整张脸和身体都在颤抖。',
    spectrumScore: 92,
    tags: ['不开心/哭泣'],
    dimensions: [
      { label: '情绪外放', value: 98 },
      { label: '声音强度', value: 90 },
      { label: '呼吸抖动', value: 98 },
    ],
    collocations: ['sob loudly', 'sob uncontrollably', 'burst into sobs'],
    exampleEn: 'The child sobbed loudly after dropping his ice cream cone.',
    exampleCn: '冰淇淋蛋筒掉地上后，小孩哇哇地抽泣大哭起来。',
    theaterGroupId: 'expr-cry',
  },
  {
    id: 'roar',
    sceneId: 'expressions',
    word: 'roar',
    phonetic: '/rɔːr/',
    pos: 'v.',
    meaningCn: '放声大笑；吼叫',
    meaningEn: 'to laugh very loudly and freely with your whole body',
    nuanceTipCn: '原意是狮子“咆哮”，用在笑声里（roar with laughter）表示完全不顾形象地仰天爆笑！',
    spectrumScore: 98,
    tags: ['开怀大笑'],
    dimensions: [
      { label: '情绪外放', value: 100 },
      { label: '声音强度', value: 100 },
      { label: '面部幅度', value: 98 },
    ],
    collocations: ['roar with laughter', 'the crowd roared', 'roar like a lion'],
    exampleEn: 'Everyone roared with laughter at the clown’s clumsy trick.',
    exampleCn: '看到小丑笨拙的魔术时，大家都捧腹爆笑起来。',
    theaterGroupId: 'expr-laugh',
  },
  {
    "id": "sigh",
    "word": "sigh",
    "phonetic": "/saɪ/",
    "pos": "v.",
    "sceneId": "expressions",
    "meaningCn": "叹气；松一口气",
    "meaningEn": "to let out a long, deep audible breath from relief, boredom, or sadness",
    "nuanceTipCn": "既可以是郁闷无奈的长叹，也可以是考完试终于松口气。",
    "nuanceTipEn": "A long soft exhale of relief, tiredness, or quiet regret.",
    "exampleEn": "She let out a soft sigh of relief when the bus finally arrived.",
    "exampleCn": "看到公交车终于来了，她轻轻舒了一口气。",
    "collocations": [
      "sigh of relief",
      "heavy sigh",
      "deep sigh"
    ],
    "spectrumScore": 30,
    "dimensions": [
      {
        "label": "声音强度",
        "value": 32
      },
      {
        "label": "放松程度",
        "value": 72
      },
      {
        "label": "情绪外放",
        "value": 48
      }
    ],
    "tags": [
      "害羞/犯困"
    ],
    "theaterGroupId": "expr-subtle"
  },
  {
    "id": "gasp",
    "word": "gasp",
    "phonetic": "/ɡɑːsp/",
    "pos": "v.",
    "sceneId": "expressions",
    "meaningCn": "倒吸一口凉气",
    "meaningEn": "to breathe in suddenly and sharply in shock, awe, or surprise",
    "nuanceTipCn": "看到惊喜魔术或突然被吓一跳时，“嘶！”猛地吸一口气睁大眼。",
    "nuanceTipEn": "Sudden sharp inhale with wide eyes from shock or awe.",
    "exampleEn": "The crowd gasped when the magician vanished into thin air.",
    "exampleCn": "魔术师凭空消失那一刻，全场观众倒吸一口凉气。",
    "collocations": [
      "gasp in surprise",
      "gasp for air",
      "sharp gasp"
    ],
    "spectrumScore": 78,
    "dimensions": [
      {
        "label": "突然爆发",
        "value": 95
      },
      {
        "label": "张嘴幅度",
        "value": 90
      },
      {
        "label": "情绪强度",
        "value": 88
      }
    ],
    "tags": [
      "不开心/哭泣"
    ],
    "theaterGroupId": "expr-subtle"
  },
  {
    "id": "sneer",
    "word": "sneer",
    "phonetic": "/snɪər/",
    "pos": "v.",
    "sceneId": "expressions",
    "meaningCn": "冷笑；嗤笑",
    "meaningEn": "to curl one side of your lip upward in a mocking or contemptuous look",
    "nuanceTipCn": "比 smirk（得意坏笑）更不友善，带着明显的嘲讽和不屑。",
    "nuanceTipEn": "An unkind, mocking curled lip looking down on someone.",
    "exampleEn": "The rival sneered when our little paper rocket wobbled.",
    "exampleCn": "我们的小纸火箭摇晃时，对手在一旁冷笑嗤之以鼻。",
    "collocations": [
      "sneer at someone",
      "cold sneer",
      "mocking sneer"
    ],
    "spectrumScore": 64,
    "dimensions": [
      {
        "label": "嘴角歪斜",
        "value": 92
      },
      {
        "label": "攻击性",
        "value": 82
      },
      {
        "label": "友好温度",
        "value": 10
      }
    ],
    "tags": [
      "微笑/暗笑"
    ],
    "theaterGroupId": "expr-laugh"
  },
  {
    "id": "scowl",
    "word": "scowl",
    "phonetic": "/skaʊl/",
    "pos": "v.",
    "sceneId": "expressions",
    "meaningCn": "拉长脸怒视",
    "meaningEn": "to lower your brows and frown deeply with obvious anger or displeasure",
    "nuanceTipCn": "比 frown（轻皱眉）更凶，整个眉眼和嘴角都明显向下沉。",
    "nuanceTipEn": "Heavy, stormy furrowed brow showing serious annoyance.",
    "exampleEn": "Dad scowled when he saw muddy footprints across the rug.",
    "exampleCn": "爸爸看到地毯上的泥脚印，瞬间拉下脸生闷气。",
    "collocations": [
      "scowl angrily",
      "dark scowl",
      "scowl at"
    ],
    "spectrumScore": 76,
    "dimensions": [
      {
        "label": "皱眉力度",
        "value": 96
      },
      {
        "label": "愤怒程度",
        "value": 88
      },
      {
        "label": "友好温度",
        "value": 8
      }
    ],
    "tags": [
      "不开心/哭泣"
    ],
    "theaterGroupId": "expr-cry"
  },
  {
    "id": "beam",
    "word": "beam",
    "phonetic": "/biːm/",
    "pos": "v.",
    "sceneId": "expressions",
    "meaningCn": "眉开眼笑；笑容灿烂",
    "meaningEn": "to smile widely and warmly so your whole face seems to glow with pride",
    "nuanceTipCn": "像阳光一样发自内心绽放的明媚大笑，满脸都闪闪发光！",
    "nuanceTipEn": "A radiant, glowing ear-to-ear smile filled with pride.",
    "exampleEn": "The proud teacher beamed as her students finished the song.",
    "exampleCn": "看着学生们唱完歌曲，老师欣慰地笑逐颜开。",
    "collocations": [
      "beam with pride",
      "beam warmly",
      "beaming smile"
    ],
    "spectrumScore": 72,
    "dimensions": [
      {
        "label": "友好温度",
        "value": 98
      },
      {
        "label": "愉悦度",
        "value": 96
      },
      {
        "label": "亮度强度",
        "value": 92
      }
    ],
    "tags": [
      "开怀大笑"
    ],
    "theaterGroupId": "expr-laugh"
  },
  {
    "id": "grimace",
    "word": "grimace",
    "phonetic": "/ˈɡrɪm.əs/",
    "pos": "v.",
    "sceneId": "expressions",
    "meaningCn": "五官扭曲；痛苦咧嘴",
    "meaningEn": "to twist your face awkwardly in pain, disgust, or cringe",
    "nuanceTipCn": "不小心踩到乐高、喝到超苦中药时整张脸挤成一团。",
    "nuanceTipEn": "Twisting the whole face tightly from pain or disgust.",
    "exampleEn": "He grimaced as he accidentally stepped on a tiny Lego brick.",
    "exampleCn": "他不小心踩到一块乐高积木，疼得五官都皱在了一起。",
    "collocations": [
      "grimace in pain",
      "wince and grimace",
      "grimace sharply"
    ],
    "spectrumScore": 80,
    "dimensions": [
      {
        "label": "情绪强度",
        "value": 88
      },
      {
        "label": "皱眉力度",
        "value": 94
      },
      {
        "label": "突然爆发",
        "value": 84
      }
    ],
    "tags": [
      "不开心/哭泣"
    ],
    "theaterGroupId": "expr-cry"
  },
];
