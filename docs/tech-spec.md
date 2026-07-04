# 技术规范

## 技术栈

| 层 | 技术 | 版本 | 用途 |
|---|------|------|------|
| 框架 | Next.js | 16.x | React 框架，App Router |
| 语言 | TypeScript | ^5 | 类型安全 |
| 样式 | Tailwind CSS | v4 | 原子化 CSS（`@theme inline`） |
| PDF 操作 | pdf-lib | latest | 合并、拆分、旋转、压缩、表单 |
| PDF 渲染 | pdfjs-dist | latest | 页面预览缩略图 |
| 批量下载 | JSZip | ^3.10 | ZIP 打包下载 |
| 数据存储 | localStorage | 浏览器原生 | 用量追踪 + License 存储 |
| 分析 | Google Analytics 4 | 免费层 | 匿名流量分析 |
| 部署（主） | Vercel | 免费层 | 自动部署 |
| 部署（备） | GitHub Pages | 免费 | 静态导出 |

---

## 目录结构

```
fold/
├── CLAUDE.md
├── docs/
│   ├── requirements.md
│   ├── tech-spec.md
│   ├── design-spec.md
│   └── execution-plan.md
├── dev-logs/
├── public/
│   ├── robots.txt
│   ├── sitemap.xml
│   └── pdf.worker.min.js        ← PDF.js Web Worker
├── src/
│   ├── app/
│   │   ├── layout.tsx           ← 全局布局 + Metadata
│   │   ├── page.tsx             ← 主页面 + 全局状态管理
│   │   ├── globals.css          ← Tailwind + 全局样式
│   │   ├── favicon.ico
│   │   ├── privacy/
│   │   │   └── page.tsx         ← 隐私政策
│   │   ├── demo/
│   │   │   └── page.tsx         ← Product Hunt 演示页
│   │   └── thank-you/
│   │       └── page.tsx         ← 购买后感谢页
│   ├── components/
│   │   ├── Header.tsx           ← Logo + 导航
│   │   ├── ToolTabs.tsx         ← 工具标签切换（Merge/Split/Compress/Convert）
│   │   ├── UploadZone.tsx       ← 拖拽/点击上传 PDF
│   │   ├── MergeList.tsx        ← PDF 合并列表（拖拽排序）
│   │   ├── PagePreview.tsx      ← PDF 页面缩略图（PDF.js Canvas 渲染）
│   │   ├── SplitControls.tsx    ← 拆分页码范围选择
│   │   ├── CompressControls.tsx ← 压缩模式 + 质量滑块
│   │   ├── TargetSizeInput.tsx  ← 目标大小输入（复用 squish 模式）
│   │   ├── FileComparison.tsx   ← 处理前后大小对比
│   │   ├── DownloadButton.tsx   ← 下载按钮（单个/批量 ZIP）
│   │   ├── Paywall.tsx          ← 付费弹窗
│   │   └── LicenseInput.tsx     ← License Key 输入 + 验证
│   ├── lib/
│   │   ├── merge.ts             ← PDF 合并逻辑
│   │   ├── split.ts             ← PDF 拆分逻辑
│   │   ├── compress.ts          ← PDF 压缩（质量 + 目标大小）
│   │   ├── convert.ts           ← PDF ↔ 图片转换
│   │   ├── pdf-worker.ts        ← PDF.js Worker 封装
│   │   ├── format.ts            ← 文件大小格式化等工具函数
│   │   ├── storage.ts           ← localStorage 用量追踪
│   │   ├── license.ts           ← License Key 验证
│   │   └── analytics.tsx        ← GA4 组件
│   └── types/
│       └── index.ts             ← 全局 TypeScript 类型
├── next.config.ts
├── tsconfig.json
├── package.json
├── postcss.config.mjs
├── eslint.config.mjs
└── .github/workflows/
    └── deploy.yml
```

---

## 核心算法

### 1. PDF 合并（merge.ts）

