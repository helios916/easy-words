import { MinimalPairGroup, WordItem } from '../types/vocab';

export const GESTURES_THEATERS: MinimalPairGroup[] = [
  {
    id: 'ui-touch',
    titleCn: '同句剧场 · 触屏手势的五种操作',
    titleEn: 'Sentence Theater · Five Screen Gestures',
    before: 'To browse photos on her phone, Maya',
    after: 'on the screen.',
    options: [
      {
        wordId: 'swipe',
        conjugated: 'swiped left',
        feelingCn: '手指快速向左或向右一划，像翻页一样切到下一张！',
        feelingEn: 'Quick horizontal flick to jump to the next photo or card.',
        fullSentence: 'To see the next photo on her phone, Maya swiped left on the screen.',
      },
      {
        wordId: 'scroll',
        conjugated: 'scrolled down',
        feelingCn: '手指上下连续滑动页面或滚动鼠标滚轮看长列表。',
        feelingEn: 'Moving smoothly up and down through a long feed.',
        fullSentence: 'To read the comments, Maya scrolled down on the screen.',
      },
      {
        wordId: 'zoom',
        conjugated: 'zoomed in',
        feelingCn: '两根手指张开放大照片看细节，或者捏合缩小！',
        feelingEn: 'Pinching fingers apart to magnify fine details.',
        fullSentence: 'To inspect the tiny flower, Maya zoomed in on the screen.',
      },
      {
        wordId: 'long-press',
        conjugated: 'long-pressed the icon',
        feelingCn: '按住屏幕不松手保持一秒，弹出更多隐藏菜单！',
        feelingEn: 'Pressing and holding steady to pop open extra options.',
        fullSentence: 'To move the app, Maya long-pressed the icon on the screen.',
      },
      {
        wordId: 'drag',
        conjugated: 'dragged the card',
        feelingCn: '按住不放把图标或文件从 A 处一路拖到 B 处放下！',
        feelingEn: 'Holding and pulling an item across to a new spot.',
        fullSentence: 'To reorder the list, Maya dragged the card across the screen.',
      },
      {
        wordId: "double-tap",
        conjugated: "double-tapped",
        feelingCn: "在屏幕上轻快连点两下，触发点赞或缩放。",
        feelingEn: "Two crisp quick taps for liking or zooming in.",
        fullSentence: "He double-tapped the photo to give it a heart.",
      },
    ],
  },
  {
    id: 'ui-control',
    titleCn: '同句剧场 · 电脑鼠标、开关与页面刷新',
    titleEn: 'Sentence Theater · Hover, Toggle, Refresh & Crop',
    before: 'In the web app, Tom',
    after: 'with one click.',
    options: [
      {
        wordId: 'hover',
        conjugated: 'hovered over the button',
        feelingCn: '鼠标箭头轻轻停留在按钮上方不点下去，触发提示气泡！',
        feelingEn: 'Resting the cursor gently above an element without clicking.',
        fullSentence: 'In the web app, Tom hovered over the button to preview a tip.',
      },
      {
        wordId: 'toggle',
        conjugated: 'toggled dark mode',
        feelingCn: '点一下把小开关在开/关两种状态之间来回切换！',
        feelingEn: 'Flipping a binary switch back and forth between ON and OFF.',
        fullSentence: 'In the web app, Tom toggled the setting with one click.',
      },
      {
        wordId: 'refresh',
        conjugated: 'refreshed the page',
        feelingCn: '点绕圈箭头重新加载页面获取最新内容！',
        feelingEn: 'Reloading the page so the latest data appears.',
        fullSentence: 'In the web app, Tom refreshed the page with one click.',
      },
      {
        wordId: 'crop',
        conjugated: 'cropped the photo',
        feelingCn: '拖动四个角框，把照片四周多余边缘裁剪掉！',
        feelingEn: 'Trimming away the outer edges of a picture.',
        fullSentence: 'In the editor, Tom cropped the photo cleanly.',
      },
      {
        wordId: "paste",
        conjugated: "pasted",
        feelingCn: "把剪贴板里的文字或图片一秒贴进文档！",
        feelingEn: "Dropping copied content straight onto the page.",
        fullSentence: "He pasted the link straight into the chat.",
      },
      {
        wordId: "fullscreen",
        conjugated: "went fullscreen",
        feelingCn: "四角向外撑开，沉浸式铺满整块屏幕！",
        feelingEn: "Expanding cleanly to fill the entire display.",
        fullSentence: "They went fullscreen for a clearer view.",
      },
    ],
  },
  {
    id: 'ui-organize',
    titleCn: '同句剧场 · 静音、置顶还是归档整理？',
    titleEn: 'Sentence Theater · Mute, Pin & Archive',
    before: 'To keep his inbox calm and tidy, Leo',
    after: 'right away.',
    options: [
      {
        wordId: 'mute',
        conjugated: 'muted the noisy chat',
        feelingCn: '点一下小喇叭斜杠把群聊或视频静音，世界瞬间安静！',
        feelingEn: 'Silencing notifications or sound so nothing buzzes.',
        fullSentence: 'To stay focused, Leo muted the noisy group chat right away.',
      },
      {
        wordId: 'pin',
        conjugated: 'pinned the important note',
        feelingCn: '像扎图钉一样把最重要的消息牢牢固定在最顶端！',
        feelingEn: 'Tacking an important item right at the top so it never gets lost.',
        fullSentence: 'To keep his tasks visible, Leo pinned the top note right away.',
      },
      {
        wordId: 'archive',
        conjugated: 'archived the finished emails',
        feelingCn: '处理完了但不想删，放进档案箱收起来清空收件箱！',
        feelingEn: 'Filing finished items neatly out of sight without deleting them.',
        fullSentence: 'To keep his inbox tidy, Leo archived the finished emails right away.',
      },
      {
        wordId: "bookmark",
        conjugated: "bookmarked",
        feelingCn: "点亮小丝带书签，好内容下次秒找回！",
        feelingEn: "Flagging a page with a ribbon icon to revisit later.",
        fullSentence: "She bookmarked the atlas for quick daily review.",
      },
      {
        wordId: "undo",
        conjugated: "undid",
        feelingCn: "弯箭头一键时光倒流，立刻恢复上一步！",
        feelingEn: "Curved back arrow reversing your last mistake.",
        fullSentence: "She quickly undid the accidental delete.",
      },
      {
        wordId: "filter",
        conjugated: "filtered",
        feelingCn: "通过漏斗筛选条件，只留下你真正想看的项。",
        feelingEn: "Narrowing a big list down to exact matches.",
        fullSentence: "He filtered the list to show only food packs.",
      },
    ],
  },
];

