// 只在文章页加载，主题升级时无需修改 rightside.pug。
hexo.extend.injector.register('head_end',
  '<link rel="stylesheet" href="/css/reader.css"><script src="/js/reader.js" defer></script>',
  'post')
