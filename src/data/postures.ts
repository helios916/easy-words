import { MinimalPairGroup, WordItem } from '../types/vocab';

export const POSTURES_THEATERS: MinimalPairGroup[] = [
  {
    id: 'posture-signal',
    titleCn: '同句剧场 · 表达态度的身体小动作',
    before: 'When asked about the plan, Leo',
    after: 'politely.',
    options: [
      {
        wordId: 'nod',
        conjugated: 'nodded',
        feelingCn: '头上下点动，爽快地表示“同意、明白了”。',
        fullSentence: 'When asked about the plan, Leo nodded politely.',
      },
      {
        wordId: 'shrug',
        conjugated: 'shrugged',
        feelingCn: '向上耸耸肩、摊开手，表示“我也不知道 / 无所谓”。',
        fullSentence: 'When asked about the plan, Leo shrugged.',
      },
      {
        wordId: 'bow',
        conjugated: 'bowed',
        feelingCn: '弯下上半身深深鞠躬，表达敬意、感谢或谢幕。',
        fullSentence: 'After the concert, Leo bowed politely.',
      },
      {
        wordId: "balance",
        conjugated: "balanced",
        feelingCn: "张开双臂轻轻微调，稳稳立在中心线上不倾倒。",
        feelingEn: "Holding arms out wide to stay steady on the line.",
        fullSentence: "She balanced calmly on the beam.",
      },
    ],
  },
  {
    id: 'posture-low',
    titleCn: '同句剧场 · 俯身、下蹲与伸展的不同姿态',
    before: 'In the garden, Maya',
    after: 'next to the flowers.',
    options: [
      {
        wordId: 'crouch',
        conjugated: 'crouched down',
        feelingCn: '屈膝压低身体蹲下来，像小猫准备扑跳或凑近看花。',
        fullSentence: 'In the garden, Maya crouched down next to the flowers.',
      },
      {
        wordId: 'kneel',
        conjugated: 'knelt down',
        feelingCn: '双膝或单膝跪在地上，稳稳地停在低处。',
        fullSentence: 'In the garden, Maya knelt down next to the flowers.',
      },
      {
        wordId: 'lean',
        conjugated: 'leaned over',
        feelingCn: '身体斜斜倾靠或往前探过去看。',
        fullSentence: 'In the garden, Maya leaned over to smell the flowers.',
      },
      {
        wordId: 'stretch',
        conjugated: 'stretched up',
        feelingCn: '高举双臂伸展全身，把筋骨彻底拉开！',
        fullSentence: 'In the garden, Maya stretched up toward the morning sun.',
      },
      {
        wordId: "slouch",
        conjugated: "slouched",
        feelingCn: "肩膀垮下去、背懒洋洋弯成一条松弛弧线。",
        feelingEn: "Drooping low with slumped shoulders and back.",
        fullSentence: "He slouched lazily in the soft chair.",
      },
      {
        wordId: "squat",
        conjugated: "squatted",
        feelingCn: "双膝深弯把重心稳稳降到靠近地面的位置。",
        feelingEn: "Controlled deep knee bend holding a strong base.",
        fullSentence: "She squatted low to lift the box.",
      },
      {
        wordId: "lie",
        conjugated: "lay",
        feelingCn: "整个人水平舒展地平躺下来彻底放松。",
        feelingEn: "Stretched out flat horizontally for total rest.",
        fullSentence: "He lay flat on the sunny grass.",
      },
      {
        wordId: "hunch",
        conjugated: "hunched",
        feelingCn: "肩膀往耳朵缩、上背紧紧拱成一道弯弓。",
        feelingEn: "Curving tight and small over your desk or from cold.",
        fullSentence: "She hunched tightly against the chill.",
      },
    ],
  },
  {
    id: 'posture-jump',
    titleCn: '同句剧场 · 跳起来的三种画风',
    before: 'The playful kid',
    after: 'over the chalk line.',
    options: [
      {
        wordId: 'hop',
        conjugated: 'hopped',
        feelingCn: '单脚轻快地一蹦一跳，或者像小兔子一样短促连跳！',
        fullSentence: 'The playful kid hopped over the chalk line.',
      },
      {
        wordId: 'jump',
        conjugated: 'jumped',
        feelingCn: '双脚同时蹬地垂直跳起来！',
        fullSentence: 'The playful kid jumped over the chalk line.',
      },
      {
        wordId: 'leap',
        conjugated: 'leaped',
        feelingCn: '跨出大大的弧线，像小鹿一样向前飞跃过去！',
        fullSentence: 'The playful kid leaped over the chalk line.',
      },
      {
        wordId: 'spin',
        conjugated: 'spun around',
        feelingCn: '原地快速转了一圈，像小陀螺一样！',
        fullSentence: 'The playful kid spun around happily on the grass.',
      },
      {
        wordId: 'sway',
        conjugated: 'swayed',
        feelingCn: '像海草或听音乐一样左右轻柔摆动身体。',
        fullSentence: 'The playful kid swayed gently to the music.',
      },
      {
        wordId: "duck",
        conjugated: "ducked",
        feelingCn: "看见横杆或飞球瞬间猛地矮身压低头躲过去！",
        feelingEn: "Fast reflexive dip downward to dodge overhead.",
        fullSentence: "He ducked quickly under the branch.",
      },
    ],
  },
];

