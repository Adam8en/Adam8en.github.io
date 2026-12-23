// Butterfly 4.9：只在文章页增强原有工具栏，不依赖外部组件。
(() => {
  const article = document.querySelector('#post #article-container')
  const toolbar = document.querySelector('#rightside-config-show')
  if (!article || !toolbar || document.getElementById('reader-panel')) return

  const key = 'adamben.reading.v1'
  const min = 12, max = 24
  const spacing = { compact: 1.6, normal: '', airy: 2.2 }
  function read () {
    let data
    try { data = JSON.parse(localStorage.getItem(key)) } catch {}
    const n = data?.size
    return {
      size: Number.isInteger(n) && n >= min && n <= max ? n : null,
      line: Object.hasOwn(spacing, data?.line) ? data.line : 'normal'
    }
  }
  let prefs = read()
  function apply () {
    article.style.fontSize = prefs.size ? prefs.size + 'px' : ''
    article.style.lineHeight = spacing[prefs.line]
    article.classList.toggle('reader-sized', !!prefs.size)
  }
  apply()

  const trigger = document.createElement('button')
  trigger.type = 'button'
  trigger.id = 'reader-toggle'
  trigger.title = '阅读偏好'
  trigger.textContent = 'Aa'
  trigger.setAttribute('aria-label', '阅读偏好')
  trigger.setAttribute('aria-expanded', 'false')
  trigger.setAttribute('aria-haspopup', 'dialog')
  trigger.setAttribute('aria-controls', 'reader-panel')
  toolbar.prepend(trigger)
  const quiet = trigger.cloneNode(true)
  quiet.id = 'reader-quiet'
  document.body.append(quiet)

  const panel = document.createElement('section')
  panel.id = 'reader-panel'
  panel.setAttribute('role', 'dialog')
  panel.setAttribute('aria-labelledby', 'reader-title')
  panel.hidden = true
  panel.innerHTML = `
    <div class="rp-head">
      <strong id="reader-title">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 6C9 4 6 3.5 2 4.5v15c4-1 7-.5 10 1.5 3-2 6-2.5 10-1.5v-15C18 3.5 15 4 12 6v15"/></svg>
        阅读偏好
      </strong>
      <button type="button" id="reader-reset">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4v6h6M4.5 10a8 8 0 1 1 .8 6"/></svg>恢复默认
      </button>
    </div>
    <div class="rp-label"><label for="reader-size">正文字号</label>
      <output for="reader-size"><b></b> px</output>
    </div>
    <div class="rp-controls">
      <button type="button" id="reader-minus" aria-label="减小字号">A<span>−</span></button>
      <input type="range" id="reader-size" min="${min}" max="${max}" step="1">
      <button type="button" id="reader-plus" aria-label="增大字号">A<span>+</span></button>
    </div>
    <div class="rp-line">
      <span>行距</span>
      <div class="rp-options" role="group" aria-label="行距">
        <button type="button" data-line="compact">紧凑</button>
        <button type="button" data-line="normal">默认</button>
        <button type="button" data-line="airy">宽松</button>
      </div>
    </div>`
  document.body.append(panel)
  const slider = panel.querySelector('input')
  const minus = panel.querySelector('#reader-minus')
  const plus = panel.querySelector('#reader-plus')
  const reset = panel.querySelector('#reader-reset')
  const options = panel.querySelectorAll('[data-line]')
  let opener
  function update () {
    const n = Math.round(parseFloat(getComputedStyle(article).fontSize) * 10) / 10
    slider.value = Math.round(n)
    slider.setAttribute('aria-valuetext', n + ' 像素')
    slider.style.setProperty('--progress', (slider.valueAsNumber - min) / (max - min) * 100 + '%')
    panel.querySelector('output b').textContent = n
    minus.disabled = n <= min
    plus.disabled = n >= max
    for (const b of options) b.setAttribute('aria-pressed', String(b.dataset.line === prefs.line))
    reset.disabled = !prefs.size && prefs.line === 'normal'
  }

  // 调整长文时尽量保留当前段落在屏幕中的位置。
  function change (next, persist = true) {
    const box = article.getBoundingClientRect()
    const y = Math.min(140, innerHeight / 4)
    const node = document.elementFromPoint(box.left + box.width / 2, y)
    const anchor = node?.closest('p,li,h1,h2,h3,h4,h5,pre,figure,blockquote')
    const top = anchor && article.contains(anchor) ? anchor.getBoundingClientRect().top : null
    prefs = next
    apply()
    if (top !== null) window.scrollBy({top: anchor.getBoundingClientRect().top - top, behavior:'instant'})
    update()
    if (!persist) return
    try {
      if (prefs.size || prefs.line !== 'normal') localStorage.setItem(key, JSON.stringify(prefs))
      else localStorage.removeItem(key)
    } catch { /* 存储受限时，选择仍会在本页生效。 */ }
  }
  const setSize = n => change({...prefs, size: Math.min(max, Math.max(min, n))})
  slider.addEventListener('input', () => setSize(slider.valueAsNumber))
  minus.onclick = () => setSize(slider.valueAsNumber - 1)
  plus.onclick = () => setSize(slider.valueAsNumber + 1)
  reset.onclick = () => change({size:null, line:'normal'})
  for (const b of options) b.onclick = () => change({...prefs, line:b.dataset.line})
  window.addEventListener('storage', e => {
    if (e.key === key || e.key === null) change(read(), false)
  })

  function place () {
    if (panel.hidden) return
    const rect = opener.getBoundingClientRect()
    const left = Math.max(8, rect.left - panel.offsetWidth - 12)
    const top = Math.max(8, Math.min(rect.top - 12, innerHeight - panel.offsetHeight - 12))
    panel.style.left = left + 'px'
    panel.style.top = top + 'px'
  }
  function close (returnFocus = false) {
    if (panel.hidden) return
    panel.hidden = true
    opener.setAttribute('aria-expanded', 'false')
    if (returnFocus) opener.focus({preventScroll:true})
  }
  for (const btn of [trigger,quiet]) btn.addEventListener('click', e => {
    e.stopPropagation()
    if (!panel.hidden) return close(true)
    opener = btn
    update()
    btn.setAttribute('aria-expanded','true')
    panel.hidden = false
    place()
    slider.focus({preventScroll:true})
  })
  panel.addEventListener('click', e => e.stopPropagation())
  document.addEventListener('pointerdown', e => {
    if (!panel.contains(e.target) && !opener?.contains(e.target)) close()
  })
  document.addEventListener('keydown', e => { if (e.key === 'Escape') close(true) })
  document.addEventListener('focusin', e => {
    if (!panel.contains(e.target) && e.target !== opener) close()
  })
  window.addEventListener('resize', () => { if (!panel.hidden) { update(); place() } })
  window.addEventListener('scroll', () => {
    if (!panel.hidden && opener === trigger && scrollY <= 56) close()
  }, {passive:true})
})()
