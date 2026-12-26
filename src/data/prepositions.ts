import { MinimalPairGroup, WordItem } from '../types/vocab';

export const PREPOSITIONS_THEATERS: MinimalPairGroup[] = [
  {
    id: 'prep-static',
    titleCn: '同句剧场 · 在盒子内部、表面还是下方？',
    before: 'The little ball is',
    after: 'the box.',
    options: [
      {
        wordId: 'in',
        conjugated: 'in',
        feelingCn: '在盒子的内部空间里，被四周包裹住。',
        fullSentence: 'The little ball is in the box.',
      },
      {
        wordId: 'on',
        conjugated: 'on',
        feelingCn: '紧贴着停留在盒子的最上方表面。',
        fullSentence: 'The little ball is on the box.',
      },
      {
        wordId: 'under',
        conjugated: 'under',
        feelingCn: '在桌子或物体的正下方躲着。',
        fullSentence: 'The little ball is under the table.',
      },
      {
        wordId: "above",
        conjugated: "above",
        feelingCn: "悬在盒子上方、彼此之间留有明显空隙。",
        feelingEn: "Hovering higher with open space underneath.",
        fullSentence: "The ball floated high above the box.",
      },
      {
        wordId: "below",
        conjugated: "below",
        feelingCn: "安静待在横梁或参照线较低的下方位置。",
        feelingEn: "Positioned cleanly lower than the reference line.",
        fullSentence: "The ball rested low below the shelf.",
      },
      {
        wordId: "between",
        conjugated: "between",
        feelingCn: "左右各一个参照物，刚好卡在两者中间！",
        feelingEn: "Centered neatly between two distinct sides.",
        fullSentence: "The ball stayed right between the two boxes.",
      },
      {
        wordId: "among",
        conjugated: "among",
        feelingCn: "被四周一群（3 个以上）同伴团团围在当中。",
        feelingEn: "Surrounded by a crowd of three or more.",
        fullSentence: "The ball hid brightly among the blue ones.",
      },
    ],
  },
  {
    id: 'prep-cross',
    titleCn: '同句剧场 · 穿过、横跨还是从上方飞过？',
    before: 'The ball moved',
    after: 'the obstacle.',
    options: [
      {
        wordId: 'through',
        conjugated: 'through',
        feelingCn: '钻进立体空间内部再从另一端穿出来（比如隧道、森林）。',
        fullSentence: 'The ball rolled through the tunnel.',
      },
      {
        wordId: 'across',
        conjugated: 'across',
        feelingCn: '沿着平坦表面从这一边横穿到对岸（比如马路、桥面）。',
        fullSentence: 'The ball rolled across the bridge.',
      },
      {
        wordId: 'over',
        conjugated: 'over',
        feelingCn: '不接触障碍物，在空中划出弧线越过去！',
        fullSentence: 'The ball jumped over the hurdle.',
      },
      {
        wordId: 'along',
        conjugated: 'along',
        feelingCn: '顺着一条长长的线或边缘一直往前走（比如小路、河岸）。',
        fullSentence: 'The ball rolled along the path.',
      },
      {
        wordId: 'around',
        conjugated: 'around',
        feelingCn: '围着中心物体转圈或绕道过去。',
        fullSentence: 'The ball rolled around the pillar.',
      },
      {
        wordId: 'past',
        conjugated: 'past',
        feelingCn: '从旁边擦身经过，继续往前走不作停留。',
        fullSentence: 'The ball rolled past the signpost.',
      },
      {
        wordId: "toward",
        conjugated: "toward",
        feelingCn: "锁定目标方向，一步步拉近距离但尚未到达。",
        feelingEn: "Moving steadily closer in one clear direction.",
        fullSentence: "The ball rolled steadily toward the box.",
      },
    ],
  },
  {
    id: 'prep-inout',
    titleCn: '同句剧场 · 进去、出来还是跳上去？',
    before: 'The ball bounced',
    after: 'the target.',
    options: [
      {
        wordId: 'into',
        conjugated: 'into',
        feelingCn: '动态过程：从外面的世界一路落进盒子里（强调“进”的轨迹）。',
        fullSentence: 'The ball bounced into the box.',
      },
      {
        wordId: 'out-of',
        conjugated: 'out of',
        feelingCn: '动态过程：从盒子内部弹跳出来（和 into 刚好相反）。',
        fullSentence: 'The ball bounced out of the box.',
      },
      {
        wordId: 'onto',
        conjugated: 'onto',
        feelingCn: '动态过程：从低处一跃而起，落到台阶或桌面上。',
        fullSentence: 'The ball bounced onto the platform.',
      },
      {
        wordId: "off",
        conjugated: "off",
        feelingCn: "离开原本贴着的表面向下掉落脱离。",
        feelingEn: "Separating away and dropping from a top surface.",
        fullSentence: "The ball bounced cleanly off the table.",
      },
    ],
  },
];

