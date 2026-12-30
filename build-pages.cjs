// Cloudflare Pages: node build-pages.cjs, output directory public.
// Never publish deployment-specific URLs as canonical URLs.
const fs = require('node:fs')
const host = new URL(process.env.TOOLPICK_ORIGIN || process.env.CF_PAGES_URL)
if(!host.hostname.endsWith('.pages.dev') || host.protocol!=='https:') throw Error('Expected an HTTPS Pages origin')
const domain = host.hostname.split('.').slice(-3).join('.')
// Switch only after the custom domain serves Pages over HTTPS.
const migrated = true
const origin = migrated ? 'https://allkitbox.cloud' : 'https://'+domain
process.env.URL = origin
require('./build-netlify.cjs')
const dir = 'public/'
const read = k=>fs.readFileSync(dir+k,'utf8')
const write = (k,x)=>fs.writeFileSync(dir+k,x)
const files = fs.readdirSync(dir)
const html = files.filter(k=>k.endsWith('.html') && !/^google/.test(k) && k!=='404.html')
const clean = s=>s.replace(/(^|\/)index\.html(?=$|[?#])/,'/').replace(/\.html(?=$|[?#])/,'')
for(const k of html){
 const doc=read(k).replace('23b89e049cfedca52e3c35868aac4a4c1e6f13e1',migrated ? 'f70765798caa896644dd0d06a6e2c01d72fbba24' : 'ec2ec80b79b3dedde6130b8bb405858d58b11d04').replace(/href="([^"]+)"/g,(_,v)=>'href="'+((v.startsWith(origin+'/')||!v.includes(':'))?clean(v):v)+'"')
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
write('404.html','<!doctype html><html lang="ko"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>페이지를 찾을 수 없어요 · AllKitBox</title><style>body{font:18px/1.7 system-ui;margin:12vh auto;padding:24px;max-width:580px;color:#182440}a{color:#2454db}</style><a href="/" style="display:inline-flex;align-items:center;color:inherit;font-weight:800;text-decoration:none"><img width="32" height="32" src="/allkitbox.svg" alt=""> AllKitBox</a><h1>페이지를 찾을 수 없어요</h1><p>주소를 확인하거나 올킷박스에서 필요한 도구를 찾아보세요.</p><a href="/">올킷박스 홈</a> · <a href="/en">English</a> · <a href="/ja">日本語</a></html>')

// AllKitBox guides. Only approved public tracking URLs belong here. Never put keys in this file.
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
 const doc=`<!doctype html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title} | 올킷박스</title><meta name="description" content="${description}">${ledger?'<meta name="robots" content="noindex,nofollow"><meta http-equiv="Content-Security-Policy" content="default-src &apos;none&apos;; style-src &apos;unsafe-inline&apos;; script-src &apos;unsafe-inline&apos;; form-action &apos;none&apos;; base-uri &apos;none&apos;">':'<link rel="canonical" href="'+origin+'/'+key+'">'}<style>${css}</style></head><body><header><a href="/">AllKitBox</a><nav><a href="/ai">AI 비교</a><a href="/deals">구독 할인</a><a href="/">무료 도구</a></nav></header><main><section><small>ALLKITBOX　/　${ledger?'LOCAL':key.toUpperCase()}</small><h1>${title}</h1><p>${description}</p></section>${body}</main><footer><div class="row"><a href="/privacy">개인정보 안내</a><a href="/contact">오류 제보</a></div></footer>${ledger?'':'<script src="/'+measure+'"></script>'}<script>const el=id=>document.getElementById(id);\n${script}</script></body></html>`
 write(key+'.html',doc)
 if(!ledger){html.push(key+'.html');write('sitemap.xml',read('sitemap.xml').replace('</urlset>','<url><loc>'+origin+'/'+key+'</loc></url>\n</urlset>'))}
}
const link=id=>{
 const url=partners[id]||'https://'+catalog.find(c=>c[0]===id)[3]
 if(!/^https:\/\/[^"<>\s]+$/.test(url))throw Error('Invalid link')
 return '<a target="_blank" data-brand="'+id+'" href="'+url+'" rel="noopener '+(partners[id]?'sponsored':'')+'">'+(partners[id]?'제휴 링크로 이동':'공식 사이트 보기')+' ↗</a>'
}
const disclosure=Object.keys(partners).length?'<aside>광고 · 제휴 링크를 통해 결제하면 올킷박스가 수수료를 받습니다.</aside>':''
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
el('export').onclick=()=>{const a=document.createElement('a');a.download='allkitbox.csv';a.href=URL.createObjectURL(new Blob(['\\uFEFF월,수익원,통화,금액\\n'+Object.entries(data).filter(([k,v])=>/^\\d{4}-\\d{2},[가-힣A-Za-z]+,(KRW|USD)$/.test(k)&&Number.isFinite(v)).map(([k,v])=>k+','+v).join('\\n')],{type:'text/csv'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)};view()`,true)
write('index.html',read('index.html').replace('</head>',`<meta name='impact-site-verification' value='cba3798f-7652-456f-b6cb-ed4da76423ca'></head>`).replace('<strong>신규</strong>','<strong>추천</strong><a href="/ai">AI 도구 비교</a><a href="/deals">구독 할인 계산</a>'))
write('_headers',read('_headers')+'\n/sitemap.xml\n  Content-Type: application/xml; charset=utf-8\n/income\n  X-Robots-Tag: noindex\n  Cache-Control: no-store\n')


// Local batch tools. Examples use synthetic identifiers only.
const desk=[
['clean','엑셀 중복 행 정리','복사한 표의 앞뒤 공백과 중복 행을 제거합니다.','행 전체를 비교합니다. 열 순서와 대소문자가 다르면 서로 다른 행입니다.','지역\t관심 유형\n시흥\t방문\n 시흥 \t방문\n고양\t전화','같은 지역과 유형에 다른 고객이 있을 수 있어요. 고객별 자료에는 고유 접수 번호도 포함하세요.','새 행이 들어오면 접수 번호로 기존 행을 찾고, 처음 보는 번호만 원본과 분리한 시트에 추가하세요.','엑셀'],
['sheet','구글 시트용 표 변환','줄마다 쉼표로 구분한 목록을 시트에 붙여넣기 좋은 표로 바꿉니다.','한 줄에 한 건씩 입력하세요. 쉼표가 들어간 값은 큰따옴표로 감싸세요.','날짜,채널,관심지역\n12/01,검색,"시흥, 부천"\n12/02,배너,고양','맨 앞의 0이나 날짜 표기가 중요하면 시트의 대상 열을 일반 텍스트 형식으로 설정한 다음 붙여넣으세요.','원본에서 열 이름을 고정하고 새 자료가 들어올 때마다 열 수를 확인하세요. 열 수가 다른 행은 검토용 시트로 분리하세요.','시트'],
['daily','매체별 광고 보고서 만들기','광고비와 클릭, 문의 수를 합산해 공유용 보고서를 만듭니다.','매체명, 광고비(원), 클릭 수, 문의 수 순서입니다. 금액은 천 단위 쉼표 없이 입력하세요. 엑셀에서 네 열을 복사해도 됩니다.','네이버,120000,300,12\n메타,80000,200,8\n구글,50000,100,0','문의가 0건이면 문의당 비용은 계산할 수 없어요. 매체별 전환 집계 기간과 부가세 포함 여부도 통일하세요.','매일 같은 시간에 전날 확정된 행만 모으고 날짜와 매체 조합으로 기존 기록을 갱신하세요. 누락 매체가 있으면 보고서 발송을 멈추세요.','광고'],
['leads','상담 신청 중복·누락 검사','접수 번호별로 담당자 누락과 중복 신청을 한 번에 찾습니다.','접수 번호, 담당자 별칭 순서로 입력하세요. 이름과 전화번호 대신 임의의 번호를 쓰세요.','A101,1팀\nA102,\nA101,2팀\nA103,1팀','중복된 접수 번호는 최초 접수와 재문의인지 먼저 구분하세요. 담당자가 다를 때는 두 팀 모두에게 연락이 가지 않게 조율하세요.','신청 폼에서 받은 접수 번호로 기존 상담을 조회하세요. 신규 접수만 배정하고, 담당자가 비어 있으면 검토함에 넣으세요.','고객 관리'],
['alert','미응답 문의 알림 문구','대기 시간을 기준으로 확인이 늦어진 문의만 골라 팀 알림 문구를 만듭니다.','미응답 건만 접수 번호, 경과 시간(분) 순서로 입력하세요. 기준 시간과 같은 건도 포함합니다.','A101,12\nA102,30\nA103,47','팀 채팅에는 연락처 대신 접수 번호만 공유하세요. 여기서는 문구만 만들고 메시지를 발송하지 않습니다.','업무 시간 동안 미응답 목록을 주기적으로 조회하고, 기준을 넘긴 건은 알림을 한 번만 보내세요. 발송 시각을 기록해 중복을 막으세요.','고객 관리'],
['brief','AI 블로그 글 기획서','주제와 독자를 입력해 글쓰기 도구에 전달할 요청문을 만듭니다.','첫 줄은 주제, 둘째 줄은 독자, 나머지 줄은 확인된 사실이나 참고할 자료입니다.','견본주택 방문 전 체크리스트\n처음 분양 상담을 받는 사람\n운영 시간과 주차 가능 여부는 방문 전 현장에 확인','생성한 글에서 가격, 혜택, 일정은 원문과 대조하세요. 실제 경험하지 않은 내용을 후기로 게시하지 마세요.','시트에서 검토할 주제를 골라 초안을 만들고 출처 확인과 승인 단계를 거친 글만 게시 대기 목록으로 옮기세요.','콘텐츠'],
['social','인스타그램 게시 일정표','주제 목록에 시작일과 간격을 적용해 게시 계획표를 만듭니다.','한 줄에 한 주제씩 입력하세요. 게시일은 달력 기준으로 계산합니다.','이번 주 현장 소식\n방문 전 자주 묻는 질문\n상담 예약 안내','완성된 표는 기획용입니다. 자동 게시되지는 않아요. 휴일과 이미 예약한 게시물은 별도로 대조하세요.','게시일과 승인 상태를 함께 확인하고 승인된 글만 예약하세요. 게시 완료 후 결과 주소를 기록하면 같은 글의 재게시를 막을 수 있어요.','콘텐츠']]
function transform(k,raw,opts={}){
 const lines=raw.split(/\r?\n/).filter(x=>x.trim())
 function need(ok,msg){if(!ok)throw Error(msg)}
 need(raw.length<=160000,'16만 자 이내로 입력하세요.');need(lines.length&&lines.length<=3000,'1~3,000줄 사이로 입력하세요.')
 const table=rows=>rows.map(r=>r.map(x=>/^[=+@\-]/.test(String(x).trim())?"'"+x:x).join('\t')).join('\n')
 const split=(line,n,i)=>{let a=line.split(line.includes('\t')?'\t':',').map(x=>x.trim());need(a.length===n&&a[0],(i+1)+'번째 행의 열 개수와 첫 칸을 확인하세요.');return a}
 const num=x=>{need(/^\d+$/.test(x)&&+x<=1e12,'숫자는 1조 이하의 정수로 입력하세요.');return +x}
 if(k==='clean')return table([...new Set(lines.map(s=>s.split('\t').map(x=>x.trim()).join('\t')))].map(s=>s.split('\t')))
 if(k==='sheet'){
 let count=0
 return table(lines.map((s,i)=>{let a=[],v='',quoted=false,end=false
 for(let j=0;j<s.length;j++){let c=s[j]
 if(quoted){if(c!=='"')v+=c;else if(s[j+1]==='"'){v+=c;j++}else{quoted=false;end=true}}
 else if(c===','){a.push(v.trim());v='';end=false}
 else if(c==='"'&&!v.trim()&&!end){v='';quoted=true}
 else {need(c!=='"'&&(!end||!c.trim())&&c!=='\t','쉼표와 따옴표 위치를 확인하세요.');v+=c}}
 a.push(v.trim());if(!i)count=a.length;need(!quoted&&a.length===count&&count>1,(i+1)+'번째 행의 쉼표 수와 따옴표를 확인하세요.');return a}))
 }
 if(k==='daily'){
 const f=x=>x.toLocaleString('ko-KR'),row=(b,c,l)=>'비용 '+f(b)+'원 · 클릭 '+f(c)+'회 · 문의 '+f(l)+'건 · 문의당 '+(l?f(Math.round(b/l))+'원':'산출 불가')
 let B=0,C=0,L=0
 let report=lines.map((s,i)=>{let [name,...a]=split(s,4,i),[b,c,l]=a.map(num);B+=b;C+=c;L+=l;return '매체 '+name+'  |  '+row(b,c,l)})
 return ['전체  |  '+row(B,C,L),'',...report].join('\n')
 }
 if(k==='leads'){let m=new Map;lines.forEach((s,i)=>{let [id,t]=split(s,2,i);if(!m.has(id))m.set(id,[]);m.get(id).push(t)})
 return ['접수 번호 '+m.size+'개',...[...m].filter(([,a])=>a.length>1||a.includes('')).map(([id,a])=>'접수 '+id+' · '+[a.length>1?'중복 '+a.length+'건':'',a.includes('')?'담당자 누락':''].filter(Boolean).join(' / '))].join('\n')}
 if(k==='alert'){let min=num(opts.threshold);let a=lines.map((s,i)=>{let [id,t]=split(s,2,i);return [id,num(t)]}).filter(r=>r[1]>=min).sort((a,b)=>b[1]-a[1]);return ['[미응답 확인] '+min+'분 이상 대기 '+a.length+'건',...a.map(([id,t])=>'접수 '+id+' · '+t+'분 대기')].join('\n')}
 if(k==='brief'){need(lines.length>=2,'주제와 독자를 각각 한 줄에 적어주세요.');return ['독자 — '+lines[1],'주제 — '+lines[0],'제목 후보 3개와 핵심 질문별 소제목, 본문, 마지막 확인 목록 순으로 구성해 주세요.','제공된 자료만 근거로 사용하고 확인되지 않은 수치나 경험은 쓰지 마세요. 근거가 없으면 확인할 질문으로 남겨 주세요.',...lines.slice(2)].join('\n')}
 let d=new Date(opts.start+'T00:00:00Z'),step=num(opts.interval)
 need(Number.isFinite(+d)&&step>=1&&step<=365,'시작일과 1~365일 간격을 확인하세요.')
 return table([['게시일','주제','상태'],...lines.map(s=>{need(d.getUTCFullYear()<=9999,'일정 범위를 줄여주세요.');let day=d.toISOString().slice(0,10);d.setUTCDate(d.getUTCDate()+step);return [day,s,'검토 전']})])
}
const deskStyle=`<style>
.extra .desk{display:grid;grid-template-columns:1fr 1fr;gap:18px;margin:20px 0}
.extra .desk>*{min-width:0}.desk textarea,.desk pre{box-sizing:border-box;width:100%;min-height:185px;max-height:420px;overflow:auto;font:15px/1.75 ui-monospace,monospace;tab-size:12;white-space:pre-wrap;overflow-wrap:anywhere;padding:14px;border:1px solid #dbdad6;border-radius:7px;background:#fff;margin:8px 0;resize:vertical;color:#20201e}
.extra .desk pre{background:#f6f6f3;border-color:transparent}.extra .desk button{padding:9px 14px;cursor:pointer}.extra .desk input{max-width:100%;box-sizing:border-box}
.extra .desk label,.extra .desk b{font-weight:700;color:#232220}.extra .desk a,.extra .work b{color:#ad400a}
.extra .work{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:15px;margin:22px 0 36px}
.extra .work a{display:flex;flex-direction:column;padding:21px;gap:10px;color:#222;border:1px solid #e3e1db;border-radius:10px}
.extra .work a:hover,.extra .work a:focus{border-color:#e56015;text-decoration:none;background:#fffbf7}
.work b{font-size:13px}.work span{font-weight:400;color:#62615c}.work strong{font-size:20px;letter-spacing:-.04em}.work i{margin-left:auto;color:#aa400a;font-style:normal}
.extra .flow{border-top:1px solid #ddd;padding:22px 0;line-height:1.8}.extra .flow p{max-width:750px}.extra .flow a{color:#af4108}
.extra .work a:last-child{grid-column:1/-1}.extra .desk small{color:#635f59}
@media(max-width:800px){.extra .work{grid-template-columns:1fr 1fr}.extra .desk{grid-template-columns:1fr}}@media(max-width:530px){.extra .work{grid-template-columns:1fr}.extra .desk article{padding:16px}.desk textarea{font-size:16px}}
</style>`
const deskLink=(a,i)=>`<a href="/auto-${a[0]}"><b>0${i+1}　 /　 ${a[7]}</b><strong>${a[1]}</strong><span>${a[2]}</span><i>열기 ↗</i></a>`
page('automation','업무 자동화 전문관','엑셀 정리부터 광고 보고서까지. 예시로 먼저 확인하고 내 자료로 바꿔 보세요.',deskStyle+
'<h2>오늘 줄이고 싶은 일은?</h2><div class="work">'+desk.map(deskLink).join('')+'</div>'+
'<aside><h2>분양 광고 담당자의 아침 점검 순서</h2><p>전날 매체별 실적을 보고서로 묶고, 상담 번호가 중복되거나 담당자가 없는 건을 확인하세요. 그다음 아직 답하지 못한 문의를 대기 시간순으로 정리하세요.</p><div class="row"><a href="/auto-daily">① 실적 정리</a><a href="/auto-leads">② 접수 검토</a><a href="/auto-alert">③ 미응답 확인</a></div></aside>'+
'<div class="flow"><h2>자동으로 어디까지 처리하나요?</h2><p>여기에 붙여넣은 자료를 브라우저에서 일괄 처리합니다. 원본 파일은 바뀌지 않습니다. 외부 계정에서 자료를 가져오거나 메시지를 보내거나 예약 게시하지 않습니다.</p><p>각 도구 아래에 반복 작업을 연결할 때 필요한 조건과 중복 방지 방법을 적었습니다. 처음에는 예시 자료로 결과를 확인하세요.</p><a href="/lead-guide">문의 한 건의 적정 광고비 알아보기 →</a></div>','')
function runDesk(k,example){
 const input=el('source'),result=el('result'),status=el('notice')
 function run(){
 try{result.textContent=transform(k,input.value,{threshold:el('threshold')?.value,start:el('start')?.value,interval:el('interval')?.value});status.textContent='결과를 만들었습니다.'}
 catch(e){result.textContent='';status.textContent=e.message}
 el('copyDesk').disabled=!result.textContent
 }
 function reset(){input.value=example;if(el('start')){el('start').value=new Date(Date.now()+32400000).toISOString().slice(0,10);el('interval').value=2}if(el('threshold'))el('threshold').value=30;run()}
 el('demo').onclick=reset;el('go').onclick=()=>{run();window.tpMeasure?.('auto'+k,result.textContent?'run':'error')}
 function clear(){result.textContent='';status.textContent='';el('copyDesk').disabled=true}
 el('wipe').onclick=()=>{input.value='';clear();input.focus()}
 document.querySelectorAll('.desk input,.desk textarea').forEach(x=>x.oninput=clear)
 el('copyDesk').onclick=async()=>{try{await navigator.clipboard.writeText(result.textContent);status.textContent='복사했습니다.'}catch{let r=document.createRange();r.selectNodeContents(result);let s=window.getSelection();s.removeAllRanges();s.addRange(r);status.textContent='선택된 결과를 직접 복사하세요.'}}
 reset()
}
for(const [i,[k,t,desc,how,example,caution,tip]] of desk.entries()){
 const next=desk[(i+1)%desk.length]
 const options=k==='alert'?'<label>기준 시간(분) <input id="threshold" type="number" min="0"></label>':k==='social'?'<div class="row"><label>시작일 <input id="start" type="date"></label><label>간격(일) <input id="interval" type="number" min="1" max="365"></label></div>':''
 page('auto-'+k,t,desc,deskStyle+`<div class="row"><a href="/automation">← 업무 자동화 전문관</a><span>0${i+1} / 07</span></div>
 <div class="desk"><article><label for="source">입력 자료</label><small>최대 3,000줄 · 16만 자</small><p>${how}</p>${options}<textarea id="source" autocomplete="off" spellcheck="false"></textarea><div class="row"><button class="primary" id="go">실행하기</button><button id="demo">예시 복원</button><button id="wipe">비우기</button></div></article>
 <article><b>처리 결과</b><pre id="result" tabindex="0"></pre><div class="row"><button id="copyDesk">결과 복사</button><small role="status" id="notice"></small></div></article></div>
 <aside><h2>확인할 점</h2><p>${caution}</p><p>이 도구는 붙여넣은 내용을 서버로 보내거나 저장하지 않습니다. 개인정보와 기밀 자료는 제외하세요.</p></aside>
 <div class="flow"><h2>매번 반복한다면</h2><p>${tip}</p><p>외부 계정과 연결하거나 자동으로 전송하는 기능은 없습니다.</p><a href="/auto-${next[0]}">다음 도구　 ${next[1]} →</a></div>`,transform.toString()+';('+runDesk.toString()+')('+JSON.stringify(k)+','+JSON.stringify(example)+')')
}

const growth=require('./growth-tools.cjs')
growth.generate({page,read,write,origin})
require('./journal.cjs')({fs,read,write,origin,html,page,measure})

for(const key of ['index','ai','deals','lead-guide','shopping','income']){
 const file=key+'.html',s=read(file)
 const anchor=key==='index'?'<div class="featurebar">':key==='income'?"const routes=[":'</main>'
 if(!s.includes(anchor))throw Error('Missing entry '+key)
 const link='<a href="/automation">업무 자동화</a>'
 write(file,s.replace(anchor,key==='index'?anchor+link:key==='income'?anchor+"['업무 자동화','자료 일괄 처리 7종','/automation'],":'<aside>'+link+' · 보고서와 상담 자료를 한 번에 정리하세요.</aside>'+anchor))
}

// Build the public feed from the same tool descriptions as the directory.
const learn=[
['엑셀 중복 제거와 공백 정리','엑셀 표를 복사해 중복 행을 제거하고 각 셀의 앞뒤 공백을 정리하세요. 원래 순서대로 첫 행만 남깁니다.','같은 지역인데 왜 두 행이 남나요?','시흥과 방문이 적힌 행 두 개는 하나로 합쳐집니다. 시흥과 전화가 적힌 행은 두 번째 열이 달라 그대로 남아요. 연락처 한 열만 비교하려면 그 열만 복사해 별도로 점검하세요.','sheet','unique'],
['CSV를 구글 시트용 표로 변환','쉼표로 구분한 CSV를 탭으로 나뉜 표로 변환하세요. 따옴표 안의 쉼표는 한 칸에 유지하고 열 수 오류도 확인합니다.','주소 안에 쉼표가 있어도 되나요?','검색,"시흥, 부천"을 넣으면 검색과 시흥, 부천 두 칸으로 나뉩니다. 결과를 복사한 뒤 시트에서 왼쪽 위 셀을 한 번 클릭해 붙여넣으세요. 셀 안에 줄바꿈이 있는 CSV는 먼저 한 줄로 정리하세요.','clean','clean'],
['광고 보고서 자동 생성 · 매체별 문의당 비용 계산','네이버·메타·구글 광고비와 클릭 수, 문의 수를 붙여넣어 매체별 실적과 전체 문의당 비용(CPL)을 계산하세요.','전체 문의당 비용은 어떻게 계산하나요?','광고비 12만 원에 문의 12건, 8만 원에 8건, 5만 원에 0건이면 총 25만 원을 20건으로 나눠 12,500원입니다. 문의가 없었던 매체의 비용도 합산해야 실제 지출이 반영됩니다.','leads','lead-guide'],
['상담 신청 중복 확인과 담당자 누락 검사','접수 번호와 담당자 두 열로 중복 배정과 빈칸을 확인하세요. 고객 연락처를 입력할 필요가 없습니다.','중복과 누락이 동시에 있으면 어떻게 보이나요?','A101,1팀과 A101, 두 줄이 있으면 중복 2건과 담당자 누락이 함께 표시됩니다. 원본에서 같은 신청의 재전송인지 확인한 뒤 담당자 한 명을 정하세요.','alert','auto-daily'],
['미응답 문의 알림 문구 만들기','접수 후 대기 시간으로 상담 목록을 걸러 오래 기다린 순서대로 팀에 복사할 메시지를 만드세요.','30분을 기준으로 하면 어떤 건이 남나요?','12분, 30분, 47분을 기다린 세 건 중 47분과 30분 두 건이 이 순서로 남습니다. 점심시간을 빼고 관리한다면 실제 근무 시간에 해당하는 분만 입력하세요.','leads','auto-daily'],
['AI 블로그 글쓰기 프롬프트 만들기','글 주제와 독자, 참고 자료를 입력하면 제목과 본문 구성을 요청할 수 있는 블로그 기획서가 완성됩니다.','어떤 자료를 넣어야 초안을 검토하기 쉬울까요?','견본주택 방문 안내라면 첫 줄에 방문 준비물, 둘째 줄에 첫 방문 고객을 적으세요. 운영 일정과 주차 안내는 확인한 자료에 나온 문구만 추가하고, 출처와 기준일을 함께 남기세요.','social','count'],
['인스타그램 콘텐츠 캘린더 만들기','게시 주제마다 날짜를 배정한 일정표를 만드세요. 게시일, 주제, 검토 상태 세 열을 엑셀에 붙여넣을 수 있습니다.','주 2회 간격을 고정하려면 어떻게 하나요?','월요일과 목요일에 올린다면 두 묶음으로 나누세요. 월요일 주제는 월요일부터 7일 간격, 목요일 주제는 목요일부터 7일 간격으로 만든 뒤 시트에서 날짜순으로 정렬하세요.','brief','calendar']]
const homeTitle='업무 자동화 전문관 · 엑셀 정리와 광고 보고서 등 무료 도구 7개'
const listing=[['automation',homeTitle,'엑셀 중복 제거, CSV 변환, 매체별 광고 보고서, 상담 점검과 콘텐츠 기획까지 7가지 업무를 브라우저에서 처리하세요.'],...desk.map(([k],i)=>['auto-'+k,...learn[i].slice(0,2)])]
const xmlSafe=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const feed=origin+'/rss.xml'
const rssTag='<link rel="alternate" type="application/rss+xml" title="올킷박스 업무 자동화" href="'+feed+'">'
write('rss.xml','<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0"><channel><title>올킷박스 업무 자동화</title><link>'+origin+'/</link><description>'+listing[0][2]+'</description><language>ko-KR</language>'+listing.map(([p,t,d],i)=>'<item><title>'+xmlSafe(t)+'</title><link>'+origin+'/'+p+'</link><guid isPermaLink="true">'+origin+'/'+p+'</guid><description>'+xmlSafe(i?[d,desk[i-1][3],learn[i-1][2],learn[i-1][3],desk[i-1][5],desk[i-1][6]].join(' '):[d,...desk.map(a=>a[1]+' — '+a[2])].join(' '))+'</description><pubDate>Tue, 29 Dec 2026 05:30:00 GMT</pubDate></item>').join('\n')+'</channel></rss>')
write('automation-sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+listing.map(([p])=>'<url><loc>'+origin+'/'+p+'</loc></url>').join('\n')+'</urlset>')
write('robots.txt',read('robots.txt').trim()+'\nSitemap: '+origin+'/automation-sitemap.xml\n')
write('_headers',read('_headers')+'\n/automation-sitemap.xml\n  Content-Type: application/xml; charset=utf-8\n/rss.xml\n  Content-Type: application/rss+xml; charset=utf-8\n')
for(const [i,[p,t,d]] of listing.entries()){
 const file=p+'.html',url=origin+'/'+p
 let s=read(file).replace(/<title>.*?<\/title>/,'<title>'+t+' | 올킷박스</title>').replace(/(name="description" content=")[^"]*/,'$1'+d).replace(/(property="og:title" content=")[^"]*/,'$1'+t+' | 올킷박스').replace(/(property="og:description" content=")[^"]*/,'$1'+d)
 const crumb=['올킷박스','업무 자동화',...(i?[desk[i-1][1]]:[])].map((name,n)=>({'@type':'ListItem',position:n+1,name,item:[origin+'/',origin+'/automation',url][n]}))
 const graph=[{'@type':'BreadcrumbList',itemListElement:crumb},i?{'@type':'WebApplication',name:t,url,description:d,applicationCategory:'BusinessApplication',operatingSystem:'Web',offers:{'@type':'Offer',price:'0',priceCurrency:'KRW'}}:{'@type':'ItemList',itemListElement:listing.slice(1).map(([k,name],n)=>({'@type':'ListItem',position:n+1,url:origin+'/'+k,name}))}]
 s=s.replace('</head>',rssTag+'<script type="application/ld+json">'+JSON.stringify({'@context':'https://schema.org','@graph':graph})+'</script></head>')
 if(i){
 const [,,question,answer,next,ref]=learn[i-1],target=desk.find(a=>a[0]===next)
 const second=read(ref+'.html').match(/<title>([^|<·]+)/)[1].trim()
 s=s.replace('<div class="flow"><h2>매번','<div class="flow"><h2>'+question+'</h2><p>'+answer+'</p></div><div class="flow"><h2>매번').replace(/<a href="\/auto-[a-z]+">다음 도구.*?<\/a>/,'<div class="row"><a href="/auto-'+next+'">'+target[1]+' →</a><a href="/'+ref+'">'+second+' →</a></div>')
 }else s=s.replace('</main>','<div class="flow"><a href="/rss.xml">업무 자동화 RSS</a></div></main>')
 write(file,s)
}
for(const [key,to] of Object.entries({roas:3,ads:3,unique:1,clean:1,count:6,calendar:7,words:6,quote:4})){
 const f=key+'.html'
 write(f,read(f).replace('</main>','<div class="learn"><a href="/'+listing[to][0]+'">'+listing[to][1]+' →</a></div></main>'))
}
let mainPage=read('index.html')
const jsfile=mainPage.match(/src="(directory-[a-f0-9]+\.js)"/)[1]
const moreTools=[...desk.map(([k],i)=>({id:'auto-'+k,c:4,name:learn[i][0],desc:learn[i][1],k:'biz'})),...growth.entries('ko')]
const searchJS=read(jsfile).replace('shown=data.concat([','shown=data.concat(['+JSON.stringify(moreTools).slice(1,-1)+',').replace('href(t.id)',"((t.id.startsWith('auto-')||['utm','signature'].includes(t.id))?'/'+t.id:href(t.id))").replace('t.name+t.desc+t.id','t.name+t.desc+t.id+(t.id.startsWith("auto-")?"업무자동화":"")')
new Function(searchJS)
if(!searchJS.includes('auto-daily'))throw Error('Missing automation tools')
const newfile='directory-'+require('node:crypto').createHash('sha256').update(searchJS).digest('hex').slice(0,12)+'.js'
write(newfile,searchJS)
write('index.html',mainPage.replace(jsfile,newfile).replaceAll('68개','77개').replace('</head>',rssTag+'</head>'))
write('income.html',read('income.html').replace('한국어 · 68개','한국어 · 77개').replace('length>=164','length>=176').replace('const probes=[',`const probes=[['업무 자동화','/automation',s=>s.includes('/auto-daily')],['자동화 사이트맵','/automation-sitemap.xml',s=>s.split('<loc>').length===9],['RSS','/rss.xml',s=>s.split('<item>').length===9],`))


// Link tools by the next task, including when JavaScript is unavailable.
const journeys=[
['사진 제출','compress resize convert passport webp pixel clean mark aspect pdf'],
['PDF 편집','pdf merge split'],
['광고 운영','utm auto-daily ads roas lead-guide ad-report auto-leads auto-alert breakpoint margin signature'],
['매출과 서류','quote trade vat price margin breakpoint percent'],
['쇼핑 비교','unitprice discount shopping coupon-guide bundle-guide percent deals'],
['지원서 점검','count bytes words space resume grade typing keyboard application-text'],
['텍스트와 표','auto-clean auto-sheet unique diff space keyboard json'],
['콘텐츠 기획','auto-brief auto-social ai count calendar playtime'],
['월급과 근무일','shift wage week raise day calendar isoweek'],
['날짜 계산','day anniv age ordinal epoch world calendar'],
['이자와 할부','loan interest compound car percent'],
['자동차 비용','gas mileage car splitbill'],
['생활 단위','area unit shoe aspect'],
['안내물 제작','qr wifi barcode card signature mark price'],
['모임 준비','teams ladder wheel draw lot lunch splitbill reflex']]
const aliases={utm:'UTM 링크 생성기 캠페인 URL 구글 애널리틱스 GA4 추적 광고 링크',signature:'메일서명 이메일 서명 HTML Gmail Outlook 명함 이메일서명',compress:'이미지압축 jpg압축 용량줄이기 사진압축 kb',resize:'리사이즈 해상도 픽셀변경',pdf:'이미지pdf jpgpdf 사진을pdf로',merge:'pdf병합 pdf합치기 피디에프합치기',split:'pdf분할 pdf나누기',count:'자소서 글자수 문자수',bytes:'자소서 바이트계산기',ads:'cpc 클릭당비용',roas:'로아스 광고수익률','auto-daily':'광고성과 cpl 광고비보고서 CPA','auto-clean':'중복값삭제 엑셀중복값제거','auto-sheet':'스프레드시트 csv변환',margin:'마진계산기 판매가',vat:'부가가치세 공급가액',area:'제곱미터 평환산',qr:'큐알코드 큐알',shift:'알바시간',unitprice:'가성비 가격비교',day:'디데이 d-day',wheel:'돌림판',anniv:'커플 기념일 디데이',discount:'할인계산기'}
const querySource='const tpAliases='+JSON.stringify(aliases)+';\n'+searchJS.replace('t.name+t.desc+t.id','t.name+t.desc+(tpAliases[t.id]||"")+t.id').replace('새 도구 34','새 도구 47')
const qfile='directory-'+require('node:crypto').createHash('sha256').update(querySource).digest('hex').slice(0,12)+'.js'
write(qfile,querySource)
const nameOf=p=>read(p+'.html').match(/<h1[^>]*>([^<]+)<\/h1>/)?.[1]||read(p+'.html').match(/<title>([^|·<]+)/)[1].trim()
const related=new Map()
for(let [category,ids] of journeys){
 const a=ids.split(' ')
 a.forEach((p,i)=>{
 if(!related.has(p))related.set(p,new Set())
 for(let step of [1,-1,2]){let q=a[(i+step+a.length)%a.length];if(q!==p)related.get(p).add(q)}
 })
}
const followStyle='<style>.tpnext{margin:24px 0 16px;padding:20px 0;border-top:1px solid var(--line,#ddd);text-align:left}.tpnext h2{font-size:18px;margin:0 0 12px;letter-spacing:-.04em}.tpnext div{display:flex;gap:8px;flex-wrap:wrap}.tpnext a{font:inherit;font-weight:600;font-size:14px;display:block;padding:9px 13px;border:1px solid var(--line,#deded9);border-radius:8px;color:inherit;line-height:1.45}.tpnext a:hover,.tpnext a:focus{border-color:#f16528;color:#b64202}.tpnext a:last-child{font-weight:700}</style>'
const quickLinks=a=>a.map(q=>'<a href="/'+q+'">'+nameOf(q)+' →</a>').join('')
for(let [p,set] of related){
 let s=read(p+'.html')
 let a=[...set].filter(q=>!s.includes('href="/'+q+'"')&&!s.includes('href="'+q+'"')).slice(0,3)
 if(a.length)s=s.replace('</head>',followStyle+'</head>').replace('</main>','<div class="tpnext"><h2>이어서 할 일</h2><div>'+quickLinks(a)+'</div></div></main>')
 write(p+'.html',s)
}
const ids77=[...querySource.match(/const data=`([^`]+)`/)[1].split('\n').map(x=>x.split('|')[0]),'json','epoch','ordinal','isoweek','discount','aspect','unitprice','playtime',...desk.map(([k])=>'auto-'+k),...growth.entries('ko').map(t=>t.id)]
if(new Set(ids77).size!==77||ids77.some(id=>!related.has(id)))throw Error('Directory coverage '+ids77.filter(id=>!related.has(id)))
const supplemental=ids77.slice(60)
for(const p of supplemental){
 const f=p+'.html'
 const seen=function(p){try{const a=JSON.parse(localStorage.getItem('tprecent')||'[]');if(Array.isArray(a))localStorage.setItem('tprecent',JSON.stringify([p,...a.filter(x=>x!==p)].slice(0,12)))}catch{}}
 write(f,read(f).replace('</body>','<script>('+seen.toString()+')('+JSON.stringify(p)+')</script></body>'))
}
const featured='<div class="tpnext"><h2>업무별 사용 가이드</h2><div>'+quickLinks(['photo-upload','application-text','ad-report','lead-guide','coupon-guide','bundle-guide'])+'</div></div>'
write('index.html',read('index.html').replace(newfile,qfile).replace('</head>',followStyle+'</head>').replace(/<div id="grid">.*?<\/div>/s,()=>'<div id="grid">'+ids77.map(q=>'<a href="/'+q+'">'+nameOf(q)+'</a>').join('')+'</div>').replace('</main>',featured+'</main>'))
for(const id of ids77)if(!read('index.html').includes('href="/'+id+'"'))throw Error('Missing tool '+id)

// Add English tools to the searchable directory as well as its static crawlable links.
let englishHome=read('en.html')
const enFile=englishHome.match(/src="(directory-[a-f0-9]+\.js)"/)[1]
const enSource=read(enFile).replace('shown=data.concat([','shown=data.concat(['+JSON.stringify(growth.entries('en')).slice(1,-1)+',').replace('href(t.id)',"(['utm','signature'].includes(t.id)?'/en-'+t.id:href(t.id))").replace('New tools 34','New tools 36')
new Function(enSource)
if(!enSource.includes('Free UTM Builder'))throw Error('Missing English growth tools')
const enNew='directory-'+require('node:crypto').createHash('sha256').update(enSource).digest('hex').slice(0,12)+'.js'
write(enNew,enSource)
write('en.html',englishHome.replace(enFile,enNew).replaceAll('68 free','70 free').replace('<div id="grid">','<div id="grid"><a href="/en-utm">UTM builder</a><a href="/en-signature">Email signature generator</a>'))
write('automation.html',read('automation.html').replace('</main>','<aside><h2>광고 및 업무 링크</h2><div class="row"><a href="/utm">UTM 캠페인 링크 생성기</a><a href="/signature">이메일 서명 만들기</a></div></aside></main>'))

const moneyHelp=`<section id="settlement"><h2>정산과 입금</h2><p class="sub">위에서 선택한 월 기준입니다. 예상과 확정은 수익 발생월에, 실입금은 통장에 찍힌 월에 입력하세요. 세 금액은 서로 합산하지 않습니다.</p><div id="settleRows"></div>
<details><summary>수익원별 확인 순서</summary>
<p><a href="https://adsense.google.com/" target="_blank" rel="noopener noreferrer"><b>AdSense ↗</b></a>　사이트에서 준비됨을 확인하고 광고 설정과 코드 설치, 실제 노출을 점검하세요. 홈의 예상 수입과 지급 → 지급 정보의 확정 잔액을 구분하세요.</p>
<p><a href="https://partners.coupang.com/" target="_blank" rel="noopener noreferrer"><b>쿠팡 파트너스 ↗</b></a>　월간 보고서의 수익을 확인하고 취소·반품이 반영된 정산 내역과 비교하세요. 최종 승인과 대금 지급 정보 등록 여부를 확인하세요.</p>
<p><a href="https://app.impact.com/" target="_blank" rel="noopener noreferrer"><b>Impact · HubSpot ↗</b></a>　제휴 승인 뒤 추적 링크로 발생한 실적만 확인하세요. 확정 수수료와 인출 가능한 잔액, 지급 설정을 차례로 확인하세요.</p>
<p>클릭 수와 상품 판매액은 수수료가 아닙니다. 실입금에는 통장에 들어온 실제 금액과 통화를 사용하세요. 계좌번호나 인증 정보는 여기에 기록하지 마세요.</p></details></section>`
let ledger=read('income.html')
ledger=ledger.replace('<a href="#sites">','<a href="#settlement">정산과 입금</a><a href="#sites">').replace('<section id="ledger">',moneyHelp+'<section id="ledger">')
.replace('원화 수익','원화 예상 수익').replace('달러 수익','달러 예상 수익').replace('수익원별 월 누계','수익원별 예상 누계')
.replace('같은 월·수익원·통화로','공식 보고서에서 수동 입력 또는 CSV 가져오기로 관리합니다. 같은 월·단계·수익원·통화로')
.replace('<form id="editor">','<form id="editor"><label>정산 단계<select id="phase"><option value="">예상·통계</option><option value="확정-">확정 수익</option><option value="입금-">실입금</option></select></label>')
.replace('계좌나 회원 정보는 입력하지 마세요.','확정과 실입금은 수익원 앞에 확정- 또는 입금- 을 붙이세요. 예시로 2026-12,입금-쿠팡,KRW,15000 형식을 사용합니다. 계좌나 회원 정보는 입력하지 마세요.')
.replace('function valid([m,s,c,v]){',`function valid([m,s,c,v]){
 if(typeof s!=='string')return false
 if(/^(확정|입금)-/.test(s)){s=s.slice(3);if(!sources.includes(s))return false}
 `)
.replace("$('month').value,$('brand').value,sources.includes", "$('month').value,(sources.includes($('brand').value)?$('phase').value:'')+$('brand').value,sources.includes")
.replace("if(m===month&&c!=='COUNT')","if(m===month&&c!=='COUNT'&&sources.includes(s))")
.replace("['brand','month','cur']","['brand','month','cur','phase']")
.replace(" $('history').replaceChildren()",` $('phase').disabled=$('cur').disabled
 if($('phase').disabled)$('phase').value=''
 const box=$('settleRows');box.replaceChildren()
 for(const stage of ['확정-','입금-']){
 for(const currency of ['KRW','USD']){
 let vals=sources.map(n=>[n,book[[m,stage+n,currency].join(',')]]).filter(x=>x[1]!=null)
 let div=document.createElement('div');div.className='line'
 let label=document.createElement('b');label.textContent=(stage==='확정-'?'확정 수익':'실입금')+' · '+currency
 let value=document.createElement('div');value.className='right'
 value.textContent=vals.length?fmt(Math.round(vals.reduce((n,x)=>n+x[1],0)*100)/100):'미집계'
 let note=document.createElement('small');note.style.display='block';note.textContent=vals.map(([name,x])=>name+' '+fmt(x)).join(' · ')
 value.append(note);div.append(label,value);box.append(div)
 }}
 $('history').replaceChildren()`)
.replace('사이트 심사 중 · 승인 후 GA4 연결 상태 확인','사이트 심사 중 · 승인 후 광고 코드 설치 및 게재 확인')
.replace('사이트맵 수집 오류 · 수동 색인 요청 한도 초과','올킷박스 소유권 확인 · 사이트맵 2건 성공 (176개, 8개)')
.replace('신규 페이지 수집 요청 접수 · 반영 확인','소유 확인 완료 · 사이트맵 2개와 RSS 등록 · 홈 수집 요청 접수')
.replace('주소는 공개되어 있으며','장부는 별도 로그인이 없고 같은 사이트의 스크립트에서 접근 가능합니다. 주소는 공개되어 있으며')
if(!ledger.includes("stage+n,currency")||!ledger.includes("value:'')+$('brand')"))throw Error('Payout controls missing')
write('income.html',ledger)
require('./admin-live.cjs').install({read,write,origin})

const urls = Array.from(read('sitemap.xml').matchAll(/<loc>(.*?)<\/loc>/g),m=>m[1])
if(urls.length!==176 || new Set(urls).size!==html.length) throw Error('Unexpected sitemap')
for(const url of urls){
 const u=new URL(url), page=(u.pathname.slice(1)||'index')+'.html'
 const doc=read(page)
 if(u.origin!==origin || !doc.includes('rel="canonical" href="'+url+'"') || doc.includes('github.io/toolpick/') || doc.includes('toolpick-lab.netlify.app')) throw Error('Canonical mismatch '+url)
 for(const [,v] of doc.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,m=>m.split(">")[0]+"></script>").matchAll(/(?:href|src)="([^"]+)"/g)){
  const target=new URL(v,url)
  if(target.origin!==origin)continue
  const f=target.pathname.slice(1)||'index'
  if(!fs.existsSync(dir+f)&&!fs.existsSync(dir+f+'.html'))throw Error(page+' broken link '+v)
 }
}
console.log('Verified '+urls.length+' Cloudflare Pages URLs on '+origin)

write('sitemap.txt',urls.join('\n')+'\n')

for(const file of fs.readdirSync(dir).filter(f=>f.endsWith('.html')&&!f.startsWith('google'))){
 const doc=read(file)
 if(/툴픽|Toolpick|TOOLPICK/.test(doc))throw Error('Old branding: '+file)
  const marked=doc.replace(/(<a [^>]*class="logo"[^>]*>|<header><a href="\/(?:en|ja)?">|<nav><strong>)AllKitBox/g,'$1<img width="24" height="24" style="vertical-align:middle;margin-right:5px" src="/allkitbox.svg" alt="">AllKitBox')
 const final=marked.includes('rel="icon"')?marked:marked.replace('<title>','<link rel="icon" href="/allkitbox.svg" type="image/svg+xml"><title>')
 if(!final.includes('rel="icon"'))throw Error('Missing favicon: '+file)
 const branded=file==='income.html'?final.replace(/<nav><strong>([^<]*<img[^>]+>AllKitBox)<\/strong>/,'<nav><strong><a href="/" aria-label="올킷박스 홈">$1</a></strong>'):final
 if(!branded.includes('src="/allkitbox.svg"')&&!branded.includes('viewBox="0 0 36 36"'))throw Error('Missing brand mark: '+file)
 if(/올킷박스(?:은|을|이|과)\s/.test(branded))throw Error('Brand particle: '+file)
 if(branded!==doc)write(file,branded)
}
if(!fs.existsSync(dir+'allkitbox.svg'))throw Error('Missing icon')
// Configure hostname-specific redirects in Cloudflare Bulk Redirects after HTTPS activation.
