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

// Toolpick guides. Only approved public tracking URLs belong here. Never put keys in this file.
const partners = {}
const catalog = [
 ['chatgpt','ChatGPT','문서','chatgpt.com','광고 보고서 초안','표를 첨부하고 전주 대비 증감과 원인을 나눠 달라고 요청하세요.','전환율과 합계는 원본 표에서 다시 확인하세요.'],
 ['gemini','Gemini','문서','gemini.google.com','긴 자료에서 쟁점 찾기','제안서 두 버전을 넣고 달라진 일정과 금액을 표로 비교하세요.','날짜마다 근거 문장을 함께 요청하세요.'],
 ['canva','Canva','디자인','www.canva.com/ko_kr/pricing/','광고 시안 제작','같은 카피로 정사각형 피드와 세로형 스토리 시안을 만드세요.','유료 요소와 이미지 이용 범위를 확인하세요.'],
 ['descript','Descript','영상','www.descript.com/pricing','인터뷰 편집','녹화본을 글로 바꾸고 불필요한 문장을 지우면서 영상을 다듬으세요.','먼저 1분 분량으로 한국어 고유명사 인식을 확인하세요.'],
 ['make','Make','자동화','www.make.com/pricing','반복 작업 연결','새 설문 응답을 시트에 넣고 요약 알림을 보내는 흐름을 만드세요.','응답 한 건당 실행 단계 수와 재시도 비용을 세어 보세요.'],
 ['hubspot','HubSpot','영업','www.hubspot.com/products/crm','상담 이력 정리','상담 단계와 다음 연락일을 지정한 뒤 후속 메일 초안을 검토하세요.','팀 권한과 무료 기능 범위를 먼저 확인하세요.'],
 ['kit','Kit','영업','kit.com/pricing','뉴스레터 운영','구독자가 선택한 관심사별로 다른 안내 메일을 예약하세요.','수신에 동의한 주소로만 발송하고 구독자 구간별 요금을 확인하세요.']
]
const pricing=[
 ['descript','Hobbyist',24,192,'개인 편집자 1명','2026-12-29'],
 ['descript','Creator',35,288,'편집자 1명 기준','2026-12-29'],
 ['kit','Creator',39,390,'구독자 1,000명 기준','2026-12-29']
]
const measure=files.find(k=>/^measure-[a-f0-9]+\.js$/.test(k))
const css=`*{box-sizing:border-box}body{margin:0;background:#f5f7fb;color:#152741;font:16px/1.6 system-ui,sans-serif;word-break:keep-all;overflow-wrap:anywhere}header,main,footer,#consentBox{width:min(1080px,92%);margin:auto}header,nav,.row,.bar{display:flex;align-items:center;gap:12px;flex-wrap:wrap}header{padding:21px 0;justify-content:space-between}header>a{font-size:23px;letter-spacing:-1px}nav{font-size:14px}a{color:#2456c5;text-decoration:none;font-weight:700}a:hover{text-decoration:underline}section{border-radius:24px;padding:clamp(20px,4vw,42px);background:#132d54;color:white;margin:10px 0 24px}section small{color:#83e4ce;letter-spacing:2px;font-weight:800}h1{font-size:clamp(28px,4vw,42px);margin:6px 0;line-height:1.3;letter-spacing:-1px}section p{color:#d4dff0;margin:10px 0 0}h2,h3,p{margin:8px 0}h2{font-size:22px}h3{font-size:18px}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));gap:16px;margin:18px 0}article,aside,#consentBox{background:white;border:1px solid #dee5f0;border-radius:18px;padding:22px}article{display:flex;flex-direction:column;gap:5px}article a{margin-top:auto;padding-top:12px}article small,footer,aside p{color:#536781}article b{color:#08745f;font-size:14px}article strong,output{font-size:23px;color:#124dc0;font-weight:800}button,input,select{border-radius:10px;border:1px solid #ccd7e8;padding:10px 13px;font:inherit;color:inherit;background:white;max-width:100%;min-width:0}button,select{cursor:pointer}button:hover,button[aria-pressed=true],button.primary{background:#215cd9;color:white}.bar>*{flex:1 1 145px}.bar input,.bar select{width:100%}aside{margin:16px 0}footer{padding:30px 0;font-size:14px}.row{gap:8px}label{font-size:14px}input[type=checkbox]{width:18px;height:18px;vertical-align:middle}[hidden]{display:none!important}#result{white-space:pre-line}#consentBox{margin-bottom:18px}small{font-size:14px}summary{cursor:pointer}`
function page(key,title,description,body,script,ledger=false){
 new Function(script)
 const doc=`<!doctype html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title} | 툴픽</title><meta name="description" content="${description}">${ledger?'<meta name="robots" content="noindex,nofollow"><meta http-equiv="Content-Security-Policy" content="default-src &apos;none&apos;; style-src &apos;unsafe-inline&apos;; script-src &apos;unsafe-inline&apos;; form-action &apos;none&apos;; base-uri &apos;none&apos;">':'<link rel="canonical" href="'+origin+'/'+key+'">'}<style>${css}</style></head><body><header><a href="/">Toolpick</a><nav><a href="/ai">AI 비교</a><a href="/deals">구독 할인</a><a href="/">무료 도구</a></nav></header><main><section><small>TOOLPICK　/　${ledger?'LOCAL':key.toUpperCase()}</small><h1>${title}</h1><p>${description}</p></section>${body}</main><footer><div class="row"><a href="/privacy">개인정보 안내</a><a href="/contact">오류 제보</a></div></footer>${ledger?'':'<script src="/'+measure+'"></script>'}<script>const el=id=>document.getElementById(id);\n${script}</script></body></html>`
 write(key+'.html',doc)
 if(!ledger){html.push(key+'.html');write('sitemap.xml',read('sitemap.xml').replace('</urlset>','<url><loc>'+origin+'/'+key+'</loc></url>\n</urlset>'))}
}
const link=id=>{
 const url=partners[id]||'https://'+catalog.find(c=>c[0]===id)[3]
 if(!/^https:\/\/[^"<>\s]+$/.test(url))throw Error('Invalid link')
 return '<a target="_blank" data-brand="'+id+'" href="'+url+'" rel="noopener '+(partners[id]?'sponsored':'')+'">'+(partners[id]?'제휴 링크로 이동':'공식 사이트 보기')+' ↗</a>'
}
const disclosure=Object.keys(partners).length?'<aside>광고 · 제휴 링크를 통해 결제하면 툴픽이 수수료를 받습니다.</aside>':''
const clicks=`document.addEventListener('click',e=>{const a=e.target.closest('a[data-brand]');if(a&&typeof window.gtag==='function')window.gtag('event','partner_visit',{partner_id:a.dataset.brand,source_page:location.pathname})})`
page('ai','업무별 AI 도구 비교','글쓰기부터 영상 편집, 영업 자동화까지. 두 도구를 골라 같은 업무에 어떻게 쓰이는지 비교하세요.',disclosure+
 '<div class="row" id="filters">'+['전체',...new Set(catalog.map(c=>c[2]))].map((c,i)=>'<button aria-pressed="'+(!i)+'">'+c+'</button>').join('')+'</div><aside id="pair" aria-live="polite">비교할 도구를 최대 2개 선택하세요.</aside><div class="grid">'+catalog.map(([id,name,cat,url,title,how,warn])=>`<article data-cat="${cat}"><div class="row"><b>${cat}</b><label><input type="checkbox" aria-label="${name} 비교"> 비교</label></div><h2>${name}</h2><h3>${title}</h3><p>${how}</p><small>${warn}</small>${link(id)}</article>`).join('')+'</div><aside><h2>첫 테스트는 같은 예시로</h2><p>가상의 광고비 20만 원과 매출 70만 원을 주고 ROAS와 개선안 2개를 요청해 보세요. 정답은 350%예요. 숫자가 맞는지, 자료에 없는 원인을 단정하지 않는지 비교하세요. 실제 고객 정보는 지우세요.</p><a href="/roas">ROAS 계산기로 검산하기 →</a></aside><p>선정 기준은 업무 단계와 결과물입니다. 자동화와 고객 관리에 함께 쓰는 서비스도 포함했습니다. 표시 순서는 성능 순위가 아닙니다.</p>',
 clicks+`
const cards=[...document.querySelectorAll('article')]
const boxes=cards.map(c=>c.querySelector('input'))
el('filters').onclick=e=>{if(e.target.tagName!=='BUTTON')return;for(const b of el('filters').children)b.setAttribute('aria-pressed',b===e.target);for(const c of cards)c.hidden=e.target.textContent!=='전체'&&e.target.textContent!==c.dataset.cat}
function compare(){let picks=cards.filter((c,i)=>boxes[i].checked);boxes.forEach(b=>b.disabled=picks.length===2&&!b.checked);if(!picks.length){el('pair').textContent='비교할 도구를 최대 2개 선택하세요.';return}
el('pair').innerHTML='<button id="reset">선택 해제</button><div class="grid">'+picks.map(c=>'<div><h3>'+c.querySelector('h2').textContent+' · '+c.querySelector('h3').textContent+'</h3>'+c.querySelector('small').textContent+'</div>').join('')+'</div>';el('reset').onclick=()=>{boxes.forEach(b=>b.checked=false);compare()}}
boxes.forEach(b=>b.onchange=compare);compare()`)

page('deals','구독 할인과 손익분기점','몇 달 쓸지 선택하면 월 결제와 연간 선결제 중 총지출이 적은 쪽부터 보여드려요.',disclosure+
'<aside aria-label="쿠팡 제휴 광고" style="border-left:5px solid #2456c5"><b>광고 · 쿠팡 파트너스</b><p style="color:#152741">이 포스팅은 쿠팡 파트너스 활동의 일환으로, 이에 따른 일정액의 수수료를 제공받습니다.</p><a href="https://link.coupang.com/a/jRVeqKDy9c" data-brand="coupang" target="_blank" rel="sponsored nofollow noopener">쿠팡 골드박스 오늘의 할인 상품 보기 ↗</a></aside>'+
'<div class="bar"><label>예상 사용 기간<select id="months">'+Array.from({length:12},(_,i)=>'<option value="'+(i+1)+'" '+(i===11?'selected':'')+'>'+(i+1)+'개월</option>').join('')+'</select></label><label>정렬<select id="order"><option>절약액순</option><option>최소 지출순</option></select></label></div><div class="grid" id="list" aria-live="polite"></div><aside><h2>내 구독료로 계산</h2><p>같은 통화로 입력하세요. 연간 총액은 1년 치 선결제 금액이에요.</p><div class="bar"><label>월 요금<input type="number" min="0" id="mo" value="24000"></label><label>연간 총액<input type="number" min="0" id="yr" value="192000"></label></div><p><output id="result"></output></p></aside><p>공식 미국 달러 표시가 기준으로 세금과 환전 비용은 제외합니다. 연간 결제는 중도 해지 환급이 없다고 가정합니다. 한시 특가와 상시 연간 할인을 구분하며, 확인 후 14일이 지난 가격은 숨깁니다. 구매 전 공식 페이지에서 지역별 최종 금액을 확인하세요.</p><a href="/ai">업무별 도구 비교 →</a>',
 clicks+`
const data=${JSON.stringify(pricing.map(([id,plan,m,y,scope,date])=>({name:catalog.find(c=>c[0]===id)[1]+' '+plan,m,y,scope,date,a:link(id)})))}
function refresh(){
 const n=+el('months').value,fmt=x=>x.toLocaleString('ko-KR',{maximumFractionDigits:2})
 const verdict=(m,y,s='')=>{const d=Math.round((m*n-y)*100)/100;return !d?'총액 동일':(d>0?'연간 선결제':'월 결제')+'로 '+s+fmt(Math.abs(d))+' 절약'}
 const live=data.filter(x=>Date.now()<Date.parse(x.date+'T00:00:00+09:00')+14*86400000)
 const score=x=>el('order').selectedIndex?Math.min(x.m*n,x.y):-Math.abs(x.m*n-x.y)
 el('list').innerHTML=live.sort((a,b)=>score(a)-score(b)).map(x=>'<article><b>'+x.scope+'</b><h2>'+x.name+'</h2><small>월 $'+x.m+' × '+n+'개월 = $'+fmt(n*x.m)+'<br>연간 선결제 $'+x.y+'</small><strong>'+verdict(x.m,x.y,'$')+'</strong><p>'+Math.ceil(x.y/x.m)+'개월부터 연 결제가 같거나 저렴해요.</p><small>'+x.date+' 공식 가격 확인</small>'+x.a+'</article>').join('')||'<p>가격 재확인 중입니다. 아래 계산기를 이용하세요.</p>'
 const m=el('mo').valueAsNumber,y=el('yr').valueAsNumber
 el('result').textContent=m>0&&y>0&&Number.isFinite(m*n+y)?n+'개월 기준 · '+verdict(m,y):'두 요금을 양수로 입력하세요.'
}
document.addEventListener('input',refresh);document.addEventListener('change',refresh);refresh()`)
page('income','수익 관리','이 브라우저 전용 장부입니다. 공식 보고서의 월 누계액을 입력하면 같은 월과 수익원 기록을 갱신합니다. 자동 연동 전에는 미집계로 표시합니다.',
'<aside><div class="bar"><label>정산월<input type="month" id="month"></label><label>수익원<select id="brand"><option>AdSense</option><option>쿠팡</option><option>Make</option><option>HubSpot</option><option>Kit</option><option>기타</option></select></label><label>통화<select id="currency"><option>KRW</option><option>USD</option></select></label><label>월 누계<input id="amount" type="number" min="0" step="0.01"></label></div><p class="row"><button class="primary" id="save">저장</button><button id="export">CSV 백업</button></p><p role="status" id="msg"></p></aside><aside><h2>선택한 달의 합계</h2><output id="result"></output><div id="history"></div></aside><aside><h2>공식 보고서</h2><div class="row"><a href="https://adsense.google.com/">애드센스</a><a href="https://analytics.google.com/">방문자</a><a href="https://search.google.com/search-console/">검색 유입</a><a href="https://partners.coupang.com/">쿠팡</a><a href="https://www.make.com/affiliate">Make</a><a href="https://app.impact.com/">Impact</a></div><p>공용 PC에서는 사용하지 마세요. 이 화면은 누구나 열 수 있으며 같은 브라우저 프로필에서는 저장값을 함께 봅니다. 사이트 데이터를 지우면 기록도 지워집니다. 계좌나 키를 입력하지 마세요.</p></aside>',
 `const key='tp.income1';let data={}
el('month').value=new Date(Date.now()+32400000).toISOString().slice(0,7)
function current(){return ['month','brand','currency'].map(i=>el(i).value).join(',')}
function view(){
 try{data=JSON.parse(localStorage.getItem(key)||'{}')}catch{el('msg').textContent='저장소 접근 불가';return}
 el('amount').value=data[current()]??''
 const totals={},h=el('history');h.replaceChildren()
 for(const [k,v] of Object.entries(data)){const [month,brand,c]=k.split(',');if(month!==el('month').value)continue
 totals[c]=(totals[c]||0)+v;const p=document.createElement('p');p.textContent=brand+' · '+c+' '+v.toLocaleString('ko-KR');h.append(p)}
 el('result').textContent=Object.entries(totals).map(([c,v])=>c+' '+v.toLocaleString('ko-KR',{maximumFractionDigits:2})).join(' / ')||'미집계'
}
for(const id of ['month','brand','currency'])el(id).onchange=()=>{el('msg').textContent='';view()}
el('save').onclick=()=>{const v=el('amount').valueAsNumber;if(!el('month').value||!Number.isFinite(v)||!el('amount').validity.valid||v>1e12)return el('msg').textContent='월과 올바른 금액을 입력하세요.'
try{localStorage.setItem(key,JSON.stringify({...data,[current()]:v}));view();el('msg').textContent='이 브라우저에 저장했어요.'}catch{el('msg').textContent='저장 실패'}}
el('export').onclick=()=>{const a=document.createElement('a');a.download='toolpick.csv';a.href=URL.createObjectURL(new Blob(['\\uFEFF월,수익원,통화,금액\\n'+Object.entries(data).filter(([k,v])=>/^\\d{4}-\\d{2},[가-힣A-Za-z]+,(KRW|USD)$/.test(k)&&Number.isFinite(v)).map(([k,v])=>k+','+v).join('\\n')],{type:'text/csv'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)};view()`,true)
write('index.html',read('index.html').replace('</head>',`<meta name='impact-site-verification' value='bfac243b-d534-41a4-8d62-0068a750376b'></head>`).replace('<strong>신규</strong>','<strong>추천</strong><a href="/ai">AI 도구 비교</a><a href="/deals">구독 할인 계산</a>'))
write('_headers',read('_headers')+'\n/sitemap.xml\n  Content-Type: application/xml; charset=utf-8\n/income\n  X-Robots-Tag: noindex\n  Cache-Control: no-store\n')

require('./journal.cjs')({fs,read,write,origin,html,page,measure})
const urls = Array.from(read('sitemap.xml').matchAll(/<loc>(.*?)<\/loc>/g),m=>m[1])
if(urls.length!==164 || new Set(urls).size!==html.length) throw Error('Unexpected sitemap')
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

write('sitemap.txt',urls.join('\n')+'\n')