```
输入：File[] (多个 PDF)
流程：
  1. FileReader 读取每个文件为 ArrayBuffer
  2. PDFDocument.load() 加载每个 PDF
  3. 新 PDFDocument.create()
  4. copyPages() + addPage() 按顺序复制所有页面
  5. pdfDoc.save() 输出合并后的 PDF
输出：Uint8Array → Blob → Download
```

### 2. PDF 拆分（split.ts）

```
输入：File (PDF), pageRanges: string ("1-3,5,7-9")
流程：
  1. PDFDocument.load() 加载源 PDF
  2. 解析页码范围 → 页面索引数组（0-based）
  3. 对每个范围：
     - 创建新 PDFDocument
     - copyPages() + addPage()
     - save() → 独立 Blob
  4. 如果每页拆一个 → 返回多个 Blob（ZIP 打包）
  5. 如果单个范围 → 返回单个 Blob
输出：Blob | Blob[]
```

### 3. PDF 压缩 — 质量模式（compress.ts）

```
输入：File (PDF), quality: number (0.01-1.0)
流程：
  1. PDFDocument.load() 加载 PDF
  2. 遍历所有页面，提取嵌入图片
  3. 对每张图片用 Canvas API 重新压缩（JPEG quality）
  4. 替换原图片
  5. save() 输出
输出：Uint8Array → Blob → Download
```

### 4. PDF 压缩 — 目标大小模式（compress.ts）

**移植自 squish 的 compressToTargetSize 算法：**

```
输入：File (PDF), targetBytes: number
流程：
  low = 0.01, high = 1.0, iterations = 0, maxIterations = 12
  while (low <= high && iterations < maxIterations):
    mid = (low + high) / 2
    result = compressPDF(pdf, mid)
    if |result.size - targetBytes| / targetBytes < 0.05:
      return result  ← 5% 容差内，成功
    if result.size > targetBytes:
      high = mid     ← 太大，降低质量
    else:
      low = mid      ← 太小，提高质量
    iterations++
  return 最接近的结果
输出：{ blob, quality, size }
```

### 5. PDF ↔ 图片转换（convert.ts）

**PDF → 图片：**
```
  1. pdfjs-dist 加载 PDF
  2. 逐页渲染到 Canvas
  3. canvas.toBlob(type, quality) → PNG/JPG
  4. 批量 → ZIP 打包
```

**图片 → PDF：**
```
  1. 读取每张图片 → Image → Canvas → JPEG bytes
  2. pdf-lib PDFDocument.create()
  3. 每张图片 → pdfDoc.embedJpg() → addPage()
  4. save() → Download
```

---

## 数据流

```
用户上传文件
  → FileReader → ArrayBuffer
  → pdf-lib / pdfjs-dist 处理
  → Uint8Array → Blob
  → URL.createObjectURL() → 下载链接
  → 或 JSZip → 批量 ZIP 下载

全程无 HTTP 上传请求
```

---

## localStorage Schema

```typescript
interface StorageData {
  dailyUsage: {
    date: string;        // "2026-07-04"
    count: number;       // 当日操作次数
  };
  license: {
    key: string;         // "FOLD-XXXX-XXXX-XXXX"
    activatedAt: string; // ISO timestamp
  } | null;
}
```

---

## 配置文件关键项

### next.config.ts
```typescript
const isGitHubPages = process.env.DEPLOY_TARGET === "github-pages";

const config: NextConfig = {
  output: isGitHubPages ? "export" : undefined,
  basePath: isGitHubPages ? "/fold" : "",
  assetPrefix: isGitHubPages ? "/fold" : "",
  images: { unoptimized: true },
};
```

### 双部署
- **Vercel**: `DEPLOY_TARGET` 未设置 → SSR/SSG 混合
- **GitHub Pages**: `DEPLOY_TARGET=github-pages` → 静态导出

---

## 合规清单

- [x] 零服务器存储（无 GDPR 数据风险）
- [ ] 隐私政策页面
- [ ] 无 Cookie（不需 Cookie 弹窗）
- [ ] robots.txt + sitemap.xml
- [ ] JSON-LD 结构化数据
