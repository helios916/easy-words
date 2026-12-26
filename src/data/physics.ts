import { MinimalPairGroup, WordItem } from '../types/vocab';

export const PHYSICS_THEATERS: MinimalPairGroup[] = [
  {
    id: 'phys-water',
    titleCn: '同句剧场 · 在水面漂浮、下沉还是弹跳？',
    before: 'In the experiment, the object',
    after: 'right away.',
    options: [
      {
        wordId: 'float',
        conjugated: 'floated on top',
        feelingCn: '轻飘飘地稳稳浮在水面上，不会往下掉。',
        fullSentence: 'In the experiment, the wooden duck floated on top right away.',
      },
      {
        wordId: 'sink',
        conjugated: 'sank to the bottom',
        feelingCn: '沉甸甸地一路往下沉到水底（过去式 sank）。',
        fullSentence: 'In the experiment, the heavy stone sank to the bottom right away.',
      },
      {
        wordId: 'bounce',
        conjugated: 'bounced up high',
        feelingCn: '碰到硬地面立刻像弹簧一样砰砰弹起！',
        fullSentence: 'In the experiment, the rubber ball bounced up high right away.',
      },
      {
        wordId: 'roll',
        conjugated: 'rolled forward',
        feelingCn: '圆滚滚地沿着地面一直往前滚动。',
        fullSentence: 'In the experiment, the marble rolled forward right away.',
      },
      {
        wordId: "dissolve",
        conjugated: "dissolved",
        feelingCn: "固体方糖在水里慢慢化散直到完全看不见。",
        feelingEn: "Solid crystals slowly disappearing into liquid.",
        fullSentence: "The sugar cube dissolved in tea.",
      },
      {
        wordId: "freeze",
        conjugated: "froze",
        feelingCn: "整块凝固成晶莹剔透、硬邦邦的蓝冰块。",
        feelingEn: "Hardening into a crisp, solid block of ice.",
        fullSentence: "The calm pond froze overnight.",
      },
      {
        wordId: "spill",
        conjugated: "spilled",
        feelingCn: "杯子一歪，里面的水哗啦啦洒成一大摊！",
        feelingEn: "Tipping over and splashing liquid onto the table.",
        fullSentence: "The glass tipped and spilled water.",
      },
    ],
  },
  {
    id: 'phys-shape',
    titleCn: '同句剧场 · 改变物体形状的四种方式',
    before: 'Watch carefully as I',
    after: 'in half.',
    options: [
      {
        wordId: 'bend',
        conjugated: 'bend the ruler',
        feelingCn: '把它掰弯成一道弧线，但没有折出死折痕。',
        fullSentence: 'Watch carefully as I bend the flexible ruler.',
      },
      {
        wordId: 'fold',
        conjugated: 'fold the paper',
        feelingCn: '沿着中线工工整整对折起来，压出清晰折痕。',
        fullSentence: 'Watch carefully as I fold the paper in half.',
      },
      {
        wordId: 'tear',
        conjugated: 'tear the sheet',
        feelingCn: '双手往两边一扯，嘶啦一声把纸撕开！',
        fullSentence: 'Watch carefully as I tear the sheet in half.',
      },
      {
        wordId: 'slice',
        conjugated: 'slice the bread',
        feelingCn: '用刀利落地切下一片片薄薄的片状。',
        fullSentence: 'Watch carefully as I slice the warm loaf of bread.',
      },
      {
        wordId: 'melt',
        conjugated: 'let the ice cube melt',
        feelingCn: '固体慢慢受热融化成一摊水！',
        fullSentence: 'Watch carefully as the ice cube melts into water.',
      },
      {
        wordId: "expand",
        conjugated: "expanded",
        feelingCn: "从中心向四周均匀撑开，越来越大！",
        feelingEn: "Growing outward smoothly into a bigger shape.",
        fullSentence: "The yellow balloon expanded bigger.",
      },
      {
        wordId: "shrink",
        conjugated: "shrank",
        feelingCn: "向内紧紧收缩，比虚线原尺寸小了一大圈！",
        feelingEn: "Contracting tightly smaller inside its old outline.",
        fullSentence: "The wool sweater shrank in hot water.",
      },
    ],
  },
  {
    id: 'phys-break',
    titleCn: '同句剧场 · “弄坏/碎裂”的三个等级',
    before: 'When the ball hit the window, the glass',
    after: 'instantly.',
    options: [
      {
        wordId: 'crack',
        conjugated: 'cracked',
        feelingCn: '表面出现了一道裂纹，但整体还没完全散架！',
        fullSentence: 'When the ball hit the window, the glass cracked instantly.',
      },
      {
        wordId: 'smash',
        conjugated: 'smashed',
        feelingCn: '猛力重击砸烂，发出巨大的撞击碎裂声！',
        fullSentence: 'The falling branch smashed the old flowerpot.',
      },
      {
        wordId: 'shatter',
        conjugated: 'shattered into pieces',
        feelingCn: '哗啦一声彻底炸裂成无数细碎玻璃渣四处飞溅！',
        fullSentence: 'When the ball hit the window, the glass shattered into tiny pieces.',
      },
      {
        wordId: "dent",
        conjugated: "dented",
        feelingCn: "没裂也没碎，只是被硬物砸凹下去一个浅坑。",
        feelingEn: "A shallow hollow dimple pressed in without cracking.",
        fullSentence: "The falling acorn dented the lid.",
      },
    ],
  },
];

