# Butterfly 4.9.0 文件差异存档

官方 npm 4.9.0 与本地 themes/butterfly 对比。统一换行符。新增图片只列文件名，原图保存在项目 Git 中。以下内容供复核，不可直接应用到 5.x。

## 新增 · layout/includes/custom/sun_moon.pug

```diff
--- upstream/layout/includes/custom/sun_moon.pug
+++ local/layout/includes/custom/sun_moon.pug
@@ -0,0 +1,9 @@
+svg(aria-hidden='true', style='position:absolute; overflow:hidden; width:0; height:0')
+  symbol#icon-sun(viewBox='0 0 1024 1024')
+    path(d='M960 512l-128 128v192h-192l-128 128-128-128H192v-192l-128-128 128-128V192h192l128-128 128 128h192v192z', fill='#FFD878', p-id='8420')
+    path(d='M736 512a224 224 0 1 0-448 0 224 224 0 1 0 448 0z', fill='#FFE4A9', p-id='8421')
+    path(d='M512 109.248L626.752 224H800v173.248L914.752 512 800 626.752V800h-173.248L512 914.752 397.248 800H224v-173.248L109.248 512 224 397.248V224h173.248L512 109.248M512 64l-128 128H192v192l-128 128 128 128v192h192l128 128 128-128h192v-192l128-128-128-128V192h-192l-128-128z', fill='#4D5152', p-id='8422')
+    path(d='M512 320c105.888 0 192 86.112 192 192s-86.112 192-192 192-192-86.112-192-192 86.112-192 192-192m0-32a224 224 0 1 0 0 448 224 224 0 0 0 0-448z', fill='#4D5152', p-id='8423')
+  symbol#icon-moon(viewBox='0 0 1024 1024')
+    path(d='M611.370667 167.082667a445.013333 445.013333 0 0 1-38.4 161.834666 477.824 477.824 0 0 1-244.736 244.394667 445.141333 445.141333 0 0 1-161.109334 38.058667 85.077333 85.077333 0 0 0-65.066666 135.722666A462.08 462.08 0 1 0 747.093333 102.058667a85.077333 85.077333 0 0 0-135.722666 65.024z', fill='#FFB531', p-id='11345')
+    path(d='M329.728 274.133333l35.157333-35.157333a21.333333 21.333333 0 1 0-30.165333-30.165333l-35.157333 35.157333-35.114667-35.157333a21.333333 21.333333 0 0 0-30.165333 30.165333l35.114666 35.157333-35.114666 35.157334a21.333333 21.333333 0 1 0 30.165333 30.165333l35.114667-35.157333 35.157333 35.157333a21.333333 21.333333 0 1 0 30.165333-30.165333z', fill='#030835', p-id='11346')
```

## 修改 · layout/includes/head.pug

```diff
--- upstream/layout/includes/head.pug
+++ local/layout/includes/head.pug
@@ -67,3 +67,4 @@
 !=fragment_cache('injectHeadJs', function(){return inject_head_js()})
 
 !=fragment_cache('injectHead', function(){return injectHtml(theme.inject.head)})
+include ./custom/sun_moon.pug
```

## 修改 · layout/includes/rightside.pug

```diff
--- upstream/layout/includes/rightside.pug
+++ local/layout/includes/rightside.pug
@@ -11,8 +11,11 @@
           button#translateLink(type="button" title=_p('rightside.translate_title'))= translate.default
       when 'darkmode'
         if darkmode.enable && darkmode.button
-          button#darkmode(type="button" title=_p('rightside.night_mode_title'))
-            i.fas.fa-adjust
+          //- button#darkmode(type="button" title=_p('rightside.night_mode_title'))
+          //-   i.fas.fa-adjust
+          a.icon-V.hidden(onclick='switchNightMode()',  title=_p('rightside.night_mode_title'))
+            svg(width='25', height='25', viewBox='0 0 1024 1024')
+              use#modeicon(xlink:href='#icon-moon')
       when 'hideAside'
         if aside.enable && aside.button && page.aside !== false
           button#hide-aside-btn(type="button" title=_p('rightside.aside'))
```

## 新增 · layout/includes/widget/card_maps.pug

