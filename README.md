# EasyWords · 动图场景学单词

> 兼顾 **成人近义词细微辨析** 与 **儿童英语启蒙** 的场景化动态词汇图鉴 Web App。

## 核心亮点

- **22 大生活场景 · 286 个精选动作与生活词**（全部免费解锁，含 572 个美音/英音 `.m4a` 音频文件）：
  - **基础动作（10 场景）**：Walking（16）、Hands（16）、Looking（12）、Prepositions（12）、Expressions（12）、Eating（12）、Speaking（10）、Postures（12）、Physics（12）、Weather（10）
  - **美食与咖啡（5 场景）**：Cooking（16）、Sauces（16）、Kitchen Prep（14）、Textures & Flavors（14）、Coffee & Café（12）
  - **居家与穿搭（3 场景）**：Housework & Cleaning（14）、Clothing & Patterns（14）、Haircuts & Styling（12）
  - **健康、出行与数码工具（4 场景）**：Health & Sensations（14）、Driving（12）、Screen Gestures（12）、DIY Tools（12）
- **中文 / EN 一键双语切换**：界面文案、词卡释义、细节辨析、特征维度与同句剧场全面支持中英切换。
- **矢量 SVG 参数化动画**：支持 `0.5x / 1x / 1.5x` 实时变速、`全部动 / 悬停动` 护眼模式与 `隐藏中文` 盲测。
- **内置美音 / 英音发音**：全量 286 词均自带本地 `.m4a` 音频文件，即点即响。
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