export const POSTURES_WORDS: WordItem[] = [
  {
    id: 'nod',
    sceneId: 'postures',
    word: 'nod',
    phonetic: '/nɒd/',
    pos: 'v.',
    meaningCn: '点头（同意/打招呼）',
    meaningEn: 'to move your head up and down to say yes or greet someone',
    nuanceTipCn: '头部上下点动表示同意、认可或打招呼；如果是困得直点头叫 nod off（打瞌睡）。',
    spectrumScore: 8,
    tags: ['礼仪微动作'],
    dimensions: [
      { label: '动作幅度', value: 18 },
      { label: '表达态度', value: 92 },
      { label: '能量消耗', value: 10 },
    ],
    collocations: ['nod in agreement', 'nod hello', 'nod off'],
    exampleEn: 'Everyone nodded eagerly when the teacher suggested a field trip.',
    exampleCn: '老师提议去郊游时，大家都激动地点头赞成。',
    theaterGroupId: 'posture-signal',
  },
  {
    id: 'shrug',
    sceneId: 'postures',
    word: 'shrug',
    phonetic: '/ʃrʌɡ/',
    pos: 'v.',
    meaningCn: '耸肩（表示不知道）',
    meaningEn: 'to lift your shoulders up briefly to show you do not know or care',
    nuanceTipCn: '两肩往上一耸再放下，常配上一句 “I don’t know”，非常地道的英文肢体语言。',
    spectrumScore: 16,
    tags: ['礼仪微动作'],
    dimensions: [
      { label: '动作幅度', value: 26 },
      { label: '表达态度', value: 96 },
      { label: '能量消耗', value: 15 },
    ],
    collocations: ['shrug one’s shoulders', 'shrug off', 'give a shrug'],
    exampleEn: 'When I asked where the keys went, he just shrugged.',
    exampleCn: '我问钥匙去哪儿了，他只是耸了耸肩。',
    theaterGroupId: 'posture-signal',
  },
  {
    id: 'lean',
    sceneId: 'postures',
    word: 'lean',
    phonetic: '/liːn/',
    pos: 'v.',
    meaningCn: '倾斜；倚靠',
    meaningEn: 'to bend or tilt your body toward one side or rest against something',
    nuanceTipCn: '身体离开垂直线斜斜倒向一边——可以靠在墙上（lean against），也可以往前凑近听（lean forward）。',
    spectrumScore: 24,
    tags: ['礼仪微动作', '伸展摆动'],
    dimensions: [
      { label: '倾斜角度', value: 82 },
      { label: '放松程度', value: 78 },
      { label: '能量消耗', value: 20 },
    ],
    collocations: ['lean against the wall', 'lean forward', 'lean back'],
    exampleEn: 'He leaned comfortably against the fence to watch the sunset.',
    exampleCn: '他舒舒服服地靠在栅栏上看日落。',
    theaterGroupId: 'posture-low',
  },
  {
    id: 'sway',
    sceneId: 'postures',
    word: 'sway',
    phonetic: '/sweɪ/',
    pos: 'v.',
    meaningCn: '轻柔摇摆',
    meaningEn: 'to move slowly and gently from side to side',
    nuanceTipCn: '像微风里的柳枝或听舒缓音乐的人一样，左右有韵律地慢慢晃动。',
    spectrumScore: 34,
    tags: ['伸展摆动'],
    dimensions: [
      { label: '动作幅度', value: 45 },
      { label: '节奏韵律', value: 95 },
      { label: '柔和度', value: 94 },
    ],
    collocations: ['sway to the music', 'sway in the breeze', 'sway gently'],
    exampleEn: 'The tall palm trees swayed gently in the warm island breeze.',
    exampleCn: '高大的棕榈树在温暖的海风中轻柔摇曳。',
    theaterGroupId: 'posture-jump',
  },
  {
    id: 'bow',
    sceneId: 'postures',
    word: 'bow',
    phonetic: '/baʊ/',
    pos: 'v.',
    meaningCn: '鞠躬',
    meaningEn: 'to bend the top half of your body forward to show respect',
    nuanceTipCn: '注意读音是 /baʊ/（作“蝴蝶结/弓”才读 /bəʊ/）：弯腰低头表示礼貌致意或表演谢幕。',
    spectrumScore: 42,
    tags: ['礼仪微动作'],
    dimensions: [
      { label: '弯腰幅度', value: 84 },
      { label: '礼仪正式感', value: 98 },
      { label: '能量消耗', value: 30 },
    ],
    collocations: ['bow deeply', 'take a bow', 'bow to the audience'],
    exampleEn: 'The young violinist smiled and bowed to the cheering audience.',
    exampleCn: '年轻的小提琴手微笑着向欢呼的观众鞠躬致谢。',
    theaterGroupId: 'posture-signal',
  },
  {
    id: 'stretch',
    sceneId: 'postures',
    word: 'stretch',
    phonetic: '/stretʃ/',
    pos: 'v.',
    meaningCn: '伸展；伸懒腰',
    meaningEn: 'to reach your arms or legs out as far as they can go',
    nuanceTipCn: '早上刚睡醒或运动前把四肢使劲拉长舒展开（stretch out），瞬间放松紧绷的肌肉。',
    spectrumScore: 52,
    tags: ['伸展摆动'],
    dimensions: [
      { label: '肢体展开', value: 98 },
      { label: '舒展放松', value: 94 },
      { label: '能量消耗', value: 40 },
    ],
    collocations: ['stretch your arms', 'stretch before running', 'a big stretch'],
    exampleEn: 'Remember to stretch your legs gently before going for a run.',
    exampleCn: '跑步前记得先轻轻拉伸一下双腿。',
    theaterGroupId: 'posture-low',
  },
  {
    id: 'kneel',
    sceneId: 'postures',
    word: 'kneel',
    phonetic: '/niːl/',
    pos: 'v.',
    meaningCn: '跪下',
    meaningEn: 'to go down so that one or both knees rest on the ground',
    nuanceTipCn: '词根是 knee（膝盖），过去式 knelt。区别于 crouch（脚掌着地蹲着），kneel 是膝盖着地！',
    spectrumScore: 60,
    tags: ['下蹲低姿'],
    dimensions: [
      { label: '重心降低', value: 92 },
      { label: '膝盖着地', value: 100 },
      { label: '稳定性', value: 88 },
    ],
    collocations: ['kneel down', 'kneel on the grass', 'kneel beside'],
    exampleEn: 'She knelt on the soft grass to pet the shy little kitten.',
    exampleCn: '她跪在软软的草地上，去抚摸那只害羞的小猫。',
    theaterGroupId: 'posture-low',
  },
  {
    id: 'crouch',
    sceneId: 'postures',
    word: 'crouch',
    phonetic: '/kraʊtʃ/',
    pos: 'v.',
    meaningCn: '蹲伏；压低身体蹲下',
    meaningEn: 'to bend your knees and lower your body close to the ground',
    nuanceTipCn: '膝盖大幅弯曲、整个人缩成小小一团贴近地面，像躲藏或准备起跳前蓄力。',
    spectrumScore: 68,
    tags: ['下蹲低姿'],
    dimensions: [
      { label: '重心降低', value: 96 },
      { label: '蓄力准备', value: 90 },
      { label: '能量消耗', value: 55 },
    ],
    collocations: ['crouch down', 'crouch behind', 'ready to leap'],
    exampleEn: 'The cat crouched low in the tall grass before chasing the butterfly.',
    exampleCn: '猫咪在追蝴蝶前，在草丛里压低身子蹲伏着。',
    theaterGroupId: 'posture-low',
  },
  {
    id: 'spin',
    sceneId: 'postures',
    word: 'spin',
    phonetic: '/spɪn/',
    pos: 'v.',
    meaningCn: '快速旋转',
    meaningEn: 'to turn round and round very quickly in one spot',
    nuanceTipCn: '像芭蕾舞者或陀螺一样原地高速转圈圈（过去式 spun），不要和缓慢摆动 sway 混啦。',
    spectrumScore: 76,
    tags: ['伸展摆动', '跳跃腾空'],
    dimensions: [
      { label: '旋转速度', value: 98 },
      { label: '动感活力', value: 92 },
      { label: '能量消耗', value: 74 },
    ],
    collocations: ['spin around', 'spin like a top', 'spin in circles'],
    exampleEn: 'The dancer spun gracefully on her toes across the stage.',
    exampleCn: '舞者在舞台上踮起脚尖优雅地旋转。',
    theaterGroupId: 'posture-jump',
  },
  {
    id: 'hop',
    sceneId: 'postures',
    word: 'hop',
    phonetic: '/hɒp/',
    pos: 'v.',
    meaningCn: '单脚跳；小步蹦跳',
    meaningEn: 'to jump on one foot, or make short quick jumps like a frog or rabbit',
    nuanceTipCn: '人与之对应是“单脚蹦跳”（跳房子 hopscotch），对小动物（兔子、麻雀、青蛙）则指短促一蹦一跳！',
    spectrumScore: 84,
    tags: ['跳跃腾空'],
    dimensions: [
      { label: '腾空高度', value: 58 },
      { label: '轻快弹性', value: 94 },
      { label: '单脚/短跳', value: 95 },
    ],
    collocations: ['hop on one foot', 'hop like a bunny', 'hop aboard'],
    exampleEn: 'A tiny green frog hopped onto the wide lily pad.',
    exampleCn: '一只小绿青蛙蹦到了宽宽的睡莲叶上。',
    theaterGroupId: 'posture-jump',
  },
  {
    id: 'jump',
    sceneId: 'postures',
    word: 'jump',
    phonetic: '/dʒʌmp/',
    pos: 'v.',
    meaningCn: '跳；跃起（通用）',
    meaningEn: 'to push yourself off the ground into the air with both legs',
    nuanceTipCn: '最通用的“跳”，双脚同时发力向上跃起，上下高度明显离开地面。',
    spectrumScore: 92,
    tags: ['跳跃腾空'],
    dimensions: [
      { label: '腾空高度', value: 86 },
      { label: '爆发力度', value: 85 },
      { label: '能量消耗', value: 82 },
    ],
    collocations: ['jump up and down', 'jump rope', 'jump with joy'],
    exampleEn: 'The kids jumped excitedly when they saw the snow outside.',
    exampleCn: '看到窗外下雪时，孩子们兴奋地跳了起来。',
    theaterGroupId: 'posture-jump',
  },
  {
    id: 'leap',
    sceneId: 'postures',
    word: 'leap',
    phonetic: '/liːp/',
    pos: 'v.',
    meaningCn: '大跨度飞跃；腾跃',
    meaningEn: 'to make a big, long, energetic jump across a wide space',
    nuanceTipCn: '跳得比 jump 更远、更有弧线和优雅感！常用来飞跃水坑、跨过小溪或栅栏。',
    spectrumScore: 98,
    tags: ['跳跃腾空'],
    dimensions: [
      { label: '跨越距离', value: 100 },
      { label: '腾空弧度', value: 98 },
      { label: '爆发力度', value: 96 },
    ],
    collocations: ['leap over a puddle', 'look before you leap', 'a giant leap'],
    exampleEn: 'The deer leaped effortlessly over the fallen tree trunk.',
    exampleCn: '小鹿轻盈地一跃，越过了倒下的树干。',
    theaterGroupId: 'posture-jump',
  },
  {
    "id": "slouch",
    "word": "slouch",
    "phonetic": "/slaʊtʃ/",
    "pos": "v.",
    "sceneId": "postures",
    "meaningCn": "驼背瘫坐；没精打采",
    "meaningEn": "to sit, stand, or walk with drooping shoulders and a curved lazy back",
    "nuanceTipCn": "坐着玩手机时不知不觉肩膀耷拉、脊背塌成一条弧线。",
    "nuanceTipEn": "Drooping shoulders and collapsing the back lazily.",
    "exampleEn": "Sit up straight and stop slouching over your laptop!",
    "exampleCn": "坐直一点，别再瘫着驼背凑在电脑前啦！",
    "collocations": [
      "slouch in a chair",
      "don’t slouch",
      "lazy slouch"
    ],
    "spectrumScore": 26,
    "dimensions": [
      {
        "label": "放松度",
        "value": 88
      },
      {
        "label": "自信气场",
        "value": 22
      },
      {
        "label": "弯曲度",
        "value": 75
      }
    ],
    "tags": [
      "下蹲低姿"
    ],
    "theaterGroupId": "posture-low"
  },
  {
    "id": "squat",
    "word": "squat",
    "phonetic": "/skwɒt/",
    "pos": "v.",
    "sceneId": "postures",
    "meaningCn": "深蹲；稳蹲",
    "meaningEn": "to bend both knees deeply and lower your hips close to the ground",
    "nuanceTipCn": "健身做深蹲或蹲下来给小朋友系鞋带、稳稳把重心压低。",
    "nuanceTipEn": "Deep two-knee bend lowering hips steadily near the floor.",
    "exampleEn": "Squat down carefully instead of bending your back to lift the box.",
    "exampleCn": "搬箱子时要先稳稳蹲下来，别直接弯腰伤背。",
    "collocations": [
      "deep squat",
      "squat down",
      "hold a squat"
    ],
    "spectrumScore": 54,
    "dimensions": [
      {
        "label": "重心降低",
        "value": 94
      },
      {
        "label": "稳定性",
        "value": 88
      },
      {
        "label": "体力消耗",
        "value": 78
      }
    ],
    "tags": [
      "下蹲低姿"
    ],
    "theaterGroupId": "posture-low"
  },
  {
    "id": "lie",
    "word": "lie",
    "phonetic": "/laɪ/",
    "pos": "v.",
    "sceneId": "postures",
    "meaningCn": "平躺",
    "meaningEn": "to rest flat horizontally on a bed, sofa, or sunny patch of grass",
    "nuanceTipCn": "累了一天整个人横着平摊在沙发或草地上放空休息。",
    "nuanceTipEn": "Resting completely flat horizontally to recharge.",
    "exampleEn": "We love to lie on the grass and watch white clouds float by.",
    "exampleCn": "我们喜欢平躺在草地上看着白云慢慢飘过。",
    "collocations": [
      "lie down",
      "lie flat",
      "past: lay"
    ],
    "spectrumScore": 16,
    "dimensions": [
      {
        "label": "放松度",
        "value": 99
      },
      {
        "label": "重心降低",
        "value": 98
      },
      {
        "label": "体力消耗",
        "value": 5
      }
    ],
    "tags": [
      "伸展摆动"
    ],
    "theaterGroupId": "posture-low"
  },
  {
    "id": "hunch",
    "word": "hunch",
    "phonetic": "/hʌntʃ/",
    "pos": "v.",
    "sceneId": "postures",
    "meaningCn": "弓背缩肩",
    "meaningEn": "to curve your back forward and raise your shoulders tightly around your neck",
    "nuanceTipCn": "天特别冷缩成一团，或埋头赶作业时紧张地弓着背。",
    "nuanceTipEn": "Pulling shoulders up tight and rounding the upper back.",
    "exampleEn": "He hunched over his notebook in the chilly library.",
    "exampleCn": "在微凉的图书馆里，他缩着肩膀弓背埋头记笔记。",
    "collocations": [
      "hunch over",
      "hunch shoulders",
      "cold hunch"
    ],
    "spectrumScore": 38,
    "dimensions": [
      {
        "label": "弯曲度",
        "value": 90
      },
      {
        "label": "放松度",
        "value": 20
      },
      {
        "label": "寒冷反应",
        "value": 76
      }
    ],
    "tags": [
      "下蹲低姿"
    ],
    "theaterGroupId": "posture-low"
  },
  {
    "id": "duck",
    "word": "duck",
    "phonetic": "/dʌk/",
    "pos": "v.",
    "sceneId": "postures",
    "meaningCn": "猛地低头闪避",
    "meaningEn": "to drop your head or body swiftly downward to dodge something coming at you",
    "nuanceTipCn": "迎面飞来一个球或要过矮门框时，“嗖！”一下飞快矮身躲开。",
    "nuanceTipEn": "Quick snap downward to dodge a low beam or flying ball.",
    "exampleEn": "Duck! That low tree branch is right in front of your face.",
    "exampleCn": "快低头！前面那根矮树枝正对着你脸呢！",
    "collocations": [
      "duck down",
      "duck your head",
      "quick duck"
    ],
    "spectrumScore": 74,
    "dimensions": [
      {
        "label": "突然爆发",
        "value": 94
      },
      {
        "label": "速度感",
        "value": 90
      },
      {
        "label": "重心降低",
        "value": 84
      }
    ],
    "tags": [
      "下蹲低姿"
    ],
    "theaterGroupId": "posture-jump"
  },
  {
    "id": "balance",
    "word": "balance",
    "phonetic": "/ˈbæl.əns/",
    "pos": "v.",
    "sceneId": "postures",
    "meaningCn": "保持平衡",
    "meaningEn": "to keep your body steady and upright without tipping over left or right",
    "nuanceTipCn": "像杂技演员走钢丝或单脚站立时左右微晃但稳稳不倒！",
    "nuanceTipEn": "Staying steadily centered upright without tipping over.",
    "exampleEn": "She held her arms out wide to balance on the wooden beam.",
    "exampleCn": "她张开双臂在木头平衡木上稳稳保持平衡。",
    "collocations": [
      "keep balance",
      "lose balance",
      "balance on one foot"
    ],
    "spectrumScore": 62,
    "dimensions": [
      {
        "label": "稳定性",
        "value": 96
      },
      {
        "label": "控制感",
        "value": 95
      },
      {
        "label": "专注度",
        "value": 90
      }
    ],
    "tags": [
      "伸展摆动"
    ],
    "theaterGroupId": "posture-signal"
  },
];
