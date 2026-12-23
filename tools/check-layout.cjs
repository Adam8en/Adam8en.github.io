const fs = require('node:fs')
const path = require('node:path')
const assert = require('node:assert/strict')
const {chromium} = require(process.env.PLAYWRIGHT_CORE || 'playwright-core')
const root = path.resolve(__dirname,'../public')
const base = 'https://preview.invalid'
const cached = path.resolve(__dirname,'../node_modules/.cache/blog-browser/headless_shell.exe')
async function run () {
  const browser = await chromium.launch({executablePath:process.env.BLOG_CHROME || (fs.existsSync(cached)?cached:undefined), chromiumSandbox:true})
  try {
    const p = await browser.newPage({reducedMotion:'reduce'})
    p.setDefaultTimeout(10000)
    const serveLocal = async route => {
      const url = new URL(route.request().url())
      if (url.origin === base) {
        const file = path.resolve(root, '.'+decodeURIComponent(url.pathname)+(url.pathname.endsWith('/')?'index.html':''))
        if(file.startsWith(root+path.sep) && fs.existsSync(file) && fs.statSync(file).isFile()) return route.fulfill({path:file})
        return route.fulfill({status:404,body:'missing'})
      }
      if (['stylesheet','font'].includes(route.request().resourceType()) && ['cdn.jsdelivr.net','npm.elemecdn.com','cdn.bootcdn.net'].includes(url.hostname)) return route.continue()
      return route.abort()
    }
    await p.route('**/*',serveLocal)
    // Load each page once and resize across the 2000px Butterfly breakpoint.
    const sizes = [390,1440,1599,1600,1920,1999,2000,2001,2504,2560,3840]
    for (const slug of ['08a302d5986e','5aeb5621609c','8aa53a259f2b']) {
      await p.goto(base+'/posts/'+slug+'/',{waitUntil:'domcontentloaded',timeout:60000})
      await p.waitForSelector('#article-container p')
      await p.waitForFunction(()=>getComputedStyle(document.querySelector('.katex-display')).display==='block')
      await p.evaluate(()=>document.fonts.ready)
      const math = slug !== '8aa53a259f2b'
      let previous
      for (const width of sizes) {
        await p.setViewportSize({width,height:width===390?844:width>=2000?1320:900})
        await p.evaluate(async () => {
          await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)))
          await Promise.allSettled(document.querySelector('#post').getAnimations().map(a=>a.finished))
        })
        const m = await p.evaluate(()=>{
          const article=document.querySelector('#article-container')
          const card=article.parentNode.getBoundingClientRect()
          const box=article.getBoundingClientRect()
          const size=sel=>article.querySelector(sel) && parseFloat(getComputedStyle(article.querySelector(sel)).fontSize)
          const formulas=[...article.querySelectorAll('.katex-display')]
          const blocks=[...article.querySelectorAll(':scope > :is(img,figure.highlight,.table-wrap,.katex-block)')]
          return {
            width:document.documentElement.scrollWidth, text:size('p'), code:size('figure.highlight .code pre'),
            card:card.width, column:box.width, left:box.left-card.left, right:card.right-box.right,
            math:formulas.length, scroll:formulas.filter(x=>x.scrollWidth>x.clientWidth).length,
            bad:formulas.filter(x=>x.scrollWidth>x.clientWidth && getComputedStyle(x).overflowX!=='auto').length,
            escaped:blocks.filter(el=>{const rect=el.getBoundingClientRect();return rect.width && (rect.left<card.left-1 || rect.right>card.right+1)}).length
          }
        })
        console.log(slug,width,'font',m.text,'card',Math.round(m.card),'column',Math.round(m.column),'margin',Math.round(m.left),'scroll',m.scroll)
        assert.equal(m.width,width)
        assert.equal(m.escaped,0)
        assert.equal(m.bad,0)
        assert.ok(m.math>0)
        assert.ok(Math.abs(m.left-m.right)<1)
        if (width>=1440) assert.ok(m.left>=39 && m.left<=70)
        if (width>=2000) assert.ok(Math.abs(m.column-960)<1)
        if (width===1920) assert.ok(Math.abs(m.column-922)<1)
        if (width===1440) assert.ok(Math.abs(m.column-756)<1)
        if (previous && width-previous.width===1) assert.ok(Math.abs(m.card-previous.card)<2)
        previous={width,card:m.card}
        const expected=width===390?17:Math.max(18,Math.min(20,width/100))
        assert.ok(Math.abs(m.text-expected)<.01)
        if(slug==='5aeb5621609c') assert.ok(m.scroll<=(width===390?16:0))
        if(!math) assert.ok(Math.abs(m.code-(width===390?14:Math.max(15,Math.min(16,width*.008))))<.01)
        if (![390,1440,2560].includes(width)) continue
        await p.evaluate(sel=>window.scrollTo({top:document.querySelector(sel).getBoundingClientRect().top+scrollY-95,behavior:'instant'}), math?'#article-container h2':'figure.highlight')
        await p.waitForTimeout(650)
        if(process.env.BLOG_SCREENSHOTS) await p.screenshot({path:path.join(process.env.BLOG_SCREENSHOTS,slug+'-'+width+'.jpg'),quality:91})
        const theme=await p.locator('html').getAttribute('data-theme')
        if (!(await p.locator('#rightside-config-hide.show').count())) await p.locator('#rightside_config').click()
        await p.locator('#darkmode').click()
        await p.waitForFunction(t=>document.documentElement.dataset.theme!==t,theme)
        await p.locator('#readmode').click()
        await p.waitForSelector('body.read-mode')
        assert.equal(await p.locator('#post > .top-img').isVisible(),false)
        await p.locator('.exit-readmode').click()
        await p.waitForSelector('body.read-mode',{state:'detached'})
      }
    }
    // Use the existing Butterfly Apple detection, including iPad desktop UA.
    const macUA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Safari/605.1.15'
    const routePage = async (page, touch) => {
      await page.goto(base+'/posts/5aeb5621609c/',{waitUntil:'domcontentloaded',timeout:60000})
      await page.waitForSelector('html.apple #article-container p')
      const cases = touch ? [[1024,18,null],[390,17,352]] : [[1440,14,786],[1920,14,786],[2560,14,786]]
      for(const [width,expected,column] of cases) {
        await page.setViewportSize({width,height:980})
        await page.waitForTimeout(400)
        const m = await page.evaluate(()=>{
          const a=document.querySelector('#article-container')
          const size=sel=>parseFloat(getComputedStyle(a.querySelector(sel)).fontSize)
          return [size('p'),a.clientWidth,document.documentElement.scrollWidth,size('.katex-display')]
        })
        console.log(touch?'Apple touch':'Mac desktop',width,m)
        assert.equal(m[0],expected)
        if(column) assert.equal(m[1],column)
        assert.equal(m[2],width)
        assert.equal(m[3],touch && width>768?16:14)
      }
    }
    for(const touch of [false,true]) {
      const page=await browser.newPage({userAgent:macUA,hasTouch:touch,deviceScaleFactor:2,reducedMotion:'reduce'})
      await page.route('**/*',serveLocal)
      await routePage(page,touch)
      if (!touch) {
        // Match the original Kaggle article on a 2x Mac display.
        await page.setViewportSize({width:1920,height:990})
        await page.goto(base+'/posts/2ed6902d017c/',{waitUntil:'domcontentloaded',timeout:60000})
        await page.waitForSelector('html.apple #article-container figure.highlight')
        const metrics = await page.evaluate(()=>{
          const a=document.querySelector('#article-container')
          const p=getComputedStyle(a.querySelector('p'))
          const code=getComputedStyle(a.querySelector('figure.highlight pre'))
          return [p.fontSize,p.lineHeight,p.marginBottom,code.fontSize,a.clientWidth]
        })
        console.log('Mac Kaggle',metrics)
        assert.deepEqual(metrics,['14px','28px','16px','14px',786])
      }
      // Reopen a different post to verify browser-local preferences and reset.
      const initial = touch ? '17px' : '14px'
      const chosen = touch ? '18px' : '15px'
      const paragraph = page.locator('#article-container p').first()
      const font = () => paragraph.evaluate(el=>getComputedStyle(el).fontSize)
      const openReader = async () => {
        await page.evaluate(()=>window.scrollTo({top:700,behavior:'instant'}))
        await page.waitForTimeout(550)
        if(touch) await page.locator('#rightside_config').click()
        await page.locator('#reader-toggle').click()
        const rect = await page.locator('#reader-panel').boundingBox()
        assert.ok(rect && rect.x >= 0 && rect.x + rect.width <= page.viewportSize().width)
      }
      await openReader()
      await page.locator('#reader-plus').click()
      await page.locator('[data-line="airy"]').click()
      assert.equal(await font(),chosen)
      await page.keyboard.press('Escape')
      assert.equal(await page.locator('#reader-panel').isVisible(),false)
      await page.goto(base+'/posts/08a302d5986e/',{waitUntil:'domcontentloaded',timeout:60000})
      await page.waitForSelector('#reader-toggle',{state:'attached'})
      assert.equal(await font(),chosen)
      await openReader()
      assert.equal(await page.locator('[data-line="airy"]').getAttribute('aria-pressed'),'true')
      await page.locator('#reader-reset').click()
      assert.equal(await font(),initial)
      await page.close()
    }
    console.log('Browser checks passed')
  } finally {await browser.close()}
}
run().catch(e=>{console.error(e);process.exitCode=1})
