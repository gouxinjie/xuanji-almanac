# 玄玑历

> 观天象以授时 · 察地理以择吉

玄玑历是一款以中国传统历法为核心、融合三维星盘视觉的移动端黄历应用。它以当日干支、农历与二十四节气为线索，提供黄历宜忌、节气物候、择吉查询、星宿值日与八字排盘，并在首页用可拖拽的 WebGL 浑天仪星盘呈现天体与节气的空间关系。

## 预览

| 今日 | 择吉 | 黄历详览 |
| :---: | :---: | :---: |
| <img src="./screenshot/1-home.jpg" width="200" /> | <img src="./screenshot/2-auspicious.jpg" width="200" /> | <img src="./screenshot/3-daily-detail.jpg" width="200" /> |
| 浑天仪星盘、宜忌与十二时辰 | 按事项检索未来吉日 | 点开吉日查看当日详览 |

| 星宿 | 节气 | 八字 |
| :---: | :---: | :---: |
| <img src="./screenshot/4-xiu.jpg" width="200" /> | <img src="./screenshot/5-terms.jpg" width="200" /> | <img src="./screenshot/6-bazi.jpg" width="200" /> |
| 值日星宿与二十八宿全表 | 二十四节气与七十二候 | 四柱排盘与十神五行 |

## 功能

- **今日**：农历/干支日期、生肖、宜忌、冲煞、吉神凶煞、财神/喜神方位、值日星神与彭祖百忌；支持左右滑动或拖拽星盘切换日期。
- **节气**：二十四节气按春夏秋冬分组浏览，展示交节时刻、太阳黄经与斗柄指向（按传统月建推算）、三候（含各候日期与当前所处之候）、习俗/诗词/养生/农事以及页末节气歌；选中态与首页节气面板、星盘共用，跨页保留。
- **星宿**：按二十八宿逐日轮值查看值日星宿，展示七曜禽名、四象归属、宿之吉凶、七言宿歌及其白话释义与宜忌；四象分组浏览全表，点选任一宿可看详解。
- **择吉**：按嫁娶、开市、动土、出行、搬移、祭祀、求子等事项，在 30/60/90 天窗口内检索吉日并给出吉度评分；点开某日即在当前页查看该日完整的黄历详览（宜忌、神位方位、彭祖百忌、吉神凶煞），返回时保留原筛选与滚动位置。
- **八字**：输入出生年月日时，排出年、月、日、时四柱，展示纳音、五行、十神等信息。

## 技术栈

| 类别 | 选型 |
| --- | --- |
| 框架 | React 19 + TypeScript |
| 构建 | Vite 8（`base: './'`，可直接静态部署） |
| 路由 | React Router 7 |
| 状态管理 | Zustand 5 |
| 三维渲染 | Three.js + @react-three/fiber |
| 动画 | Framer Motion |
| 历法计算 | lunar-javascript |
| 样式 | Tailwind CSS 4 |
| 代码检查 | Oxlint |

## 快速开始

环境要求：Node.js 20 及以上。

```bash
npm install
npm run dev
```

本地开发与预览固定运行在 `http://localhost:3900`（线上由 nginx 在 80 端口提供）。

## 常用命令

```bash
npm run dev      # 启动开发服务器（3900）
npm run build    # 类型检查并构建到 dist/
npm run preview  # 本地预览构建产物（3900）
npm run lint     # 运行 Oxlint
npm start        # 等同于 preview，3900 端口
```

## 部署

线上地址：<http://xuanji.gouxinjie.com>（不启用 HTTPS）。站点由 nginx 直接托管构建产物，服务器上不跑 Node 进程、不放源码；服务器地址等主机侧信息只保存在部署环境的 Secret 中，不写进仓库，详见 [DEPLOY.md](./DEPLOY.md)。

发布走 GitHub Actions：push 到 `main` 即自动构建，只把 `dist/` 同步到服务器并 reload nginx。

