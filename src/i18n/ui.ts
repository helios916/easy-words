import { UiLang } from '../types/vocab';

export interface UiStrings {
  brandSubtitle: string;
  goHomeAria: string;
  accentAria: string;
  accentUS: string;
  accentUK: string;
  reviewNotebook: string;
  supportProject: string;
  heroBadge: string;
  heroTitlePrefix: string;
  heroTitleHighlight: string;
  heroTitleSuffix: string;
  heroDesc: string;
  progressTitle: string;
  wordsUnit: string;
  activeScenesCount: (n: number) => string;
  reviewCount: (n: number) => string;
  homeSectionTitle: string;
  homeSectionSubtitle: string;
  homeAllDoneBadge: string;
  sceneWordCountBadge: (n: number) => string;
  bestScoreBadge: (score: number) => string;
  sceneCardFeatureNote: string;
  enterScene: string;
  backToScenes: string;
  masteredRatio: (learned: number, total: number) => string;
  oneMinQuiz: string;
  presetCompareLabel: string;
  allTag: string;
  spectrumSort: string;
  speedTitle: string;
  playAll: string;
  playHover: string;
  playModeTitle: string;
  hideMeaningOff: string;
  hideMeaningOn: string;
  hoverToPlay: string;
  tapToPeek: string;
  compareBtn: string;
  compareSelectedBtn: (n: number) => string;
  compareTitle: string;
  speakBtnTitle: string;
  compareDockLabel: (n: number) => string;
  clearBtn: string;
  pickOneMore: string;
  startCompare: string;
  masteredLabel: string;
  markMastered: string;
  learnedLabel: string;
  nuanceHeading: string;
  dimensionsHeading: string;
  examplesHeading: string;
  speakExampleTitle: string;
  theaterHint: string;
  theaterFeelingPrefix: string;
  speakSentenceTitle: string;
  compareModalLabel: string;
  syncResume: string;
  syncPause: string;
  quizModeTitle: string;
  quizModeSubtitle: (count: number) => string;
  quizMixedTitle: string;
  quizMixedDesc: string;
  quizAnimTitle: string;
  quizAnimDesc: string;
  quizAudioTitle: string;
  quizAudioDesc: string;
  quizContextTitle: string;
  quizContextDesc: string;
  quizQuestionCounter: (cur: number, total: number) => string;
  quizStreak: (n: number) => string;
  quizPromptAnim: string;
  quizPromptAudio: string;
  quizPromptContext: string;
  quizContextHint: string;
  quizReplayAudio: string;
  quizCorrectMsg: string;
  quizWrongMsg: (word: string, meaning: string) => string;
  quizNext: string;
  quizSeeResults: string;
  quizDoneTitle: (correct: number, total: number) => string;
  quizDoneSummary: (pct: number, mistakes: number) => string;
  quizRetry: string;
  quizBackScene: string;
  quizCoffeePrompt: string;
  reviewTitle: string;
  reviewSubtitle: (n: number) => string;
  reviewPracticeBtn: string;
  reviewEmptyTitle: string;
  reviewEmptyDesc: string;
  reviewRemoveTitle: string;
  reviewQuizTitle: string;
  supportTitlePrefix: string;
  supportTitleSuffix: string;
  supportTagline: string;
  supportStory: string;
  supportCoffeeHint: string;
  supportTabWechat: string;
  supportTabDodo: string;
  supportWechatTitle: string;
  supportWechatTip: string;
  supportDodoTitle: string;
  supportDodoBadge: string;
  supportDodoBtn: string;
  supportDodoTip: string;
  footerSummary: (total: number, scenes: number) => string;
  footerCoffeeLink: string;
  homeCatAll: (n: number) => string;
  homeCatCore: string;
  homeCatFood: string;
  homeCatHome: string;
  homeCatLife: string;
  supportCtaBadge: string;
  supportCtaHeadline: string;
  supportCtaDesc: string;
  supportCtaBtn: string;
}

