// Cloudflare Pages: node build-pages.cjs, output directory public.
// Never publish deployment-specific URLs as canonical URLs.
const fs = require('node:fs')
const host = new URL(process.env.TOOLPICK_ORIGIN || process.env.CF_PAGES_URL)
if(!host.hostname.endsWith('.pages.dev') || host.protocol!=='https:') throw Error('Expected an HTTPS Pages origin')
const domain = host.hostname.split('.').slice(-3).join('.')
const origin = 'https://'+domain
process.env.URL = origin
require('./build-netlify.cjs')
const dir = 'public/'
const read = k=>fs.readFileSync(dir+k,'utf8')
const write = (k,x)=>fs.writeFileSync(dir+k,x)
const files = fs.readdirSync(dir)
const html = files.filter(k=>k.endsWith('.html') && !/^google/.test(k) && k!=='404.html')
const clean = s=>s.replace(/(^|\/)index\.html(?=$|[?#])/,'/').replace(/\.html(?=$|[?#])/,'')
for(const k of html){
 const doc=read(k).replace('23b89e049cfedca52e3c35868aac4a4c1e6f13e1','ec2ec80b79b3dedde6130b8bb405858d58b11d04').replace(/href="([^"]+)"/g,(_,v)=>'href="'+((v.startsWith(origin+'/')||!v.includes(':'))?clean(v):v)+'"')
 .replaceAll(origin+'/index.html',origin+'/')
 .replaceAll(/(property="og:url" content="[^"]+)\.html"/g,'$1"')
 write(k,doc)
}
let headers=read('_headers')
for(const k of files.filter(k=>/^(app|english)(-[a-f0-9]+)?\.js$/.test(k))){
 const js=read(k).replaceAll("'index.html","'/").replaceAll("'en.html","'en").replaceAll("+'.html'",'')
 if(k==='app.js'||k==='english.js'){write(k,js);continue}
 const id=require('node:crypto').createHash('sha256').update(js).digest('hex').slice(0,16)
 const name=k.replace(/-[a-f0-9]+\.js$/,'-'+id+'.js')
 if(name===k)throw Error('Expected to update client routing')
 write(name,js)
 for(const path of html){
  const body=read(path)
  if(body.includes(k))write(path,body.replaceAll(k,name))
 }
 headers=headers.replaceAll(k,name)
}
write('_headers',headers+'\n/*\n  Referrer-Policy: strict-origin-when-cross-origin\n  X-Content-Type-Options: nosniff\n  Permissions-Policy: geolocation=(), microphone=(), camera=()\n')
write('sitemap.xml',read('sitemap.xml').replaceAll(/\.html<\/loc>/g,'</loc>'))
write('404.html','<!doctype html><html lang="ko"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>페이지를 찾을 수 없어요 · Toolpick</title><style>body{font:18px/1.7 system-ui;margin:12vh auto;padding:24px;max-width:580px;color:#182440}a{color:#2454db}</style><h1>페이지를 찾을 수 없어요</h1><p>주소를 확인하거나 툴픽에서 필요한 도구를 찾아보세요.</p><a href="/">툴픽 홈</a> · <a href="/en">English</a> · <a href="/ja">日本語</a></html>')
const urls = Array.from(read('sitemap.xml').matchAll(/<loc>(.*?)<\/loc>/g),m=>m[1])
if(urls.length!==146 || new Set(urls).size!==html.length) throw Error('Unexpected sitemap')
for(const url of urls){
 const u=new URL(url), page=(u.pathname.slice(1)||'index')+'.html'
 const doc=read(page)
 if(u.origin!==origin || !doc.includes('rel="canonical" href="'+url+'"') || doc.includes('github.io/toolpick/') || doc.includes('toolpick-lab.netlify.app')) throw Error('Canonical mismatch '+url)
 for(const [,v] of doc.matchAll(/(?:href|src)="([^"]+)"/g)){
  const target=new URL(v,url)
  if(target.origin!==origin)continue
  const f=target.pathname.slice(1)||'index'
  if(!fs.existsSync(dir+f)&&!fs.existsSync(dir+f+'.html'))throw Error(page+' broken link '+v)
 }
}
console.log('Verified '+urls.length+' Cloudflare Pages URLs on '+origin)