```diff
```

## 修改 · layout/post.pug

```diff
--- upstream/layout/post.pug
+++ local/layout/post.pug
@@ -4,6 +4,9 @@
   #post
     if top_img === false
       include includes/header/post-info.pug
+    //- 下面两行代码是新加的，用于将Butterfly主题改成一图流背景，并且将首页以外的顶部图移到标题下方显示。  
+    .top-img.gist(style=`background-image: url(${url_for(top_img)})`)
+    //- article#article-container.post-content!=page.content
 
     article#article-container.post-content!=page.content
     include includes/post/post-copyright.pug
```

## 修改 · package.json

```diff
--- upstream/package.json
+++ local/package.json
@@ -15,8 +15,8 @@
     "hexo-theme-butterfly"
   ],
   "repository": {
-    "type": "git",
-    "url": "https://github.com/jerryc127/hexo-theme-butterfly.git"
+    "type" : "git",
+    "url" : "https://github.com/jerryc127/hexo-theme-butterfly.git"
   },
   "bugs": {
     "url": "https://github.com/jerryc127/hexo-theme-butterfly/issues",
```

## 修改 · source/css/_layout/head.styl

```diff
--- upstream/source/css/_layout/head.styl
+++ local/source/css/_layout/head.styl
@@ -42,11 +42,11 @@
       font-size: 2.85em
 
   #site-subtitle
-    color: var(--light-grey)
-    font-size: 1.15em
+    color: var(--white)
+    font-size: 1.05em
 
     +minWidth768()
-      font-size: 1.72em
+      font-size: 1.40em
 
   #site_social_icons
     display: none
```

## 新增 · source/css/_layout/sun_moon.styl

```diff
--- upstream/source/css/_layout/sun_moon.styl
+++ local/source/css/_layout/sun_moon.styl
@@ -0,0 +1,71 @@
+.Cuteen_DarkSky,
+.Cuteen_DarkSky:before
+  content ''
+  position fixed
+  left 0
+  right 0
+  top 0
+  bottom 0
+  z-index 88888888
+
+.Cuteen_DarkSky
+  background linear-gradient(#feb8b0, #fef9db)
+  &:before
+    transition 2s ease all
+    opacity 0
+    background linear-gradient(#4c3f6d, #6c62bb, #93b1ed)
+
+.DarkMode
+  .Cuteen_DarkSky
+    &:before
+      opacity 1
+
+.Cuteen_DarkPlanet
+  z-index 99999999
+  position fixed
+  left -50%
+  top -50%
+  width 200%
+  height 200%
+  -webkit-animation CuteenPlanetMove 2s cubic-bezier(0.7, 0, 0, 1)
+  animation CuteenPlanetMove 2s cubic-bezier(0.7, 0, 0, 1)
+  transform-origin center bottom
+
+
+@-webkit-keyframes CuteenPlanetMove {
+  0% {
+    transform: rotate(0);
+  }
+  to {
+    transform: rotate(360deg);
+  }
+}
+@keyframes CuteenPlanetMove {
+  0% {
+    transform: rotate(0);
+  }
+  to {
+    transform: rotate(360deg);
+  }
+}
+.Cuteen_DarkPlanet
+  &:after
+    position absolute
+    left 35%
+    top 40%
+    width 9.375rem
+    height 9.375rem
+    border-radius 50%
+    content ''
+    background linear-gradient(#fefefe, #fffbe8)
+
+.search
+  span
+    display none
+
+.menus_item
+  a
+    text-decoration none!important
+//按钮相关，对侧栏按钮做过魔改的可以调整这里的数值
+.icon-V
+  padding 5px
```

## 修改 · source/css/_mode/darkmode.styl

```diff
--- upstream/source/css/_mode/darkmode.styl
+++ local/source/css/_mode/darkmode.styl
@@ -41,11 +41,17 @@
     --zoom-bg: #121212
     --mark-bg: alpha($dark-black, .6)
 
+    #web_bg
+      background: $web-bg-dark
+      background-size: 100% 100%
+      background-size: cover
+      background-repeat: no-repeat center
+
     #web_bg:before
       position: absolute
       width: 100%
       height: 100%
-      background-color: alpha($dark-black, .7)
+      background-color: alpha($dark-black, .4)
       content: ''
 
     #article-container
```

