import { MinimalPairGroup, WordItem } from '../types/vocab';

export const SPEAKING_THEATERS: MinimalPairGroup[] = [
  {
    id: 'speak-soft',
    titleCn: '同句剧场 · 声音很小或说不清的三种情况',
    before: 'Ben',
    after: 'the answer to himself.',
    options: [
      {
        wordId: 'whisper',
        conjugated: 'whispered',
        feelingCn: '压低气声贴近耳朵说悄悄话，不想被别人听见。',
        fullSentence: 'Ben whispered the secret to his friend.',
      },
      {
        wordId: 'mumble',
        conjugated: 'mumbled',
        feelingCn: '嘴唇几乎没张开、含含糊糊咕哝着，让人听不清。',
        fullSentence: 'Ben mumbled the answer to himself.',
      },
      {
        wordId: 'stutter',
        conjugated: 'stuttered',
        feelingCn: '紧张或结巴了，开头那个音反复卡壳说不出来！',
        fullSentence: 'Ben stuttered nervously when giving the answer.',
      },
      {
        wordId: "murmur",
        conjugated: "murmured",
        feelingCn: "轻柔连贯、像小溪一样低低的说话声。",
        feelingEn: "Soft, gentle low speech—calm and pleasant.",
        fullSentence: "She murmured a gentle thank-you.",
      },
    ],
  },
  {
    id: 'speak-social',
    titleCn: '同句剧场 · 平时聊天的不同氛围',
    before: 'The two neighbors',
    after: 'over the fence.',
    options: [
      {
        wordId: 'speak',
        conjugated: 'spoke politely',
        feelingCn: '最中性、礼貌正常地开口说话交流。',
        fullSentence: 'The two neighbors spoke politely over the fence.',
      },
      {
        wordId: 'chat',
        conjugated: 'chatted happily',
        feelingCn: '毫无压力、开开心心地拉家常闲聊。',
        fullSentence: 'The two neighbors chatted happily over the fence.',
      },
      {
        wordId: 'gossip',
        conjugated: 'gossiped quietly',
        feelingCn: '凑在一起神秘兮兮地聊别人的八卦小道消息！',
        fullSentence: 'The two neighbors gossiped quietly over the fence.',
      },
      {
        wordId: 'argue',
        conjugated: 'argued loudly',
        feelingCn: '意见不合，互不相让地争吵了起来！',
        fullSentence: 'The two neighbors argued loudly over the fence.',
      },
      {
        wordId: "blurt",
        conjugated: "blurted out",
        feelingCn: "没经过大脑刹不住车，一下脱口说漏嘴！",
        feelingEn: "Bursting a secret out suddenly before thinking.",
        fullSentence: "He blurted out the secret surprise.",
      },
      {
        wordId: "praise",
        conjugated: "praised",
        feelingCn: "满脸笑意送上亮晶晶的星星夸奖！",
        feelingEn: "Warm, encouraging words celebrating effort.",
        fullSentence: "The coach praised the hardworking team.",
      },
      {
        wordId: "interrupt",
        conjugated: "interrupted",
        feelingCn: "对方话没说完，一个新气泡直接抢在前面插进来。",
        feelingEn: "Cutting in boldly mid-sentence before they finish.",
        fullSentence: "Sorry, he interrupted mid-sentence.",
      },
    ],
  },
  {
    id: 'speak-loud',
    titleCn: '同句剧场 · 大声喊出来的不同情绪',
    before: 'The fans',
    after: 'from the stadium.',
    options: [
      {
        wordId: 'cheer',
        conjugated: 'cheered',
        feelingCn: '太开心太激动！举起双手齐声喝彩欢呼！',
        fullSentence: 'The fans cheered loudly from the stadium.',
      },
      {
        wordId: 'shout',
        conjugated: 'shouted',
        feelingCn: '为了盖过周围噪音或让远处的人听见，大声呼喊。',
        fullSentence: 'The fans shouted across the noisy stadium.',
      },
      {
        wordId: 'yell',
        conjugated: 'yelled',
        feelingCn: '情绪瞬间爆发、嗓门拉到最大地嘶吼或大叫！',
        fullSentence: 'The coach yelled from the sideline.',
      },
      {
        wordId: "scold",
        conjugated: "scolded",
        feelingCn: "板着脸语气严厉地指出错误一顿训斥。",
        feelingEn: "Firm, angry words calling out a mistake.",
        fullSentence: "Mom scolded him for the messy wall.",
      },
      {
        wordId: "boast",
        conjugated: "boasted",
        feelingCn: "得意洋洋举起大喇叭一个劲儿炫耀自己！",
        feelingEn: "Talking loudly and proudly to show off wins.",
        fullSentence: "He boasted loudly about winning.",
      },
    ],
  },
];

