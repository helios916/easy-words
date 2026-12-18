# EasyWords · 动图场景学单词

> 兼顾 **成人近义词细微辨析** 与 **儿童英语启蒙** 的场景化动态词汇图鉴 Web App。

## 核心亮点

- **10 大完整生活场景 · 124 个精选动作词**（全部解锁，含 248 个美音/英音 `.m4a` 音频文件）：
  - **Ways of Walking（怎么走 & 怎么跑 · 16 词）**
  - **Hand Actions（手部动作图鉴 · 16 词）**
  - **Ways of Looking（眼神与“怎么看” · 12 词）**
  - **Prepositions in Motion（动态空间介词 · 12 词）**
  - **Expressions & Laugh（表情与笑哭 · 12 词）**
  - **Eating & Drinking（怎么吃 & 怎么喝 · 12 词）**
  - **Ways of Speaking（怎么说话 · 10 词）**
  - **Body Postures（身体姿态与跳跃 · 12 词）**
  - **Object Physics（物体物理变化 · 12 词）**
  - **Weather & Light（天气与光影动态 · 10 词）**
- **中文 / EN 一键双语切换**：界面文案、词卡释义、细节辨析、特征维度与同句剧场全面支持中英切换。
- **矢量 SVG 参数化动画**：支持 `0.5x / 1x / 1.5x` 实时变速、`全部动 / 悬停动` 护眼模式与 `隐藏中文` 盲测。
- **内置美音 / 英音发音**：全量 124 词均自带本地 `.m4a` 音频文件，即点即响。
- **四大交互学习闭环**：
  - 🌈 **语义光谱排序**：按速度、力度、停留时长或自然强度一键重排近义词。
  - 🎬 **同句替换剧场**：同一句英文动态切换动词，动画与语义差别同步呈现。
  - ⚖️ **近义词并排对比台**：支持勾选 2~3 个词同步放大对比与特征刻度条。
  - 🎯 **1 分钟互动测验 & 易混词本**：支持看动画选词、听音找动画、读例句选动作三种题型。

## 本地运行

```bash
npm install
npm run dev
```

## 部署到 Vercel

纯静态前端项目（React + TypeScript + Vite + Tailwind CSS v4），无后端依赖：

1. 在 [Vercel](https://vercel.com/new) 导入本 GitHub 仓库 `easy-words`。
2. 保持 Vercel 默认识别配置即可一键部署：
   - **Framework Preset**: `Vite`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