## 新增 · source/css/_page/topimg.styl

```diff
--- upstream/source/css/_page/topimg.styl
+++ local/source/css/_page/topimg.styl
@@ -0,0 +1,27 @@
+// 将Butterfly主题改成一图流背景，并且将首页以外的顶部图移到标题下方显示。
+// 顶部图
+#page-header, #page-header:before
+  background-color: transparent !important
+  background-image: unset !important
+
+.top-img
+  height: 12.5rem
+  display: block
+  margin: -50px -40px 50px -40px
+  border-top-left-radius: inherit
+  border-top-right-radius: inherit
+  background-position: center center
+  -webkit-background-size: cover
+  -moz-background-size: cover
+  background-size: cover
+  background-repeat: no-repeat
+  transition: all 0.3s
+
+  .read-mode
+    display: none
+
+  @media screen and (max-width: 768px)
+    margin: -1.8rem -0.7rem 1.8rem -0.7rem
+
+  [data-theme='dark'] &
+    filter: brightness(0.8)
```

## 新增 · source/css/background.css

```diff
--- upstream/source/css/background.css
+++ local/source/css/background.css
@@ -0,0 +1,59 @@
+#web_bg {
+  background: -webkit-linear-gradient(
+    0deg,
+    rgba(247, 149, 51, 0.1) 0,
+    rgba(243, 112, 85, 0.1) 15%,
+    rgba(239, 78, 123, 0.1) 30%,
+    rgba(161, 102, 171, 0.1) 44%,
+    rgba(80, 115, 184, 0.1) 58%,
+    rgba(16, 152, 173, 0.1) 72%,
+    rgba(7, 179, 155, 0.1) 86%,
+    rgba(109, 186, 130, 0.1) 100%
+  );
+  background: -moz-linear-gradient(
+    0deg,
+    rgba(247, 149, 51, 0.1) 0,
+    rgba(243, 112, 85, 0.1) 15%,
+    rgba(239, 78, 123, 0.1) 30%,
+    rgba(161, 102, 171, 0.1) 44%,
+    rgba(80, 115, 184, 0.1) 58%,
+    rgba(16, 152, 173, 0.1) 72%,
+    rgba(7, 179, 155, 0.1) 86%,
+    rgba(109, 186, 130, 0.1) 100%
+  );
+  background: -o-linear-gradient(
+    0deg,
+    rgba(247, 149, 51, 0.1) 0,
+    rgba(243, 112, 85, 0.1) 15%,
+    rgba(239, 78, 123, 0.1) 30%,
+    rgba(161, 102, 171, 0.1) 44%,
+    rgba(80, 115, 184, 0.1) 58%,
+    rgba(16, 152, 173, 0.1) 72%,
+    rgba(7, 179, 155, 0.1) 86%,
+    rgba(109, 186, 130, 0.1) 100%
+  );
+  background: -ms-linear-gradient(
+    0deg,
+    rgba(247, 149, 51, 0.1) 0,
+    rgba(243, 112, 85, 0.1) 15%,
+    rgba(239, 78, 123, 0.1) 30%,
+    rgba(161, 102, 171, 0.1) 44%,
+    rgba(80, 115, 184, 0.1) 58%,
+    rgba(16, 152, 173, 0.1) 72%,
+    rgba(7, 179, 155, 0.1) 86%,
+    rgba(109, 186, 130, 0.1) 100%
+  );
+  background: linear-gradient(
+    90deg,
+    rgba(247, 149, 51, 0.1) 0,
+    rgba(243, 112, 85, 0.1) 15%,
+    rgba(239, 78, 123, 0.1) 30%,
+    rgba(161, 102, 171, 0.1) 44%,
+    rgba(80, 115, 184, 0.1) 58%,
+    rgba(16, 152, 173, 0.1) 72%,
+    rgba(7, 179, 155, 0.1) 86%,
+    rgba(109, 186, 130, 0.1) 100%
+  );
+}
+
+
```

## 新增 · source/css/custom.css

