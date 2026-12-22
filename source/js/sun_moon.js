// 动画只观察实际的主题变化，状态由 Butterfly 统一管理。
(() => {
  const html = document.documentElement
  let last = html.dataset.theme
  new MutationObserver(() => {
    if (last === html.dataset.theme) return
    last = html.dataset.theme
    document.querySelector('.Cuteen_DarkSky')?.remove()
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const sky = document.createElement('div')
    sky.className = 'Cuteen_DarkSky'
    sky.setAttribute('aria-hidden', 'true')
    sky.innerHTML = '<div class="Cuteen_DarkPlanet"></div>'
    document.body.append(sky)
    setTimeout(() => sky.remove(), 2300)
  }).observe(html, {attributes: true, attributeFilter: ['data-theme']})
})()