| 文件 | 用途 |
| --- | --- |
| `deploy/server_xuanji-almanac.conf` | nginx 站点配置：80 托管 dist，按 `server_name` 匹配域名 |
| `.github/workflows/deploy.yml` | CI 发布：lint、构建、上传 dist、reload nginx、校验 |
| `deploy/deploy.sh` | 手动发布（CI 不可用时备用） |

首次配置、发布流程、验证、回滚与排障的完整说明见 [DEPLOY.md](./DEPLOY.md)。

## 目录结构

```
src/
├── pages/            # 路由页面：首页、星宿、节气、择吉、八字
├── scene/            # 三维星盘
│   ├── SceneCanvas.tsx   # Canvas 容器与整体生命周期
│   ├── Armillary.tsx     # 浑天仪盘面与拖拽交互
│   ├── Ecliptic.tsx      # 黄道与节气点
│   ├── Starfield.tsx     # 星空粒子
│   ├── GlowSprite.tsx    # 光晕贴图
│   ├── GlyphSprite.tsx   # 字形贴图
│   └── usePerfTier.ts    # 按设备能力分级画质
├── ui/               # Header、今日卡片、节气面板、卦签、图标与字形等通用组件
├── data/             # 历法计算、节气与星宿释义（lunar.ts、solarTerms.ts、xiuNotes.ts）
├── store/            # Zustand 日历状态（当前日期、选中节气、面板与画质状态）
├── assets/           # 图片等静态资源
├── App.tsx           # 路由与页面外壳
└── main.tsx          # 应用入口
```

`ui/` 目录存放各页的设计参考稿（`1-首页.png`、`1-节气.png`、`2-节气.png`、`3-择吉.png`、`4-八字.png`、`5-详览.png`、`6-星宿.png`），用于对照视觉效果；其中 `5-详览.png` 对应择吉页内点开吉日后的详览视图，`6-星宿.png` 对应星宿页。

## 实现要点

- **星盘性能分级**：`usePerfTier` 依据设备内存、CPU 核心数与是否移动端，划分为 `high` / `medium` / `low` 三档，动态调整星点数量、`dpr`、几何细分与粒子尺寸，低端设备关闭抗锯齿。
- **按需加载与卸载**：三维场景通过 `React.lazy` 懒加载；仅在首页挂载，离开首页时延迟约 240ms 卸载，保证过渡动画完整、避免切页闪屏。
- **后台暂停渲染**：监听 `visibilitychange`，页面隐藏时将 Canvas 的 `frameloop` 置为 `never`，减少后台资源占用。
- **历法数据**：干支、农历、宜忌、神煞、纳音、十神等均来自 `lunar-javascript`，节气与三候数据定义在 `src/data/solarTerms.ts`。
- **星宿数据**：值日星宿、七曜禽名、四象归属、吉凶与宿歌取自 `lunar-javascript` 的 `getXiu` 系列；二十八宿全表由连续日期按宿名去重后旋转到「角」开头，得到周天顺序并缓存。宿歌为旧时口诀，其白话释义与宜忌整理在 `src/data/xiuNotes.ts`，按二十八宿逐宿对照。
- **节气时段口径**：同一节气在前后三年的历表里各有一份，统一由 `getTermSpan` 取离查看日期最近的一次，据此推算交节时刻、下一节气、倒计时与三候区间（按交节日起整天三等分）；首页节气面板与节气页共用同一份结果，避免两页数字打架。
- **状态共享**：当前日期、选中节气、面板开合与场景就绪状态统一由 Zustand store 管理，页面与三维场景共享同一份日期上下文。
- **移动端适配**：固定 440px 内容宽度、`viewport-fit=cover`、禁用页面缩放，支持触摸滑动切换日期。

## 说明

黄历、节气、八字等内容均按传统历法规则程序化推算，仅作文化与娱乐参考，不构成任何决策建议。

## 许可证

[MIT](./LICENSE) © 2026 gou-xinjie
