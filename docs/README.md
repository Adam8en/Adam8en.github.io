# Adam8en の 8log · DIY 维护与恢复手册

2026-12-22 ｜ Hexo 6.3.0 · Butterfly 4.9.0 · 修改前提交 949db4d6 ｜ 项目 D:/hexo

## 从这里开始

本次改动保存在本地工作树，未提交、推送或部署。博客运行时所需的自定义 CSS、JS、图片已归站点管理。换主题前先读下表和 docs/archive 下的旧版差异，不要用旧主题整目录覆盖新版主题。

| 要改的效果 | 当前入口 | 维护约定 |
|---|---|---|
| 正文、公式、代码、手机工具栏 | source/css/reading.css | 通过 _config.butterfly.yml 的 inject.head 加载。限制在文章页，停用时移除对应 link 即可。 |
| 文楷、鼠标、副标题、透明页头、深色遮罩 | source/css/custom.css | 霞鹜文楷由配置注入，保留系统中文字体回退。浅色背景取自配置 background，深色图和遮罩用 CSS 控制。 |
| 文章封面 | themes/butterfly/layout/post.pug、source/css/custom.css | 仅有 top_img 时生成 .top-img.gist，阅读模式下隐藏。换主题时唯一需要重做的功能性模板差异。 |
| 日月切换 | source/js/sun_moon.js、source/img/moon.svg、sun.svg、custom.css | 使用主题 #darkmode 按钮及 data-theme 存储逻辑，图标跟随 CSS，动画监听真实切换，减少动态效果时跳过。不要再写入第二份 isDark 状态。 |
| 星空和看板娘 | scripts/decorations.js、source/js/universe.js、_config.yml 的 live2d | 开启 tagMode，由 Hexo 生成后过滤器在非文章页面注入。文章页不下载这两项脚本。PJAX 目前关闭，启用时必须另测跨页清理。 |
| 个人图片 | source/img | 原 12 张图沿用公开地址，加上日月 SVG。不要在主题内放同名资源。 |
| 历史样式 | source/css/background.css、transparency.css、docs/archive | 两种旧样式未注入。重复的透明样式、旧日月模板和两份 Stylus 已归档。旧源码差异以修改前为准。 |
| 评论、信封、标签插件 | _config.butterfly.yml、package.json | 保留 Waline 和既有插件配置，使用原文章路径关联评论。 |
| 收藏与发布 | tools/sync-collection.ps1、tools/deploy-blog.ps1 | 保留旧同步及回退流程。生成后、部署前自动执行静态检查，失败即停止。手工 hexo deploy 不会自动运行这步。 |

## 日常验证

在 D:/hexo 运行以下命令。第一行只生成页面，接下来两行分别做本地静态检查及浏览器复测。

~~~powershell
npm run build
npm test
npm run test:layout
~~~

- tools/check-site.cjs 读取 public，检查历史永久链接、首页装饰、导航、搜索、评论标记、KaTeX、灯箱、静态资源和已修复的引用。当前 80 个旧地址在 tools/permalinks.json，新文章可直接增加，定期把新地址追加进去。计划删除或更名时先做好重定向并调整基线。
- 全新构建时书单页面依赖原部署流程的 hexo douban -b。若没有生成 books/index.html，检查同步情况，避免将缺页版本发布。不要为了测试直接运行部署入口。
- tools/check-layout.cjs 在独立 Chromium 中读取本地生成文件。只向指定 CDN 请求公共字体与样式，无法访问这些服务时可能失败。用策略梯度、TRPO 和 Kitsune 三篇文章检查 390、1440、1599、1600、1920、1999、2000、2001、2504、2560、3840 像素视口的正文、公式、代码和图表边界。在 390、1440 和 2560 像素下另测明暗切换和进出阅读模式。采用减少动画设置。未测试真实手机或第三方评论写入。
- 本机有测试浏览器缓存。新环境安装 npm 依赖后可执行 node node_modules/playwright-core/cli.js install chromium，或用 BLOG_CHROME 指向兼容 Chromium。BLOG_SCREENSHOTS 可设为已存在的截图目录。
- 桌面正文从 18px 逐渐增至 20px，代码块从 15px 到 16px，手机维持 17px、14px。独立公式以桌面 16–18px、手机 14px 为基准，KaTeX 再做内部缩放。TRPO 46 个公式在电脑无需横滚，手机 16 个局部滚动。文章页窄屏默认仅显示齿轮，点击后展开含目录和返回顶部在内的按钮。

## 更新主题

先把当前源码保存到独立分支，再拿同版本官方包对照。4.9.0 现存差异为 layout/post.pug 的封面插入、package.json 空格及空地图占位文件。保留 docs/archive 的历史说明，勿把旧差异整份重复应用。升级时以新版默认配置为底迁移 math、search、lightbox、code_blocks、aside 和插件选项。核对 inject、右栏选择器和 script 插入位置。使用新版依赖干净构建，再跑两组检查，人工验证首页动画、旧评论、收藏、图库和长表格，确认后再发布。

## 备份与恢复

