# SamPorter13ridges Photography Portfolio

SamPorter13ridges 的个人摄影作品集。网站使用 React、Vite、Three.js、GSAP 和 React Simple Maps 构建，包含首页瀑布流、随机照片展览、国家档案、摄影足迹地图、照片预览和个人介绍。

## 功能概览

- **首页**：摄影师介绍、随机照片瀑布流和快速入口。
- **足迹**：以国家为第一层级、地点为第二层级浏览地图照片。
- **展览**：随机展示一张照片，并呈现拍摄参数、地点和故事。
- **档案**：按国家整理照片，支持横向浏览和查看全部。
- **关于**：个人简介、头像和社交账号。
- **管理员系统**：仅限本机开发环境，可新增、编辑和删除照片。
- **全站视觉**：Silk WebGL 动态背景、页面过渡和响应式布局。

## 技术栈

- React 18
- React Router 6
- Vite 5
- Three.js / React Three Fiber
- GSAP
- React Simple Maps / D3 Geo / World Atlas

## 本地运行

### 环境要求

- Node.js 18 或更高版本
- npm 9 或更高版本

### 首次安装

```bash
npm install
```

### 打开网站

```bash
npm run dev
```

终端显示地址后，在浏览器打开：

```text
http://localhost:5173
```

### 打开管理员系统

管理员系统只在本地开发模式开放。先运行：

```bash
npm run dev
```

再打开：

```text
http://localhost:5173/admin
```

管理员操作会直接修改 `src/data/photos.js`，新图片会保存到 `public/travel/`。删除的图片会移动到本地 `.photo-trash/`，不会立即永久删除。

### 数据检查与正式构建

```bash
npm run validate:data
npm run build
```

构建结果位于 `dist/`。本地检查生产构建：

```bash
npm run preview
```

## 路由

| 路径 | 页面 | 功能 |
| --- | --- | --- |
| `/` | 首页 | 简介、瀑布流和主要入口 |
| `/map` | 足迹 | 国家、地点和照片地图档案 |
| `/gallery` | 展览 | 随机照片、参数和故事 |
| `/project` | 档案 | 按国家浏览全部照片 |
| `/about` | 关于 | 个人资料和社交账号 |
| `/admin` | 管理员 | 仅本机开发环境可用 |

## 仓库结构

```text
.
├── public/                     # 浏览器直接访问的静态资源
│   ├── photos/                 # 早期首页照片
│   ├── travel/                 # 旅行与作品集照片
│   └── profile/                # 个人头像
├── scripts/
│   ├── photo-admin-store.mjs   # 管理后台的数据读写、上传与回收逻辑
│   └── validate-photo-data.mjs # 照片字段、引用和文件完整性检查
├── src/
│   ├── components/             # 可复用界面和交互组件
│   ├── data/                   # 照片、地点和页面派生数据
│   ├── pages/                  # 路由页面
│   ├── App.jsx                 # 路由声明和页面懒加载
│   ├── main.jsx                # React 应用入口
│   └── styles.css              # 全站基础样式
├── index.html                  # Vite HTML 入口
├── vite.config.js              # Vite 与本地管理员 API 配置
└── package.json                # 依赖和 npm 命令
```

## 文件职责

### 页面

- `src/pages/HomePage.jsx`：首页文案、按钮和瀑布流照片选择。
- `src/pages/FootprintPage.jsx`：足迹页面容器，向地图功能传入地点数据。
- `src/pages/ExhibitionPage.jsx`：随机照片展览和照片切换。
- `src/pages/ArchivePage.jsx`：按国家生成档案分组。
- `src/pages/AboutPage.jsx`：个人简介、头像和社交链接。
- `src/pages/AdminPage.jsx`：本地照片管理界面。

### 核心组件

- `src/components/Layout.jsx`：导航栏、页脚、Silk 背景和页面过渡。
- `src/components/Masonry.jsx`：首页响应式瀑布流及 GSAP 动画。
- `src/components/Lightbox.jsx`：横向、竖向照片共用的预览层。
- `src/components/FootprintExperience.jsx`：足迹页面状态、URL 参数和照片预览。
- `src/components/MapArchiveMap.jsx`：Natural Earth 世界地图和国家入口。
- `src/components/LocationPanel.jsx`：国家、地点和照片的右侧策展面板。
- `src/components/ArchiveScroller.jsx`：国家档案横向滚动。
- `src/components/ExhibitionSpecs.jsx`：相机、镜头、焦段、快门、光圈和 ISO。
- `src/components/Silk.jsx`：Three.js 动态丝绸背景。
- `src/components/SocialIcon.jsx`：社交平台图标。
- `src/components/FadeInSection.jsx`：滚动进入视口时的淡入动画。