export const SPEAKING_WORDS: WordItem[] = [
  {
    id: 'whisper',
    sceneId: 'speaking',
    word: 'whisper',
    phonetic: '/ˈwɪs.pər/',
    pos: 'v.',
    meaningCn: '耳语；小声说悄悄话',
    meaningEn: 'to speak very softly using breath rather than full voice',
    nuanceTipCn: '几乎不用声带震动，只用气声贴近耳朵说秘密（比如图书馆里、电影院里）。',
    spectrumScore: 10,
    tags: ['轻声/卡壳'],
    dimensions: [
      { label: '音量大小', value: 10 },
      { label: '清晰度', value: 78 },
      { label: '私密感', value: 98 },
    ],
    collocations: ['whisper a secret', 'in a whisper', 'whisper softly'],
    exampleEn: 'She leaned close and whispered a secret in my ear.',
    exampleCn: '她靠过来，贴着我的耳朵小声说了一个秘密。',
    theaterGroupId: 'speak-soft',
  },
  {
    id: 'mumble',
    sceneId: 'speaking',
    word: 'mumble',
    phonetic: '/ˈmʌm.bəl/',
    pos: 'v.',
    meaningCn: '含糊咕哝；嘟囔',
    meaningEn: 'to speak quietly and unclearly so others cannot hear the words',
    nuanceTipCn: '重点在“吐字不清”：嘴巴懒得张开或心里不情愿，嘟嘟囔囔让别人听不明白。',
    spectrumScore: 20,
    tags: ['轻声/卡壳'],
    dimensions: [
      { label: '音量大小', value: 25 },
      { label: '清晰度', value: 15 },
      { label: '情愿程度', value: 25 },
    ],
    collocations: ['mumble an excuse', 'mumble under one’s breath', 'stop mumbling'],
    exampleEn: 'He mumbled an apology and looked down at his shoes.',
    exampleCn: '他低头盯着鞋子，含含糊糊地嘟囔了一句道歉。',
    theaterGroupId: 'speak-soft',
  },
  {
    id: 'stutter',
    sceneId: 'speaking',
    word: 'stutter',
    phonetic: '/ˈstʌt.ər/',
    pos: 'v.',
    meaningCn: '结巴；口吃地说',
    meaningEn: 'to speak with involuntary stops or repeated first sounds',
    nuanceTipCn: '一紧张就卡壳，“W-w-wait...”这样反复重复开头字母。',
    spectrumScore: 30,
    tags: ['轻声/卡壳'],
    dimensions: [
      { label: '音量大小', value: 38 },
      { label: '流畅度', value: 10 },
      { label: '紧张卡顿', value: 96 },
    ],
    collocations: ['stutter nervously', 'start to stutter', 'speak with a stutter'],
    exampleEn: 'I always stutter a little when speaking in front of a huge crowd.',
    exampleCn: '在好多人面前发言时，我总会有点紧张结巴。',
    theaterGroupId: 'speak-soft',
  },
  {
    id: 'speak',
    sceneId: 'speaking',
    word: 'speak',
    phonetic: '/spiːk/',
    pos: 'v.',
    meaningCn: '说话；发言（中性）',
    meaningEn: 'to use your voice to say words or communicate',
    nuanceTipCn: '最基础中性的“说话/讲某种语言”（speak English），音量和语气都平稳得体。',
    spectrumScore: 42,
    tags: ['日常对话'],
    dimensions: [
      { label: '音量大小', value: 50 },
      { label: '清晰度', value: 92 },
      { label: '情绪冲突', value: 15 },
    ],
    collocations: ['speak clearly', 'speak English', 'speak in public'],
    exampleEn: 'Please speak clearly so everyone in the back can hear.',
    exampleCn: '请说清楚一点，好让后排的每个人都能听见。',
    theaterGroupId: 'speak-social',
  },
  {
    id: 'chat',
    sceneId: 'speaking',
    word: 'chat',
    phonetic: '/tʃæt/',
    pos: 'v.',
    meaningCn: '轻松闲聊',
    meaningEn: 'to talk with someone in a friendly, relaxed, informal way',
    nuanceTipCn: '关键词是“轻松、友好、不谈严肃公事”，和朋友喝奶茶闲聊就是 chat。',
    spectrumScore: 52,
    tags: ['日常对话'],
    dimensions: [
      { label: '音量大小', value: 54 },
      { label: '轻松友好', value: 96 },
      { label: '互动来回', value: 94 },
    ],
    collocations: ['chat online', 'have a chat', 'chat with friends'],
    exampleEn: 'We chatted happily about our summer plans over lunch.',
    exampleCn: '吃午饭时我们开心地聊起了暑假计划。',
    theaterGroupId: 'speak-social',
  },
  {
    id: 'gossip',
    sceneId: 'speaking',
    word: 'gossip',
    phonetic: '/ˈɡɒs.ɪp/',
    pos: 'v.',
    meaningCn: '说八卦；闲话',
    meaningEn: 'to talk casually about other people’s private lives or rumors',
    nuanceTipCn: '凑在别人耳边神神秘秘讨论第三者的私事或小道消息，常带点好奇看热闹神态。',
    spectrumScore: 62,
    tags: ['日常对话'],
    dimensions: [
      { label: '音量大小', value: 40 },
      { label: '八卦神秘', value: 98 },
      { label: '互动来回', value: 90 },
    ],
    collocations: ['gossip about', 'office gossip', 'love to gossip'],
    exampleEn: 'It’s not kind to gossip about classmates behind their backs.',
    exampleCn: '在背后说同学的八卦可不太友好哦。',
    theaterGroupId: 'speak-social',
  },
  {
    id: 'argue',
    sceneId: 'speaking',
    word: 'argue',
    phonetic: '/ˈɑːr.ɡjuː/',
    pos: 'v.',
    meaningCn: '争论；吵架',
    meaningEn: 'to speak angrily to someone because you strongly disagree',
    nuanceTipCn: '两个人观点碰撞、互相打断、气呼呼地各执一词（注意不是一个人单方面喊）。',
    spectrumScore: 74,
    tags: ['日常对话', '大声情绪'],
    dimensions: [
      { label: '音量大小', value: 78 },
      { label: '情绪冲突', value: 96 },
      { label: '互动来回', value: 95 },
    ],
    collocations: ['argue about', 'argue with', 'stop arguing'],
    exampleEn: 'The brothers argued over whose turn it was to feed the dog.',
    exampleCn: '两兄弟为了这回该谁喂狗而争论起来。',
    theaterGroupId: 'speak-social',
  },
  {
    id: 'cheer',
    sceneId: 'speaking',
    word: 'cheer',
    phonetic: '/tʃɪər/',
    pos: 'v.',
    meaningCn: '欢呼；加油喝彩',
    meaningEn: 'to shout loudly to show joy, praise, or support',
    nuanceTipCn: '同样很大声，但全是满满的正能量！比如进球时跳起来喊“好棒！”（cheer on 加油）。',
    spectrumScore: 84,
    tags: ['大声情绪'],
    dimensions: [
      { label: '音量大小', value: 88 },
      { label: '开心正能量', value: 100 },
      { label: '气氛感染', value: 98 },
    ],
    collocations: ['cheer loudly', 'cheer for the team', 'cheer up'],
    exampleEn: 'The whole crowd cheered when our school team scored a goal.',
    exampleCn: '校队进球的那一刻，全场观众都沸腾欢呼起来。',
    theaterGroupId: 'speak-loud',
  },
  {
    id: 'shout',
    sceneId: 'speaking',
    word: 'shout',
    phonetic: '/ʃaʊt/',
    pos: 'v.',
    meaningCn: '大喊；呼喊',
    meaningEn: 'to say something in a very loud voice so people can hear you',
    nuanceTipCn: '把声音放到很大！既可以是生气的吼，也可以只是因为隔得太远怕对方听不见。',
    spectrumScore: 92,
    tags: ['大声情绪'],
    dimensions: [
      { label: '音量大小', value: 94 },
      { label: '传播距离', value: 95 },
      { label: '声带用力', value: 90 },
    ],
    collocations: ['shout across the street', 'shout for help', 'shout at'],
    exampleEn: 'I had to shout over the loud music so he could hear me.',
    exampleCn: '音乐声太吵了，我不得不大喊着才能让他听见。',
    theaterGroupId: 'speak-loud',
  },
  {
    id: 'yell',
    sceneId: 'speaking',
    word: 'yell',
    phonetic: '/jel/',
    pos: 'v.',
    meaningCn: '大叫；怒吼',
    meaningEn: 'to shout very loudly, often because of anger, shock, or excitement',
    nuanceTipCn: '比 shout 更尖锐、更有情绪爆发力（生气、吓一跳或极度兴奋时脱口而出的嘶吼）。',
    spectrumScore: 98,
    tags: ['大声情绪'],
    dimensions: [
      { label: '音量大小', value: 100 },
      { label: '情绪爆发', value: 98 },
      { label: '尖锐度', value: 95 },
    ],
    collocations: ['yell out', 'yell at someone', 'let out a yell'],
    exampleEn: 'Wait for me! she yelled as the elevator doors started closing.',
    exampleCn: '“等等我！”电梯门开始关上时她大叫了一声。',
    theaterGroupId: 'speak-loud',
  },
  {
    "id": "murmur",
    "word": "murmur",
    "phonetic": "/ˈmɜːr.mər/",
    "pos": "v.",
    "sceneId": "speaking",
    "meaningCn": "轻声低语；喃喃",
    "meaningEn": "to speak in a very soft, low, continuous gentle voice",
    "nuanceTipCn": "比 mumble（含糊不清）更温柔悦耳，比如在图书馆里轻声说谢谢。",
    "nuanceTipEn": "Soft, low, gentle voice flowing quietly like a brook.",
    "exampleEn": "She murmured a quiet thank-you while everyone was sleeping.",
    "exampleCn": "趁大家都睡着，她轻声低语道了句谢谢。",
    "collocations": [
      "murmur softly",
      "low murmur",
      "gentle murmur"
    ],
    "spectrumScore": 22,
    "dimensions": [
      {
        "label": "音量大小",
        "value": 22
      },
      {
        "label": "柔和度",
        "value": 94
      },
      {
        "label": "友好温度",
        "value": 80
      }
    ],
    "tags": [
      "轻声/卡壳"
    ],
    "theaterGroupId": "speak-soft"
  },
  {
    "id": "blurt",
    "word": "blurt",
    "phonetic": "/blɜːrt/",
    "pos": "v.",
    "sceneId": "speaking",
    "meaningCn": "脱口而出；说漏嘴",
    "meaningEn": "to say something suddenly without thinking first—often a secret!",
    "nuanceTipCn": "忍了半天一着急“啊！”一下把惊喜派对说漏嘴了。",
    "nuanceTipEn": "Accidentally blurting a secret out before thinking.",
    "exampleEn": "Leo blurted out the surprise party plan before dinner.",
    "exampleCn": "利奥晚饭前没忍住，一下把惊喜派对说漏嘴了！",
    "collocations": [
      "blurt out a secret",
      "without thinking",
      "accidentally blurt"
    ],
    "spectrumScore": 74,
    "dimensions": [
      {
        "label": "突然爆发",
        "value": 96
      },
      {
        "label": "控制感",
        "value": 12
      },
      {
        "label": "情绪爆发",
        "value": 82
      }
    ],
    "tags": [
      "日常对话"
    ],
    "theaterGroupId": "speak-social"
  },
  {
    "id": "scold",
    "word": "scold",
    "phonetic": "/skoʊld/",
    "pos": "v.",
    "sceneId": "speaking",
    "meaningCn": "责骂；严厉训斥",
    "meaningEn": "to speak angrily and firmly to someone because they did something wrong",
    "nuanceTipCn": "家长老师板着脸把犯错的小朋友严厉教育一顿。",
    "nuanceTipEn": "Angry, firm lecture correcting someone’s mistake.",
    "exampleEn": "Mom scolded him gently for drawing on the living room wall.",
    "exampleCn": "妈妈因为他往客厅墙上画画而严厉批评了他。",
    "collocations": [
      "scold someone",
      "harsh scold",
      "get scolded"
    ],
    "spectrumScore": 78,
    "dimensions": [
      {
        "label": "情绪冲突",
        "value": 86
      },
      {
        "label": "音量大小",
        "value": 76
      },
      {
        "label": "友好温度",
        "value": 12
      }
    ],
    "tags": [
      "大声情绪"
    ],
    "theaterGroupId": "speak-loud"
  },
  {
    "id": "praise",
    "word": "praise",
    "phonetic": "/preɪz/",
    "pos": "v.",
    "sceneId": "speaking",
    "meaningCn": "夸奖；赞扬",
    "meaningEn": "to express warm admiration and approval for a great job or kindness",
    "nuanceTipCn": "看到孩子主动收拾玩具，开心竖大拇指夸一句“做得真棒！”。",
    "nuanceTipEn": "Warm words cheering someone’s effort or great job.",
    "exampleEn": "The coach praised the whole team for never giving up.",
    "exampleCn": "教练表扬了全队坚持到底、从不放弃。",
    "collocations": [
      "praise warmly",
      "full of praise",
      "high praise"
    ],
    "spectrumScore": 60,
    "dimensions": [
      {
        "label": "开心正能量",
        "value": 98
      },
      {
        "label": "友好温度",
        "value": 96
      },
      {
        "label": "气氛感染",
        "value": 88
      }
    ],
    "tags": [
      "日常对话"
    ],
    "theaterGroupId": "speak-social"
  },
  {
    "id": "interrupt",
    "word": "interrupt",
    "phonetic": "/ˌɪn.təˈrʌpt/",
    "pos": "v.",
    "sceneId": "speaking",
    "meaningCn": "打断（插嘴）",
    "meaningEn": "to start speaking before the other person has finished their sentence",
    "nuanceTipCn": "对方话说一半突然抢过去插嘴，对话气泡直接压在前面！",
    "nuanceTipEn": "Jumping straight in before someone finishes talking.",
    "exampleEn": "Sorry to interrupt, but the meeting starts in two minutes.",
    "exampleCn": "不好意思打断一下，会议两分钟后就要开始了。",
    "collocations": [
      "sorry to interrupt",
      "interrupt someone",
      "don’t interrupt"
    ],
    "spectrumScore": 64,
    "dimensions": [
      {
        "label": "互动来回",
        "value": 90
      },
      {
        "label": "突然度",
        "value": 85
      },
      {
        "label": "情绪冲突",
        "value": 52
      }
    ],
    "tags": [
      "日常对话"
    ],
    "theaterGroupId": "speak-social"
  },
  {
    "id": "boast",
    "word": "boast",
    "phonetic": "/boʊst/",
    "pos": "v.",
    "sceneId": "speaking",
    "meaningCn": "吹嘘；炫耀",
    "meaningEn": "to talk with excessive pride about your own achievements or things",
    "nuanceTipCn": "带着大喇叭得意洋洋地夸自己有多厉害，常含略微调侃或贬义。",
    "nuanceTipEn": "Bragging loudly and proudly about your own big wins.",
    "exampleEn": "He loves to boast about winning the chess game in five moves.",
    "exampleCn": "他总爱炫耀自己五步棋就赢了那盘国际象棋。",
    "collocations": [
      "boast about",
      "loud boast",
      "stop boasting"
    ],
    "spectrumScore": 76,
    "dimensions": [
      {
        "label": "自信气场",
        "value": 92
      },
      {
        "label": "音量大小",
        "value": 78
      },
      {
        "label": "戏剧情绪",
        "value": 85
      }
    ],
    "tags": [
      "大声情绪"
    ],
    "theaterGroupId": "speak-loud"
  },
];
