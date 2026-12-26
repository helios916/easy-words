import { MinimalPairGroup, WordItem } from '../types/vocab';

export const HAIRCUTS_THEATERS: MinimalPairGroup[] = [
  {
    id: 'hair-cut',
    titleCn: '同句剧场 · 去理发店沟通修剪方式',
    titleEn: 'Sentence Theater · At the Hair Salon',
    before: 'At the salon, Tom asked the stylist to',
    after: 'before the photo day.',
    options: [
      {
        wordId: 'trim',
        conjugated: 'just trim the ends',
        feelingCn: '只轻轻修掉一点点发梢分叉，长度几乎不变！',
        feelingEn: 'Snipping off just a tiny bit of the ends without changing length.',
        fullSentence: 'At the salon, Tom asked the stylist to just trim the ends.',
      },
      {
        wordId: 'layer',
        conjugated: 'layer the top',
        feelingCn: '剪出长短错落的层次感，让头发蓬松不呆板。',
        feelingEn: 'Cutting varied lengths so the hair looks light and dimensional.',
        fullSentence: 'At the salon, Maya asked the stylist to layer her long hair.',
      },
      {
        wordId: 'fade',
        conjugated: 'do a clean fade',
        feelingCn: '两侧和后脑勺从下往上由超短渐渐过渡变长！',
        feelingEn: 'Blending sides smoothly from skin-short up into longer hair.',
        fullSentence: 'At the salon, Tom asked the barber to do a clean fade on the sides.',
      },
      {
        wordId: 'buzz',
        conjugated: 'buzz it all short',
        feelingCn: '直接拿电推剪嗡嗡推成整齐超短寸头！',
        feelingEn: 'Clippering the entire head evenly to an ultra-short buzz.',
        fullSentence: 'For summer, Tom asked the barber to buzz it all short.',
      },
      {
        wordId: "undercut",
        conjugated: "an undercut",
        feelingCn: "两侧推光推短、头顶留长对比鲜明的清爽发型。",
        feelingEn: "Short buzzed sides contrasting with long hair on top.",
        fullSentence: "He asked the barber for an undercut with clean sides.",
      },
      {
        wordId: "crew-cut",
        conjugated: "a crew cut",
        feelingCn: "比全寸头稍长一点、两侧收紧的干练短发。",
        feelingEn: "Neat, ultra-low-maintenance short cut, fuller on top.",
        fullSentence: "He keeps things easy with a crew cut every month.",
      },
    ],
  },
  {
    id: 'hair-style',
    titleCn: '同句剧场 · 刘海、分缝、编辫还是丸子头？',
    titleEn: 'Sentence Theater · Everyday Hairstyles',
    before: 'Every morning, Lily likes to wear',
    after: 'for school.',
    options: [
      {
        wordId: 'bangs',
        conjugated: 'soft bangs',
        feelingCn: '额头前面剪齐或轻薄垂下来的刘海！',
        feelingEn: 'Short front hair framing the forehead.',
        fullSentence: 'Every morning, Lily brushes her soft bangs before school.',
      },
      {
        wordId: 'part',
        conjugated: 'a neat side part',
        feelingCn: '用梳子在头顶中间或一侧分出一条清晰发缝。',
        feelingEn: 'Combing a crisp straight line separating hair left and right.',
        fullSentence: 'Every morning, Lily makes a neat side part for school.',
      },
      {
        wordId: 'ponytail',
        conjugated: 'a high ponytail',
        feelingCn: '把全部头发高高扎在脑后，像小马尾巴一样俏皮！',
        feelingEn: 'Pulling hair back into a bouncy high tail.',
        fullSentence: 'Every morning, Lily ties a high ponytail for school.',
      },
      {
        wordId: 'braid',
        conjugated: 'two neat braids',
        feelingCn: '三股头发交替交叉编成的麻花辫！',
        feelingEn: 'Weaving three strands cleanly together into plaits.',
        fullSentence: 'Every morning, Lily wears two neat braids for school.',
      },
      {
        wordId: 'bun',
        conjugated: 'a round messy bun',
        feelingCn: '把头发盘在头顶绕成圆圆的小面包/丸子头！',
        feelingEn: 'Twisting hair up into a neat round knot on top.',
        fullSentence: 'Every morning, Lily twists her hair into a bun for school.',
      },
      {
        wordId: "bob",
        conjugated: "a chin-length bob",
        feelingCn: "齐到下巴位置的经典短直发，轻盈又修饰脸型。",
        feelingEn: "Classic sleek short cut ending around the jawline.",
        fullSentence: "She smiled at her fresh look with a chin-length bob.",
      },
    ],
  },
  {
    id: 'hair-finish',
    titleCn: '同句剧场 · 烫卷、染发与吹造型',
    titleEn: 'Sentence Theater · Perm, Dye & Blow-Dry',
    before: 'To get a brand-new look, she decided to',
    after: 'this weekend.',
    options: [
      {
        wordId: 'perm',
        conjugated: 'perm her straight hair',
        feelingCn: '用卷杠烫出持久蓬松的波浪卷发！',
        feelingEn: 'Curling straight hair into lasting bouncy waves.',
        fullSentence: 'To get a brand-new look, she decided to perm her straight hair.',
      },
      {
        wordId: 'dye',
        conjugated: 'dye it caramel brown',
        feelingCn: '用刷子涂上染发膏，换个全新发色！',
        feelingEn: 'Brushing on fresh color to transform the shade.',
        fullSentence: 'To get a brand-new look, she decided to dye it caramel brown.',
      },
      {
        wordId: 'blow-dry',
        conjugated: 'blow-dry it with a round brush',
        feelingCn: '一边吹热风一边用圆梳把头发吹出蓬松弧度。',
        feelingEn: 'Styling damp hair smooth and bouncy with warm air.',
        fullSentence: 'Before the party, she decided to blow-dry her hair smoothly.',
      },
      {
        wordId: "curls",
        conjugated: "bouncy curls",
        feelingCn: "一圈圈跟着节奏弹跳的饱满卷发。",
        feelingEn: "Springy, voluminous loops full of natural bounce.",
        fullSentence: "The stylist shaped her natural bouncy curls.",
      },
      {
        wordId: "highlights",
        conjugated: "caramel highlights",
        feelingCn: "挑出几缕染亮，让整体发色更有光泽层次。",
        feelingEn: "Lighter sunlit streaks woven throughout for depth.",
        fullSentence: "She brightened her hair with caramel highlights.",
      },
      {
        wordId: "gel",
        conjugated: "styled with gel",
        feelingCn: "用定型发胶抓出利落不塌的尖刺造型！",
        feelingEn: "Firm-hold gel locking sharp spikes firmly in place.",
        fullSentence: "He stepped out sharply styled with gel.",
      },
    ],
  },
];