```diff
--- upstream/source/css/custom.css
+++ local/source/css/custom.css
@@ -0,0 +1,73 @@
+/*指针样式*/
+body {
+    cursor: url(https://cdn.jsdelivr.net/gh/sviptzk/HexoStaticFile@latest/Hexo/img/default.cur),
+        default;
+}
+/*链接小手样式*/
+a,
+img {
+    cursor: url(https://cdn.jsdelivr.net/gh/sviptzk/HexoStaticFile@latest/Hexo/img/pointer.cur),
+        default;
+}
+
+/* 页脚透明 */
+#footer{
+    background: transparent!important;
+  }
+  /* 头图透明 */
+  #page-header{
+    background: transparent!important;
+  }
+  /*top-img黑色透明玻璃效果移除，不建议加，除非你执着于完全一图流或者背景图对比色明显 */
+  #page-header.post-bg:before {
+    background-color: transparent!important;
+  }
+  /*夜间模式伪类遮罩层透明*/
+  [data-theme="dark"]
+    #footer::before{
+        background: transparent!important;
+      }
+  [data-theme="dark"]
+    #page-header::before{
+      background: transparent!important;
+      }
+  
+
+/* 夜间模式下背景宇宙星光 */
+#universe {  
+  display: block;
+  position: fixed;
+  margin: 0;
+  padding: 0;
+  border: 0;
+  outline: 0;
+  left: 0;
+  top: 0;
+  width: 100%;
+  height: 100%;
+  pointer-events: none;
+  z-index: 1;
+}
+/* 亮色模式下隐藏 */
+[data-theme='light'] #universe {
+  display: none;
+}
+
+@font-face{
+  font-family: 'WK' ;  /* 字体名自定义即可 */
+  src: url('../fonts/LXGW.ttf') format('truetype'); /* 字体文件路径 */
+  font-display : swap;
+}
+
+body{
+  /* font-family: 'WK', sans-serif;  */
+  /* 字体名自定义即可 */
+  /* font-size: 101% */
+
+
+  /* 将原来的 'WK' 改为 CDN 字体库的标准名称 'LXGW WenKai Screen' */
+  font-family: 'LXGW WenKai Screen', sans-serif !important;
+  
+  /* 也就是从这样：font-family: 'WK', sans-serif; */
+  /* 变成了上面那样 */
+}
```

## 新增 · source/css/transparency.css

```diff
--- upstream/source/css/transparency.css
+++ local/source/css/transparency.css
@@ -0,0 +1,20 @@
+/* 文章页背景 */
+.layout_post>#post {
+    /* 以下代表透明度为0.7 可以自行修改*/
+    background: rgba(255,255,255,.7);
+}
+ 
+/* 所有页面背景 */
+#aside_content .card-widget, #recent-posts>.recent-post-item, .layout_page>div:first-child:not(.recent-posts), .layout_post>#page, .layout_post>#post, .read-mode .layout_post>#post{
+    /* 以下代表透明度为0.7 */
+    background: rgba(255,255,255,.7);
+}
+/*侧边卡片的透明度 */
+:root {
+  --card-bg: rgba(255, 255, 255, .7);
+}
+/* 页脚透明 */
+#footer {
+	/* 以下代表透明度为0.7 */
+	background: rgba(255,255,255, .0);
+}
```

## 修改 · source/css/var.styl

```diff
--- upstream/source/css/var.styl
+++ local/source/css/var.styl
@@ -32,6 +32,7 @@
 $font-color = #1F2D3D
 $text-line-height = 2
 $web-bg = hexo-config('background') && unquote(hexo-config('background'))
+$web-bg-dark = hexo-config('background_dark') && unquote(hexo-config('background_dark'))
 $index_top_img_height = hexo-config('index_top_img_height') ? convert(hexo-config('index_top_img_height')) : 100vh
 $index_site_info_top = hexo-config('index_site_info_top') ? convert(hexo-config('index_site_info_top')) : 43%
 // Global color & SVG
```

## 新增 · source/img/alipay.jpg

原文件 128602 字节。

## 新增 · source/img/archive.png

原文件 4226880 字节。