export const UI_TEXT: Record<UiLang, UiStrings> = {
  zh: {
    brandSubtitle: '动起来，记住每个词的细微差别',
    goHomeAria: '回到首页场景广场',
    accentAria: '发音口音切换',
    accentUS: '美音',
    accentUK: '英音',
    reviewNotebook: '易混词本',
    supportProject: '支持项目',
    heroBadge: '成人进阶辨析 × 儿童英语启蒙',
    heroTitlePrefix: '别再只背干巴巴的中文翻译了，',
    heroTitleHighlight: '看小动画',
    heroTitleSuffix: '分清每个词！',
    heroDesc:
      '以生活场景为入口：涵盖基础动作、烹饪酱料、咖啡点单、居家穿搭、理发、看病体感与开车工具等 22 大真实场景，用小动画、语义光谱、同句替换剧场和 1 分钟测验，把近义词变成一眼就懂的画面感。',
    progressTitle: '探索进度',
    wordsUnit: '词',
    activeScenesCount: (n) => `全部 ${n} 个生活场景已上线`,
    reviewCount: (n) => `复习 ${n} 词`,
    homeSectionTitle: '22 大动画场景 · 随时开逛',
    homeSectionSubtitle: '点击任意场景进入动画词墙，支持倍速慢放、并排对比与小测验',
    homeAllDoneBadge: '22 大场景全量解锁',
    sceneWordCountBadge: (n) => `${n} 个精选动作词`,
    bestScoreBadge: (score) => `最佳 ${score}%`,
    sceneCardFeatureNote: '含同句替换剧场 & 对比台',
    enterScene: '进入场景',
    backToScenes: '返回场景广场',
    masteredRatio: (learned, total) => `已掌握 ${learned} / ${total}`,
    oneMinQuiz: '1 分钟互动测验',
    presetCompareLabel: '一键对比易混组：',
    allTag: '全部',
    spectrumSort: '语义光谱排序',
    speedTitle: '动画倍速',
    playAll: '全部动',
    playHover: '悬停动',
    playModeTitle: '切换全部播放或悬停播放（护眼）',
    hideMeaningOff: '隐藏中文',
    hideMeaningOn: '盲测中(已遮中文)',
    hoverToPlay: '悬停播放',
    tapToPeek: '点击偷看释义',
    compareBtn: '对比',
    compareSelectedBtn: () => '已选对比',
    compareTitle: '加入并排对比台',
    speakBtnTitle: '点击发音',
    compareDockLabel: (n) => `对比槽 (${n}/3):`,
    clearBtn: '清空',
    pickOneMore: '再选 1 词',
    startCompare: '开始并排对比',
    masteredLabel: '已掌握',
    markMastered: '标记已掌握',
    learnedLabel: '已掌握',
    nuanceHeading: '细微差别一看就懂',
    dimensionsHeading: '动作特征刻度',
    examplesHeading: '地道例句 & 常见搭配',
    speakExampleTitle: '朗读例句',
    theaterHint: '点击下面不同动词，看小动画和句子画面怎么变！',
    theaterFeelingPrefix: '🎬 画面感：',
    speakSentenceTitle: '朗读剧场句子',
    compareModalLabel: '近义词并排对比台',
    syncResume: '继续同步播',
    syncPause: '同步暂停',
    quizModeTitle: '选择 1 分钟互动测验模式',
    quizModeSubtitle: (count) =>
      `共 ${count} 题，答错的词会自动收进你的「易混词本」方便随时复习。`,
    quizMixedTitle: '🎲 混合大挑战（推荐）',
    quizMixedDesc: '动画、听音、语境三种题型交替，记得最牢！',
    quizAnimTitle: '🎬 看动画选单词',
    quizAnimDesc: '只看无字小动画，4 选 1 匹配英语原词。',
    quizAudioTitle: '🔊 听发音找动画',
    quizAudioDesc: '锻炼“声音 → 画面”母语直觉，小朋友也超爱！',
    quizContextTitle: '📝 读例句选动作',
    quizContextDesc: '看懂英文句子里的语气，选出最贴切的动画。',
    quizQuestionCounter: (cur, total) => `第 ${cur} / ${total} 题`,
    quizStreak: (n) => `连对 ${n} 题！`,
    quizPromptAnim: '看下面这个小动画，它对应哪个英文词？',
    quizPromptAudio: '听发音，点击下面最符合这个单词含义的动画卡片！',
    quizPromptContext: '哪个小动画最贴合下面这句话？',
    quizContextHint: '中文提示：',
    quizReplayAudio: '再听一遍发音',
    quizCorrectMsg: '太棒了！完全正确',
    quizWrongMsg: (word, meaning) => `正确答案是：${word}（${meaning}）`,
    quizNext: '下一题 →',
    quizSeeResults: '查看成绩',
    quizDoneTitle: (correct, total) => `测验完成！答对 ${correct} / ${total} 题`,
    quizDoneSummary: (pct, mistakes) =>
      `正确率 ${pct}%${
        mistakes > 0
          ? `，有 ${mistakes} 个易混词已加入「易混词本」`
          : '，你已经完全拿捏这一组词的细微差别啦！'
      }`,
    quizRetry: '再来一局',
    quizBackScene: '返回场景继续逛',
    quizCoffeePrompt: '喜欢这个免费公益学词工具？请作者喝杯咖啡',
    reviewTitle: '易混词复习本',
    reviewSubtitle: (n) => `待巩固动作词 (${n})`,
    reviewPracticeBtn: '针对错词开练',
    reviewEmptyTitle: '目前没有遗留错词！',
    reviewEmptyDesc: '去任意场景参加 1 分钟小测验，答错或拿不准的词会自动收到这里。',
    reviewRemoveTitle: '我已掌握，移出错词本',
    reviewQuizTitle: '易混词本专项巩固测验',
    supportTitlePrefix: '请 ',
    supportTitleSuffix: ' 喝杯咖啡',
    supportTagline: '公益共享 · 让每个英语单词都能动起来',
    supportStory:
      'EasyWords 坚持免费开放给每一位英语学习者、小朋友和老师使用，不设付费墙、不插广告。10 大生活场景共 124 个动作词已全部就位，如果你觉得这些会动的小词卡片帮到了你，欢迎请作者喝杯咖啡！',
    supportCoffeeHint: '一杯咖啡 · 随心支持',
    supportTabWechat: '💚 微信支付（国内）',
    supportTabDodo: '🌍 Dodo Payments（海外）',
    supportWechatTitle: '微信赞赏码',
    supportWechatTip: '微信扫码请作者喝杯咖啡 · 纯自愿支持',
    supportDodoTitle: '海外支持通道（Dodo Payments）',
    supportDodoBadge: '全球银行卡 / Apple Pay',
    supportDodoBtn: '前往 Dodo Payments 支持（全球银行卡 / Apple Pay）',
    supportDodoTip: '手机扫码或点击上方按钮直达 Dodo Payments 收银台',
    footerSummary: (total, scenes) =>
      `EasyWords · 公益共享的动态英语词汇图鉴（${scenes} 大场景 ${total} 个动图词已全部就位）`,
    footerCoffeeLink: '☕ 喜欢这个小工具？支持作者',
    homeCatAll: (n) => `全部 ${n} 个`,
    homeCatCore: '✨ 基础动作',
    homeCatFood: '🍳 美食与咖啡',
    homeCatHome: '🏠 居家与穿搭',
    homeCatLife: '🚗 看病与出行',
    supportCtaBadge: '公益共享 · 22 大场景全免费开放',
    supportCtaHeadline: '22 个高频场景、286 个动画单词已全部上线！',
    supportCtaDesc:
      '从各种酱汁的区别、烹饪火候到理发、看病和开车——EasyWords 坚持免费公益共享、不设付费墙。如果这些小动画帮到了你或孩子，欢迎请作者喝杯咖啡，支持我们持续打磨更多实用场景！',
    supportCtaBtn: '☕ 请作者喝杯咖啡，支持公益维护',
  },
  en: {
    brandSubtitle: 'See the motion, feel every nuance',
    goHomeAria: 'Back to scene hub',
    accentAria: 'Switch pronunciation accent',
    accentUS: 'US',
    accentUK: 'UK',
    reviewNotebook: 'Review',
    supportProject: 'Support',
    heroBadge: 'Nuance Mastery × Kids Enlightenment',
    heroTitlePrefix: 'Stop memorizing dry word lists — ',
    heroTitleHighlight: 'watch words move',
    heroTitleSuffix: ' and click instantly!',
    heroDesc:
      'Explore 22 real-life scenes — core actions, cooking & sauces, café orders, cleaning & clothes, haircuts, health symptoms, driving, screen gestures & DIY tools — with looping vector animations, semantic spectra, sentence theaters, and 1-minute quizzes.',
    progressTitle: 'Explored',
    wordsUnit: 'words',
    activeScenesCount: (n) => `All ${n} scenes live & animated`,
    reviewCount: (n) => `Review ${n}`,
    homeSectionTitle: '22 Animated Scenes · Explore Now',
    homeSectionSubtitle:
      'Pick any scene for slow-motion playback, side-by-side comparison, and quick quizzes',
    homeAllDoneBadge: 'All 22 Scenes Unlocked',
    sceneWordCountBadge: (n) => `${n} animated words`,
    bestScoreBadge: (score) => `Best ${score}%`,
    sceneCardFeatureNote: 'Minimal-Pair Theater & Compare Lab',
    enterScene: 'Explore',
    backToScenes: 'All Scenes',
    masteredRatio: (learned, total) => `Mastered ${learned} / ${total}`,
    oneMinQuiz: '1-Min Quiz',
    presetCompareLabel: 'Quick compare:',
    allTag: 'All',
    spectrumSort: 'Spectrum Order',
    speedTitle: 'Animation speed',
    playAll: 'Play All',
    playHover: 'Hover Only',
    playModeTitle: 'Toggle always-play or hover-to-play',
    hideMeaningOff: 'Hide Meaning',
    hideMeaningOn: 'Blind Mode',
    hoverToPlay: 'Hover to play',
    tapToPeek: 'Tap to peek meaning',
    compareBtn: 'Compare',
    compareSelectedBtn: () => 'Selected',
    compareTitle: 'Add to side-by-side Compare Lab',
    speakBtnTitle: 'Pronounce word',
    compareDockLabel: (n) => `Compare (${n}/3):`,
    clearBtn: 'Clear',
    pickOneMore: 'Pick 1 more',
    startCompare: 'Compare Side-by-Side',
    masteredLabel: 'Mastered',
    markMastered: 'Mark Mastered',
    learnedLabel: 'Mastered',
    nuanceHeading: 'The Nuance in One Glance',
    dimensionsHeading: 'Motion Traits',
    examplesHeading: 'Example & Collocations',
    speakExampleTitle: 'Listen to example',
    theaterHint: 'Click another verb below to watch the animation & meaning shift!',
    theaterFeelingPrefix: '🎬 Visual feel: ',
    speakSentenceTitle: 'Listen to sentence',
    compareModalLabel: 'Side-by-Side Compare Lab',
    syncResume: 'Resume Sync',
    syncPause: 'Pause Sync',
    quizModeTitle: 'Pick a 1-Minute Quick Quiz',
    quizModeSubtitle: (count) =>
      `${count} questions per round. Missed words go straight into your Review notebook.`,
    quizMixedTitle: '🎲 Mixed Challenge (Recommended)',
    quizMixedDesc: 'Rotates visual, audio, and sentence-context prompts.',
    quizAnimTitle: '🎬 Watch & Pick the Word',
    quizAnimDesc: 'Watch the silent animation and match 1 of 4 English words.',
    quizAudioTitle: '🔊 Listen & Pick the Motion',
    quizAudioDesc: 'Train direct sound-to-image intuition — great for kids too!',
    quizContextTitle: '📝 Context to Motion',
    quizContextDesc: 'Read the sentence mood and choose the best-fitting animation.',
    quizQuestionCounter: (cur, total) => `Question ${cur} / ${total}`,
    quizStreak: (n) => `${n} streak!`,
    quizPromptAnim: 'Which English word matches this animation?',
    quizPromptAudio: 'Listen and tap the animation card that matches the word!',
    quizPromptContext: 'Which animation fits this sentence best?',
    quizContextHint: 'Meaning cue: ',
    quizReplayAudio: 'Play Audio Again',
    quizCorrectMsg: 'Spot on! Nailed it.',
    quizWrongMsg: (word, meaning) => `Correct answer: ${word} — ${meaning}`,
    quizNext: 'Next →',
    quizSeeResults: 'See Results',
    quizDoneTitle: (correct, total) => `Quiz Complete! ${correct} / ${total} Correct`,
    quizDoneSummary: (pct, mistakes) =>
      `Accuracy ${pct}%${
        mistakes > 0
          ? ` — ${mistakes} word(s) added to Review`
          : ' — you mastered this set!'
      }`,
    quizRetry: 'Play Again',
    quizBackScene: 'Back to Scene',
    quizCoffeePrompt: 'Enjoying this free open tool? Buy the creator a coffee',
    reviewTitle: 'Confusable Words Notebook',
    reviewSubtitle: (n) => `Words to Review (${n})`,
    reviewPracticeBtn: 'Practice Mistakes',
    reviewEmptyTitle: 'No missed words yet!',
    reviewEmptyDesc:
      'Take a 1-minute quiz in any scene and tricky words will appear here automatically.',
    reviewRemoveTitle: 'Mark mastered & remove',
    reviewQuizTitle: 'Mistake Review Quiz',
    supportTitlePrefix: 'Buy ',
    supportTitleSuffix: ' a Coffee',
    supportTagline: 'Open & Free · Bringing English Vocabulary to Life',
    supportStory:
      'EasyWords is 100% free with zero paywalls and zero ads for learners, kids, and teachers everywhere. All 10 scenes and 124 animated words are now live — if these little animations helped you, feel free to buy me a coffee!',
    supportCoffeeHint: 'One coffee · Pay what you want',
    supportTabWechat: '💚 WeChat Pay (CN)',
    supportTabDodo: '🌍 Dodo Payments (Global)',
    supportWechatTitle: 'WeChat Pay QR',
    supportWechatTip: 'Scan with WeChat to support voluntarily',
    supportDodoTitle: 'Global Support (Dodo Payments)',
    supportDodoBadge: 'Cards / Apple Pay',
    supportDodoBtn: 'Support via Dodo Payments (Cards / Apple Pay)',
    supportDodoTip: 'Scan with your phone or click above to open Dodo checkout',
    footerSummary: (total, scenes) =>
      `EasyWords · Open Visual English Atlas (${scenes} scenes · ${total} animated words live)`,
    footerCoffeeLink: '☕ Enjoying EasyWords? Support the creator',
    homeCatAll: (n) => `All ${n}`,
    homeCatCore: '✨ Core Actions',
    homeCatFood: '🍳 Food & Café',
    homeCatHome: '🏠 Home & Style',
    homeCatLife: '🚗 Health & Life',
    supportCtaBadge: 'Free & Open · All 22 Scenes Live',
    supportCtaHeadline: '22 Real-Life Scenes · 286 Animated Words Ready!',
    supportCtaDesc:
      'From sauces and cooking heat to haircuts, doctor visits, driving, and DIY tools — EasyWords stays 100% free with zero paywalls. Buy me a coffee if these animations helped you or your kids!',
    supportCtaBtn: '☕ Buy Me a Coffee to Support EasyWords',
  },
};