export const GESTURES_WORDS: WordItem[] = [
  {
    id: 'hover',
    sceneId: 'gestures',
    word: 'hover',
    phonetic: '/ˈhɒv.ər/',
    pos: 'v.',
    meaningCn: '悬停（鼠标停在上方）',
    meaningEn: 'to hold a mouse pointer over an item without clicking it',
    nuanceTipCn: '原本指蜂鸟或直升机“悬停在半空中”！网页里鼠标箭头停在卡片上不按下去触发特效就是 hover。',
    nuanceTipEn: 'Like a hummingbird in mid-air — resting the cursor over a button unclicked.',
    spectrumScore: 8,
    tags: ['鼠标/开关'],
    dimensions: [
      { label: '手指/操作幅度', value: 5 },
      { label: '精细控制', value: 92 },
      { label: '信息整理', value: 45 },
    ],
    collocations: ['hover over', 'hover state', 'hover to play'],
    exampleEn: 'Hover your mouse over the card to preview the animation.',
    exampleCn: '把鼠标悬停在卡片上就能预览小动画。',
    theaterGroupId: 'ui-control',
  },
  {
    id: 'long-press',
    sceneId: 'gestures',
    word: 'long press',
    phonetic: '/lɒŋ pres/',
    pos: 'phr.',
    meaningCn: '长按（按住不放）',
    meaningEn: 'to touch and hold your finger on a screen for a second or two',
    nuanceTipCn: '比 tap 轻点停留久得多！手机上长按 App 图标整理桌面、长按语音消息转文字都叫 long press。',
    nuanceTipEn: 'Press and hold steady for ~1 second to reveal context menus or wiggle icons.',
    spectrumScore: 16,
    tags: ['触屏手势'],
    dimensions: [
      { label: '按住时长', value: 100 },
      { label: '手指/操作幅度', value: 15 },
      { label: '隐藏菜单', value: 95 },
    ],
    collocations: ['long press to save', 'press and hold', 'long-press menu'],
    exampleEn: 'Long press the app icon until all the icons start jiggling.',
    exampleCn: '长按应用图标，直到所有图标开始抖动就可以移动了。',
    theaterGroupId: 'ui-touch',
  },
  {
    id: 'toggle',
    sceneId: 'gestures',
    word: 'toggle',
    phonetic: '/ˈtɒɡ.əl/',
    pos: 'v.',
    meaningCn: '开关切换（开/关互切）',
    meaningEn: 'to switch a setting back and forth between two states like ON and OFF',
    nuanceTipCn: '设计师最爱词！专指那种只有两种状态的小滑块开关（如静音开/关、隐藏中文开/关），点一下来回切。',
    nuanceTipEn: 'Flipping a binary switch smoothly between ON and OFF.',
    spectrumScore: 24,
    tags: ['鼠标/开关'],
    dimensions: [
      { label: '状态切换', value: 100 },
      { label: '便捷高效', value: 96 },
      { label: '手指/操作幅度', value: 25 },
    ],
    collocations: ['toggle switch', 'toggle on/off', 'toggle between'],
    exampleEn: 'Click the switch to toggle Chinese hints on or off anytime.',
    exampleCn: '点击开关可以随时切换显示或隐藏中文提示。',
    theaterGroupId: 'ui-control',
  },
  {
    id: 'mute',
    sceneId: 'gestures',
    word: 'mute',
    phonetic: '/mjuːt/',
    pos: 'v.',
    meaningCn: '静音；屏蔽消息提示',
    meaningEn: 'to turn off the sound of a device, video, or noisy group chat',
    nuanceTipCn: '开视频会忘关麦或群消息叮叮响不停时超实用：mute the mic（静音麦克风）、unmute（解除静音）。',
    nuanceTipEn: 'Silencing audio or noisy chat notifications (opposite: unmute).',
    spectrumScore: 32,
    tags: ['整理管理'],
    dimensions: [
      { label: '信息整理', value: 85 },
      { label: '安静专注', value: 100 },
      { label: '便捷高效', value: 95 },
    ],
    collocations: ['mute notifications', 'you’re on mute', 'mute button'],
    exampleEn: 'Don’t forget to mute your microphone when someone else is presenting.',
    exampleCn: '别人在做演示时，别忘了把自己的麦克风静音。',
    theaterGroupId: 'ui-organize',
  },
  {
    id: 'pin',
    sceneId: 'gestures',
    word: 'pin',
    phonetic: '/pɪn/',
    pos: 'v.',
    meaningCn: '置顶；固定在顶部',
    meaningEn: 'to attach an important message, tab, or post firmly at the top',
    nuanceTipCn: '词根就是办公小“大头针/图钉”！把重要群公告或浏览器标签钉在最前面（pin to top），不随新消息刷走。',
    nuanceTipEn: 'Like sticking a pushpin on a board — keeps key chats or tabs at the very top.',
    spectrumScore: 40,
    tags: ['整理管理'],
    dimensions: [
      { label: '信息整理', value: 98 },
      { label: '优先级突出', value: 100 },
      { label: '手指/操作幅度', value: 30 },
    ],
    collocations: ['pin to top', 'pinned message', 'pin a tab'],
    exampleEn: 'The teacher pinned the homework checklist to the top of the class chat.',
    exampleCn: '老师把作业清单置顶在了班级群聊最上方。',
    theaterGroupId: 'ui-organize',
  },
  {
    id: 'archive',
    sceneId: 'gestures',
    word: 'archive',
    phonetic: '/ˈɑː.kaɪv/',
    pos: 'v.',
    meaningCn: '归档收存（不删除）',
    meaningEn: 'to move finished emails or chats out of sight while keeping them saved',
    nuanceTipCn: '比 delete（彻底删掉）温和得多！已经搞定但以后可能需要查的邮件或笔记，归档（archive）收进抽屉！',
    nuanceTipEn: 'Not delete! Tucks finished emails away into storage so your inbox hits zero.',
    spectrumScore: 48,
    tags: ['整理管理'],
    dimensions: [
      { label: '信息整理', value: 100 },
      { label: '安全保留', value: 98 },
      { label: '清空整洁', value: 96 },
    ],
    collocations: ['archive emails', 'archive folder', 'unarchive'],
    exampleEn: 'Archive finished emails instead of deleting them in case you need them later.',
    exampleCn: '处理完的邮件可以归档收起来而不是删掉，以备日后查找。',
    theaterGroupId: 'ui-organize',
  },
  {
    id: 'crop',
    sceneId: 'gestures',
    word: 'crop',
    phonetic: '/krɒp/',
    pos: 'v.',
    meaningCn: '裁剪（图片/画面边缘）',
    meaningEn: 'to trim away unwanted outer parts of a photograph or image',
    nuanceTipCn: '发朋友圈或做头像前用四角边框把背景里乱入的路人甲截掉，就叫 crop the photo！',
    nuanceTipEn: 'Dragging corner handles to trim distracting outer edges off a photo.',
    spectrumScore: 56,
    tags: ['鼠标/开关'],
    dimensions: [
      { label: '精细控制', value: 96 },
      { label: '聚焦构图', value: 98 },
      { label: '手指/操作幅度', value: 55 },
    ],
    collocations: ['crop a photo', 'crop tool', 'crop out'],
    exampleEn: 'Let’s crop the extra sky at the top so the puppy looks bigger.',
    exampleCn: '我们把上方多余的天空裁掉一点，这样小狗看起来更大更清楚。',
    theaterGroupId: 'ui-control',
  },
  {
    id: 'refresh',
    sceneId: 'gestures',
    word: 'refresh',
    phonetic: '/rɪˈfreʃ/',
    pos: 'v.',
    meaningCn: '刷新（重新加载页面）',
    meaningEn: 'to reload a webpage or feed to show the newest updates',
    nuanceTipCn: '那个顺时针绕一圈的小箭头图标就是 refresh！手机里下拉列表松手“pull to refresh”刷新动态。',
    nuanceTipEn: 'Clicking the circular arrow (or pulling down) to fetch the newest data.',
    spectrumScore: 64,
    tags: ['鼠标/开关'],
    dimensions: [
      { label: '更新即时', value: 100 },
      { label: '旋转循环', value: 94 },
      { label: '手指/操作幅度', value: 45 },
    ],
    collocations: ['refresh the page', 'pull to refresh', 'hit refresh'],
    exampleEn: 'Refresh your browser tab if the updated scores don’t show up yet.',
    exampleCn: '如果最新分数还没显示出来，刷新一下浏览器标签页就好。',
    theaterGroupId: 'ui-control',
  },
  {
    id: 'scroll',
    sceneId: 'gestures',
    word: 'scroll',
    phonetic: '/skrəʊl/',
    pos: 'v.',
    meaningCn: '滚动浏览（上下翻长页）',
    meaningEn: 'to move text or pictures smoothly up and down across a screen',
    nuanceTipCn: '注意和 swipe 区别！scroll 原意是“长卷轴”，指连续上下滚着看长网页、刷评论区或滚鼠标滚轮。',
    nuanceTipEn: 'From ancient paper "scroll" — gliding continuously up or down a long page.',
    spectrumScore: 74,
    tags: ['触屏手势'],
    dimensions: [
      { label: '连续浏览', value: 100 },
      { label: '手指/操作幅度', value: 78 },
      { label: '垂直滚动', value: 98 },
    ],
    collocations: ['scroll down', 'scroll back up', 'scroll wheel'],
    exampleEn: 'Scroll down to the bottom of the homepage to vote on upcoming packs.',
    exampleCn: '往下滚动到首页底部就能给待上线场景投票啦。',
    theaterGroupId: 'ui-touch',
  },
  {
    id: 'swipe',
    sceneId: 'gestures',
    word: 'swipe',
    phonetic: '/swaɪp/',
    pos: 'v.',
    meaningCn: '快速滑动（左滑/右滑翻页）',
    meaningEn: 'to move your finger quickly across a touchscreen in one flick',
    nuanceTipCn: '干脆利落“一甩”的动作！手机相册左滑看下一张、右滑返回、刷卡进地铁也叫 swipe a card。',
    nuanceTipEn: 'One crisp horizontal flick across glass (also swiping a transit card!).',
    spectrumScore: 84,
    tags: ['触屏手势'],
    dimensions: [
      { label: '手指/操作幅度', value: 90 },
      { label: '干脆速度', value: 98 },
      { label: '横向切页', value: 96 },
    ],
    collocations: ['swipe left', 'swipe right', 'swipe to unlock'],
    exampleEn: 'Swipe right across the photo gallery to see our beach vacation.',
    exampleCn: '向右滑相册就能看到我们的海滩假期照片。',
    theaterGroupId: 'ui-touch',
  },
  {
    id: 'drag',
    sceneId: 'gestures',
    word: 'drag',
    phonetic: '/dræɡ/',
    pos: 'v.',
    meaningCn: '拖拽（按住移动位置）',
    meaningEn: 'to press and pull an icon, file, or slider across the screen',
    nuanceTipCn: '电脑经典操作 drag and drop（拖放）！按住图标不松手一路拖到目标文件夹再放开。',
    nuanceTipEn: 'Classic "drag and drop" — holding an item and hauling it to a new home.',
    spectrumScore: 92,
    tags: ['触屏手势', '鼠标/开关'],
    dimensions: [
      { label: '手指/操作幅度', value: 96 },
      { label: '精确移动', value: 92 },
      { label: '按住时长', value: 80 },
    ],
    collocations: ['drag and drop', 'drag the slider', 'drag into folder'],
    exampleEn: 'Simply drag the photo into the upload box and drop it.',
    exampleCn: '直接把照片拖进上传框里松手就行。',
    theaterGroupId: 'ui-touch',
  },
  {
    id: 'zoom',
    sceneId: 'gestures',
    word: 'zoom',
    phonetic: '/zuːm/',
    pos: 'v.',
    meaningCn: '缩放（双指放大/缩小）',
    meaningEn: 'to make an image or map appear much larger or smaller on screen',
    nuanceTipCn: 'zoom in 是双指撑开放大看细节，zoom out 是双指捏合缩小看全貌（地图和相机超常用）。',
    nuanceTipEn: 'Pinch apart to zoom in for detail; pinch together to zoom out for the big map.',
    spectrumScore: 98,
    tags: ['触屏手势'],
    dimensions: [
      { label: '放大聚焦', value: 100 },
      { label: '手指/操作幅度', value: 88 },
      { label: '精细控制', value: 90 },
    ],
    collocations: ['zoom in', 'zoom out', 'pinch to zoom'],
    exampleEn: 'Pinch and spread two fingers to zoom in on the tiny street names.',
    exampleCn: '双指撑开就能放大看清地图上的小街名。',
    theaterGroupId: 'ui-touch',
  },
  {
    "id": "double-tap",
    "word": "double-tap",
    "phonetic": "/ˌdʌb.əl ˈtæp/",
    "pos": "v.",
    "sceneId": "gestures",
    "meaningCn": "双击；连点两下",
    "meaningEn": "to quickly tap a touchscreen twice in the same spot, e.g. to like a photo",
    "nuanceTipCn": "看短视频或照片时在屏幕中央飞快点两下即可点赞或放大。",
    "nuanceTipEn": "Two quick taps in a row—the classic \"like\" or zoom gesture.",
    "exampleEn": "Double-tap the photo to give it a heart or zoom in.",
    "exampleCn": "双击照片就能给它点个红心或者放大看细节。",
    "collocations": [
      "double-tap to like",
      "double-tap screen",
      "quick tap"
    ],
    "spectrumScore": 34,
    "dimensions": [
      {
        "label": "干脆速度",
        "value": 90
      },
      {
        "label": "手指/操作幅度",
        "value": 30
      },
      {
        "label": "便捷高效",
        "value": 92
      }
    ],
    "tags": [
      "触屏手势"
    ],
    "theaterGroupId": "ui-touch"
  },
  {
    "id": "bookmark",
    "word": "bookmark",
    "phonetic": "/ˈbʊk.mɑːrk/",
    "pos": "v./n.",
    "sceneId": "gestures",
    "meaningCn": "加入书签；收藏",
    "meaningEn": "to save a webpage or article in a list so you can find it later",
    "nuanceTipCn": "看到干货文章或学习网站先点一下小丝带收藏，下次一点即开。",
    "nuanceTipEn": "Save a useful link or page to revisit effortlessly later.",
    "exampleEn": "Bookmark EasyWords so you can practice whenever you have five minutes.",
    "exampleCn": "把 EasyWords 加进书签，有空五分钟就能练一会儿。",
    "collocations": [
      "bookmark a page",
      "saved bookmarks",
      "ribbon icon"
    ],
    "spectrumScore": 22,
    "dimensions": [
      {
        "label": "信息整理",
        "value": 95
      },
      {
        "label": "安全保留",
        "value": 94
      },
      {
        "label": "快捷顺手",
        "value": 92
      }
    ],
    "tags": [
      "整理管理"
    ],
    "theaterGroupId": "ui-organize"
  },
  {
    "id": "paste",
    "word": "paste",
    "phonetic": "/peɪst/",
    "pos": "v.",
    "sceneId": "gestures",
    "meaningCn": "粘贴",
    "meaningEn": "to drop copied text or an image from the clipboard into a new spot",
    "nuanceTipCn": "复制（Copy）之后的下一步，把剪贴板内容贴到文档或聊天框里。",
    "nuanceTipEn": "Place what you just copied right into the new document.",
    "exampleEn": "Copy the link and paste it into the message box.",
    "exampleCn": "复制好链接然后粘贴到聊天输入框里。",
    "collocations": [
      "copy and paste",
      "paste text",
      "Ctrl+V"
    ],
    "spectrumScore": 30,
    "dimensions": [
      {
        "label": "便捷高效",
        "value": 96
      },
      {
        "label": "信息整理",
        "value": 85
      },
      {
        "label": "精准度",
        "value": 80
      }
    ],
    "tags": [
      "鼠标/开关"
    ],
    "theaterGroupId": "ui-control"
  },
  {
    "id": "undo",
    "word": "undo",
    "phonetic": "/ʌnˈduː/",
    "pos": "v.",
    "sceneId": "gestures",
    "meaningCn": "撤销（上一步）",
    "meaningEn": "to reverse or cancel the very last action you just made",
    "nuanceTipCn": "写错字或删错图别慌，点一下回弯箭头（Ctrl/Cmd+Z）瞬间还原！",
    "nuanceTipEn": "Hit the curved back arrow to reverse your last edit.",
    "exampleEn": "Press undo right away if you deleted a paragraph by mistake.",
    "exampleCn": "要是误删了一整段文字，马上按撤销就回来了。",
    "collocations": [
      "undo button",
      "Ctrl+Z",
      "undo last edit"
    ],
    "spectrumScore": 42,
    "dimensions": [
      {
        "label": "安全保留",
        "value": 96
      },
      {
        "label": "更新即时",
        "value": 92
      },
      {
        "label": "决断力",
        "value": 70
      }
    ],
    "tags": [
      "整理管理"
    ],
    "theaterGroupId": "ui-organize"
  },
  {
    "id": "filter",
    "word": "filter",
    "phonetic": "/ˈfɪl.tər/",
    "pos": "v./n.",
    "sceneId": "gestures",
    "meaningCn": "筛选；过滤",
    "meaningEn": "to narrow down a long list so only items matching your choice appear",
    "nuanceTipCn": "网购时按价格排序或只看某个场景分类，漏斗一过滤瞬间清爽。",
    "nuanceTipEn": "Pass a long list through rules to show only what matches.",
    "exampleEn": "Use the category pills to filter all twenty-two scenes.",
    "exampleCn": "点击顶部分类标签就可以筛选这二十二个场景。",
    "collocations": [
      "filter results",
      "filter by tag",
      "funnel icon"
    ],
    "spectrumScore": 48,
    "dimensions": [
      {
        "label": "信息整理",
        "value": 98
      },
      {
        "label": "逻辑条理",
        "value": 95
      },
      {
        "label": "清空整洁",
        "value": 86
      }
    ],
    "tags": [
      "整理管理"
    ],
    "theaterGroupId": "ui-organize"
  },
  {
    "id": "fullscreen",
    "word": "fullscreen",
    "phonetic": "/ˌfʊlˈskriːn/",
    "pos": "n./adj.",
    "sceneId": "gestures",
    "meaningCn": "全屏展开",
    "meaningEn": "expanding a video, slide, or window so it fills the entire display",
    "nuanceTipCn": "点击四角向外撑开的图标，把视频或演示画面拉满整个屏幕。",
    "nuanceTipEn": "Expand a window outward to fill every inch of the screen.",
    "exampleEn": "Click the corner icon to watch the tutorial in fullscreen.",
    "exampleCn": "点一下四角图标全屏观看教程会更清楚。",
    "collocations": [
      "enter fullscreen",
      "fullscreen mode",
      "exit fullscreen"
    ],
    "spectrumScore": 54,
    "dimensions": [
      {
        "label": "空间释放",
        "value": 95
      },
      {
        "label": "聚焦构图",
        "value": 96
      },
      {
        "label": "动作幅度",
        "value": 80
      }
    ],
    "tags": [
      "鼠标/开关"
    ],
    "theaterGroupId": "ui-control"
  },
];
