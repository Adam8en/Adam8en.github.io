const fs = require('node:fs')
const path = require('node:path')
const root = path.resolve(process.argv[2] || path.join(__dirname,'../public'))
const ids = require('./permalinks.json')
const failures = []
function check(ok,label) { if(!ok) failures.push(label) }
function read(rel) {
  const file = path.join(root,rel)
  if (!fs.existsSync(file)) { failures.push('Missing '+rel); return '' }
  return fs.readFileSync(file,'utf8')
}
for (const file of ['CNAME','404.html','atom.xml','search.xml','sitemap.xml','css/reading.css','css/custom.css','js/universe.js','js/sun_moon.js','img/moon.svg','img/sun.svg']) check(read(file).length,file)
for (const area of ['about','archives','categories','tags','games','bangumis','books','link','photos','music','comment','shuoshuo']) check(read(area+'/index.html').length,area)
const home = read('index.html')
for(const s of ['L2Dwidget.init','/js/universe.js','id="darkmode"','/css/custom.css']) check(home.includes(s),'Home missing '+s)
check(!home.includes('/js/reader.js'), 'Reader should only load on posts')
const pages = fs.readdirSync(path.join(root,'posts'),{withFileTypes:true}).filter(d=>d.isDirectory()).map(d=>d.name)
for(const id of ids) check(pages.includes(id),'Missing /posts/'+id)
let math=0
for(const id of pages) {
  const t = read('posts/'+id+'/index.html')
  for(const item of ['id="article-container"','id="darkmode"','search-button','local-search.js','waline','fancybox','/css/reading.css','/js/sun_moon.js','/css/reader.css','/js/reader.js']) check(t.toLowerCase().includes(item),id+' missing '+item)
  check(!/L2Dwidget\.init|\/js\/universe\.js|\/%202018\.|\(1\?x-oss-process=style\/blog\)\.jpg/.test(t),id+' unexpected decoration or malformed link')
  if (t.includes('class="katex"')) {
    math++
    check(/katex(\.min)?\.css/.test(t), id+' missing KaTeX styles')
  }
  for (const [,file] of t.matchAll(/(?:href|src)="\/(?!\/)([^"?#]+\.(?:js|css|png|jpg|ico|svg))(?=[?#"])/gi)) {
    const target=path.resolve(root,decodeURIComponent(file))
    check(target.startsWith(root+path.sep) && fs.existsSync(target),id+' missing '+file)
  }
}
check(read('posts/5aeb5621609c/index.html').includes('katex-display'),'TRPO math')
check(read('posts/8aa53a259f2b/index.html').includes('https://arxiv.org/pdf/1802.09089'),'Kitsune citation')
check(read('posts/62dec7e59779/index.html').includes('86800272_p0%20%281%29.jpg'),'Python image')
console.log(pages.length+' posts, '+ids.length+' historical paths, '+math+' math pages, '+failures.length+' errors')
if (failures.length) { console.error(failures.slice(0,20).join('\n')); process.exitCode=1 }