export const PREPOSITIONS_WORDS: WordItem[] = [
  {
    id: 'in',
    sceneId: 'prepositions',
    word: 'in',
    phonetic: '/ɪn/',
    pos: 'prep.',
    meaningCn: '在…里面',
    meaningEn: 'inside a container, room, or enclosed space',
    nuanceTipCn: '强调静态位置“已经被包在空间里面”，对比强调进入过程的 into。',
    spectrumScore: 10,
    tags: ['静态位置'],
    dimensions: [
      { label: '动态位移', value: 10 },
      { label: '空间包围', value: 96 },
      { label: '表面接触', value: 50 },
    ],
    collocations: ['in the box', 'in the room', 'in my pocket'],
    exampleEn: 'The cozy cat is sleeping in the cardboard box.',
    exampleCn: '那只惬意的小猫正睡在纸盒子里。',
    theaterGroupId: 'prep-static',
  },
  {
    id: 'on',
    sceneId: 'prepositions',
    word: 'on',
    phonetic: '/ɒn/',
    pos: 'prep.',
    meaningCn: '在…上面（接触表面）',
    meaningEn: 'resting on top of and touching a surface',
    nuanceTipCn: '关键在于“有接触支撑”！如果悬空在上方不碰着，就要用 over 或 above。',
    spectrumScore: 16,
    tags: ['静态位置'],
    dimensions: [
      { label: '动态位移', value: 10 },
      { label: '表面接触', value: 100 },
      { label: '高度感', value: 60 },
    ],
    collocations: ['on the table', 'on the wall', 'on the floor'],
    exampleEn: 'There is a red apple on the wooden desk.',
    exampleCn: '木书桌上放着一个红苹果。',
    theaterGroupId: 'prep-static',
  },
  {
    id: 'under',
    sceneId: 'prepositions',
    word: 'under',
    phonetic: '/ˈʌn.dər/',
    pos: 'prep.',
    meaningCn: '在…下面',
    meaningEn: 'directly below or covered by something',
    nuanceTipCn: '位于某物体的正下方，上方有东西遮挡着（如躲在桌子下、树荫下）。',
    spectrumScore: 22,
    tags: ['静态位置'],
    dimensions: [
      { label: '动态位移', value: 10 },
      { label: '遮挡感', value: 92 },
      { label: '位置高低', value: 15 },
    ],
    collocations: ['under the table', 'under the tree', 'under the bed'],
    exampleEn: 'My sneakers are hiding under the bed.',
    exampleCn: '我的运动鞋躲在床底下。',
    theaterGroupId: 'prep-static',
  },
  {
    id: 'into',
    sceneId: 'prepositions',
    word: 'into',
    phonetic: '/ˈɪn.tuː/',
    pos: 'prep.',
    meaningCn: '进入…里面（动态）',
    meaningEn: 'moving from outside to the inside of a space',
    nuanceTipCn: 'in + to 的组合！一定要有“从外部进到内部”的移动轨迹，不只是呆在里面。',
    spectrumScore: 40,
    tags: ['进出跨越'],
    dimensions: [
      { label: '动态位移', value: 85 },
      { label: '空间包围', value: 88 },
      { label: '向内趋势', value: 98 },
    ],
    collocations: ['jump into', 'walk into the room', 'pour into'],
    exampleEn: 'The frog hopped straight into the pond.',
    exampleCn: '青蛙直接跳进了池塘里。',
    theaterGroupId: 'prep-inout',
  },
  {
    id: 'out-of',
    sceneId: 'prepositions',
    word: 'out of',
    phonetic: '/ˈaʊt əv/',
    pos: 'prep.',
    meaningCn: '从…出来（动态）',
    meaningEn: 'moving from the inside of something to the outside',
    nuanceTipCn: '和 into 是一对完美反义词：起点在里面，终点跑到外面去了。',
    spectrumScore: 48,
    tags: ['进出跨越'],
    dimensions: [
      { label: '动态位移', value: 85 },
      { label: '向外趋势', value: 98 },
      { label: '脱离感', value: 90 },
    ],
    collocations: ['get out of', 'jump out of', 'run out of'],
    exampleEn: 'A little bird flew out of the open cage.',
    exampleCn: '一只小鸟从敞开的笼子里飞了出来。',
    theaterGroupId: 'prep-inout',
  },
  {
    id: 'onto',
    sceneId: 'prepositions',
    word: 'onto',
    phonetic: '/ˈɒn.tuː/',
    pos: 'prep.',
    meaningCn: '跳到/放到…上面（动态）',
    meaningEn: 'moving to a position on top of a surface',
    nuanceTipCn: 'on + to 的组合！强调“原本不在上面，动着动着落到了表面上”。',
    spectrumScore: 56,
    tags: ['进出跨越'],
    dimensions: [
      { label: '动态位移', value: 82 },
      { label: '表面接触', value: 94 },
      { label: '上升弧度', value: 78 },
    ],
    collocations: ['jump onto the sofa', 'climb onto', 'step onto'],
    exampleEn: 'The cat leaped gracefully onto the windowsill.',
    exampleCn: '猫咪优雅地一跃跳上了窗台。',
    theaterGroupId: 'prep-inout',
  },
  {
    id: 'over',
    sceneId: 'prepositions',
    word: 'over',
    phonetic: '/ˈəʊ.vər/',
    pos: 'prep.',
    meaningCn: '越过；在…正上方飞过',
    meaningEn: 'above and across from one side to the other without touching',
    nuanceTipCn: '像彩虹或跨栏一样，在空中划出弧线从障碍物正上方翻过去。',
    spectrumScore: 66,
    tags: ['进出跨越', '路径轨迹'],
    dimensions: [
      { label: '动态位移', value: 90 },
      { label: '弧线高度', value: 96 },
      { label: '表面接触', value: 0 },
    ],
    collocations: ['jump over', 'fly over', 'over the rainbow'],
    exampleEn: 'The agile dog jumped cleanly over the fence.',
    exampleCn: '敏捷的小狗干脆利落地越过了栅栏。',
    theaterGroupId: 'prep-cross',
  },
  {
    id: 'across',
    sceneId: 'prepositions',
    word: 'across',
    phonetic: '/əˈkrɒs/',
    pos: 'prep.',
    meaningCn: '横过；穿过表面',
    meaningEn: 'from one side to the other side of a flat area',
    nuanceTipCn: '沿着一个“平面”（街道、广场、河面、桥面）从这头横穿到另一头。',
    spectrumScore: 74,
    tags: ['进出跨越', '路径轨迹'],
    dimensions: [
      { label: '动态位移', value: 92 },
      { label: '表面接触', value: 90 },
      { label: '横跨感', value: 98 },
    ],
    collocations: ['walk across the street', 'swim across', 'across the bridge'],
    exampleEn: 'Always look both ways before walking across the road.',
    exampleCn: '横过马路前一定要先看看左右两边。',
    theaterGroupId: 'prep-cross',
  },
  {
    id: 'through',
    sceneId: 'prepositions',
    word: 'through',
    phonetic: '/θruː/',
    pos: 'prep.',
    meaningCn: '穿过（立体内部）',
    meaningEn: 'from one end or side of an enclosed space to the other',
    nuanceTipCn: '最常和 across 搞混！across 走平面，而 through 必须“钻进三维立体空间里穿过去”（隧道、森林、门洞）。',
    spectrumScore: 82,
    tags: ['进出跨越', '路径轨迹'],
    dimensions: [
      { label: '动态位移', value: 94 },
      { label: '立体穿透', value: 100 },
      { label: '空间包围', value: 90 },
    ],
    collocations: ['go through the tunnel', 'walk through the forest', 'look through'],
    exampleEn: 'The train zoomed swiftly through the mountain tunnel.',
    exampleCn: '火车飞快地穿过了山间隧道。',
    theaterGroupId: 'prep-cross',
  },
  {
    id: 'along',
    sceneId: 'prepositions',
    word: 'along',
    phonetic: '/əˈlɒŋ/',
    pos: 'prep.',
    meaningCn: '沿着（某条线）',
    meaningEn: 'following a line, road, or edge continuously',
    nuanceTipCn: '不横切也不穿洞，而是顺着一条狭长的路、河岸或海岸线一直往前走。',
    spectrumScore: 88,
    tags: ['路径轨迹'],
    dimensions: [
      { label: '动态位移', value: 88 },
      { label: '平行贴合', value: 98 },
      { label: '连续长度', value: 94 },
    ],
    collocations: ['walk along the river', 'along the path', 'drive along'],
    exampleEn: 'We rode our bikes along the sunny beach road.',
    exampleCn: '我们沿着阳光明媚的海滨小路骑车。',
    theaterGroupId: 'prep-cross',
  },
  {
    id: 'past',
    sceneId: 'prepositions',
    word: 'past',
    phonetic: '/pɑːst/',
    pos: 'prep.',
    meaningCn: '经过；路过',
    meaningEn: 'up to and beyond a person or place without stopping',
    nuanceTipCn: '侧重“从旁边擦身走过去，把它甩在身后”，比如走过面包店却没进去。',
    spectrumScore: 93,
    tags: ['路径轨迹'],
    dimensions: [
      { label: '动态位移', value: 95 },
      { label: '旁路擦过', value: 96 },
      { label: '表面接触', value: 25 },
    ],
    collocations: ['walk past', 'drive past the school', 'fly past'],
    exampleEn: 'The red bus rolled right past our stop.',
    exampleCn: '红色公交车直接开过了我们那一站。',
    theaterGroupId: 'prep-cross',
  },
  {
    id: 'around',
    sceneId: 'prepositions',
    word: 'around',
    phonetic: '/əˈraʊnd/',
    pos: 'prep.',
    meaningCn: '围绕；绕着…走',
    meaningEn: 'moving in a circle or curved path outside something',
    nuanceTipCn: '围着中心物体画圈，或者为了避开障碍物绕弯过去。',
    spectrumScore: 98,
    tags: ['路径轨迹'],
    dimensions: [
      { label: '动态位移', value: 92 },
      { label: '环绕弧度', value: 100 },
      { label: '中心围绕', value: 95 },
    ],
    collocations: ['run around the track', 'around the corner', 'around the world'],
    exampleEn: 'The kids chased each other around the big oak tree.',
    exampleCn: '孩子们围着那棵大橡树互相追逐。',
    theaterGroupId: 'prep-cross',
  },
  {
    "id": "above",
    "word": "above",
    "phonetic": "/əˈbʌv/",
    "pos": "prep.",
    "sceneId": "prepositions",
    "meaningCn": "在……上方（不接触）",
    "meaningEn": "higher than something else, with clear space in between",
    "nuanceTipCn": "和 on（紧贴表面）不同，above 强调悬在正上方、中间有空隙。",
    "nuanceTipEn": "Higher than another object without touching its surface.",
    "exampleEn": "A cheerful paper lantern floated above the wooden box.",
    "exampleCn": "一盏可爱的纸灯笼漂浮在木箱上方。",
    "collocations": [
      "above the clouds",
      "float above",
      "above eye level"
    ],
    "spectrumScore": 24,
    "dimensions": [
      {
        "label": "高度感",
        "value": 94
      },
      {
        "label": "表面接触",
        "value": 5
      },
      {
        "label": "动态位移",
        "value": 15
      }
    ],
    "tags": [
      "静态位置"
    ],
    "theaterGroupId": "prep-static"
  },
  {
    "id": "below",
    "word": "below",
    "phonetic": "/bɪˈloʊ/",
    "pos": "prep.",
    "sceneId": "prepositions",
    "meaningCn": "在……下方（较低处）",
    "meaningEn": "at a lower level or position than something else",
    "nuanceTipCn": "表示海拔、温度或楼层位置低于某个参照物。",
    "nuanceTipEn": "Lower in height, level, or position than a reference.",
    "exampleEn": "The temperature dropped below zero during the night.",
    "exampleCn": "夜里气温降到了零度以下。",
    "collocations": [
      "below zero",
      "below the line",
      "far below"
    ],
    "spectrumScore": 20,
    "dimensions": [
      {
        "label": "位置高低",
        "value": 95
      },
      {
        "label": "表面接触",
        "value": 10
      },
      {
        "label": "高度感",
        "value": 12
      }
    ],
    "tags": [
      "静态位置"
    ],
    "theaterGroupId": "prep-static"
  },
  {
    "id": "between",
    "word": "between",
    "phonetic": "/bɪˈtwiːn/",
    "pos": "prep.",
    "sceneId": "prepositions",
    "meaningCn": "在两者之间",
    "meaningEn": "in the middle space separating two distinct things or people",
    "nuanceTipCn": "明确被“两个”东西一左一右夹在中间（超过两个用 among）。",
    "nuanceTipEn": "Right in the middle space between two separate objects.",
    "exampleEn": "The purple ball hovered right between the two boxes.",
    "exampleCn": "紫色小球正好停在两个箱子的正中间。",
    "collocations": [
      "between two boxes",
      "between A and B",
      "sit between"
    ],
    "spectrumScore": 22,
    "dimensions": [
      {
        "label": "空间包围",
        "value": 78
      },
      {
        "label": "精准度",
        "value": 92
      },
      {
        "label": "稳定性",
        "value": 90
      }
    ],
    "tags": [
      "静态位置"
    ],
    "theaterGroupId": "prep-static"
  },
  {
    "id": "among",
    "word": "among",
    "phonetic": "/əˈmʌŋ/",
    "pos": "prep.",
    "sceneId": "prepositions",
    "meaningCn": "在三者及以上之中",
    "meaningEn": "surrounded by or included inside a group of three or more things",
    "nuanceTipCn": "当周围是一群人、一片树林或好多球（≥3 个）时用 among。",
    "nuanceTipEn": "Surrounded inside a group of three or more items.",
    "exampleEn": "The purple ball stood out brightly among the blue ones.",
    "exampleCn": "紫色小球在一群蓝球中间显得格外显眼。",
    "collocations": [
      "among friends",
      "among the trees",
      "stand out among"
    ],
    "spectrumScore": 26,
    "dimensions": [
      {
        "label": "空间包围",
        "value": 95
      },
      {
        "label": "密度覆盖",
        "value": 85
      },
      {
        "label": "视觉辨识",
        "value": 80
      }
    ],
    "tags": [
      "静态位置"
    ],
    "theaterGroupId": "prep-static"
  },
  {
    "id": "toward",
    "word": "toward",
    "phonetic": "/tɔːrd/",
    "pos": "prep.",
    "sceneId": "prepositions",
    "meaningCn": "朝向……移动",
    "meaningEn": "in the direction of something, getting closer without yet arriving",
    "nuanceTipCn": "重点在“朝向那个方向靠近”，并不保证已经撞到或进去了。",
    "nuanceTipEn": "Heading in the direction of a target, closing the gap.",
    "exampleEn": "The ball rolled steadily toward the tall purple box.",
    "exampleCn": "小球稳稳地朝那个高高的紫色箱子滚过去。",
    "collocations": [
      "walk toward",
      "move toward",
      "head toward"
    ],
    "spectrumScore": 64,
    "dimensions": [
      {
        "label": "向内趋势",
        "value": 88
      },
      {
        "label": "动态位移",
        "value": 82
      },
      {
        "label": "方向感",
        "value": 96
      }
    ],
    "tags": [
      "路径轨迹"
    ],
    "theaterGroupId": "prep-cross"
  },
  {
    "id": "off",
    "word": "off",
    "phonetic": "/ɒf/",
    "pos": "prep.",
    "sceneId": "prepositions",
    "meaningCn": "从……表面落下/脱离",
    "meaningEn": "away from and no longer touching a surface you were on",
    "nuanceTipCn": "onto 的反义词：本来站在箱子上，结果掉了下去脱离表面。",
    "nuanceTipEn": "Moving away from a surface—the opposite of onto.",
    "exampleEn": "The toy ball bounced straight off the table edge.",
    "exampleCn": "玩具球一下子从桌沿边弹掉下去了。",
    "collocations": [
      "fall off",
      "take off",
      "jump off"
    ],
    "spectrumScore": 70,
    "dimensions": [
      {
        "label": "脱离感",
        "value": 98
      },
      {
        "label": "重力感",
        "value": 85
      },
      {
        "label": "动态位移",
        "value": 88
      }
    ],
    "tags": [
      "进出跨越"
    ],
    "theaterGroupId": "prep-inout"
  },
];