export const HAIRCUTS_WORDS: WordItem[] = [
  {
    id: 'trim',
    sceneId: 'haircuts',
    word: 'trim',
    phonetic: '/trɪm/',
    pos: 'v.',
    meaningCn: '微修（只剪一点发尾）',
    meaningEn: 'to cut off only a very small amount of hair to keep it neat',
    nuanceTipCn: '国外剪发救命词！不想剪太短千万别只说 cut it short，要说 “Just a trim, please!”（只修发尾！）。',
    nuanceTipEn: 'Salon lifesaver: "Just a trim!" keeps your length and snips split ends.',
    spectrumScore: 8,
    tags: ['剪发修整'],
    dimensions: [
      { label: '剪短程度', value: 15 },
      { label: '造型改变', value: 20 },
      { label: '精致打理', value: 85 },
    ],
    collocations: ['just a trim', 'trim the ends', 'trim bangs'],
    exampleEn: 'I don’t want it much shorter — just a light trim on the ends, please.',
    exampleCn: '我不想剪太短——麻烦只稍微修一下发尾就行。',
    theaterGroupId: 'hair-cut',
  },
  {
    id: 'part',
    sceneId: 'haircuts',
    word: 'part',
    phonetic: '/pɑːt/',
    pos: 'v.',
    meaningCn: '分缝（中分/侧分）',
    meaningEn: 'to comb hair in two opposite directions from a dividing line',
    nuanceTipCn: 'middle part 是中分，side part 是三七/四六侧分，用梳子尖在头顶划开一条分界线。',
    nuanceTipEn: 'Middle part or side part — dividing hair cleanly left and right.',
    spectrumScore: 16,
    tags: ['日常发型'],
    dimensions: [
      { label: '剪短程度', value: 0 },
      { label: '精致打理', value: 78 },
      { label: '整洁度', value: 92 },
    ],
    collocations: ['side part', 'middle part', 'part your hair'],
    exampleEn: 'She parted her hair neatly down the middle before tying it.',
    exampleCn: '扎头发前，她把头发从中间整整齐齐分好缝。',
    theaterGroupId: 'hair-style',
  },
  {
    id: 'bangs',
    sceneId: 'haircuts',
    word: 'bangs',
    phonetic: '/bæŋz/',
    pos: 'n.',
    meaningCn: '刘海（额前短发）',
    meaningEn: 'hair cut short across the front so it hangs over the forehead',
    nuanceTipCn: '美式英语几乎总用复数 bangs（英式常用 fringe），齐刘海是 blunt bangs，空气刘海是 wispy bangs！',
    nuanceTipEn: 'Plural "bangs" in US English (UK: fringe) — front hair over the forehead.',
    spectrumScore: 24,
    tags: ['日常发型', '剪发修整'],
    dimensions: [
      { label: '剪短程度', value: 40 },
      { label: '造型改变', value: 72 },
      { label: '修饰脸型', value: 96 },
    ],
    collocations: ['trim my bangs', 'wispy bangs', 'curtain bangs'],
    exampleEn: 'My bangs grew so long they are tickling my eyelashes!',
    exampleCn: '我的刘海长太长了，都扫到睫毛啦！',
    theaterGroupId: 'hair-style',
  },
  {
    id: 'ponytail',
    sceneId: 'haircuts',
    word: 'ponytail',
    phonetic: '/ˈpəʊ.ni.teɪl/',
    pos: 'n.',
    meaningCn: '马尾辫',
    meaningEn: 'a hairstyle where hair is pulled back and tied so it hangs like a pony’s tail',
    nuanceTipCn: 'pony（小矮马）+ tail（尾巴）！运动或上课一分钟扎起的高马尾（high ponytail）最清爽。',
    nuanceTipEn: 'Pony + tail — hair tied back with an elastic so it swings freely.',
    spectrumScore: 34,
    tags: ['日常发型'],
    dimensions: [
      { label: '精致打理', value: 65 },
      { label: '活力利落', value: 98 },
      { label: '剪短程度', value: 0 },
    ],
    collocations: ['high ponytail', 'low ponytail', 'tie a ponytail'],
    exampleEn: 'She tied her long hair into a bouncy ponytail for soccer practice.',
    exampleCn: '踢足球训练前，她把长发扎成了利落的高马尾。',
    theaterGroupId: 'hair-style',
  },
  {
    id: 'bun',
    sceneId: 'haircuts',
    word: 'bun',
    phonetic: '/bʌn/',
    pos: 'n.',
    meaningCn: '丸子头；发髻',
    meaningEn: 'a hairstyle where hair is twisted into a round ball at the top or back',
    nuanceTipCn: 'bun 原意就是“小圆面包”！把头发盘在头顶绕成圆圆一团，可爱又凉快（messy bun 慵懒丸子头）。',
    nuanceTipEn: 'Shaped like a round bread bun — twisted neat or into a cozy messy bun.',
    spectrumScore: 42,
    tags: ['日常发型'],
    dimensions: [
      { label: '精致打理', value: 78 },
      { label: '活力利落', value: 92 },
      { label: '丸子圆感', value: 100 },
    ],
    collocations: ['messy bun', 'ballet bun', 'top bun'],
    exampleEn: 'Ballet dancers pin their hair tightly into a neat round bun.',
    exampleCn: '芭蕾舞者会把头发盘成一颗整整齐齐的圆丸子头。',
    theaterGroupId: 'hair-style',
  },
  {
    id: 'braid',
    sceneId: 'haircuts',
    word: 'braid',
    phonetic: '/breɪd/',
    pos: 'v.',
    meaningCn: '编辫子（麻花辫）',
    meaningEn: 'to weave three strands of hair over and under one another',
    nuanceTipCn: '名词动词同形！三股交叉编出的麻花辫（英式也常用 plait），French braid 是法式鱼骨编发。',
    nuanceTipEn: 'Over-and-under weaving of three hair strands (noun or verb).',
    spectrumScore: 50,
    tags: ['日常发型'],
    dimensions: [
      { label: '精致打理', value: 96 },
      { label: '手艺复杂度', value: 90 },
      { label: '持久定型', value: 85 },
    ],
    collocations: ['French braid', 'two braids', 'braid hair'],
    exampleEn: 'Mom braided her daughter’s hair into two neat braids before school.',
    exampleCn: '上学前妈妈帮女儿编了两条整整齐齐的麻花辫。',
    theaterGroupId: 'hair-style',
  },
  {
    id: 'blow-dry',
    sceneId: 'haircuts',
    word: 'blow-dry',
    phonetic: '/ˈbləʊ.draɪ/',
    pos: 'v.',
    meaningCn: '吹干定型（吹风机+梳子）',
    meaningEn: 'to dry and style hair using a handheld hairdryer and brush',
    nuanceTipCn: '在理发店指的不是随便吹干，而是造型师拿吹风机配合圆滚梳吹出蓬松柔顺的造型！',
    nuanceTipEn: 'More than drying — shaping smooth volume with a dryer and round brush.',
    spectrumScore: 58,
    tags: ['烫染造型'],
    dimensions: [
      { label: '精致打理', value: 90 },
      { label: '蓬松弧度', value: 88 },
      { label: '造型改变', value: 55 },
    ],
    collocations: ['blow-dry straight', 'get a blowout', 'round brush'],
    exampleEn: 'The stylist used a round brush to blow-dry her hair bouncy and smooth.',
    exampleCn: '发型师用圆梳配合吹风机把她的头发吹得蓬松柔顺。',
    theaterGroupId: 'hair-finish',
  },
  {
    id: 'layer',
    sceneId: 'haircuts',
    word: 'layer',
    phonetic: '/ˈleɪ.ər/',
    pos: 'v.',
    meaningCn: '剪出层次感',
    meaningEn: 'to cut hair into different lengths that overlap naturally',
    nuanceTipCn: '头发太厚重像一刀切时，跟发型师说 “Add some layers” 就会把表层剪出轻盈错落的层次。',
    nuanceTipEn: 'Adds movement and removes bulk by cutting overlapping lengths.',
    spectrumScore: 66,
    tags: ['剪发修整'],
    dimensions: [
      { label: '剪短程度', value: 55 },
      { label: '造型改变', value: 78 },
      { label: '蓬松层次', value: 98 },
    ],
    collocations: ['long layers', 'face-framing layers', 'layer my hair'],
    exampleEn: 'Adding soft layers made her thick hair look much lighter.',
    exampleCn: '剪出柔和的层次后，她厚重的头发显得轻盈多了。',
    theaterGroupId: 'hair-cut',
  },
  {
    id: 'fade',
    sceneId: 'haircuts',
    word: 'fade',
    phonetic: '/feɪd/',
    pos: 'n.',
    meaningCn: '渐层推边（由短到长渐变）',
    meaningEn: 'a haircut where hair on the sides blends smoothly from very short to longer',
    nuanceTipCn: '男士理发店高频词！耳朵两侧和后颈推得极短甚至见青皮，往上无缝渐变融合到头顶长发。',
    nuanceTipEn: 'Barbershop classic — sides taper smoothly from ultra-short up to longer top.',
    spectrumScore: 74,
    tags: ['剪发修整'],
    dimensions: [
      { label: '剪短程度', value: 82 },
      { label: '渐变过渡', value: 100 },
      { label: '精致打理', value: 95 },
    ],
    collocations: ['low fade', 'mid fade', 'skin fade'],
    exampleEn: 'He asked the barber for a neat low fade on the sides and back.',
    exampleCn: '他让理发师把两侧和后脑勺推一个干净的低渐层。',
    theaterGroupId: 'hair-cut',
  },
  {
    id: 'perm',
    sceneId: 'haircuts',
    word: 'perm',
    phonetic: '/pɜːm/',
    pos: 'v.',
    meaningCn: '烫卷发（永久定型）',
    meaningEn: 'to curl or wave hair chemically so the curls last for months',
    nuanceTipCn: '是 permanent wave（持久卷发）的缩写！用发卷上药水烫出持久波浪，不是一次性的卷发棒（curl）。',
    nuanceTipEn: 'Short for "permanent wave" — long-lasting curls vs. one-day curling iron.',
    spectrumScore: 82,
    tags: ['烫染造型'],
    dimensions: [
      { label: '造型改变', value: 94 },
      { label: '持久定型', value: 98 },
      { label: '卷曲弹力', value: 96 },
    ],
    collocations: ['get a perm', 'loose wave perm', 'curly perm'],
    exampleEn: 'She got a soft wavy perm that held its bounce all winter.',
    exampleCn: '她烫了个柔和的大波浪卷发，整个冬天都保持着弹性。',
    theaterGroupId: 'hair-finish',
  },
  {
    id: 'dye',
    sceneId: 'haircuts',
    word: 'dye',
    phonetic: '/daɪ/',
    pos: 'v.',
    meaningCn: '染发',
    meaningEn: 'to change the color of your hair using hair coloring',
    nuanceTipCn: '注意拼写是 d-y-e（发音虽像 die，但意思完全不同）！挑染一缕叫 highlight，全染换色叫 dye。',
    nuanceTipEn: 'Spelled d-y-e! Changing overall hair shade with brush-on color.',
    spectrumScore: 90,
    tags: ['烫染造型'],
    dimensions: [
      { label: '造型改变', value: 98 },
      { label: '色彩变化', value: 100 },
      { label: '剪短程度', value: 0 },
    ],
    collocations: ['dye hair brown', 'hair dye', 'dye the tips'],
    exampleEn: 'For fun during summer break, he dyed two front strands bright blue.',
    exampleCn: '暑假为了好玩，他把前面两缕头发染成了亮蓝色。',
    theaterGroupId: 'hair-finish',
  },
  {
    id: 'buzz',
    sceneId: 'haircuts',
    word: 'buzz',
    phonetic: '/bʌz/',
    pos: 'v.',
    meaningCn: '推寸头（电推剪嗡嗡推短）',
    meaningEn: 'to cut all hair very short and evenly using electric clippers',
    nuanceTipCn: '拟声词！电推剪贴着头皮推过去发出“嗡嗡（buzz）”声，超短整齐寸头就叫 buzz cut！',
    nuanceTipEn: 'From the buzzing sound of clippers — an ultra-short all-over buzz cut.',
    spectrumScore: 98,
    tags: ['剪发修整'],
    dimensions: [
      { label: '剪短程度', value: 100 },
      { label: '造型改变', value: 96 },
      { label: '活力利落', value: 100 },
    ],
    collocations: ['buzz cut', 'buzz it off', 'number 2 clipper'],
    exampleEn: 'Because of the summer heat, he buzzed his hair super short.',
    exampleCn: '夏天太热了，他干脆把头发推成了超短寸头。',
    theaterGroupId: 'hair-cut',
  },
  {
    "id": "undercut",
    "word": "undercut",
    "phonetic": "/ˈʌn.dər.kʌt/",
    "pos": "n.",
    "sceneId": "haircuts",
    "meaningCn": "侧剃底削发型",
    "meaningEn": "a haircut with very short or shaved sides and much longer hair on top",
    "nuanceTipCn": "顶部留长可抓造型、两侧和后脑勺推短，层次反差鲜明清爽。",
    "nuanceTipEn": "Short buzzed sides paired with dramatically longer hair on top.",
    "exampleEn": "He asked the barber for a clean undercut with a textured top.",
    "exampleCn": "他让理发师剪了个利落的侧剃发型，头顶留出纹理。",
    "collocations": [
      "clean undercut",
      "shaved sides",
      "long on top"
    ],
    "spectrumScore": 76,
    "dimensions": [
      {
        "label": "造型改变",
        "value": 86
      },
      {
        "label": "渐变过渡",
        "value": 72
      },
      {
        "label": "整洁度",
        "value": 90
      }
    ],
    "tags": [
      "烫染造型"
    ],
    "theaterGroupId": "hair-cut"
  },
  {
    "id": "bob",
    "word": "bob",
    "phonetic": "/bɒb/",
    "pos": "n.",
    "sceneId": "haircuts",
    "meaningCn": "波波头（齐下巴短发）",
    "meaningEn": "a classic short-to-medium straight haircut cut even around the jaw",
    "nuanceTipCn": "经典减龄的齐下巴短发，干练修饰脸型、吹干特别快。",
    "nuanceTipEn": "Classic even jaw-length haircut that frames the face neatly.",
    "exampleEn": "She traded her long hair for a sleek chin-length bob.",
    "exampleCn": "她把长发剪成了利落的齐下巴波波头。",
    "collocations": [
      "chin-length bob",
      "classic bob",
      "short bob"
    ],
    "spectrumScore": 56,
    "dimensions": [
      {
        "label": "修饰脸型",
        "value": 94
      },
      {
        "label": "整洁度",
        "value": 88
      },
      {
        "label": "剪短程度",
        "value": 68
      }
    ],
    "tags": [
      "日常发型"
    ],
    "theaterGroupId": "hair-style"
  },
  {
    "id": "crew-cut",
    "word": "crew cut",
    "phonetic": "/ˈkruː kʌt/",
    "pos": "n.",
    "sceneId": "haircuts",
    "meaningCn": "圆寸/平头短发",
    "meaningEn": "a neat short men’s haircut slightly longer on top than the sides",
    "nuanceTipCn": "比寸头（buzz）稍微留长一点，头顶平滑规整、特别精神好打理。",
    "nuanceTipEn": "Tidy short cut slightly longer on top than buzzed sides.",
    "exampleEn": "A classic crew cut takes almost zero styling in the morning.",
    "exampleCn": "经典短平头早上起来几乎不用打理就很有精神。",
    "collocations": [
      "classic crew cut",
      "short crew cut",
      "trim the sides"
    ],
    "spectrumScore": 62,
    "dimensions": [
      {
        "label": "剪短程度",
        "value": 80
      },
      {
        "label": "整洁度",
        "value": 96
      },
      {
        "label": "快捷顺手",
        "value": 95
      }
    ],
    "tags": [
      "剪发修整"
    ],
    "theaterGroupId": "hair-cut"
  },
  {
    "id": "curls",
    "word": "curls",
    "phonetic": "/kɜːrlz/",
    "pos": "n.",
    "sceneId": "haircuts",
    "meaningCn": "卷发；弹性小卷",
    "meaningEn": "bouncy spring-like loops or rings formed naturally or by curling",
    "nuanceTipCn": "弹力十足的螺旋卷弧度，走路时会跟着一弹一弹的。",
    "nuanceTipEn": "Springy, bouncy loops full of volume and movement.",
    "exampleEn": "She used a light mousse to keep her soft curls bouncy.",
    "exampleCn": "她抹了点轻盈摩丝让柔卷发保持弹性蓬松。",
    "collocations": [
      "bouncy curls",
      "loose curls",
      "natural curls"
    ],
    "spectrumScore": 72,
    "dimensions": [
      {
        "label": "卷曲弹力",
        "value": 98
      },
      {
        "label": "蓬松弧度",
        "value": 92
      },
      {
        "label": "可爱活泼",
        "value": 85
      }
    ],
    "tags": [
      "烫染造型"
    ],
    "theaterGroupId": "hair-finish"
  },
  {
    "id": "highlights",
    "word": "highlights",
    "phonetic": "/ˈhaɪ.laɪts/",
    "pos": "n.",
    "sceneId": "haircuts",
    "meaningCn": "挑染",
    "meaningEn": "lighter streaks of color dyed into select strands to add brightness",
    "nuanceTipCn": "不是整头染浅，而是挑出几缕刷成浅金色增加立体光线感。",
    "nuanceTipEn": "Sunlit lighter streaks woven into hair for dimension.",
    "exampleEn": "Subtle caramel highlights made her brown hair look brighter.",
    "exampleCn": "柔和的焦糖色挑染让她的深棕发色更有光泽立体感。",
    "collocations": [
      "blonde highlights",
      "subtle highlights",
      "add highlights"
    ],
    "spectrumScore": 74,
    "dimensions": [
      {
        "label": "色彩变化",
        "value": 78
      },
      {
        "label": "蓬松层次",
        "value": 84
      },
      {
        "label": "视觉辨识",
        "value": 86
      }
    ],
    "tags": [
      "烫染造型"
    ],
    "theaterGroupId": "hair-finish"
  },
  {
    "id": "gel",
    "word": "gel",
    "phonetic": "/dʒel/",
    "pos": "n./v.",
    "sceneId": "haircuts",
    "meaningCn": "发胶定型（抓刺头）",
    "meaningEn": "a clear thick styling product used to spike or lock hair firmly in place",
    "nuanceTipCn": "定型力超强，抹一点就能把头发抓出尖尖利落的造型。",
    "nuanceTipEn": "Clear firm-hold product for sharp spikes or sleek styles.",
    "exampleEn": "A dab of hair gel kept his spiky look neat all day.",
    "exampleCn": "抹一点发胶让他的刺头造型一整天不塌。",
    "collocations": [
      "hair gel",
      "spiky hair",
      "strong hold gel"
    ],
    "spectrumScore": 68,
    "dimensions": [
      {
        "label": "持久定型",
        "value": 98
      },
      {
        "label": "光泽亮度",
        "value": 82
      },
      {
        "label": "整洁度",
        "value": 80
      }
    ],
    "tags": [
      "烫染造型"
    ],
    "theaterGroupId": "hair-finish"
  },
];
