# Fold — Privacy-First Browser PDF Toolkit

## 项目信息

- **产品**：Fold — 纯浏览器端 PDF 处理工具
- **定位**："Your documents never leave your device"
- **目标用户**：海外英语市场，需要处理 PDF 的普通用户和办公人员
- **核心差异化**：压缩到精确目标文件大小（移植 squish 的二分搜索算法）+ 绝对隐私
- **变现**：免费 15 次/天 + $9.99 终身买断
- **部署**：Vercel（主）+ GitHub Pages（备）

## 技术栈

- Next.js 16 + TypeScript + Tailwind CSS v4
- pdf-lib（PDF 操作：合并、拆分、旋转、压缩）
- pdfjs-dist（PDF.js 渲染预览）
- @neslinesli93/qpdf-wasm（可选，WASM 压缩引擎）
- JSZip（批量下载）
- localStorage（用量追踪 + License Key）

## 项目结构

```
fold/
├── CLAUDE.md              ← 本文件
├── docs/                  ← 需求/技术/设计/执行计划
│   ├── requirements.md
│   ├── tech-spec.md
│   ├── design-spec.md
│   └── execution-plan.md
├── dev-logs/              ← 每日开发日志 YYYY-MM-DD.md
├── public/                ← robots.txt, sitemap.xml, pdf.worker.min.js
├── src/
│   ├── app/               ← layout.tsx, page.tsx, globals.css, privacy/
│   ├── components/        ← 所有 React 组件
│   ├── lib/               ← 核心逻辑（merge, split, compress, convert, storage, license, analytics）
│   └── types/             ← TypeScript 类型定义
└── .github/workflows/     ← CI/CD
```

## 参考项目

| 项目 | 链接 | 说明 |
|------|------|------|
| PDFLince | https://github.com/GSiesto/PDFLince | 最接近我们，Next.js 15 + pdf-lib，v1.0 已发布 |
| pdf-tools-browser | https://github.com/renzhezhilu/pdf-tools-browser | 多 WASM 引擎方案，压缩效果最好 |
| bentopdf | https://github.com/alam00000/bentopdf | 商业化参考，$79 终身 |
| pdf-flow | https://github.com/preyan/pdf-flow | 极简架构，PWA |

## 行为准则

### 1. 先想后写
- 不要假设，不要隐藏困惑，公开权衡取舍
- 实现前先陈述假设；如有不确定，询问
- 如有更简单的方案，指出

### 2. 简洁优先
- 最少代码解决问题，不做推测性开发
- 不写未被要求的功能
- 不为单次使用的代码建抽象层

### 3. 精准改动
- 只碰必须改的，只清理自己造成的凌乱
- 不重构没坏的东西
- 匹配现有代码风格

### 4. 目标驱动 + 小步验证
- 每次只实现一个功能，验证通过后再做下一个
- 每完成一个步骤，在开发日志中记录

## 标准文件索引

| 文件 | 路径 | 说明 |
|------|------|------|
| 开发需求 | [requirements.md](docs/requirements.md) | 功能需求、用户画像、市场调研、变现模型 |
| 技术规范 | [tech-spec.md](docs/tech-spec.md) | 技术栈、目录结构、核心算法、数据流 |
| 设计规范 | [design-spec.md](docs/design-spec.md) | 色彩、字体、间距、圆角、阴影、布局、动效 |
| 执行步骤 | [execution-plan.md](docs/execution-plan.md) | 完整开发路线图、各阶段任务清单 |
| 开发日志 | [dev-logs/](dev-logs/) | 每日开发日志 |

## 每日开发日志规范

每天收工前在 `dev-logs/` 目录写入 `YYYY-MM-DD.md`，内容模板：

```markdown
# YYYY-MM-DD 开发日志

## 今日完成
- [完成项 1]
- [完成项 2]

## 待办事项
- [待办 1]

## 遇到的问题
- [问题描述及解决思路]

## 明日计划
- [计划 1]
```

## 常见任务指引

- **新增需求** → 更新 [docs/requirements.md](docs/requirements.md)
- **技术选型变更** → 更新 [docs/tech-spec.md](docs/tech-spec.md)
- **修改样式** → 参考 [docs/design-spec.md](docs/design-spec.md)，不硬编码色值
- **规划任务** → 更新 [docs/execution-plan.md](docs/execution-plan.md)
- **每日收工** → 在 `dev-logs/YYYY-MM-DD.md` 写开发日志

## 关键约束

1. **零预算**：所有服务必须用免费层
2. **纯浏览器端**：核心计算在客户端完成，不上传文件到服务器
3. **英文界面**：目标用户是海外英语用户
4. **渐进开发**：每次只做一步，验证后再继续
5. **用户操作用户做**：注册账号、配置服务等由用户自己完成，AI 负责代码
6. **手术式修改**：只改必须改的，不顺手"优化"旁边代码

## 组件模式

- 所有状态集中在 `page.tsx`（`useState`），子组件纯展示/回调
- 每个组件有明确的 TypeScript props 接口
- 样式：Tailwind v4 `@theme inline`，zinc/indigo/emerald 调色板
- 按钮：`rounded-xl` + `transition-all duration-200` + `active:scale-[0.98]`
- 卡片：`rounded-2xl border border-zinc-200 bg-white`

## 个人信息

- GitHub: zgy518
- PayPal: 18800492787@163.com