## 新增 · source/img/avatar.jpg

原文件 39068 字节。

## 新增 · source/img/category_img.jpg

原文件 520934 字节。

## 新增 · source/img/default_top_img.png

原文件 1248683 字节。

## 新增 · source/img/default_top_img2.png

原文件 3950413 字节。

## 新增 · source/img/favicon-B2.png

原文件 7980 字节。

## 新增 · source/img/favicon.ico

原文件 15406 字节。

## 新增 · source/img/light-bg.jpg

原文件 2128975 字节。

## 新增 · source/img/tag_img.png

原文件 4173032 字节。

## 新增 · source/img/wc-page-new.jpg

原文件 631505 字节。

## 新增 · source/img/wechat.png

原文件 157426 字节。

## 新增 · source/js/sun_moon.js

```diff
--- upstream/source/js/sun_moon.js
+++ local/source/js/sun_moon.js
@@ -0,0 +1,28 @@
+function switchNightMode() {
+    document.querySelector('body').insertAdjacentHTML('beforeend', '<div class="Cuteen_DarkSky"><div class="Cuteen_DarkPlanet"></div></div>'),
+      setTimeout(function() {
+        document.querySelector('body').classList.contains('DarkMode') ? (document.querySelector('body').classList.remove('DarkMode'), localStorage.setItem('isDark', '0'), document.getElementById('modeicon').setAttribute('xlink:href', '#icon-moon')) : (document.querySelector('body').classList.add('DarkMode'), localStorage.setItem('isDark', '1'), document.getElementById('modeicon').setAttribute('xlink:href', '#icon-sun')),
+          setTimeout(function() {
+            document.getElementsByClassName('Cuteen_DarkSky')[0].style.transition = 'opacity 3s';
+            document.getElementsByClassName('Cuteen_DarkSky')[0].style.opacity = '0';
+            setTimeout(function() {
+              document.getElementsByClassName('Cuteen_DarkSky')[0].remove();
+            }, 1e3);
+          }, 2e3)
+      })
+    const nowMode = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light'
+    if (nowMode === 'light') {
+      activateDarkMode()
+      saveToLocal.set('theme', 'dark', 2)
+      GLOBAL_CONFIG.Snackbar !== undefined && btf.snackbarShow(GLOBAL_CONFIG.Snackbar.day_to_night)
+      document.getElementById('modeicon').setAttribute('xlink:href', '#icon-sun')
+    } else {
+      activateLightMode()
+      saveToLocal.set('theme', 'light', 2)
+      document.querySelector('body').classList.add('DarkMode'), document.getElementById('modeicon').setAttribute('xlink:href', '#icon-moon')
+    }
+    // handle some cases
+    typeof utterancesTheme === 'function' && utterancesTheme()
+    typeof FB === 'object' && window.loadFBComment()
+    window.DISQUS && document.getElementById('disqus_thread').children.length && setTimeout(() => window.disqusReset(), 200)
+  }
```

## 新增 · source/js/universe.js

