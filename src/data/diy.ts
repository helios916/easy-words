import { MinimalPairGroup, WordItem } from '../types/vocab';

export const DIY_THEATERS: MinimalPairGroup[] = [
  {
    id: 'diy-measure',
    titleCn: '同句剧场 · 动工前的测量、校平与夹紧',
    titleEn: 'Sentence Theater · Measure, Level & Clamp',
    before: 'Before cutting the wooden shelf, Dad',
    after: 'so everything fit neatly.',
    options: [
      {
        wordId: 'measure',
        conjugated: 'measured the width',
        feelingCn: '拉出黄卷尺量准长宽厘米数！',
        feelingEn: 'Pulling out a yellow tape measure to get exact lengths.',
        fullSentence: 'Before cutting the wooden shelf, Dad measured the width so everything fit neatly.',
      },
      {
        wordId: 'level',
        conjugated: 'leveled the shelf',
        feelingCn: '放上气泡水平尺检查，确保左高右低一点不歪！',
        feelingEn: 'Checking the bubble spirit level so it sits perfectly flat.',
        fullSentence: 'When hanging the wooden shelf, Dad leveled it so everything sat flat.',
      },
      {
        wordId: 'clamp',
        conjugated: 'clamped the boards tight',
        feelingCn: '用 C 形夹钳把两块木板紧紧夹牢不让它乱晃。',
        feelingEn: 'Squeezing a C-clamp tight to hold boards steady.',
        fullSentence: 'Before cutting the wooden shelf, Dad clamped the boards tight.',
      },
      {
        wordId: "wrench",
        conjugated: "wrenched",
        feelingCn: "开口金属扳手卡住六角螺母，用力转动紧固。",
        feelingEn: "Open-jaw metal tool turning nuts tightly.",
        fullSentence: "He wrenched the loose bolt firmly back into place.",
      },
      {
        wordId: "bolt",
        conjugated: "bolted",
        feelingCn: "粗壮结实的六角螺栓，稳稳锁住承重结构。",
        feelingEn: "Heavy hex-headed fastener for strong joints.",
        fullSentence: "She bolted both wooden beams tightly together.",
      },
    ],
  },
  {
    id: 'diy-build',
    titleCn: '同句剧场 · 锯、钻孔、拧螺丝、敲锤与打磨',
    titleEn: 'Sentence Theater · Saw, Drill, Screw, Hammer & Sand',
    before: 'Building the birdhouse, Leo',
    after: 'with real focus.',
    options: [
      {
        wordId: 'saw',
        conjugated: 'sawed the pine plank',
        feelingCn: '拿着锯子一推一拉，把长木板锯断成两截！',
        feelingEn: 'Pushing and pulling a toothed saw across wood.',
        fullSentence: 'Building the birdhouse, Leo sawed the pine plank with real focus.',
      },
      {
        wordId: 'drill',
        conjugated: 'drilled two small holes',
        feelingCn: '电钻高速旋转嗡嗡往木头里钻出圆孔！',
        feelingEn: 'Spinning a drill bit straight into wood to bore neat holes.',
        fullSentence: 'Building the birdhouse, Leo drilled two small holes with real focus.',
      },
      {
        wordId: 'screw',
        conjugated: 'screwed the roof on',
        feelingCn: '用螺丝刀转圈把带螺纹的螺丝拧进去固定牢。',
        feelingEn: 'Turning a screwdriver clockwise to lock boards tightly.',
        fullSentence: 'Building the birdhouse, Leo screwed the roof on with real focus.',
      },
      {
        wordId: 'hammer',
        conjugated: 'hammered the nails in',
        feelingCn: '举起铁锤咚咚几下把钉子直接砸进木头里！',
        feelingEn: 'Swinging a hammer down with solid strikes onto nails.',
        fullSentence: 'Building the birdhouse, Leo hammered the nails in with real focus.',
      },
      {
        wordId: 'sand',
        conjugated: 'sanded the rough edges',
        feelingCn: '拿砂纸来回打磨木刺毛边，摸起来丝滑不扎手！',
        feelingEn: 'Rubbing gritty sandpaper back and forth until silky smooth.',
        fullSentence: 'Building the birdhouse, Leo sanded the rough edges with real focus.',
      },
      {
        wordId: "file",
        conjugated: "filed",
        feelingCn: "拿带纹路的金属锉刀把锋利毛刺来回磨平。",
        feelingEn: "Smoothing sharp metal or wood edges with a bar.",
        fullSentence: "She filed the sharp corner smooth.",
      },
      {
        wordId: "solder",
        conjugated: "soldered",
        feelingCn: "烫热的电烙铁点化焊锡，把电路稳稳焊在一起！",
        feelingEn: "Fusing tiny wires with a hot soldering tip.",
        fullSentence: "He soldered the tiny wire cleanly onto the board.",
      },
    ],
  },
  {
    id: 'diy-fix',
    titleCn: '同句剧场 · 粘、贴、撬与打补丁修补',
    titleEn: 'Sentence Theater · Glue, Tape, Pry & Patch',
    before: 'To fix the broken toy box, Maya',
    after: 'in five minutes.',
    options: [
      {
        wordId: 'glue',
        conjugated: 'glued the handle back on',
        feelingCn: '挤上强力胶水把断开的地方紧紧粘合在一起。',
        feelingEn: 'Squeezing liquid glue to bond broken parts firmly.',
        fullSentence: 'To fix the broken toy box, Maya glued the handle back on.',
      },
      {
        wordId: 'tape',
        conjugated: 'taped the box shut',
        feelingCn: '撕一段透明胶带啪地贴上封口固定！',
        feelingEn: 'Pressing a sticky strip of tape cleanly across a seam.',
        fullSentence: 'To fix the torn cardboard box, Maya taped it shut cleanly.',
      },
      {
        wordId: 'pry',
        conjugated: 'pried the tight lid open',
        feelingCn: '用扁起子或撬棍伸进缝隙借力撬开！',
        feelingEn: 'Wedging a flat tool under a tight lid and levering it up.',
        fullSentence: 'To open the stuck paint can, Maya pried the lid open carefully.',
      },
      {
        wordId: 'patch',
        conjugated: 'patched the hole',
        feelingCn: '找一块同款补丁贴上去盖住破洞完美修复！',
        feelingEn: 'Covering a hole neatly with a sturdy patch piece.',
        fullSentence: 'To fix the punctured bike tube, Maya patched the hole in five minutes.',
      },
      {
        wordId: "paint",
        conjugated: "painted",
        feelingCn: "滚筒刷来回滑动，把墙面均匀刷上新颜色。",
        feelingEn: "Rolling fresh color smoothly across the wall.",
        fullSentence: "They painted the sunny wall warm cream.",
      },
      {
        wordId: "caulk",
        conjugated: "caulked",
        feelingCn: "沿墙缝挤出一道平整光滑的白色防水密封胶。",
        feelingEn: "Running a neat waterproof bead along a gap.",
        fullSentence: "He caulked the neat seam along the sink.",
      },
    ],
  },
];