### 数据

- `src/data/photos.js`：唯一照片主数据源。首页、展览、档案和足迹均从这里读取。
- `src/data/catalogs.js`：地点坐标、国家档案和地图国家分组。
- `src/data/siteData.js`：从主数据生成页面需要的派生数据，不应重复维护照片。

### 样式

- `src/styles.css`：全局变量、导航、页脚、页面和预览层样式。
- `src/components/Masonry.css`：瀑布流布局。
- `src/components/MapArchive.css`：足迹地图和地点面板。
- `src/pages/AdminPage.css`：本地管理员系统的独立视觉样式。

## 照片数据格式

每张照片只在 `src/data/photos.js` 中出现一次：

```js
{
  id: "81",
  img: "/travel/example.jpg",
  url: "/travel/example.jpg",
  width: 7008,
  height: 3944,
  title: "照片标题",
  meta: "English / Subtitle",
  location: "中国 上海",
  story: "照片背后的文字。",
  specs: {
    camera: "Sony A7 IV",
    lens: "FE 24-70mm F2.8 GM II",
    focalLength: "35mm",
    shutter: "1/250s",
    aperture: "f/5.6",
    iso: "100",
    fileId: "DSC00000",
    keywords: "城市 / 夜景 / 建筑"
  },
  locationId: "shanghai",
  countryKey: "china"
}
```

`locationId` 必须存在于 `locationCatalog`，`countryKey` 必须存在于 `archiveCatalog`。修改后运行 `npm run validate:data`。

## 添加新地点

管理员系统当前管理照片，不自动创建地图地点。新增地点时需要编辑 `src/data/catalogs.js`：

1. 在 `locationCatalog` 添加地点 ID、名称、国家、经纬度和描述。
2. 确认对应国家已存在于 `archiveCatalog`。
3. 必要时把国家加入 `mapArchiveCatalog`。
4. 运行 `npm run validate:data` 和 `npm run build`。

## 管理员系统的边界

- 管理 API 只接受本机回环地址请求。
- `/admin` 只在 Vite 开发环境中启用。
- 静态部署无法直接修改 Git 仓库，因此修改后仍需 `git add`、`git commit` 和 `git push`。
- 管理后台不是线上 CMS，不应部署管理员密钥或公开写入接口。
- 删除操作会从照片目录移除数据，并把原图移动至 `.photo-trash/` 便于恢复。

## 部署

当前项目可部署到腾讯云 EdgeOne Pages、Vercel 或其他支持 Vite 静态站点的平台：

- 安装命令：`npm install`
- 构建命令：`npm run build`
- 输出目录：`dist`
- Node.js：18+

部署前建议压缩超大图片。GitHub 单文件建议小于 50 MB，硬性限制为 100 MB；过大的原图也会明显影响中国大陆网络下的首屏速度。

## 后续功能建议

- 为背景音乐增加合法音频文件、首次进入播放确认和音量控制。
- 管理后台增加地点与国家管理，而不仅是照片管理。
- 上传时自动生成 WebP/AVIF 和多尺寸缩略图。
- 把大图迁移到腾讯云 COS，并使用 CDN 和图片处理服务。
- 增加照片日期、标签筛选、搜索和专题集合。
- 增加草稿、发布状态和修改历史。
- 为线上管理系统接入真实身份验证、数据库和对象存储。
- 优化 Silk 背景包体积，并为低性能设备提供静态背景回退。
- 增加自动化测试、无障碍检查和 Lighthouse 性能预算。

## 常见问题

### 双击 HTML 文件为什么是空白？

这是 React/Vite 项目，不能直接双击 `index.html`。请运行 `npm run dev` 后通过本地地址访问。

### 修改照片后页面没有更新？

先确认保存成功，再刷新页面。如果数据校验失败，查看运行管理员后台的终端错误信息。

### 为什么管理员页面在线上不能保存？

线上站点是静态文件，没有可写文件系统。当前管理员系统特意只允许本地使用，避免公开写入权限。

### 图片不显示怎么办？

检查文件扩展名大小写、`img` 路径和真实文件是否一致，然后运行：

```bash
npm run validate:data
```