备份位于 E:/HexoBackup-2026-12-22，须作为私人资料保存。源码包包含个人内容和站点配置，切勿公开上传。源项目的阿里云图床密钥目录及可重新安装的 node_modules 已排除。备份是同一台电脑上的一次快照，建议另存到离线介质。

| 文件 | 用途 |
|---|---|
| before.zip | 修改前快照，含 Git 目录、旧生成页、既有备份及源码，共 6940 个文件。 |
| after.zip | 本次完成后的源码，含文档、锁文件与测试。排除旧备份、Git 数据、缓存和生成页。 |
| history.bundle | 修改前全部 Git 引用及历史，已通过 git bundle verify。 |
| OSS-originals.zip | 821 个对象按原始对象名归档，共 578754402 字节原始数据。只包含快照时可列出的当前对象，无云端权限、生命周期、历史版本等桶配置。 |
| objects/、oss.json、inventory.json | 逐对象副本及名称映射、大小、ETag 和 SHA-256。下载前后重新列举，键和 ETag 一致，压缩包已逐项回读校验。 |
| article-images.json、external/ | 650 处正文图片引用按文章及顺序索引，591 处对应 OSS，另外保存了 5 处 CDN 图片。53 处飞书临时链接返回 400，另 1 处 GitHub 项目统计卡片连接超时。旧 Markdown 中飞书图片仍是临时链接，未找到独立原图。未将临时签名写进索引。 |
| SHA256SUMS.txt | 主要备份文件的 SHA-256。before-sha256.json 与 after-sha256.json 提供逐文件校验。 |

恢复时先解压到全新目录，核对清单后再用。要回到原样选 before.zip。要恢复本轮修改可单独使用 after.zip，若需要 Git 历史先从 history.bundle 克隆 hexo 分支，在空工作树中放入 after.zip 的内容，避免旧主题文件残留。先 npm ci 并测试，不要直接发布。只恢复图片时按 OSS-originals.zip 中的原名提取，先核对大小和散列值。不要覆盖后续更新的云端文件。

## 变更记录

- 2024-09-28 至 29，历史记录见 source/_posts/_更新记录.md。一图流、日夜双背景、星空、切换动画和收藏模块。
- 2026-12-22，完成上述资源迁移、排版、测试、备份。修复《深入理解 Kitsune 模型》文献逗号导致的错误链接和《从零开始学Python（四）》图像处理参数插入文件名的问题，原图请求已返回 200。原有页面仍有部分 KaTeX 严格模式提示。
- 后续按日期追加改动目的、文件、影响页面、测试结果、回退办法和对应提交。设计变化请附桌面与手机截图。


## 大屏排版 · 2026-12-22

- 仅限文章页，入口 source/css/reading.css。使用浏览器 CSS 视口宽度，受系统缩放和浏览器缩放影响。以 16px 根字号为基准，1600px 起逐步放宽容器，覆盖 Butterfly 在 2000px 改用 70% 宽度的规则。正文保持在 42 至 48 个全角字之间，文章列表和其他栏目沿用原主题。
- 1440px 下正文 756px，卡片单侧留白约 55px。1920px 下正文 922px，留白约 61px。2504、2560、3840px 下正文 960px，留白约 57px。宽屏独立图表、公式和代码最多额外使用两侧各 16px，小图不强制放大。
- 如需撤回这次适配，仅移除 reading.css 中 min-width: 1600px 的媒体查询，同时更新 tools/check-layout.cjs 中的宽屏预期。原来的桌面和移动端基础规则仍在。

### Mac 桌面字号 · 2026-12-22

source/css/reading.css 使用 Butterfly 的 html.apple 标记，配合可悬停的精细主指针和至少 769px 的视口。按旧版 Kaggle 文章截图恢复正文、独立公式基准和代码块字号 0.875rem（默认 14px），行高 28px，段后 16px。Mac 文章页整体限宽 1200px，1920px 视口下正文约 786px。触屏为主的设备沿用原有排版。tools/check-layout.cjs 使用 Chromium 模拟苹果设备标识、2 倍像素比和两种指针模式。回退时仅移除这段 Apple 媒体查询并更新相应测试。

### 文章阅读偏好 · 本地预览

- scripts/reader.js 通过 Hexo 的文章页注入功能加载 source/js/reader.js 和 source/css/reader.css，不改主题模板。停用时移除注入并重启 Hexo，重新生成。配套检查位于 tools/check-site.cjs 和 tools/check-layout.cjs。
- 文章向下滚动后，桌面在右侧齿轮上方点 Aa，手机先展开齿轮菜单，阅读模式在退出按钮下方点 Aa。滑杆或 A−、A+ 可调整 12 至 24px 正文，另有紧凑、默认、宽松三种行距。按 Esc 或点击外部关闭。
- 偏好使用当前站点本地存储 adamben.reading.v1。跨文章和同站点标签页共享，浏览器禁用存储时仅本页生效。恢复默认会清除此项，重新使用 reading.css 的设备规则，独立公式和代码块继续遵循单独的字号。预览与线上站点分别保存设置。