export const DIY_WORDS: WordItem[] = [
  {
    id: 'measure',
    sceneId: 'diy',
    word: 'measure',
    phonetic: '/ˈmeʒ.ər/',
    pos: 'v.',
    meaningCn: '测量（量尺寸）',
    meaningEn: 'to find the exact length, width, or size using a ruler or tape',
    nuanceTipCn: '木工名言 “Measure twice, cut once”（量两次，切一次），动手前拉卷尺量准尺寸绝不翻车！',
    nuanceTipEn: 'Old carpenter rule: "Measure twice, cut once" — tape measure first!',
    spectrumScore: 8,
    tags: ['测量固定'],
    dimensions: [
      { label: '精准测量', value: 100 },
      { label: '物理冲击', value: 0 },
      { label: '工具力度', value: 10 },
    ],
    collocations: ['tape measure', 'measure twice', 'measure the length'],
    exampleEn: 'Measure the doorway carefully before buying a new bookshelf.',
    exampleCn: '买新书架前先把门口尺寸量准了。',
    theaterGroupId: 'diy-measure',
  },
  {
    id: 'level',
    sceneId: 'diy',
    word: 'level',
    phonetic: '/ˈlev.əl/',
    pos: 'v.',
    meaningCn: '调平；用水平尺测平',
    meaningEn: 'to check and adjust something so it is completely flat and horizontal',
    nuanceTipCn: '挂画或装隔板最怕挂歪！放上带绿色水泡的水平尺（spirit level），小气泡停正中间就是完全水平啦。',
    nuanceTipEn: 'Bubble right between the two center lines = perfectly flat and straight.',
    spectrumScore: 16,
    tags: ['测量固定'],
    dimensions: [
      { label: '精准测量', value: 98 },
      { label: '水平校准', value: 100 },
      { label: '物理冲击', value: 5 },
    ],
    collocations: ['spirit level', 'level the shelf', 'bubble level'],
    exampleEn: 'Check the bubble level so the picture frame hangs perfectly straight.',
    exampleCn: '看看水平尺上的小气泡，保证相框挂得笔直不歪。',
    theaterGroupId: 'diy-measure',
  },
  {
    id: 'tape',
    sceneId: 'diy',
    word: 'tape',
    phonetic: '/teɪp/',
    pos: 'v.',
    meaningCn: '用胶带粘住/封口',
    meaningEn: 'to stick or fasten two things together using adhesive tape',
    nuanceTipCn: '区别于涂液体胶水 glue：tape 是直接扯一卷有粘性的胶带纸啪地贴上去封箱或固定海报！',
    nuanceTipEn: 'Fastening with sticky strips from a roll — vs. liquid glue.',
    spectrumScore: 24,
    tags: ['粘贴修补'],
    dimensions: [
      { label: '快捷方便', value: 98 },
      { label: '工具力度', value: 20 },
      { label: '修补贴合', value: 86 },
    ],
    collocations: ['duct tape', 'tape a box', 'tape a poster up'],
    exampleEn: 'Tape the moving boxes tightly so nothing spills out in the truck.',
    exampleCn: '用胶带把搬家纸箱封紧，免得车上晃出来。',
    theaterGroupId: 'diy-fix',
  },
  {
    id: 'glue',
    sceneId: 'diy',
    word: 'glue',
    phonetic: '/ɡluː/',
    pos: 'v.',
    meaningCn: '用胶水粘合',
    meaningEn: 'to join two pieces tightly together using sticky liquid glue',
    nuanceTipCn: '挤出白乳胶、热熔胶或 502 胶水涂在断面上合拢压紧等它干透粘牢。',
    nuanceTipEn: 'Squeezing sticky adhesive between broken surfaces to bond them.',
    spectrumScore: 32,
    tags: ['粘贴修补'],
    dimensions: [
      { label: '粘合牢固', value: 94 },
      { label: '修补贴合', value: 95 },
      { label: '物理冲击', value: 0 },
    ],
    collocations: ['glue gun', 'wood glue', 'glue back together'],
    exampleEn: 'A drop of strong glue fixed the wooden mug handle good as new.',
    exampleCn: '一滴强力胶就把木杯把手粘得完好如初。',
    theaterGroupId: 'diy-fix',
  },
  {
    id: 'patch',
    sceneId: 'diy',
    word: 'patch',
    phonetic: '/pætʃ/',
    pos: 'v.',
    meaningCn: '打补丁；补破洞',
    meaningEn: 'to repair a hole or tear by covering it with a matching piece',
    nuanceTipCn: '自行车内胎扎破贴补丁、牛仔裤膝盖缝块小补丁、甚至软件“打补丁修复漏洞”全都是 patch！',
    nuanceTipEn: 'Covering a puncture or tear neatly — from bike tires to software patches!',
    spectrumScore: 40,
    tags: ['粘贴修补'],
    dimensions: [
      { label: '修补贴合', value: 100 },
      { label: '精准覆盖', value: 92 },
      { label: '物理冲击', value: 10 },
    ],
    collocations: ['patch a tire', 'patch a hole', 'software patch'],
    exampleEn: 'We patched the tiny hole in the bicycle tire before riding to the park.',
    exampleCn: '去公园骑车前，我们先把自行车胎上的小破洞补好了。',
    theaterGroupId: 'diy-fix',
  },
  {
    id: 'sand',
    sceneId: 'diy',
    word: 'sand',
    phonetic: '/sænd/',
    pos: 'v.',
    meaningCn: '用砂纸打磨光滑',
    meaningEn: 'to make rough wood smooth by rubbing it with gritty sandpaper',
    nuanceTipCn: '名词 sand 是“沙子”，因为砂纸（sandpaper）上面粘着细砂粒，所以拿砂纸来回磨光滑就叫 sand！',
    nuanceTipEn: 'Verb from "sandpaper" — rubbing rough splinters into baby-smooth wood.',
    spectrumScore: 48,
    tags: ['粘贴修补', '木工加工'],
    dimensions: [
      { label: '打磨光滑', value: 100 },
      { label: '工具力度', value: 48 },
      { label: '精细手感', value: 96 },
    ],
    collocations: ['sandpaper', 'sand smooth', 'sand the edges'],
    exampleEn: 'Sand the cut wooden edges carefully so nobody gets a splinter.',
    exampleCn: '把锯好的木头边缘用砂纸磨光滑，免得扎手刺。',
    theaterGroupId: 'diy-build',
  },
  {
    id: 'clamp',
    sceneId: 'diy',
    word: 'clamp',
    phonetic: '/klæmp/',
    pos: 'v.',
    meaningCn: '用夹钳夹紧固定',
    meaningEn: 'to hold two pieces tightly together using a metal screw clamp',
    nuanceTipCn: '只有两只手不够用时神器！拧紧金属 C 型夹钳把木板死死夹在工作台上防止滑动。',
    nuanceTipEn: 'Acting like an extra pair of iron hands to lock parts still.',
    spectrumScore: 56,
    tags: ['测量固定'],
    dimensions: [
      { label: '夹紧稳固', value: 100 },
      { label: '工具力度', value: 84 },
      { label: '安全辅助', value: 95 },
    ],
    collocations: ['C-clamp', 'clamp tightly', 'clamp down'],
    exampleEn: 'Clamp the glued wooden boards together overnight until dry.',
    exampleCn: '把涂好胶的木板用夹钳夹紧过夜等它彻底干透。',
    theaterGroupId: 'diy-measure',
  },
  {
    id: 'screw',
    sceneId: 'diy',
    word: 'screw',
    phonetic: '/skruː/',
    pos: 'v.',
    meaningCn: '拧螺丝（旋转固定）',
    meaningEn: 'to turn a threaded screw into wood or metal using a screwdriver',
    nuanceTipCn: '区别于直接砸钉子 hammer！screw 是用螺丝刀一圈圈顺时针拧进带螺纹的螺丝（拧松则是 unscrew）。',
    nuanceTipEn: 'Clockwise twisting with a screwdriver — spiral threads grip tightly.',
    spectrumScore: 64,
    tags: ['木工加工'],
    dimensions: [
      { label: '旋转扭矩', value: 98 },
      { label: '紧固牢靠', value: 96 },
      { label: '工具力度', value: 65 },
    ],
    collocations: ['screwdriver', 'screw in tightly', 'loose screw'],
    exampleEn: 'Use a Phillips screwdriver to screw the four chair legs tightly.',
    exampleCn: '用十字螺丝刀把四条椅子腿拧紧固定好。',
    theaterGroupId: 'diy-build',
  },
  {
    id: 'pry',
    sceneId: 'diy',
    word: 'pry',
    phonetic: '/praɪ/',
    pos: 'v.',
    meaningCn: '撬开（杠杆借力）',
    meaningEn: 'to force something open or lift it using a flat lever tool',
    nuanceTipCn: '油漆桶盖太紧打不开、或者木箱钉子拔不出来时，拿平口撬棍伸进缝里往上一撬就是 pry open！',
    nuanceTipEn: 'Levering up a stubborn paint-can lid or nail with a flat crowbar.',
    spectrumScore: 74,
    tags: ['粘贴修补', '木工加工'],
    dimensions: [
      { label: '杠杆撬力', value: 100 },
      { label: '工具力度', value: 86 },
      { label: '物理冲击', value: 45 },
    ],
    collocations: ['pry open', 'pry bar', 'pry off a lid'],
    exampleEn: 'Use a flat tool to gently pry open the stuck metal paint lid.',
    exampleCn: '用扁工具顺着缝隙轻轻撬开卡住的金属油漆桶盖。',
    theaterGroupId: 'diy-fix',
  },
  {
    id: 'saw',
    sceneId: 'diy',
    word: 'saw',
    phonetic: '/sɔː/',
    pos: 'v.',
    meaningCn: '锯（拉锯切木头）',
    meaningEn: 'to cut wood or metal by pulling a toothed blade back and forth',
    nuanceTipCn: '注意：除了是 see 的过去式“看见”，做名词是“锯子”，做动词是“拿着锯子一推一拉锯断”！',
    nuanceTipEn: 'Not just past tense of "see"! Back-and-forth cutting with a toothed blade.',
    spectrumScore: 82,
    tags: ['木工加工'],
    dimensions: [
      { label: '切割锯断', value: 100 },
      { label: '工具力度', value: 82 },
      { label: '锯末飞屑', value: 94 },
    ],
    collocations: ['hand saw', 'saw in half', 'sawdust'],
    exampleEn: 'Hold the plank steady and saw slowly along your pencil line.',
    exampleCn: '按稳木板，顺着铅笔划线慢慢推拉锯开。',
    theaterGroupId: 'diy-build',
  },
  {
    id: 'drill',
    sceneId: 'diy',
    word: 'drill',
    phonetic: '/drɪl/',
    pos: 'v.',
    meaningCn: '钻孔（电钻打洞）',
    meaningEn: 'to make a clean round hole using a fast-spinning drill bit',
    nuanceTipCn: '安装挂墙架或拼装柜子前，拿电钻高速旋转“滋滋”打出一个精确圆孔就是 drill a hole。',
    nuanceTipEn: 'Spinning drill bit boring clean round holes into wood or wall.',
    spectrumScore: 90,
    tags: ['木工加工'],
    dimensions: [
      { label: '穿透力', value: 100 },
      { label: '旋转扭矩', value: 96 },
      { label: '精准打孔', value: 95 },
    ],
    collocations: ['power drill', 'drill a hole', 'drill bit'],
    exampleEn: 'Drill two small pilot holes before putting in the wall screws.',
    exampleCn: '往墙上拧螺丝前先用电钻打两个小定位孔。',
    theaterGroupId: 'diy-build',
  },
  {
    id: 'hammer',
    sceneId: 'diy',
    word: 'hammer',
    phonetic: '/ˈhæm.ər/',
    pos: 'v.',
    meaningCn: '锤打；砸钉子',
    meaningEn: 'to hit a nail repeatedly with a heavy hammer',
    nuanceTipCn: '最有冲击力的工匠动作！举起锤子“砰！砰！砰！”直接把铁钉砸进木头里（钉子叫 nail）。',
    nuanceTipEn: 'Heavy overhead swings driving nails cleanly into wood.',
    spectrumScore: 98,
    tags: ['木工加工'],
    dimensions: [
      { label: '物理冲击', value: 100 },
      { label: '工具力度', value: 100 },
      { label: '声响震动', value: 100 },
    ],
    collocations: ['hammer a nail', 'hammer in', 'claw hammer'],
    exampleEn: 'Watch your fingers as you hammer the small nail into the frame.',
    exampleCn: '往相框上敲小钉子时注意别砸到手指哦。',
    theaterGroupId: 'diy-build',
  },
  {
    "id": "wrench",
    "word": "wrench",
    "phonetic": "/rentʃ/",
    "pos": "n./v.",
    "sceneId": "diy",
    "meaningCn": "扳手；用力拧紧",
    "meaningEn": "an open-jawed metal tool used to grip and turn nuts and bolts",
    "nuanceTipCn": "修水管、装自行车螺母必备工具，美式叫 wrench（英式常说 spanner）。",
    "nuanceTipEn": "Classic open-jaw tool for gripping and turning hex nuts.",
    "exampleEn": "Grab the wrench to tighten the loose bolt under the sink.",
    "exampleCn": "拿扳手把水槽底下松掉的螺栓拧紧。",
    "collocations": [
      "adjustable wrench",
      "tighten with a wrench",
      "wrench and bolt"
    ],
    "spectrumScore": 64,
    "dimensions": [
      {
        "label": "工具力度",
        "value": 85
      },
      {
        "label": "紧固牢靠",
        "value": 92
      },
      {
        "label": "精准度",
        "value": 75
      }
    ],
    "tags": [
      "测量固定"
    ],
    "theaterGroupId": "diy-measure"
  },
  {
    "id": "bolt",
    "word": "bolt",
    "phonetic": "/boʊlt/",
    "pos": "n./v.",
    "sceneId": "diy",
    "meaningCn": "螺栓（配螺母用）",
    "meaningEn": "a sturdy flat-topped metal fastener secured with a matching nut",
    "nuanceTipCn": "和尖头自攻螺丝（screw）不同，bolt 头部多为六角形、需要配合螺母夹紧。",
    "nuanceTipEn": "Thick flat-ended fastener with a hex head paired with a nut.",
    "exampleEn": "Slide the heavy metal bolt through both wooden beams.",
    "exampleCn": "把这根粗金属螺栓穿过两根木梁固定好。",
    "collocations": [
      "hex bolt",
      "nut and bolt",
      "bolt together"
    ],
    "spectrumScore": 58,
    "dimensions": [
      {
        "label": "紧固牢靠",
        "value": 98
      },
      {
        "label": "稳定性",
        "value": 96
      },
      {
        "label": "承重感",
        "value": 94
      }
    ],
    "tags": [
      "测量固定"
    ],
    "theaterGroupId": "diy-measure"
  },
  {
    "id": "paint",
    "word": "paint",
    "phonetic": "/peɪnt/",
    "pos": "v.",
    "sceneId": "diy",
    "meaningCn": "刷漆；滚涂墙面",
    "meaningEn": "to cover a wall or piece of wood with liquid color using a brush or roller",
    "nuanceTipCn": "拿滚筒刷蘸满彩色墙漆，来来回回均匀把白墙焕然一新。",
    "nuanceTipEn": "Roll fresh color smoothly across a wall or wood panel.",
    "exampleEn": "We spent Saturday afternoon painting the study a warm cream color.",
    "exampleCn": "我们周六下午把书房墙面刷成了暖暖的奶油白。",
    "collocations": [
      "paint roller",
      "coat of paint",
      "paint the wall"
    ],
    "spectrumScore": 44,
    "dimensions": [
      {
        "label": "覆盖",
        "value": 95
      },
      {
        "label": "流畅度",
        "value": 88
      },
      {
        "label": "舒适温暖",
        "value": 82
      }
    ],
    "tags": [
      "粘贴修补"
    ],
    "theaterGroupId": "diy-fix"
  },
  {
    "id": "caulk",
    "word": "caulk",
    "phonetic": "/kɔːk/",
    "pos": "v./n.",
    "sceneId": "diy",
    "meaningCn": "打密封胶（美缝）",
    "meaningEn": "to squeeze a smooth waterproof bead of sealant into cracks or edges",
    "nuanceTipCn": "浴室洗手台边防发霉漏水，沿接缝挤出整齐一条白色密封胶。",
    "nuanceTipEn": "Squeeze a neat waterproof line of sealant along gaps.",
    "exampleEn": "Caulk the gap behind the bathtub so water never leaks underneath.",
    "exampleCn": "给浴缸后面的缝隙打一圈密封胶，防止渗水。",
    "collocations": [
      "silicone caulk",
      "caulk gun",
      "seal the gap"
    ],
    "spectrumScore": 48,
    "dimensions": [
      {
        "label": "精准覆盖",
        "value": 94
      },
      {
        "label": "粘合牢固",
        "value": 90
      },
      {
        "label": "整洁度",
        "value": 92
      }
    ],
    "tags": [
      "粘贴修补"
    ],
    "theaterGroupId": "diy-fix"
  },
  {
    "id": "file",
    "word": "file",
    "phonetic": "/faɪl/",
    "pos": "v./n.",
    "sceneId": "diy",
    "meaningCn": "锉平；打磨棱角",
    "meaningEn": "to rub a rough metal or wood edge with a ridged bar until smooth",
    "nuanceTipCn": "比柔软砂纸（sand）更硬核，专用于修平滑金属或硬木毛边。",
    "nuanceTipEn": "Rub a ridged metal bar across sharp edges to smooth them.",
    "exampleEn": "File down the sharp metal burr so nobody cuts a finger.",
    "exampleCn": "把那处锋利的金属毛刺锉平，免得划伤手指。",
    "collocations": [
      "metal file",
      "file smooth",
      "file the edge"
    ],
    "spectrumScore": 52,
    "dimensions": [
      {
        "label": "打磨光滑",
        "value": 90
      },
      {
        "label": "摩擦动作",
        "value": 94
      },
      {
        "label": "精准度",
        "value": 82
      }
    ],
    "tags": [
      "木工加工"
    ],
    "theaterGroupId": "diy-build"
  },
  {
    "id": "solder",
    "word": "solder",
    "phonetic": "/ˈsɒl.dər/",
    "pos": "v.",
    "sceneId": "diy",
    "meaningCn": "焊接（电路/锡焊）",
    "meaningEn": "to melt soft metal wire with a hot iron to join electrical wires together",
    "nuanceTipCn": "修耳机、电路板必备：烙铁头一碰熔化锡丝闪出小火花把线连牢。",
    "nuanceTipEn": "Melt tin wire with a hot tip to fuse electronic joints.",
    "exampleEn": "Carefully solder the loose speaker wire back onto the tiny board.",
    "exampleCn": "小心把松脱的喇叭线重新焊回小电路板上。",
    "collocations": [
      "soldering iron",
      "solder wires",
      "melted solder"
    ],
    "spectrumScore": 62,
    "dimensions": [
      {
        "label": "温度火力",
        "value": 95
      },
      {
        "label": "精细手感",
        "value": 96
      },
      {
        "label": "粘合牢固",
        "value": 94
      }
    ],
    "tags": [
      "木工加工"
    ],
    "theaterGroupId": "diy-build"
  },
];
