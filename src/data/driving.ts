import { MinimalPairGroup, WordItem } from '../types/vocab';

export const DRIVING_THEATERS: MinimalPairGroup[] = [
  {
    id: 'drive-speed',
    titleCn: '同句剧场 · 加速、刹车、打滑与让行',
    titleEn: 'Sentence Theater · Speed, Braking & Yielding',
    before: 'Seeing the red light ahead, the driver had to',
    after: 'right away.',
    options: [
      {
        wordId: 'accelerate',
        conjugated: 'accelerate smoothly',
        feelingCn: '踩下油门平稳提速，小车快速往前冲！',
        feelingEn: 'Pressing the gas pedal to speed up smoothly.',
        fullSentence: 'On the open highway, the driver began to accelerate smoothly.',
      },
      {
        wordId: 'brake',
        conjugated: 'brake gently',
        feelingCn: '踩下刹车踏板，车尾红灯亮起减速停下！',
        feelingEn: 'Stepping on the brakes so tail lights glow and the car stops.',
        fullSentence: 'Seeing the red light ahead, the driver had to brake gently right away.',
      },
      {
        wordId: 'yield',
        conjugated: 'yield to pedestrians',
        feelingCn: '在路口减慢停下，先礼让斑马线行人或主路车辆！',
        feelingEn: 'Slowing down to let crossing walkers or main traffic go first.',
        fullSentence: 'At the crosswalk, the driver had to yield to pedestrians right away.',
      },
      {
        wordId: 'skid',
        conjugated: 'skid on the wet road',
        feelingCn: '雨雪路面太滑，刹车时轮胎抓不住地打滑侧漂！',
        feelingEn: 'Tires losing grip and sliding sideways on wet pavement.',
        fullSentence: 'When braking too fast on ice, the car started to skid.',
      },
      {
        wordId: "tailgate",
        conjugated: "tailgated",
        feelingCn: "紧贴着前车车尾开，非常危险！",
        feelingEn: "Dangerously close bumper-to-bumper following.",
        fullSentence: "A red SUV dangerously tailgated the blue sedan.",
      },
      {
        wordId: "stall",
        conjugated: "stalled",
        feelingCn: "引擎猛抖两下冒缕烟，突然熄火不动了。",
        feelingEn: "Engine sputters, shakes, and cuts out mid-drive.",
        fullSentence: "The manual car stalled briefly on the steep hill.",
      },
    ],
  },
  {
    id: 'drive-lane',
    titleCn: '同句剧场 · 并线、超车、急闪避与按喇叭',
    titleEn: 'Sentence Theater · Lane Moves & Signals',
    before: 'On the busy multi-lane road, the blue car',
    after: 'safely.',
    options: [
      {
        wordId: 'steer',
        conjugated: 'steered around the cone',
        feelingCn: '转动方向盘，控制车头平滑拐过路障。',
        feelingEn: 'Turning the steering wheel smoothly along a curve.',
        fullSentence: 'On the curvy mountain road, the blue car steered safely.',
      },
      {
        wordId: 'merge',
        conjugated: 'merged into traffic',
        feelingCn: '打转向灯从匝道平稳汇入旁边主车道车流！',
        feelingEn: 'Blinking and sliding smoothly into the main lane.',
        fullSentence: 'On the busy highway, the blue car merged into traffic safely.',
      },
      {
        wordId: 'overtake',
        conjugated: 'overtook the slow truck',
        feelingCn: '从旁边车道提速越过前面慢吞吞的大货车！',
        feelingEn: 'Pulling alongside and passing a slower vehicle ahead.',
        fullSentence: 'On the open road, the blue car overtook the slow truck safely.',
      },
      {
        wordId: 'swerve',
        conjugated: 'swerved past the ball',
        feelingCn: '路边突然滚出皮球！猛打方向盘急转弯躲开！',
        feelingEn: 'Making a sudden sharp turn to dodge something in the road.',
        fullSentence: 'To avoid the fallen branch, the blue car swerved safely.',
      },
      {
        wordId: 'honk',
        conjugated: 'honked its horn',
        feelingCn: '按响方向盘中间的喇叭“嘀嘀！”提醒前方注意。',
        feelingEn: 'Pressing the horn "beep-beep!" to warn others.',
        fullSentence: 'When the car ahead didn’t notice the green light, Leo honked lightly.',
      },
      {
        wordId: "signal",
        conjugated: "signaled",
        feelingCn: "提前闪起黄色转向灯，让周围司机一目了然。",
        feelingEn: "Blinking the indicator clearly before moving.",
        fullSentence: "She signaled left early before turning.",
      },
      {
        wordId: "carpool",
        conjugated: "carpooled",
        feelingCn: "几位同事朋友挤一辆车，省油又热闹！",
        feelingEn: "Sharing one ride together to save fuel and time.",
        fullSentence: "Three friends carpooled together to save gas.",
      },
    ],
  },
  {
    id: 'drive-park',
    titleCn: '同句剧场 · 倒车、掉头与侧方停车',
    titleEn: 'Sentence Theater · Reverse, U-Turn & Parallel Park',
    before: 'To get into the tight city spot, Maya had to',
    after: 'carefully.',
    options: [
      {
        wordId: 'reverse',
        conjugated: 'reverse slowly',
        feelingCn: '挂上倒挡（R 挡），看着后视镜慢慢往后倒车！',
        feelingEn: 'Shifting into R and backing up carefully.',
        fullSentence: 'To back out of the driveway, Maya had to reverse carefully.',
      },
      {
        wordId: 'u-turn',
        conjugated: 'make a U-turn',
        feelingCn: '方向盘打到底画一个 180 度 U 形大弯掉头往回开！',
        feelingEn: 'Spinning 180 degrees in a U-shape to head the opposite way.',
        fullSentence: 'Because she missed the exit, Maya had to make a U-turn carefully.',
      },
      {
        wordId: 'parallel-park',
        conjugated: 'parallel park',
        feelingCn: '最考验车技！把车倒着塞进前后两辆路边车中间的窄车位。',
        feelingEn: 'Backing smoothly between two curb-side parked cars.',
        fullSentence: 'To fit between the two cars, Maya had to parallel park carefully.',
      },
      {
        wordId: "pull-over",
        conjugated: "pulled over",
        feelingCn: "打灯减速稳稳靠到路肩停车。",
        feelingEn: "Guiding the car calmly off the lane onto the shoulder.",
        fullSentence: "The driver calmly pulled over onto the shoulder.",
      },
      {
        wordId: "detour",
        conjugated: "took a detour",
        feelingCn: "前方修路封道，跟着黄牌改走绕行线路。",
        feelingEn: "Looping along a signed alternate route.",
        fullSentence: "Because of construction, we took a detour downtown.",
      },
    ],
  },
];