export const PHYSICS_WORDS: WordItem[] = [
  {
    id: 'float',
    sceneId: 'physics',
    word: 'float',
    phonetic: '/fləʊt/',
    pos: 'v.',
    meaningCn: '漂浮；浮在水面/空中',
    meaningEn: 'to rest lightly on the surface of water or drift in the air',
    nuanceTipCn: '不管是小黄鸭浮在水面，还是气球、云朵飘在空中，都用 float（和 sink 是反义词）。',
    spectrumScore: 8,
    tags: ['水与弹跳'],
    dimensions: [
      { label: '冲击力度', value: 5 },
      { label: '浮力轻盈', value: 98 },
      { label: '完整保持', value: 100 },
    ],
    collocations: ['float on water', 'float in the air', 'float away'],
    exampleEn: 'The yellow rubber duck floated cheerfully in the bathtub.',
    exampleCn: '黄色小橡皮鸭开心地漂浮在浴缸水面上。',
    theaterGroupId: 'phys-water',
  },
  {
    id: 'melt',
    sceneId: 'physics',
    word: 'melt',
    phonetic: '/melt/',
    pos: 'v.',
    meaningCn: '融化；熔化',
    meaningEn: 'to change slowly from a solid into a liquid because of heat',
    nuanceTipCn: '温度升高时，固体（冰块、黄油、巧克力、雪人）慢慢变软塌下来化成液体。',
    spectrumScore: 16,
    tags: ['形变切割'],
    dimensions: [
      { label: '变化速度', value: 25 },
      { label: '温度影响', value: 98 },
      { label: '形态改变', value: 92 },
    ],
    collocations: ['melt in the sun', 'melt away', 'melt in your mouth'],
    exampleEn: 'The snowman began to melt under the warm spring sun.',
    exampleCn: '在温暖的春阳下，雪人开始慢慢融化了。',
    theaterGroupId: 'phys-shape',
  },
  {
    id: 'sink',
    sceneId: 'physics',
    word: 'sink',
    phonetic: '/sɪŋk/',
    pos: 'v.',
    meaningCn: '下沉；沉入水底',
    meaningEn: 'to go down below the surface of water or mud',
    nuanceTipCn: '比液体重，控制不住地往下沉（过去式 sank）；做名词时 kitchen sink 是“厨房水槽”。',
    spectrumScore: 24,
    tags: ['水与弹跳'],
    dimensions: [
      { label: '下沉重力', value: 96 },
      { label: '变化速度', value: 45 },
      { label: '浮力轻盈', value: 0 },
    ],
    collocations: ['sink to the bottom', 'sink like a stone', 'sink or swim'],
    exampleEn: 'The shiny coin sank straight to the bottom of the wishing well.',
    exampleCn: '闪闪发亮的硬币直直沉到了许愿井底。',
    theaterGroupId: 'phys-water',
  },
  {
    id: 'roll',
    sceneId: 'physics',
    word: 'roll',
    phonetic: '/rəʊl/',
    pos: 'v.',
    meaningCn: '滚动；打滚',
    meaningEn: 'to move across a surface by turning over and over',
    nuanceTipCn: '圆球、车轮或木桶贴着平面一圈圈向前转着移动；也可以指小狗在草地上打滚。',
    spectrumScore: 34,
    tags: ['水与弹跳'],
    dimensions: [
      { label: '旋转滚动', value: 100 },
      { label: '表面贴合', value: 95 },
      { label: '冲击力度', value: 25 },
    ],
    collocations: ['roll down the hill', 'roll a ball', 'roll over'],
    exampleEn: 'The orange rolled off the kitchen table and across the floor.',
    exampleCn: '橘子从厨房桌子上滚落，一路滚过了地板。',
    theaterGroupId: 'phys-water',
  },
  {
    id: 'bounce',
    sceneId: 'physics',
    word: 'bounce',
    phonetic: '/baʊns/',
    pos: 'v.',
    meaningCn: '弹跳；弹回',
    meaningEn: 'to spring quickly back up after hitting a hard surface',
    nuanceTipCn: '重点在“撞到地面立刻反弹回来”，拍篮球（bounce the ball）和蹦床都用它！',
    spectrumScore: 44,
    tags: ['水与弹跳'],
    dimensions: [
      { label: '弹性回弹', value: 100 },
      { label: '动态节奏', value: 92 },
      { label: '冲击力度', value: 45 },
    ],
    collocations: ['bounce a basketball', 'bounce back', 'bounce up and down'],
    exampleEn: 'The bright red ball bounced higher and higher on the court.',
    exampleCn: '亮红色的皮球在球场上越弹越高。',
    theaterGroupId: 'phys-water',
  },
  {
    id: 'bend',
    sceneId: 'physics',
    word: 'bend',
    phonetic: '/bend/',
    pos: 'v.',
    meaningCn: '弯曲；折弯',
    meaningEn: 'to curve something straight so it is no longer flat or straight',
    nuanceTipCn: '变成弧形但不断裂也不压平折痕（比如弯曲吸管、弯铁丝、弯腰 bend down）。',
    spectrumScore: 52,
    tags: ['形变切割'],
    dimensions: [
      { label: '柔韧弧度', value: 95 },
      { label: '破坏程度', value: 10 },
      { label: '用力程度', value: 48 },
    ],
    collocations: ['bend a straw', 'bend without breaking', 'bend over'],
    exampleEn: 'Plastic rulers can bend slightly without snapping in half.',
    exampleCn: '塑料尺子可以稍微弯折而不会从中间折断。',
    theaterGroupId: 'phys-shape',
  },
  {
    id: 'fold',
    sceneId: 'physics',
    word: 'fold',
    phonetic: '/fəʊld/',
    pos: 'v.',
    meaningCn: '折叠；对折',
    meaningEn: 'to bend one part of paper or cloth neatly over another part',
    nuanceTipCn: '叠衣服、折纸飞机都有清晰的“折线边”，把东西整整齐齐收拢变小。',
    spectrumScore: 60,
    tags: ['形变切割'],
    dimensions: [
      { label: '整齐折痕', value: 98 },
      { label: '破坏程度', value: 0 },
      { label: '精细控制', value: 90 },
    ],
    collocations: ['fold a paper plane', 'fold clothes', 'fold in half'],
    exampleEn: 'He folded the square paper carefully to make a paper crane.',
    exampleCn: '他小心翼翼地把方形纸折叠成了一只纸鹤。',
    theaterGroupId: 'phys-shape',
  },
  {
    id: 'slice',
    sceneId: 'physics',
    word: 'slice',
    phonetic: '/slaɪs/',
    pos: 'v.',
    meaningCn: '切成薄片',
    meaningEn: 'to cut food into thin, flat pieces using a sharp knife',
    nuanceTipCn: '切出来的形状是薄薄的一片片（切片面包 sliced bread、切柠檬片），刀法干脆利落。',
    spectrumScore: 70,
    tags: ['形变切割'],
    dimensions: [
      { label: '锋利精准', value: 96 },
      { label: '切片均匀', value: 95 },
      { label: '破坏程度', value: 65 },
    ],
    collocations: ['slice bread', 'slice thinly', 'a slice of cake'],
    exampleEn: 'Dad sliced the fresh watermelon into neat triangles.',
    exampleCn: '爸爸把新鲜的大西瓜切成了整齐的三角片。',
    theaterGroupId: 'phys-shape',
  },
  {
    id: 'tear',
    sceneId: 'physics',
    word: 'tear',
    phonetic: '/teər/',
    pos: 'v.',
    meaningCn: '撕开；扯破',
    meaningEn: 'to pull paper or cloth apart roughly using your hands',
    nuanceTipCn: '注意读音是 /teər/（作“眼泪”才读 /tɪər/）：不用剪刀，直接用手把纸或布扯出毛边撕开。',
    spectrumScore: 78,
    tags: ['形变切割', '破碎破坏'],
    dimensions: [
      { label: '拉扯力度', value: 76 },
      { label: '粗糙裂边', value: 92 },
      { label: '破坏程度', value: 78 },
    ],
    collocations: ['tear open an envelope', 'tear in half', 'tear up'],
    exampleEn: 'She couldn’t wait and tore open the birthday card.',
    exampleCn: '她迫不及待地撕开了生日贺卡的信封。',
    theaterGroupId: 'phys-shape',
  },
  {
    id: 'crack',
    sceneId: 'physics',
    word: 'crack',
    phonetic: '/kræk/',
    pos: 'v.',
    meaningCn: '裂开（出现裂纹）',
    meaningEn: 'to break slightly so narrow lines appear, without falling apart',
    nuanceTipCn: '敲鸡蛋敲出一条缝、冰面裂出纹路、手机屏幕摔裂了但还连在一起，都用 crack！',
    spectrumScore: 86,
    tags: ['破碎破坏'],
    dimensions: [
      { label: '裂纹出现', value: 96 },
      { label: '散架程度', value: 25 },
      { label: '冲击力度', value: 72 },
    ],
    collocations: ['crack an egg', 'a cracked screen', 'crack open'],
    exampleEn: 'The thin ice cracked slightly under the heavy boot.',
    exampleCn: '厚重的靴子踩上去时，薄冰表面裂开了一道纹路。',
    theaterGroupId: 'phys-break',
  },
  {
    id: 'smash',
    sceneId: 'physics',
    word: 'smash',
    phonetic: '/smæʃ/',
    pos: 'v.',
    meaningCn: '猛力砸碎；撞烂',
    meaningEn: 'to break something noisily and violently by hitting or dropping it',
    nuanceTipCn: '强调“带着很大撞击力猛砸下去”的动作与巨响（比如把存钱罐砸开）。',
    spectrumScore: 93,
    tags: ['破碎破坏'],
    dimensions: [
      { label: '冲击力度', value: 98 },
      { label: '声响震动', value: 96 },
      { label: '破坏程度', value: 92 },
    ],
    collocations: ['smash a vase', 'smash into', 'smash open'],
    exampleEn: 'The baseball smashed through the greenhouse window.',
    exampleCn: '棒球猛地砸穿了温室的玻璃窗。',
    theaterGroupId: 'phys-break',
  },
  {
    id: 'shatter',
    sceneId: 'physics',
    word: 'shatter',
    phonetic: '/ˈʃæt.ər/',
    pos: 'v.',
    meaningCn: '粉碎；四分五裂',
    meaningEn: 'to break suddenly into many tiny, sharp pieces',
    nuanceTipCn: '破坏程度最彻底！侧重结果——像玻璃杯掉在瓷砖地上，“哗啦”炸成满地小碎片。',
    spectrumScore: 99,
    tags: ['破碎破坏'],
    dimensions: [
      { label: '碎片散落', value: 100 },
      { label: '破坏程度', value: 100 },
      { label: '突然程度', value: 96 },
    ],
    collocations: ['shatter into pieces', 'shattered glass', 'shatter a dream'],
    exampleEn: 'The glass teacup dropped on the stone floor and shattered.',
    exampleCn: '玻璃茶杯掉在石头地板上，摔得粉碎。',
    theaterGroupId: 'phys-break',
  },
  {
    "id": "expand",
    "word": "expand",
    "phonetic": "/ɪkˈspænd/",
    "pos": "v.",
    "sceneId": "physics",
    "meaningCn": "膨胀；变大",
    "meaningEn": "to grow larger in size, width, or volume from heat, air, or pressure",
    "nuanceTipCn": "气球越吹越大、或者金属受热体积微微变大扩张。",
    "nuanceTipEn": "Swelling steadily outward in size or volume.",
    "exampleEn": "The yellow balloon began to expand as she blew more air in.",
    "exampleCn": "随着她继续吹气，黄色气球开始慢慢膨胀变大。",
    "collocations": [
      "expand outward",
      "heat expands",
      "expand rapidly"
    ],
    "spectrumScore": 68,
    "dimensions": [
      {
        "label": "动作幅度",
        "value": 90
      },
      {
        "label": "体积变化",
        "value": 96
      },
      {
        "label": "变化速度",
        "value": 60
      }
    ],
    "tags": [
      "形变切割"
    ],
    "theaterGroupId": "phys-shape"
  },
  {
    "id": "shrink",
    "word": "shrink",
    "phonetic": "/ʃrɪŋk/",
    "pos": "v.",
    "sceneId": "physics",
    "meaningCn": "收缩；缩水变小",
    "meaningEn": "to become noticeably smaller in size, especially clothes in hot water",
    "nuanceTipCn": "羊毛衣不小心扔进热水烘干机，出来直接缩成小童装！",
    "nuanceTipEn": "Pulling inward to become noticeably smaller than before.",
    "exampleEn": "Wash this wool sweater cold so it doesn’t shrink in the dryer.",
    "exampleCn": "这件羊毛衫要用冷水洗，不然烘干会缩水变小。",
    "collocations": [
      "shrink in wash",
      "shrink inward",
      "past: shrank"
    ],
    "spectrumScore": 52,
    "dimensions": [
      {
        "label": "形态改变",
        "value": 88
      },
      {
        "label": "变化速度",
        "value": 55
      },
      {
        "label": "完整保持",
        "value": 70
      }
    ],
    "tags": [
      "形变切割"
    ],
    "theaterGroupId": "phys-shape"
  },
  {
    "id": "dissolve",
    "word": "dissolve",
    "phonetic": "/dɪˈzɒlv/",
    "pos": "v.",
    "sceneId": "physics",
    "meaningCn": "溶解（化进水里）",
    "meaningEn": "to mix completely into a liquid until the solid disappears evenly",
    "nuanceTipCn": "白糖块或泡腾片丢进温水里，慢慢化开融进整杯水消失不见。",
    "nuanceTipEn": "A solid fading smoothly away into clear water.",
    "exampleEn": "Stir the honey until it dissolves completely in your warm tea.",
    "exampleCn": "把蜂蜜搅匀，直到它完全溶解在热茶里。",
    "collocations": [
      "dissolve in water",
      "dissolve sugar",
      "completely dissolved"
    ],
    "spectrumScore": 38,
    "dimensions": [
      {
        "label": "变化速度",
        "value": 50
      },
      {
        "label": "形态改变",
        "value": 96
      },
      {
        "label": "湿润顺滑",
        "value": 88
      }
    ],
    "tags": [
      "水与弹跳"
    ],
    "theaterGroupId": "phys-water"
  },
  {
    "id": "freeze",
    "word": "freeze",
    "phonetic": "/friːz/",
    "pos": "v.",
    "sceneId": "physics",
    "meaningCn": "结冰；冻结",
    "meaningEn": "to turn from liquid into a hard, cold solid because of very low temperature",
    "nuanceTipCn": "melt 的反义词：水放进冷冻室冻成硬邦邦晶莹透亮的冰块。",
    "nuanceTipEn": "Turning completely solid and icy in freezing cold.",
    "exampleEn": "The backyard pond will freeze overnight when temperatures drop.",
    "exampleCn": "气温骤降后，后院小池塘一夜之间就结冰了。",
    "collocations": [
      "freeze solid",
      "past: froze",
      "freezing cold"
    ],
    "spectrumScore": 32,
    "dimensions": [
      {
        "label": "温度火力",
        "value": 2
      },
      {
        "label": "形态改变",
        "value": 94
      },
      {
        "label": "稳定性",
        "value": 96
      }
    ],
    "tags": [
      "水与弹跳"
    ],
    "theaterGroupId": "phys-water"
  },
  {
    "id": "spill",
    "word": "spill",
    "phonetic": "/spɪl/",
    "pos": "v.",
    "sceneId": "physics",
    "meaningCn": "洒出；打翻泼出",
    "meaningEn": "to accidentally flow or fall out over the edge of a cup or container",
    "nuanceTipCn": "手一歪把满满一杯水或牛奶哗啦一下打翻洒满桌子！",
    "nuanceTipEn": "Accidentally tipping over and splashing out of a cup.",
    "exampleEn": "Oops! Watch your elbow so you don’t spill the juice.",
    "exampleCn": "哎呀！小心胳膊肘别把果汁打翻洒了。",
    "collocations": [
      "spill milk",
      "spill everywhere",
      "past: spilled"
    ],
    "spectrumScore": 76,
    "dimensions": [
      {
        "label": "突然爆发",
        "value": 85
      },
      {
        "label": "动态位移",
        "value": 90
      },
      {
        "label": "安全警示",
        "value": 70
      }
    ],
    "tags": [
      "水与弹跳"
    ],
    "theaterGroupId": "phys-water"
  },
  {
    "id": "dent",
    "word": "dent",
    "phonetic": "/dent/",
    "pos": "v./n.",
    "sceneId": "physics",
    "meaningCn": "凹陷；磕出瘪坑",
    "meaningEn": "to make a small hollow dip on a hard surface without breaking it open",
    "nuanceTipCn": "比 crack（裂纹）和 smash（碎裂）轻得多，金属表面被小球砸瘪一个浅坑。",
    "nuanceTipEn": "Pushing a shallow hollow dimple into metal without cracking it.",
    "exampleEn": "A falling acorn left a tiny dent on the shiny car hood.",
    "exampleCn": "一颗落下的橡果把亮闪闪的车盖磕出了个小瘪坑。",
    "collocations": [
      "small dent",
      "dent the can",
      "pop out a dent"
    ],
    "spectrumScore": 64,
    "dimensions": [
      {
        "label": "破坏程度",
        "value": 45
      },
      {
        "label": "完整保持",
        "value": 85
      },
      {
        "label": "冲击力度",
        "value": 78
      }
    ],
    "tags": [
      "破碎破坏"
    ],
    "theaterGroupId": "phys-break"
  },
];
