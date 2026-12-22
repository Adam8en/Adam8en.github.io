// 文章页不加载看板娘和星空。将装饰限制在普通站点页面。
hexo.extend.filter.register('after_render:html', (html, data) => {
  if (!html.includes('id="body-wrap"') || html.includes('id="post"') || data?.page?.__post) return html
  const live = hexo.config.live2d
  const render = hexo.extend.helper.get('live2d')
  const widget = live?.enable && live.tagMode && render ? render() : ''
  const stars = '<canvas id="universe" aria-hidden="true"></canvas><script src="/js/universe.js"></script>'
  return html.replace('</body>', () => stars + widget + '</body>')
}, 30)