```diff
--- upstream/source/js/universe.js
+++ local/source/js/universe.js
@@ -0,0 +1,93 @@
+function dark() {
+    window.requestAnimationFrame = window.requestAnimationFrame || window.mozRequestAnimationFrame || window.webkitRequestAnimationFrame || window.msRequestAnimationFrame;
+    var n, e, i, h, t = .05,
+    s = document.getElementById("universe"),
+    o = !0,
+    a = "180,184,240",
+    r = "226,225,142",
+    d = "226,225,224",
+    c = [];
+    function f() {
+        n = window.innerWidth,
+        e = window.innerHeight,
+        i = .216 * n,
+        s.setAttribute("width", n),
+        s.setAttribute("height", e)
+    }
+    function u() {
+        h.clearRect(0, 0, n, e);
+        for (var t = c.length,
+        i = 0; i < t; i++) {
+            var s = c[i];
+            s.move(),
+            s.fadeIn(),
+            s.fadeOut(),
+            s.draw()
+        }
+    }
+    function y() {
+        this.reset = function() {
+            this.giant = m(3),
+            this.comet = !this.giant && !o && m(10),
+            this.x = l(0, n - 10),
+            this.y = l(0, e),
+            this.r = l(1.1, 2.6),
+            this.dx = l(t, 6 * t) + (this.comet + 1 - 1) * t * l(50, 120) + 2 * t,
+            this.dy = -l(t, 6 * t) - (this.comet + 1 - 1) * t * l(50, 120),
+            this.fadingOut = null,
+            this.fadingIn = !0,
+            this.opacity = 0,
+            this.opacityTresh = l(.2, 1 - .4 * (this.comet + 1 - 1)),
+            this.do = l(5e-4, .002) + .001 * (this.comet + 1 - 1)
+        },
+        this.fadeIn = function() {
+            this.fadingIn && (this.fadingIn = !(this.opacity > this.opacityTresh), this.opacity += this.do)
+        },
+        this.fadeOut = function() {
+            this.fadingOut && (this.fadingOut = !(this.opacity < 0), this.opacity -= this.do / 2, (this.x > n || this.y < 0) && (this.fadingOut = !1, this.reset()))
+        },
+        this.draw = function() {
+            if (h.beginPath(), this.giant) h.fillStyle = "rgba(" + a + "," + this.opacity + ")",
+            h.arc(this.x, this.y, 2, 0, 2 * Math.PI, !1);
+            else if (this.comet) {
+                h.fillStyle = "rgba(" + d + "," + this.opacity + ")",
+                h.arc(this.x, this.y, 1.5, 0, 2 * Math.PI, !1);
+                for (var t = 0; t < 30; t++) h.fillStyle = "rgba(" + d + "," + (this.opacity - this.opacity / 20 * t) + ")",
+                h.rect(this.x - this.dx / 4 * t, this.y - this.dy / 4 * t - 2, 2, 2),
+                h.fill()
+            } else h.fillStyle = "rgba(" + r + "," + this.opacity + ")",
+            h.rect(this.x, this.y, this.r, this.r);
+            h.closePath(),
+            h.fill()
+        },
+        this.move = function() {
+            this.x += this.dx,
+            this.y += this.dy,
+            !1 === this.fadingOut && this.reset(),
+            (this.x > n - n / 4 || this.y < 0) && (this.fadingOut = !0)
+        },
+        setTimeout(function() {
+            o = !1
+        },
+        50)
+    }
+    function m(t) {
+        return Math.floor(1e3 * Math.random()) + 1 < 10 * t
+    }
+    function l(t, i) {
+        return Math.random() * (i - t) + t
+    }
+    f(),
+    window.addEventListener("resize", f, !1),
+    function() {
+        h = s.getContext("2d");
+        for (var t = 0; t < i; t++) c[t] = new y,
+        c[t].reset();
+        u()
+    } (),
+    function t() {
+        document.getElementsByTagName('html')[0].getAttribute('data-theme') == 'dark' && u(),
+        window.requestAnimationFrame(t)
+    } ()
+};
+dark()
```

## 根目录的主题配置差异

仅列键名，不收录参数值。与 4.9.0 默认配置不同或新增的顶层键如下。

menu, highlight_theme, highlight_height_limit, code_word_wrap, social, favicon, avatar, index_img, default_top_img, archive_img, tag_img, category_img, error_404, post_meta, index_post_content, toc, post_copyright, reward, aside, runtimeshow, newest_comments, katex, local_search, comments, valine, waline, background, background_dark, footer_bg, activate_power_mode, ClickShowText, display_mode, beautify, subtitle, preloader, wordcount, series, mermaid, snackbar, instantpage, pangu, lazyload, inject, CDN, envelope_comment, tag_plugins

以下旧键在 5.7.3 默认配置中找不到同名顶层项。插件自有配置仍需逐个判断，不宜全删。

highlight_theme, highlight_copy, highlight_lang, highlight_shrink, highlight_height_limit, code_word_wrap, runtimeshow, newest_comments, mathjax, katex, algolia_search, local_search, docsearch, sharejs, addtoany, chat_btn, chat_hide_show, daovoice, messenger, background_dark, footer_bg, ClickShowText, medium_zoom, fancybox, aplayerInject, pangu, envelope_comment, tag_plugins