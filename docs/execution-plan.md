# 执行计划

## 全局状态

- 🟢 已完成
- 🔵 进行中
- ⚪ 待开始

---

## Phase 1: 项目脚手架 + PDF 合并

**目标**：搭好项目骨架，实现第一个功能验证全链路

**状态**：🟢 已完成

### 任务清单

- [x] 初始化 Next.js 16 项目（复用 squish/chop 配置模板）
- [x] 安装依赖：pdf-lib, pdfjs-dist, jszip, tailwindcss
- [x] 配置 Tailwind v4 + globals.css
- [x] 创建基础布局：Header + ToolTabs + Footer
- [x] 实现 UploadZone 组件（拖拽 + 点击上传 PDF）
- [x] 实现 PDF.js 页面缩略图预览
- [x] 实现 MergeList 组件（拖拽排序）
- [x] 实现 merge.ts 核心逻辑
- [x] 实现 DownloadButton 组件
- [x] 配置 next.config.ts（双部署 ready）
- [ ] 部署到 Vercel 验证
- [x] 创建 .github/workflows/deploy.yml

**验证标准**：上传 2 个 PDF → 拖拽排序 → 合并下载 → 用浏览器打开确认内容正确

---

## Phase 2: PDF 拆分

**目标**：实现按页码范围拆分 PDF

**状态**：🟢 已完成

### 任务清单

- [x] 实现 PagePreview 组件（所有页面缩略图网格）
- [x] 实现 SplitControls 组件（页码范围输入 "1-3,5,7-9"）
- [x] 实现 split.ts 核心逻辑
- [x] 集成 ZIP 批量下载（拆分为多页时）
- [x] 单文件直接下载（拆分为单页时）

**验证标准**：上传 10 页 PDF → 输入 "3-7" → 下载确认只有 5 页

---

## Phase 3: PDF 压缩 — 质量模式

**目标**：实现基础质量压缩

**状态**：🟢 已完成

### 任务清单

- [x] 研究 pdf-lib 图片提取与替换方案
- [x] 实现 CompressControls 组件（质量滑块）
- [x] 实现 compress.ts 质量压缩逻辑
- [x] 实现 FileComparison 组件（前后对比）
- [x] 优化大文件内存管理

**验证标准**：压缩含大图 PDF → 文件明显变小 → 内容可读

---

## Phase 4: PDF 压缩 — 目标大小模式

**目标**：移植 squish 的二分搜索算法到 PDF 压缩

**状态**：🟢 已完成

### 任务清单

- [x] 从 squish 提取 compressToTargetSize 算法逻辑
- [x] 适配到 PDF 压缩场景
- [x] 实现 TargetSizeInput 组件（预设 + 自定义）
- [x] 集成到 compress.ts
- [x] 容差 5%，12 次迭代上限

**验证标准**：输入 "压缩到 500KB" → 输出接近 500KB ±5%

---

## Phase 5: PDF ↔ 图片转换

**目标**：实现双向格式转换

**状态**：🟢 已完成

### 任务清单

- [x] PDF 页面 → PNG/JPG（PDF.js Canvas 渲染）
- [x] 多张图片 → PDF（pdf-lib 嵌入）
- [x] 格式选择器（PNG/JPG/WebP）
- [x] 质量设置（图片导出时）
- [x] 批量 ZIP 下载

**验证标准**：PDF 转 JPG 清晰可读 → 图片转 PDF 页数正确

---

## Phase 6: 付费墙 + 许可系统

**目标**：实现免费额度和付费解锁

**状态**：🟢 已完成

### 任务清单

- [x] 复用 squish 的 storage.ts（localStorage 用量追踪）
- [x] 复用 squish 的 license.ts（License Key 验证）
- [x] 实现 Paywall 组件（$9.99 终身弹窗）
- [x] 实现 LicenseInput 组件
- [x] 生成预置 License Keys
- [x] 免费 15 次/天 → 超限弹窗 → 输入码解锁
- [x] 感谢页面（购买后跳转）

**验证标准**：用完 15 次 → 弹窗 → 输入码 → 解锁无限

---

## Phase 7: SEO + 发布

**目标**：搜索优化和正式上线

**状态**：🟢 已完成

### 任务清单

- [x] Landing page SEO 优化（title, description, keywords）
- [x] JSON-LD 结构化数据
- [x] sitemap.xml + robots.txt
- [x] 隐私政策页面
- [x] 每个工具独立路由页面（程序化 SEO）
- [x] FAQ Schema 标记
- [x] GA4 分析集成
- [x] Demo 页面（Product Hunt）
- [x] Product Hunt 发布准备
- [ ] GitHub Pages 双部署验证
- [x] Favicon + 社交媒体缩略图

**验证标准**：双部署正常，Lighthouse SEO 分数 > 90
