# 设计规范

## 设计理念

- **隐私感**：视觉传达安全、可信赖的感觉
- **简洁**：一次只做一件事，减少认知负担
- **专业**：办公工具应有的稳重感，但不过于沉闷

---

## 色彩系统

沿用 squish/chop 的调色板，保持品牌一致性：

### 主色调
| Token | 色值 | Tailwind | 用途 |
|-------|------|----------|------|
| Primary | `#6366f1` | `indigo-500` | 主按钮、链接、强调 |
| Primary Hover | `#4f46e5` | `indigo-600` | 主按钮悬停 |
| Success | `#10b981` | `emerald-500` | 成功状态、完成提示 |
| Success Light | `#ecfdf5` | `emerald-50` | 成功背景 |

### 中性色
| Token | Tailwind | 用途 |
|-------|----------|------|
| 页面背景 | `zinc-50` | 全局背景 |
| 卡片背景 | `white` | 卡片、面板 |
| 文字主色 | `zinc-900` | 标题、正文 |
| 文字次要 | `zinc-500` | 辅助信息 |
| 边框 | `zinc-200` | 卡片边框、分割线 |
| 边框悬停 | `zinc-300` | 交互状态 |

### 暗色模式（后续）
自动跟随系统 `prefers-color-scheme`，后续版本实现。

---

## 字体层级

| 层级 | 大小 | 字重 | 用途 |
|------|------|------|------|
| H1 | `text-3xl` (30px) | `font-bold` | 页面主标题 |
| H2 | `text-xl` (20px) | `font-semibold` | 区块标题 |
| H3 | `text-lg` (18px) | `font-medium` | 卡片标题 |
| Body | `text-sm` (14px) | `font-normal` | 正文、描述 |
| Caption | `text-xs` (12px) | `font-normal` | 辅助文字、文件大小 |
| 数字强调 | `text-2xl` (24px) | `font-bold` | 文件大小对比数字 |

字体栈：`system-ui, -apple-system, sans-serif`（系统默认，零加载成本）

---

## 间距系统

基于 4px 单位：

| Token | 值 | Tailwind | 用途 |
|-------|-----|----------|------|
| xs | 4px | `p-1` / `gap-1` | 图标与文字间距 |
| sm | 8px | `p-2` / `gap-2` | 紧凑内边距 |
| md | 12px | `p-3` / `gap-3` | 标准内边距 |
| lg | 16px | `p-4` / `gap-4` | 卡片内边距 |
| xl | 24px | `p-6` / `gap-6` | 区块间距 |
| 2xl | 32px | `p-8` / `gap-8` | 大区块间距 |
| 3xl | 48px | `p-12` | 页面级间距 |

---

## 圆角

| Token | 值 | 用途 |
|-------|-----|------|
| 按钮 | `rounded-xl` (12px) | 所有按钮 |
| 卡片 | `rounded-2xl` (16px) | 卡片、面板 |
| 输入框 | `rounded-xl` (12px) | 输入框、选择器 |
| 弹窗 | `rounded-2xl` (16px) | Modal/Paywall |

---

## 阴影

| Token | Tailwind | 用途 |
|-------|----------|------|
| 卡片 | `shadow-sm` | 默认卡片 |
| 卡片悬停 | `shadow-md` | 拖拽悬停 |
| 弹窗 | `shadow-2xl` | Modal 遮罩 |
| 无 | — | 扁平内容区 |

---

## 动效

| 场景 | 时长 | 缓动 | Tailwind |
|------|------|------|----------|
| 按钮悬停 | 200ms | ease-out | `transition-all duration-200` |
| 按钮点击 | — | — | `active:scale-[0.98]` |
| 卡片进场 | 300ms | ease-out | `animate-fade-in` |
| 标签切换 | 200ms | ease-out | `transition-colors duration-200` |
| 文件拖拽 | 150ms | ease-out | `transition-shadow duration-150` |

---

## 布局

### 页面结构
```
┌─────────────────────────────────┐
│            Header               │ ← 固定顶部，Logo + 导航
├─────────────────────────────────┤
│          Tool Tabs              │ ← Merge | Split | Compress | Convert
├─────────────────────────────────┤
│                                 │
│         Upload Zone            │ ← 拖拽/点击上传（大区域）
│                                 │
├─────────────────────────────────┤
│                                 │
│       Tool-specific Area       │ ← 各工具的控件/预览区
│                                 │
├─────────────────────────────────┤
│        File Comparison         │ ← 处理前后对比（可选显示）
├─────────────────────────────────┤
│        Download Button         │ ← 底部固定或跟随
├─────────────────────────────────┤
│            Footer               │ ← Privacy | Contact | GitHub
└─────────────────────────────────┘
```

### 响应式断点
| 断点 | 宽度 | 布局 |
|------|------|------|
| 手机 | < 640px | 单列，全宽卡片 |
| 平板 | 640-1024px | 适度留白 |
| 桌面 | > 1024px | `max-w-3xl` 居中 |

---

## 组件规范

### 上传区域
- 虚线边框 `border-2 border-dashed border-zinc-300`
- 悬停时边框变 indigo `hover:border-indigo-400`
- 支持拖拽 + 点击上传
- 接受 `.pdf` 格式

### 按钮
- 主按钮：`bg-indigo-500 text-white rounded-xl px-6 py-3`
- 次按钮：`border border-zinc-200 text-zinc-700 rounded-xl px-4 py-2`
- 下载按钮：`bg-emerald-500 text-white rounded-xl px-6 py-3`

### 缩略图（PDF 页面预览）
- 固定宽高比（A4 = 1:√2）
- 边框 + 轻微阴影
- 选中状态：indigo 边框 + 淡 indigo 背景

### 文件对比
- 原文件大小 / 压缩后大小
- 节省百分比（绿色标注）
- 进度条可视化

---

## 品牌资产

- **产品名**：Fold（待确认）
- **标语**："Your documents never leave your device"
- **Logo**：待设计（简单折纸图标）
- **域名**：待注册（折合到 Vercel 子域名 + GitHub Pages）