export const DRIVING_WORDS: WordItem[] = [
  {
    id: 'yield',
    sceneId: 'driving',
    word: 'yield',
    phonetic: '/jiːld/',
    pos: 'v.',
    meaningCn: '让行；减速礼让',
    meaningEn: 'to slow down or stop to let other cars or walkers pass first',
    nuanceTipCn: '北美路牌最常见的倒三角红白标志就是 YIELD（礼让通行），看到行人或主路来车必须先让！',
    nuanceTipEn: 'The red-and-white triangle road sign — slow down and let others go first.',
    spectrumScore: 8,
    tags: ['控速安全'],
    dimensions: [
      { label: '车速变化', value: 15 },
      { label: '安全谨慎', value: 100 },
      { label: '转向幅度', value: 10 },
    ],
    collocations: ['yield sign', 'yield to pedestrians', 'yield the right of way'],
    exampleEn: 'Cars must always yield to walkers at a zebra crosswalk.',
    exampleCn: '在斑马线处车辆必须始终礼让行人先行。',
    theaterGroupId: 'drive-speed',
  },
  {
    id: 'brake',
    sceneId: 'driving',
    word: 'brake',
    phonetic: '/breɪk/',
    pos: 'v.',
    meaningCn: '刹车；制动减速',
    meaningEn: 'to press the pedal to make a car or bike slow down and stop',
    nuanceTipCn: '注意拼写是 b-r-a-k-e（不是弄坏 break）！踩刹车后车尾两盏红色刹车灯会立刻亮起。',
    nuanceTipEn: 'Spelled b-r-a-k-e (not break!) — red tail lights flash as you slow down.',
    spectrumScore: 16,
    tags: ['控速安全'],
    dimensions: [
      { label: '减速制动', value: 100 },
      { label: '安全谨慎', value: 94 },
      { label: '车速变化', value: 10 },
    ],
    collocations: ['hit the brakes', 'brake gently', 'brake lights'],
    exampleEn: 'She braked smoothly well before the red traffic light.',
    exampleCn: '在距离红绿灯还有一段路时她就平稳踩下了刹车。',
    theaterGroupId: 'drive-speed',
  },
  {
    id: 'reverse',
    sceneId: 'driving',
    word: 'reverse',
    phonetic: '/rɪˈvɜːs/',
    pos: 'v.',
    meaningCn: '倒车；向后退',
    meaningEn: 'to drive a car backward into or out of a parking spot',
    nuanceTipCn: '挡位上的 R 挡就是 Reverse（倒挡），挂上它车尾亮起白灯、倒车影像开启，慢慢往后退！',
    nuanceTipEn: 'The "R" gear in every car — backing steadily out of a driveway or bay.',
    spectrumScore: 24,
    tags: ['停车掉头'],
    dimensions: [
      { label: '倒退方向', value: 100 },
      { label: '安全谨慎', value: 90 },
      { label: '车速变化', value: 22 },
    ],
    collocations: ['put in reverse', 'reverse into a spot', 'reverse camera'],
    exampleEn: 'Check both mirrors before you slowly reverse out of the driveway.',
    exampleCn: '慢慢倒车出车道前先看看两边后视镜。',
    theaterGroupId: 'drive-park',
  },
  {
    id: 'parallel-park',
    sceneId: 'driving',
    word: 'parallel park',
    phonetic: '/ˈpær.ə.lel pɑːk/',
    pos: 'phr.',
    meaningCn: '侧方停车（平行入位）',
    meaningEn: 'to park a car parallel to the curb in a space between two other cars',
    nuanceTipCn: '考驾照名场面！两辆车首尾停在路边，中间空出一个车位，需要斜倒进去再把车头回正顺着马路牙子停好。',
    nuanceTipEn: 'Sliding sideways into a curb spot neatly lined up between two parked cars.',
    spectrumScore: 32,
    tags: ['停车掉头'],
    dimensions: [
      { label: '转向精准', value: 100 },
      { label: '安全谨慎', value: 95 },
      { label: '倒退方向', value: 80 },
    ],
    collocations: ['tight parallel park', 'parallel parking spot', 'parallel to the curb'],
    exampleEn: 'He nailed a tricky parallel park on the busy downtown street.',
    exampleCn: '他在热闹的市中心街道上漂亮地一把完成了高难度侧方停车。',
    theaterGroupId: 'drive-park',
  },
  {
    id: 'steer',
    sceneId: 'driving',
    word: 'steer',
    phonetic: '/stɪər/',
    pos: 'v.',
    meaningCn: '掌舵；打方向盘转弯',
    meaningEn: 'to control the direction a car, boat, or bike is moving',
    nuanceTipCn: '方向盘就叫 steering wheel！转动方向盘引导车头沿弯道前行就是 steer。',
    nuanceTipEn: 'Hands on the steering wheel guiding the car smoothly around a bend.',
    spectrumScore: 42,
    tags: ['转向变道'],
    dimensions: [
      { label: '转向幅度', value: 78 },
      { label: '操控平稳', value: 95 },
      { label: '车速变化', value: 50 },
    ],
    collocations: ['steering wheel', 'steer smoothly', 'steer clear of'],
    exampleEn: 'Keep both hands on the wheel to steer steadily around the curve.',
    exampleCn: '双手握稳方向盘，平稳地打方向过弯。',
    theaterGroupId: 'drive-lane',
  },
  {
    id: 'merge',
    sceneId: 'driving',
    word: 'merge',
    phonetic: '/mɜːdʒ/',
    pos: 'v.',
    meaningCn: '并线；汇入车流',
    meaningEn: 'when two lanes of traffic join smoothly into one single lane',
    nuanceTipCn: '上高速入口看到黄底黑字 MERGE 标志，意思就是打转向灯和旁边车道的车交替汇合进同一条道！',
    nuanceTipEn: 'Smoothly joining a main lane from a ramp — zipper-style!',
    spectrumScore: 52,
    tags: ['转向变道'],
    dimensions: [
      { label: '转向幅度', value: 60 },
      { label: '车流配合', value: 98 },
      { label: '车速变化', value: 65 },
    ],
    collocations: ['merge onto the highway', 'merge lanes', 'zipper merge'],
    exampleEn: 'Put on your blinker early before merging onto the busy highway.',
    exampleCn: '汇入繁忙的高速公路车流前记得提前打转向灯。',
    theaterGroupId: 'drive-lane',
  },
  {
    id: 'honk',
    sceneId: 'driving',
    word: 'honk',
    phonetic: '/hɒŋk/',
    pos: 'v.',
    meaningCn: '按喇叭（嘀嘀鸣笛）',
    meaningEn: 'to press a car horn to make a loud warning sound',
    nuanceTipCn: '大雁嘎嘎叫也是 honk，汽车按响喇叭（beep/honk the horn）提醒别人注意安全也是 honk！',
    nuanceTipEn: 'Pressing the horn ("beep-beep!") to warn a distracted driver or walker.',
    spectrumScore: 60,
    tags: ['控速安全'],
    dimensions: [
      { label: '声响提醒', value: 100 },
      { label: '突发紧迫', value: 78 },
      { label: '车速变化', value: 40 },
    ],
    collocations: ['honk the horn', 'honk lightly', 'don’t honk'],
    exampleEn: 'He gave a friendly little honk to say goodbye as he drove off.',
    exampleCn: '开车离开时，他轻轻按了一下喇叭挥手道别。',
    theaterGroupId: 'drive-lane',
  },
  {
    id: 'u-turn',
    sceneId: 'driving',
    word: 'U-turn',
    phonetic: '/ˈjuː.tɜːn/',
    pos: 'n.',
    meaningCn: '掉头（180 度大转弯）',
    meaningEn: 'turning a vehicle in a U-shape to go back in the opposite direction',
    nuanceTipCn: '开过头错过了路口怎么办？找准允许掉头的虚线处画个英文字母 “U” 掉头往回开（make a U-turn）！',
    nuanceTipEn: 'Making a 180-degree "U" arc to head right back where you came from.',
    spectrumScore: 68,
    tags: ['停车掉头', '转向变道'],
    dimensions: [
      { label: '转向幅度', value: 100 },
      { label: '方向反转', value: 100 },
      { label: '车速变化', value: 35 },
    ],
    collocations: ['make a U-turn', 'no U-turn sign', 'legal U-turn'],
    exampleEn: 'We missed our turnoff, so we made a safe U-turn at the next light.',
    exampleCn: '我们开过了转弯口，于是在下一个红绿灯安全掉了个头。',
    theaterGroupId: 'drive-park',
  },
  {
    id: 'overtake',
    sceneId: 'driving',
    word: 'overtake',
    phonetic: '/ˌəʊ.vəˈteɪk/',
    pos: 'v.',
    meaningCn: '超车（超越前车）',
    meaningEn: 'to drive past a slower vehicle moving in the same direction',
    nuanceTipCn: '变道到左侧快车道提速超过前面慢车再并回来（美式口语也常直接说 pass the car）。',
    nuanceTipEn: 'Pulling alongside and passing a slower truck ahead (US also says "pass").',
    spectrumScore: 76,
    tags: ['转向变道'],
    dimensions: [
      { label: '车速变化', value: 86 },
      { label: '转向幅度', value: 65 },
      { label: '超越距离', value: 96 },
    ],
    collocations: ['overtake a truck', 'safe to overtake', 'overtaking lane'],
    exampleEn: 'Wait for a clear straight road before you overtake the slow tractor.',
    exampleCn: '等前方变成视野开阔的直道再去超越那辆慢拖拉机。',
    theaterGroupId: 'drive-lane',
  },
  {
    id: 'accelerate',
    sceneId: 'driving',
    word: 'accelerate',
    phonetic: '/əkˈsel.ə.reɪt/',
    pos: 'v.',
    meaningCn: '加速；踩油门提速',
    meaningEn: 'to press the gas pedal so a vehicle moves faster and faster',
    nuanceTipCn: '右脚踩下油门踏板（accelerator），仪表盘指针和数字蹭蹭往上涨，和 brake 刹车刚好相反！',
    nuanceTipEn: 'Opposite of brake — stepping on the gas pedal to pick up speed.',
    spectrumScore: 84,
    tags: ['控速安全'],
    dimensions: [
      { label: '车速变化', value: 100 },
      { label: '推背冲力', value: 95 },
      { label: '转向幅度', value: 5 },
    ],
    collocations: ['accelerate smoothly', 'accelerate onto the freeway', 'accelerator pedal'],
    exampleEn: 'The electric car accelerated silently from zero to sixty in seconds.',
    exampleCn: '这辆电动车几秒钟内就安静地从零加速到了六十。',
    theaterGroupId: 'drive-speed',
  },
  {
    id: 'swerve',
    sceneId: 'driving',
    word: 'swerve',
    phonetic: '/swɜːv/',
    pos: 'v.',
    meaningCn: '急打方向猛拐（躲避）',
    meaningEn: 'to turn suddenly to one side to avoid hitting something',
    nuanceTipCn: '重点在于“突发紧急躲避”！路中间突然窜出小猫或掉落障碍，本能一把猛拐避开。',
    nuanceTipEn: 'Sudden, dramatic last-second turn to dodge an unexpected obstacle.',
    spectrumScore: 92,
    tags: ['转向变道', '控速安全'],
    dimensions: [
      { label: '突发紧迫', value: 100 },
      { label: '转向幅度', value: 96 },
      { label: '车速变化', value: 80 },
    ],
    collocations: ['swerve to avoid', 'swerve suddenly', 'swerve off the road'],
    exampleEn: 'The cyclist swerved sharply to avoid hitting a huge puddle.',
    exampleCn: '骑车人急打车把拐弯，躲开了一大滩积水。',
    theaterGroupId: 'drive-lane',
  },
  {
    id: 'skid',
    sceneId: 'driving',
    word: 'skid',
    phonetic: '/skɪd/',
    pos: 'v.',
    meaningCn: '打滑；轮胎失控侧滑',
    meaningEn: 'to slide uncontrollably sideways on wet, muddy, or icy ground',
    nuanceTipCn: '和光滑路面失控有关！下暴雨结冰路面太滑，轮胎转不动却整个车身歪斜往前滑出刹车印（skid marks）。',
    nuanceTipEn: 'Loss of tire grip on ice or rain — sliding sideways leaving skid marks.',
    spectrumScore: 98,
    tags: ['控速安全'],
    dimensions: [
      { label: '打滑失控', value: 100 },
      { label: '突发紧迫', value: 96 },
      { label: '安全警示', value: 100 },
    ],
    collocations: ['skid on ice', 'skid marks', 'go into a skid'],
    exampleEn: 'Drive slowly on icy winter mornings so your tires don’t skid.',
    exampleCn: '冬天早晨路面结冰时开慢点，免得轮胎打滑。',
    theaterGroupId: 'drive-speed',
  },
  {
    "id": "pull-over",
    "word": "pull over",
    "phonetic": "/ˌpʊl ˈoʊ.vər/",
    "pos": "phr. v.",
    "sceneId": "driving",
    "meaningCn": "靠边停车",
    "meaningEn": "to steer smoothly off the main road onto the shoulder and stop safely",
    "nuanceTipCn": "看到警灯闪、接电话或车子异常时，打右转灯缓慢靠边停稳。",
    "nuanceTipEn": "Ease to the side of the road and come to a safe stop.",
    "exampleEn": "Please pull over near the bus stop so I can grab my bag.",
    "exampleCn": "麻烦在公交站旁靠边停一下，我拿个包。",
    "collocations": [
      "pull over safely",
      "roadside shoulder",
      "signal and pull over"
    ],
    "spectrumScore": 28,
    "dimensions": [
      {
        "label": "安全谨慎",
        "value": 95
      },
      {
        "label": "转向幅度",
        "value": 45
      },
      {
        "label": "减速制动",
        "value": 75
      }
    ],
    "tags": [
      "停车掉头"
    ],
    "theaterGroupId": "drive-park"
  },
  {
    "id": "tailgate",
    "word": "tailgate",
    "phonetic": "/ˈteɪl.ɡeɪt/",
    "pos": "v.",
    "sceneId": "driving",
    "meaningCn": "跟车过近（贴屁股）",
    "meaningEn": "to drive dangerously close right behind the vehicle ahead",
    "nuanceTipCn": "非常危险的不文明驾驶习惯，前车一急刹根本来不及反应！",
    "nuanceTipEn": "Driving way too close right behind the car in front.",
    "exampleEn": "Never tailgate a truck—leave plenty of braking distance.",
    "exampleCn": "千万别贴着大货车尾巴开，要留足刹车距离。",
    "collocations": [
      "stop tailgating",
      "safe distance",
      "close behind"
    ],
    "spectrumScore": 82,
    "dimensions": [
      {
        "label": "安全警示",
        "value": 96
      },
      {
        "label": "紧急程度",
        "value": 85
      },
      {
        "label": "车速变化",
        "value": 70
      }
    ],
    "tags": [
      "控速安全"
    ],
    "theaterGroupId": "drive-speed"
  },
  {
    "id": "stall",
    "word": "stall",
    "phonetic": "/stɔːl/",
    "pos": "v.",
    "sceneId": "driving",
    "meaningCn": "熄火；抛锚",
    "meaningEn": "when a car engine suddenly sputters and dies unexpectedly",
    "nuanceTipCn": "开手动挡离合没抬好或车况故障时，车身猛抖一下突然停住。",
    "nuanceTipEn": "When the engine suddenly sputters, shakes, and shuts off.",
    "exampleEn": "The old manual car stalled twice going up the steep hill.",
    "exampleCn": "那辆老手动挡爬陡坡时连着熄了两次火。",
    "collocations": [
      "engine stalled",
      "stall on a hill",
      "sputter and die"
    ],
    "spectrumScore": 68,
    "dimensions": [
      {
        "label": "突然爆发",
        "value": 78
      },
      {
        "label": "安全警示",
        "value": 82
      },
      {
        "label": "操控平稳",
        "value": 15
      }
    ],
    "tags": [
      "控速安全"
    ],
    "theaterGroupId": "drive-speed"
  },
  {
    "id": "signal",
    "word": "signal",
    "phonetic": "/ˈsɪɡ.nəl/",
    "pos": "v.",
    "sceneId": "driving",
    "meaningCn": "打转向灯",
    "meaningEn": "to blink the left or right indicator light before turning or changing lanes",
    "nuanceTipCn": "每次转弯、并线或靠边前一定要提前打灯提醒周围车辆。",
    "nuanceTipEn": "Blink your indicator light to tell others where you’ll turn.",
    "exampleEn": "Always signal early before merging onto the highway.",
    "exampleCn": "并入高速前一定要提前打转向灯示意。",
    "collocations": [
      "turn signal",
      "signal left",
      "blink the indicator"
    ],
    "spectrumScore": 30,
    "dimensions": [
      {
        "label": "安全谨慎",
        "value": 96
      },
      {
        "label": "车流配合",
        "value": 95
      },
      {
        "label": "转向幅度",
        "value": 30
      }
    ],
    "tags": [
      "转向变道"
    ],
    "theaterGroupId": "drive-lane"
  },
  {
    "id": "carpool",
    "word": "carpool",
    "phonetic": "/ˈkɑːr.puːl/",
    "pos": "v./n.",
    "sceneId": "driving",
    "meaningCn": "拼车出行",
    "meaningEn": "to share one car ride together with coworkers, neighbors, or friends",
    "nuanceTipCn": "多人同乘一辆车通勤省油省钱，还能走高速 HOV 拼车专用道。",
    "nuanceTipEn": "Share one vehicle with others to cut traffic and fuel.",
    "exampleEn": "We carpool to the office every Tuesday and Thursday.",
    "exampleCn": "我们每周二和周四拼车去公司上班。",
    "collocations": [
      "carpool lane",
      "morning carpool",
      "share a ride"
    ],
    "spectrumScore": 24,
    "dimensions": [
      {
        "label": "车流配合",
        "value": 90
      },
      {
        "label": "放松程度",
        "value": 80
      },
      {
        "label": "便捷高效",
        "value": 88
      }
    ],
    "tags": [
      "转向变道"
    ],
    "theaterGroupId": "drive-lane"
  },
  {
    "id": "detour",
    "word": "detour",
    "phonetic": "/ˈdiː.tʊər/",
    "pos": "n./v.",
    "sceneId": "driving",
    "meaningCn": "绕行；改道",
    "meaningEn": "a longer alternate route used when the main road is closed or busy",
    "nuanceTipCn": "前方施工封路时跟着黄色菱形绕行牌走备用路线。",
    "nuanceTipEn": "Taking a signed alternate loop around a closed road.",
    "exampleEn": "Road work forced us to take a ten-minute detour through town.",
    "exampleCn": "修路迫使我们多花十分钟绕行穿过小镇。",
    "collocations": [
      "take a detour",
      "detour sign",
      "road closed"
    ],
    "spectrumScore": 56,
    "dimensions": [
      {
        "label": "转向幅度",
        "value": 72
      },
      {
        "label": "方向反转",
        "value": 45
      },
      {
        "label": "安全警示",
        "value": 78
      }
    ],
    "tags": [
      "停车掉头"
    ],
    "theaterGroupId": "drive-park"
  },
];
