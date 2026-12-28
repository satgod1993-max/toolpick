const fs = require('node:fs')
const base = 'https://satgod1993-max.github.io/toolpick/'
const home = new URL('/',process.env.URL).href
if(!home.startsWith('https://')) throw Error('HTTPS URL required')
const out = 'public/'
fs.mkdirSync(out,{recursive:true})
const list = fs.readFileSync('sitemap.xml','utf8')
const pages = [...list.matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1].slice(base.length)||'index.html')
if(new Set(pages).size!==130) throw Error('Please verify the page list')
for(const k of pages){
 if(!/^[a-z-]+\.html$/.test(k))throw Error('Unexpected filename')
 const page=fs.readFileSync(k,'utf8').replaceAll(base,home).replace('</head>','<meta name="google-adsense-account" content="ca-pub-5292349498781829"></head>')
 const meta = ['<meta property="og:type" content="website">','<meta property="og:site_name" content="Toolpick">','<meta property="og:url" content="'+(k==='index.html'?home:home+k)+'">']
 if(k==='index.html'){
  meta.push('<meta name="naver-site-verification" content="23b89e049cfedca52e3c35868aac4a4c1e6f13e1" />')
  meta.push('<script type="application/ld+json">'+JSON.stringify({'@context':'https://schema.org','@type':'WebSite',name:'툴픽',alternateName:'Toolpick',url:home,inLanguage:['ko','en']})+'</script>')
 }
 fs.writeFileSync(out+k,page.replace('</head>',meta.join('')+'</head>'))
}
for(const file of ['app.js','english.js','measure.js','style.css','kit.svg','qr.js','qr-license.txt','google4a61583c0d84bc26.html'])fs.copyFileSync(file,out+file)
fs.writeFileSync(out+'ads.txt','google.com, pub-5292349498781829, DIRECT, f08c47fec0942fa0\n')
fs.writeFileSync(out+'robots.txt','User-agent: *\nAllow: /\nSitemap: '+home+'sitemap.xml\n')
fs.writeFileSync(out+'sitemap.xml',list.replaceAll(base,home))
console.log('Built '+pages.length+' pages for '+home)