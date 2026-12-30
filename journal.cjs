// AllKitBox visual system and multilingual guides. No remote fonts or trackers.
module.exports=({fs,read,write,origin,html,page,measure})=>{
const skin="body{--ink:#21211f;--sub:#62615e;--bg:#fff;--paper:white;--line:#e6e4df;--blue:#bb4305;background:var(--bg);color:var(--ink);font-family:\"Pretendard Variable\",Pretendard,\"Apple SD Gothic Neo\",\"Malgun Gothic\",system-ui,sans-serif;letter-spacing:-.028em}body.dark{--ink:#f7f5f0;--sub:#bdb9b2;--bg:#171716;--paper:#232322;--blue:#ff955f;--line:#43423e}@media(max-width:420px){header .bar .logo{font-size:19px;white-space:nowrap}header .bar{gap:10px}}body .wrap{width:min(1160px,92%)}.logo svg{fill:#ff5c16}.logo svg rect:last-child{fill:#252526}.dark .logo svg rect:last-child{fill:white}header .bar{height:72px}.bar nav a{font-weight:700}.bar nav .on{color:var(--ink)}.bar nav .on:after{background:#ff5f17}#theme,.lang{border-radius:30px}.hero,.studio .intro,.extra main>section:first-child{border-radius:14px;background:#fff1e6;color:#232220;box-shadow:none;padding:38px 40px;margin:26px 0;overflow:hidden;position:relative;border:0}.hero{min-height:292px}.hero>div{width:64%}.hero h1,.studio .intro h1,.extra section h1{letter-spacing:-.055em;font-weight:800;line-height:1.22}.hero em,em{color:#c34000}.hero p,.extra main section p,.studio .intro p{color:#594c42}.hero .search{box-shadow:none;border:1px solid #cfbfb0;border-radius:8px;height:54px;max-width:590px;color:#24231f}.search:focus-within{outline:2px solid #f56114}.hero .printArt{position:absolute;width:36%;max-height:100%;right:3%;top:50%;transform:translateY(-50%)}.hero .edition,.extra main section small,.studio .intro small{display:block;color:#a83b00;font-size:12px;letter-spacing:.09em;font-weight:800;margin-bottom:12px}.card,.panel,.studio .picks a,.extra article,.extra aside,#consentBox{border-radius:10px;box-shadow:none;border-color:var(--line)}.card:hover,.extra article:hover,.studio .picks a:hover{box-shadow:none;border-color:#f46622;transform:none}.card a{padding:21px}.card .badge,.badge{background:#fff1e7;color:#c44405;border-radius:9px;width:42px;height:42px}.card:nth-child(3n+2) .badge{background:#f1f1ed;color:#33332e}.card:nth-child(3n) .badge{background:#f8f2db;color:#805514}.card b{margin-top:14px}.heading h2 small{color:var(--sub);font-size:15px}#tabs button{border-radius:30px;font-weight:600}#tabs button.on,.primary,.extra button[aria-pressed=true],.extra button.primary,.extra button:hover{background:#242422;color:white;border-color:#242422}.dark #tabs button.on,.dark .primary{background:#ff813e;color:#1c1a17}.primary:hover{background:#b93c00}.featurebar{display:flex;gap:12px;align-items:center;flex-wrap:wrap;border-bottom:1px solid var(--line);padding:12px 0 18px;margin-bottom:18px}.featurebar a{display:inline-flex;align-items:center;gap:6px;color:var(--ink);font-weight:700;font-size:15px;padding-right:14px;border-right:1px solid var(--line);text-decoration:none}.featurebar a:last-child{border:0}.featurebar a:hover,.extra a:hover{color:#b64100}.featurebar b{font-size:11px;color:#ac3c09;background:#fff1e7;letter-spacing:.08em;padding:3px 7px;border-radius:5px}body .shareBox [hidden]{display:none}body .newlinks{background:transparent;padding:0;border:none}.newlinks strong,.newlinks a,#quick a{color:var(--sub)}.extra header,.extra main,.extra footer{width:min(1080px,92%)}.extra header{border-bottom:1px solid var(--line)}.extra header>a{color:#21211f;font-size:25px;letter-spacing:-1.4px;font-weight:850}.extra header>a{display:inline-flex;align-items:center;white-space:nowrap}.extra header nav a{color:#3a3937}.extra a,.extra article strong,.extra output,.extra article b{color:#af3900}.extra article small,.extra footer,.extra aside p{color:#615f5a}.extra article{gap:6px}.extra article a{border-top:1px solid var(--line);padding-top:14px}.extra article>p{margin-bottom:14px}.extra input,.extra select,.extra button{border-color:#d9d6d1;border-radius:7px}.extra aside[aria-label]{border-left-color:#f1611b!important;background:#fffcf8}.extra h2{letter-spacing:-.04em}.shareBox{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin:20px auto;max-width:1160px;width:92%}.shareBox button,.shareBox a{display:inline-flex;align-items:center;border:1px solid var(--line);border-radius:24px;padding:8px 15px;color:var(--ink);background:var(--paper);font:600 14px system-ui;text-decoration:none;cursor:pointer}.shareBox span{font-size:13px;color:var(--sub)}.extra .shareBox{max-width:1080px}.extra .guide{max-width:800px;line-height:1.85}.guide h2{margin-top:30px}.guide p{margin-bottom:15px}.guide ol{padding-left:23px}.guide li{margin-bottom:10px}.extra output{display:block;line-height:1.45}.extra form label{display:block}.extra footer{border-top:1px solid var(--line)}\n@media(max-width:760px){.hero,.studio .intro,.extra main>section:first-child{padding:24px 20px;margin:16px 0;min-height:auto}.hero>div{width:100%}.hero .printArt{width:96px;right:-14px;top:29px;opacity:.95}.hero h1{font-size:clamp(21px,5.6vw,30px);max-width:84%}.hero p{font-size:14px;max-width:84%;margin-bottom:16px}.hero .search{height:46px}.hero .edition{font-size:10px}.featurebar{gap:10px;padding:6px 0 14px}.featurebar a{font-size:13px;padding-right:9px}.featurebar b{display:none}.card a{padding:14px}.card b{font-size:16px}.card .badge{width:36px;height:36px}.extra header{padding:14px 0;gap:8px}.extra header nav{gap:10px;font-size:13px}.extra header>a{font-size:21px}.extra section h1{font-size:26px}.extra .bar{height:auto;gap:12px}.extra .bar>*{flex-basis:130px}.bar .lang{margin-left:0}.wrap.bar{gap:8px;height:auto;min-height:60px}.extra aside{padding:17px}.shareBox{gap:5px}.shareBox button,.shareBox a{padding:7px 10px;font-size:13px}}@media(max-width:380px){.hero .printArt{display:none}.hero h1,.hero p{max-width:none}}@media print{.shareBox,.featurebar{display:none}}"
const skinFile='journal-'+require('node:crypto').createHash('sha256').update(skin).digest('hex').slice(0,12)+'.css'
write('journal.css',skin)
write(skinFile,skin)
const art="<svg class=\"printArt\" viewBox=\"0 0 400 272\" aria-hidden=\"true\"><g fill=\"none\" stroke=\"#e6c7b1\"><path d=\"M38 60H390M38 116H390M38 172H390M38 228H390M74 25V250M130 25V250M186 25V250M242 25V250M298 25V250M354 25V250\"/></g><g transform=\"rotate(-12 194 135)\" stroke=\"#24231f\" stroke-width=\"3\"><rect x=\"93\" y=\"43\" width=\"166\" height=\"187\" rx=\"9\" fill=\"#252420\"/><rect x=\"86\" y=\"34\" width=\"166\" height=\"187\" rx=\"9\" fill=\"#fffefa\"/><path d=\"M86 74H252M107 104H213M107 121H178M107 138H164\"/><circle cx=\"108\" cy=\"53\" r=\"5\" fill=\"#ff671a\"/><circle cx=\"125\" cy=\"53\" r=\"5\" fill=\"#ffcc50\"/><path d=\"M109 162h45v36h-45z\" fill=\"#ffd254\"/><path d=\"M116 179l9 9 18-20\" fill=\"none\"/></g><g transform=\"rotate(13 264 145)\" stroke=\"#20201e\" stroke-width=\"3\"><rect x=\"207\" y=\"76\" width=\"117\" height=\"155\" rx=\"14\" fill=\"#222\"/><rect x=\"201\" y=\"70\" width=\"117\" height=\"155\" rx=\"14\" fill=\"#ff6116\"/><rect x=\"214\" y=\"84\" width=\"91\" height=\"36\" rx=\"5\" fill=\"#fff6e8\"/><path d=\"M224 146h22m-11-11v22m34-12h23m-68 34 20 20m0-20-20 20m44-15h25m-25 10h25\" stroke-width=\"6\" stroke-linecap=\"round\"/></g><path d=\"M329 26l7 19 21 5-21 7-7 20-7-20-20-7 20-5zM60 153l5 14 14 4-14 4-5 14-5-14-14-4 14-4z\" fill=\"#21211f\"/></svg>"
const modules=[["discount",2,[10000,20,10],["복합 할인율 계산기","쿠폰 두 장을 순서대로 썼을 때 결제 금액을 구해요.","정가|첫 할인율 (%)|추가 할인율 (%)","최종 가격|총 할인율|절약액","1만 원에서 20%를 할인하면 8천 원입니다. 여기서 10%를 한 번 더 할인하면 7,200원이 됩니다. 할인율의 합인 30%보다 2%p 낮아요. 쿠폰 중복 적용과 최대 할인 한도는 판매처에서 확인하세요."],["Stacked discount calculator","Compare two successive percentage discounts.","List price|First discount (%)|Second discount (%)","Final price|Effective discount|Savings","A 20% cut followed by 10% leaves 72% of the list price. The second coupon applies to the reduced price. Check coupon limits and tax at checkout."],["二重割引計算機","割引後の金額にクーポンを適用した結果を計算します。","元の価格|割引率 (%)|追加割引率 (%)","支払額|実質割引率|割引額","1万円の商品が20％引きになると8千円です。さらに10％引きなら7,200円です。クーポンの併用条件と上限を確認してください。"]],["aspect",1,[1920,1080,1080],["화면 비율 계산기","가로세로 비율을 유지해 새 이미지 높이를 계산해요.","원본 너비 (px)|원본 높이 (px)|새 너비 (px)","원본 비율|새 높이|새 크기","1920×1080은 16대 9입니다. 너비를 1080으로 바꾸면 높이는 607.5라서 가장 가까운 정수인 608픽셀로 표시해요. 정사각형이 필요하면 비율을 늘리지 말고 사진을 잘라 보세요."],["Aspect ratio calculator","Find the nearest pixel height at a new width.","Original width (px)|Original height (px)|New width (px)","Aspect ratio|New height|Output size","At 16:9, a width of 1080 gives a height of 607.5. Round to 608 pixels. For a square thumbnail, crop the original instead of stretching it."],["アスペクト比計算機","比率を保ったまま新しい高さを求めます。","元の幅 (px)|元の高さ (px)|新しい幅 (px)","元の比率|高さ|新しいサイズ","1920×1080の画像を幅1080にすると高さは607.5です。最も近い整数の608ピクセルで表示します。正方形にする場合は切り抜きましょう。"]],["unitprice",5,[9800,600,14900,1000],["단위가격 비교 계산기","배송비를 포함한 두 상품의 100단위당 가격을 비교해요.","A 총가격|A 용량|B 총가격|B 용량","A / 100|B / 100|저렴한 쪽","600g에 9,800원과 1kg에 14,900원을 비교할 때는 1kg을 1,000g으로 넣으세요. 100g당 가격은 각각 약 1,633원과 1,490원입니다. 2개 묶음은 두 개의 용량을 더해서 입력하세요."],["Unit price comparison","Compare two packs using the same unit of measure.","A total price|A quantity|B total price|B quantity","A per 100|B per 100|Better value","Use grams for both packs. Enter 1000 for one kilogram. Add shipping to the total price and multiply the pack size by the number of packs."],["単価比較計算機","2商品の100単位あたりの単価を比較します。","A 合計価格|A 内容量|B 合計価格|B 内容量","A 100単位あたり|B 100単位あたり|割安な商品","両方の単位をグラムに揃え、1kgは1000と入力します。セット商品は合計の内容量を使い、送料は価格に含めてください。"]],["playtime",5,[1,30,0,1.5],["영상 배속 시간 계산기","강의 길이와 배속을 입력해 실제 시청 시간을 확인해요.","시간|분|초|재생 배속","시청 시간|원본 시간|아끼는 시간","90분 강의를 1.5배속으로 보면 60분이 걸립니다. 원본 시간에서 50%를 빼지 않고 1.5로 나눠요. 일시정지와 중간 광고는 제외하며 초 단위로 반올림합니다."],["Playback speed calculator","Estimate viewing time for a lecture or podcast.","Hours|Minutes|Seconds|Playback speed","Watch time|Original|Time saved","A 90-minute lecture at 1.5× takes 60 minutes. Divide the original length by the speed. Results are rounded to the nearest second, excluding pauses."],["倍速再生時間計算機","講義や動画の再生時間を秒単位で計算します。","時間|分|秒|再生速度","再生時間|元の時間|短縮時間","90分の講義を1.5倍速で見ると60分かかります。元の時間を速度で割り、秒単位に丸めます。一時停止の時間は含みません。"]]]
const langs=['ko','en','ja'],prefix=['','en-','ja-']
function calculator(id,i){
  const inputs=Array.from(document.querySelectorAll('main input'))
  const render=()=>{
    const [a,b,c,d]=inputs.map(x=>x.valueAsNumber),good=inputs.every(x=>x.value!==''&&x.checkValidity()&&Number.isFinite(x.valueAsNumber))
    const format=n=>n.toLocaleString(['ko-KR','en-US','ja-JP'][i],{maximumFractionDigits:4})
    const time=n=>(n<0?'−':'')+[Math.floor(Math.abs(n)/3600),Math.floor(Math.abs(n)/60)%60,Math.abs(n)%60].map(v=>String(v).padStart(2,'0')).join(':')
    const gcd=(x,y)=>y?gcd(y,x%y):x
    let values=null
    if(good)switch(id){
      case 'discount':{const v=a*(100-b)*(100-c)/10000;values=[format(v),format(100-(100-b)*(100-c)/100)+'%',format(a-v)];break}
      case 'aspect':{const g=gcd(a,b),h=Math.max(1,Math.round(b*c/a));values=[a/g+':'+b/g,h+' px',c+' × '+h];break}
      case 'unitprice':values=[format(a*100/b),format(c*100/d),Math.abs(a*d-b*c)<1e-9?'A = B':a*d<b*c?'A':'B'];break
      case 'playtime':{const sec=a*3600+b*60+c,total=Math.round(sec/d);values=[time(total),time(sec),time(sec-total)]}
    }
    document.querySelectorAll('output').forEach((o,k)=>o.textContent=values?values[k]:'—')
    document.getElementById('bad').hidden=!!values
    return !!values
  }
  inputs.forEach(x=>x.oninput=render)
  document.querySelector('form').onsubmit=e=>{e.preventDefault();if(render())window.tpMeasure?.(id,'run')}
  render()
}
const cross=(key,i)=>prefix.map((pre,j)=>'<a href="/'+pre+key+'">'+['한국어','English','日本語'][j]+'</a>').join('')
const nav=(i)=>'<div class="featurebar"><b>'+['바로가기','NEW','新着'][i]+'</b>'+modules.map(([k,,, ...x],n)=>'<a href="/'+prefix[i]+k+'">'+[["복합 할인","화면 비율","단위가격","영상 배속"],["Discounts","Aspect ratio","Unit price","Playback"],["二重割引","比率","単価比較","倍速"]][i][n]+'</a>').join('')+(i===0?'<a href="/ai">AI 비교</a><a href="/shopping">쇼핑 가이드</a><a href="/deals">구독료 비교</a>':'')+'</div>'
for(const [id,cat,def,...texts] of modules)langs.forEach((lang,i)=>{
 const [title,desc,labels,outputs,note]=texts[i],key=prefix[i]+id
 const body='<form><aside><div class="bar">'+labels.split('|').map((s,j)=>{
 let [min,max,step]=({aspect:[1,1000000,1],discount:j?[0,100,'any']:[0,1e12,'any'],unitprice:j%2?[.000001,1e9,'any']:[0,1e12,'any'],playtime:j===3?[.01,100,'any']:[0,j?59:99999,1]})[id]
 return '<label>'+s+'<input required type="number" min="'+min+'" max="'+max+'" step="'+step+'" value="'+def[j]+'"></label>'
 }).join('')+'</div><p id="bad" hidden role="alert">'+['입력 범위를 확인하세요.','Check the input range.','入力値を確認してください。'][i]+'</p><p><button class="primary">'+['계산하기','Calculate','計算する'][i]+'</button></p></aside></form><div class="grid" aria-live="polite">'+outputs.split('|').map(s=>'<article><small>'+s+'</small><output></output></article>').join('')+'</div><aside><h2>'+['계산 예시','Worked example','計算例'][i]+'</h2><p>'+note+'</p></aside>'+nav(i)
 page(key,title,desc,body,'('+calculator.toString()+')("'+id+'",'+i+')')
 let s=read(key+'.html').replace('lang="ko"','lang="'+lang+'"').replace(/<nav>.*?<\/nav>/,'<nav>'+cross(id,i)+'</nav>').replace('</head>',langs.map((l,j)=>'<link rel="alternate" hreflang="'+l+'" href="'+origin+'/'+prefix[j]+id+'">').join('')+'</head>')
 if(i)s=s.replace(' | 올킷박스',' | AllKitBox').replace('href="/"','href="/'+lang+'"').replace('<a href="/privacy">개인정보 안내</a><a href="/contact">오류 제보</a>','<a href="/'+lang+'">'+(i===1?'All tools':'ツール一覧')+'</a>')
 write(key+'.html',s)
})

const guides=[
 ['coupon-guide','쿠폰 두 장과 무료 배송, 어떤 조합이 더 쌀까?','할인율이 커도 배송비와 적용 한도에 따라 결제 순서가 바뀝니다.',[
 ['할인 금액부터 비교하기','정가 48,000원인 상품에 20% 쿠폰과 3,000원 쿠폰을 차례로 적용하면 35,400원입니다. 정액 쿠폰부터 적용하면 36,000원으로 600원 더 비싸집니다. 결제 화면에서 순서를 바꿀 수 있는지 먼저 확인하세요.'],
 ['최대 할인액을 넘는 경우','20% 쿠폰의 한도가 5,000원이라면 25,000원을 넘어가는 부분에는 할인이 없습니다. 48,000원에서 두 쿠폰을 모두 쓰면 40,000원입니다. 비율만 보고 35,400원으로 예상하면 4,600원이 어긋납니다.'],
 ['무료 배송 기준선','할인 후 35,400원에 배송비 3,000원이 붙는다면 실제 지출은 38,400원입니다. 다른 판매처의 배송비 포함 가격이 37,900원이라면 그쪽이 500원 저렴합니다. 적립 예정 포인트는 이번 결제액에서 빼지 마세요.']],'discount','복합 할인 계산하기'],
 ['bundle-guide','대용량과 묶음 상품 단위가격 비교법','묶음 수량과 증정분까지 같은 단위로 맞춰 비교합니다.',[
 ['용량과 개수를 곱하기','450mL 네 병에 13,500원이라면 총 1,800mL입니다. 100mL당 750원입니다. 1.5L 한 병에 10,800원이라면 100mL당 720원이라서 한 병 쪽이 더 저렴합니다.'],
 ['쓰지 못하는 양도 비용','1.5L 중 300mL를 다 쓰지 못하면 실제 사용량은 1,200mL입니다. 이 경우 사용량 100mL당 900원이 되어 소포장 쪽이 유리해집니다. 보관 공간과 소비 기한을 먼저 확인하세요.'],
 ['공통 기준을 정하기','휴지는 롤 개수보다 전체 길이, 세제는 용량보다 표준 사용 횟수가 더 유용할 때가 있습니다. 한 번에 쓰는 양이 다른 제품은 총 사용 횟수를 수량 칸에 넣어 100회 기준으로 비교하세요.']],'unitprice','단위가격 계산하기'],
 ['lead-guide','광고 문의 한 건의 적정 비용 계산법','문의 수에서 계약까지 연결해 광고비를 점검하는 방법입니다.',[
 ['계약 기준을 먼저 정하기','광고비 80만 원으로 문의 40건이 들어왔다면 문의당 비용은 2만 원입니다. 중복과 잘못된 연락처가 8건이면 유효 문의 32건 기준으로는 2만 5천 원입니다. 원본 건수와 유효 건수를 따로 기록하세요.'],
 ['문의에서 계약까지 연결하기','유효 문의 32건 중 4건이 계약됐다면 전환율은 12.5%입니다. 광고비를 계약 건수로 나눈 계약당 광고비는 20만 원입니다. 계약 성사까지 시간이 걸리면 문의가 들어온 달을 기준으로 다시 집계하세요.'],
 ['예산 한도 계산하기','계약 한 건에서 광고비를 빼기 전 28만 원이 남고 최소 8만 원을 남기려면 계약당 광고비 한도는 20만 원입니다. 계약률 12.5%를 곱하면 유효 문의당 한도는 2만 5천 원입니다. 유입일, 매체, 중복 여부, 계약일을 같은 기준으로 기록해 비교하세요.']],'roas','광고 매출 효율 확인하기']
]
for(const [id,title,desc,items,tool,cta] of guides)page(id,title,desc,'<div class="guide">'+items.map(([h,p])=>'<h2>'+h+'</h2><p>'+p+'</p>').join('')+'<aside><a href="/'+tool+'">'+cta+' →</a></aside><a href="'+(tool==='roas'?'/ai':'/shopping')+'">관련 가이드 보기 →</a></div>','')
const ad=read('deals.html').match(/<aside aria-label="쿠팡 제휴 광고".*?<\/aside>/)[0]
const topics=[['업무용 책상','노트북 거치대','노트북 폭과 받침 깊이를 비교하고, 외장 키보드를 놓을 공간이 남는지 재 보세요.'],['여행 준비','여행용 파우치','기내용 가방 안쪽 폭 기준으로 고르세요. 무거운 압축형은 수하물 무게를 먼저 확인하세요.'],['자료 정리','문서 정리 파일','A4 종이만 넣는지, 투명 홀더까지 한 번에 보관하는지에 따라 안쪽 폭을 비교하세요.']]
const refs=['https://link.coupang.com/a/jRXnW0T00a','https://link.coupang.com/a/jRXoPia5tI','https://link.coupang.com/a/jRXpJURWdE']
page('shopping','쇼핑 가이드','묶음 단가부터 할인 한도까지, 사기 전에 계산해 보세요.',ad+
 '<h2>필요한 물건부터 고르기</h2><div class="grid">'+topics.map(([cat,name,desc],i)=>'<article><b>'+cat+'</b><h2>'+name+'</h2><p>'+desc+'</p>'+(refs[i]?'<a href="'+refs[i]+'" target="_blank" rel="sponsored nofollow noopener" data-brand="coupang">쿠팡에서 '+name+' 비교 ↗</a>':'')+'</article>').join('')+'</div><h2>가격 비교 노트</h2>'+guides.slice(0,2).map(([id,title,desc,,,cta],i)=>'<aside><a href="/'+id+'">'+title+' →</a><p>'+desc+'</p><a href="/'+guides[i][4]+'">'+cta+'</a></aside>').join('')+'<a href="/deals">소프트웨어 구독료 비교 →</a>',"document.addEventListener('click',e=>{if(e.target.closest('a[data-brand]'))window.gtag?.('event','partner_visit',{partner_id:'coupang',source_page:'/shopping'})})")
function share(){
 const path=location.origin+location.pathname
 const [copy,share,notice]=document.querySelector('.shareBox').children
 const locale=document.documentElement.lang
 const done=locale==='ko'?'주소를 복사했어요.':locale==='ja'?'コピーしました':'Copied'
 copy.onclick=async()=>{try{await navigator.clipboard.writeText(path); notice.textContent=done}catch{prompt(copy.textContent,path)}}
 if(!navigator.share)share.hidden=true
 else share.onclick=async()=>{try{await navigator.share({title:document.title,url:path})}catch(e){if(e.name!=='AbortError')copy.click()}}
}
write('share.js','('+share.toString()+')()')
for(const key of new Set([...html,'income.html'])){
 let doc=read(key),lang=doc.match(/<html lang="(\w+)"/)?.[1]||'ko',i=Math.max(0,langs.indexOf(lang))
 if(doc.includes('ALLKITBOX　/　'))doc=doc.replace('<body>','<body class="extra">')
 if(doc.includes('class="hero"'))doc=doc.replace(/<img src="kit-[^"]+" alt="">/,art).replace('<div class="hero"><div>','<div class="hero"><div><span class="edition">ALLKITBOX　 /　 DAILY TOOLS</span>').replace('필요한 도구를 <em>한곳에.</em>','어떤 작업을 <em>할까요?</em>').replace('6개 전문관, 64가지 온라인 도구를 무료로 사용하세요.','사진 압축부터 광고비 계산까지, 설치 없이 바로 시작하세요.').replace('64 free online tools across six categories.','From file conversion to campaign planning. No installation.').replace('<div id="tabs">',nav(i)+'<div id="tabs">').replace(/<div class="newlinks">.*?<\/div>/,'').replaceAll('64개','68개').replaceAll('64 free','68 free')
 if(key==='ja.html')doc=doc.replace('<div class="picks">',nav(2)+'<div class="picks">').replace('日付とデータのツール','日付・計算・データのツール')
 if(key==='index.html'||key==='en.html'){
   const path=doc.match(/<script src="((?:app|english)-[^"]+\.js)"/)[1]
   let src=read(path).replace('새 도구 30','새 도구').replace('New tools 30','New tools')
   const extra=modules.map(([id,c,d,...texts])=>({id,c,name:texts[i][0],desc:texts[i][1],k:['all','img','calc','text','biz','date'][c]}))
   src=src.replace('shown=data.filter','shown=data.concat('+JSON.stringify(extra)+').filter').replace('href(t.id)','('+JSON.stringify(extra.map(x=>x.id))+'.includes(t.id)?"/'+prefix[i]+'"+t.id:href(t.id))')
   if(!src.includes('shown=data.concat'))throw Error('tool list changed')
   const hash=require('node:crypto').createHash('sha256').update(src).digest('hex').slice(0,12)
   const path2='directory-'+hash+'.js';write(path2,src);doc=doc.replace(path,path2)
 }
 if(key==='ai.html')doc=doc.replace('</main>','<aside><a href="/lead-guide">광고 문의 한 건의 적정 비용 계산법 →</a></aside></main>')
 if(key==='roas.html'||key==='ads.html')doc=doc.replace('</main>','<div class="learn"><a href="/lead-guide">유효 문의와 계약당 광고비 계산 예시 →</a></div></main>')
 if(key==='deals.html')doc=doc.replace('</main>','<aside><a href="/shopping">쇼핑 가이드와 묶음 상품 비교 →</a></aside></main>')
 if(key!=='income.html'){
 const url=doc.match(/rel="canonical" href="([^"]+)"/)[1]
 const title=doc.match(/<title>(.*?)<\/title>/)?.[1],desc=doc.match(/name="description" content="([^"]*)"/)?.[1]||title
 const tags={'og:url':url,'og:title':title,'og:description':desc,'og:type':'website','og:image':origin+'/social.png?v=akb2','og:image:width':1200,'og:image:height':630,'og:site_name':'AllKitBox'}
 const metas=Object.entries(tags).filter(([k])=>!doc.includes('property="'+k+'"')).map(([k,v])=>'<meta property="'+k+'" content="'+v+'">').join('')
 doc=doc.replace('</head>',metas+'<meta name="twitter:card" content="summary_large_image"><link rel="stylesheet" href="/'+skinFile+'"></head>').replace('<footer','<div class="shareBox"><button>'+['주소 복사','Copy link','URLをコピー'][i]+'</button><button>'+['공유하기','Share','共有'][i]+'</button><span role="status"></span><a href="https://share.naver.com/web/shareView?url='+encodeURIComponent(url)+'&amp;title='+encodeURIComponent(title)+'" rel="noopener noreferrer" target="_blank">'+['네이버 공유','Naver','NAVER'][i]+'</a></div><script src="/share.js"></script><footer')
 }
 write(key,doc)
}

// Portable 1200 x 630 social card drawn at build time.
const {deflateSync}=require('node:zlib')
function crc32(b){let n=-1;for(const x of b){n^=x;for(let i=0;i<8;i++)n=(n>>>1)^((n&1)?0xedb88320:0)}return (~n)>>>0}
const w=1200,h=630,pix=Buffer.alloc((w*3+1)*h)
function rect(x,y,width,height,hex,r=0){
 const n=parseInt(hex,16)
 for(let a=0;a<height;a++)for(let b=0;b<width;b++){
 if(r&&Math.max(0,r-b,b-width+r)**2+Math.max(0,r-a,a-height+r)**2>r*r)continue
 let p=(a+y)*(w*3+1)+(b+x)*3+1
 pix[p]=n>>16;pix[p+1]=n>>8;pix[p+2]=n
 }}
rect(0,0,w,h,'fff2e7')
const font={A:[14,17,17,31,17,17,17],B:[30,17,17,30,17,17,30],X:[17,17,10,4,10,17,17],T:[31,4,4,4,4,4,4],O:[14,17,17,17,17,17,14],L:[16,16,16,16,16,16,31],P:[30,17,17,30,16,16,16],I:[31,4,4,4,4,4,31],C:[15,16,16,16,16,16,15],K:[17,18,20,24,20,18,17]}
// Match the faceted carton in allkitbox.svg at social preview size.
function polygon(vertices, color) {
 const points=vertices.map(([x,y])=>[75+5*x,225+5*y])
 for(let y=225;y<405;y++){
  const edges=[]
  points.forEach(([x1,y1],i)=>{
   const [x2,y2]=points[(i+1)%points.length]
   if((y1>y+.5)!==(y2>y+.5))edges.push(x1+(x2-x1)*(y+.5-y1)/(y2-y1))
  })
  if(edges.length===2)rect(Math.round(Math.min(...edges)),y,Math.round(Math.max(...edges))-Math.round(Math.min(...edges)),1,color)
 }
}
polygon([[18,1],[34,9],[18,17],[2,9]],'ff5c16')
polygon([[2,12],[16.5,19.3],[16.5,35.3],[2,27]],'ff5c16')
polygon([[34,12],[19.5,19.3],[19.5,35.3],[34,27]],'bd4000')
polygon([[9,5.5],[25,13.5],[28,12],[12,4]],'ffffff')
Array.from('ALLKITBOX').forEach((k,i)=>font[k].forEach((row,y)=>{for(let x=0;x<5;x++)if(row&(16>>x))rect(288+i*94+x*16,259+y*16,16,16,'23221f')}))
rect(85,105,1025,3,'292927');rect(85,520,815,3,'292927');rect(915,512,195,18,'ff6012',8)
function int(n){let b=Buffer.alloc(4);b.writeUInt32BE(n);return b}
function chunk(type,b){const v=Buffer.concat([Buffer.from(type),b]);return Buffer.concat([int(b.length),v,int(crc32(v))])}
fs.writeFileSync('public/social.png',Buffer.concat([Buffer.from('89504e470d0a1a0a','hex'),chunk('IHDR',Buffer.concat([int(w),int(h),Buffer.from([8,2,0,0,0])])),chunk('IDAT',deflateSync(pix)),chunk('IEND',Buffer.alloc(0))]))

function dashboard(){
const $=id=>document.getElementById(id),key='tp.income1',flags='tp.flags.261229',names=Array.from($('brand').options,x=>x.value),sources=names.slice(0,-2)
let book={},done=[],all=false
const official=[
['Google AdSense','광고 심사 및 예상 수익','https://adsense.google.com/'],
['쿠팡 파트너스','판매 실적과 지급 내역','https://partners.coupang.com/'],
['Impact · HubSpot','제휴 심사 및 수수료','https://app.impact.com/'],
['Google Analytics','유입과 도구별 이용 현황','https://analytics.google.com/analytics/web/#/a420594953p571749181/reports/intelligenthome'],
['Search Console','검색어와 사이트맵','https://search.google.com/search-console/sitemaps?resource_id='+encodeURIComponent(location.origin+'/')],
['네이버 서치어드바이저','사이트 수집과 색인','https://searchadvisor.naver.com/console/site/summary?site='+encodeURIComponent(location.origin)],
['Cloudflare Pages','배포 및 한도','https://dash.cloudflare.com/'],
['Make','제휴 보류 중','https://eu1.make.com/user/affiliate'],['GitHub','소스 및 변경 이력','https://github.com/satgod1993-max/toolpick']]
const routes=[['무료 도구','한국어 · 68개','/'],['AI 비교','프로그램 7종','/ai'],['할인 비교','구독료와 손익분기점','/deals'],['쇼핑 가이드','쿠팡 제휴 광고','/shopping'],['English','영문 도구','/en'],['日本語','일본어 도구','/ja'],['광고비 가이드','유효 문의와 계약당 비용','/lead-guide'],['사이트맵','전체 공개 페이지','/sitemap.xml'],['자동화 사이트맵','업무 자동화 페이지','/automation-sitemap.xml'],['RSS','업무 자동화 피드','/rss.xml']]
function group(id,arr){for(const [name,d,url] of arr){const a=document.createElement('a');a.href=url;a.target='_blank';a.rel='noopener noreferrer';a.innerHTML='<b>'+name+' ↗</b><small>'+d+'</small>';$(id).append(a)}}
group('routes',routes);group('official',official)
const events=[['구글 검색 등록 점검','사이트맵 수집 오류 · 수동 색인 요청 한도 초과',4],['광고 수익 연결','사이트 심사 중 · 승인 후 GA4 연결 상태 확인',0],['쿠팡 파트너스','게시 증빙 저장 완료 · 최종 승인 확인 필요',1],['HubSpot 제휴','심사 접수 · 승인 후 전용 링크 발급',2],['네이버 검색 수집','신규 페이지 수집 요청 접수 · 반영 확인',5]]
function notify(){
 const left=events.filter(([name])=>!done.includes(name));$('bell').textContent='알림 '+left.length
 $('priority').textContent=left.length?'확인할 항목 '+left.length+'건':'모두 읽었어요'
 $('hint').textContent=left[0]?.[0]||'미확인 알림이 없습니다.'
 $('tasks').replaceChildren()
 for(const [name,d,idx] of all?events:left){
 const line=document.createElement('div');line.className='line';const seen=done.includes(name)
 line.innerHTML='<a class="entry" target="_blank" rel="noopener noreferrer" href="'+official[idx][2]+'"><b>'+name+' ↗</b><small>'+d+'</small></a><button>'+(seen?'안 읽음으로':'읽음')+'</button>'
 line.querySelector('button').onclick=()=>{const next=seen?done.filter(x=>x!==name):done.concat(name);try{localStorage.setItem(flags,JSON.stringify(next));done=next;notify()}catch{alert('저장 공간을 확인하세요.')}};$('tasks').append(line)}
 $('all').textContent=all?'안 읽은 항목':'전체 보기'
}
$('all').onclick=()=>{all=!all;notify()}
function valid([m,s,c,v]){return /^20\d\d-(0[1-9]|1[012])$/.test(m)&&names.includes(s)&&(sources.includes(s)?['KRW','USD'].includes(c):c==='COUNT'&&Number.isInteger(+v))&&/^\d+(\.\d{1,2})?$/.test(String(v))&&+v<=1e12}
function readBook(){let obj=JSON.parse(localStorage.getItem(key)||'{}');if(!obj||Array.isArray(obj)||typeof obj!=='object'||Object.entries(obj).some(([k,v])=>k.split(',').length!==3||typeof v!=='number'||!valid([...k.split(','),v])))throw Error();return obj}
const fmt=v=>v==null?'미집계':v.toLocaleString('ko-KR',{maximumFractionDigits:2})
const at=()=>[$('month').value,$('brand').value,sources.includes($('brand').value)?$('cur').value:'COUNT'].join(',')
function render(){
 let m=$('month').value,tot={},rows=[]
 for(let [k,v] of Object.entries(book)){let [month,s,c]=k.split(',');if(m===month&&c!=='COUNT'){tot[c]=(tot[c]||0)+v;rows.push([s,c,v])}}
 $('krw').textContent=fmt(tot.KRW);$('usd').textContent=fmt(tot.USD)
 $('visits').textContent=fmt(book[m+',활성 사용자,COUNT']);$('clicks').textContent=fmt(book[m+',제휴 클릭,COUNT'])
 $('cur').disabled=!sources.includes($('brand').value);$('val').step=$('cur').disabled?'1':'0.01';$('val').value=book[at()]??'';$('remove').disabled=book[at()]==null
 $('history').replaceChildren()
 for(const name of sources){let list=rows.filter(x=>x[0]===name)
 if(!list.length&&!['쿠팡','HubSpot','AdSense'].includes(name))continue
 let div=document.createElement('div');div.className='line'
 div.innerHTML='<b>'+name+'</b><div class="right">'+(list.map(([,c,v])=>fmt(v)+' '+c+'<div class="track"><i style="width:'+Math.min(100,v/(tot[c]||1)*100)+'%"></i></div>').join('')||'<small>미집계</small>')+'</div>';$('history').append(div)}
}
function msg(s){$('message').textContent=s}
function change(fn){try{let x=readBook();if(fn(x)===false)return;localStorage.setItem(key,JSON.stringify(x));book=x;render();msg('이 브라우저에 저장했습니다.')}catch{msg('데이터 형식이나 저장 공간을 확인하세요. 기존 기록은 덮어쓰지 않았습니다.')}}
$('editor').onsubmit=e=>{e.preventDefault();let k=at(),v=$('val').value;if(!valid([...k.split(','),v]))return msg('월과 입력값을 확인하세요.');change(x=>{x[k]=+v})}
$('remove').onclick=()=>{if(confirm('선택한 월의 이 기록을 삭제할까요?'))change(x=>{delete x[at()]})}
$('month').value=new Date(Date.now()+32400000).toISOString().slice(0,7)
for(let id of ['brand','month','cur'])$(id).onchange=()=>{msg('');render()}
$('file').onchange=async e=>{const f=e.target.files[0];if(f&&f.size<250000)$('csv').value=await f.text();else msg('250KB 이하 CSV를 선택하세요.')}
$('load').onclick=()=>{let rows=$('csv').value.trim().split(/\r?\n/);if(rows[0]==='월,수익원,통화,금액')rows.shift()
const patch={};for(let r of rows){let t=r.split(',').map(s=>s.trim()),k=t.slice(0,3).join(',');if(t.length!==4||!valid(t)||k in patch)return alert('중복 또는 형식 오류가 있어 가져오지 않았습니다.');patch[k]=+t[3]}
if(rows.length&&confirm(rows.length+'건을 저장합니다. 같은 월·항목·통화 기록은 교체됩니다.'))change(x=>Object.assign(x,patch))}
$('export').onclick=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff월,수익원,통화,금액\n'+Object.entries(book).map(([k,v])=>k+','+v).join('\n')],{type:'text/csv'}));a.download='allkitbox-'+$('month').value+'.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1500)}
function active(){document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('active',a.hash===(location.hash||'#overview')))}
try{book=readBook();done=JSON.parse(localStorage.getItem(flags)||'[]');if(!Array.isArray(done))done=[]}catch{msg('저장된 데이터를 읽지 못했습니다. 브라우저 저장 권한을 확인하세요.')}
const health=document.createElement('section')
$('sites').before(health)
async function check(){
health.textContent='사이트 확인 중…'
const probes=[['홈','/',s=>s.includes('id="grid"')],['대표 주소','/',s=>s.includes('rel="canonical" href="'+location.origin+'/"')],['로고','/allkitbox.svg',s=>s.includes('<svg')],['검색 사이트맵','/sitemap.xml',s=>s.includes('<loc>'+location.origin+'/</loc>')&&s.split('<loc>').slice(1).every(x=>x.startsWith(location.origin+'/'))],['쿠팡 광고 링크 4개','/shopping',s=>s.split('https://link.coupang.com/a/').length>=5],['사이트맵','/sitemap.txt',s=>s.trim().split('\n').length>=164],['광고 게시자','/ads.txt',s=>s.includes('pub-5292349498781829')],['AI 비교','/ai',s=>s.includes('data-brand=')],['할인 비교','/deals',s=>s.includes('구독')]]
let results=await Promise.all(probes.map(async ([label,path,test])=>{
try{let r=await fetch(path,{credentials:'omit',referrerPolicy:'no-referrer',cache:'no-store',signal:AbortSignal.timeout(10000)});return r.ok&&test(await r.text())}catch{return false}}))
health.innerHTML='<div class="flex"><h2>사이트 자동 점검</h2><button>다시 확인</button></div><small>'+new Date().toLocaleString('ko-KR')+' · 페이지와 링크 표기만 확인합니다.</small>'
health.querySelector('button').onclick=check
for(let i=events.length-1;i>=0;i--)if(events[i][0].startsWith('점검 · '))events.splice(i,1)
results.forEach((ok,i)=>{let label=probes[i][0],div=document.createElement('div');div.className='line';div.innerHTML='<b>'+label+'</b><strong style="color:'+(ok?'#187257':'#b32d00')+'">'+(ok?'정상':'확인 필요')+'</strong>';health.append(div);if(!ok)events.push(['점검 · '+label,'연결 상태와 배포 결과 확인',6])})
notify()
}
check()
active();window.onhashchange=active;notify();render()
}
const head=read("income.html").split("<style>")[0].replace('default-src &apos;none&apos;;','default-src &apos;none&apos;; connect-src &apos;self&apos;;').replace("수익 관리 | 올킷박스","올킷박스 통합 관리센터 | AllKitBox").replace(/<meta name="description"[^>]+>/,"")
write("income.html",head+"</head><body><style>\n*{box-sizing:border-box}body{margin:0;background:#f6f6f3;color:#222320;font:15px/1.55 \"Pretendard Variable\",Pretendard,system-ui,sans-serif;letter-spacing:-.025em;word-break:keep-all}a{text-decoration:none;color:inherit}nav{background:#20211f;color:#d4d4ce;width:220px;position:fixed;inset:0 auto 0 0;padding:34px 20px;display:flex;flex-direction:column;gap:7px}nav strong{font:800 26px Arial;color:white;letter-spacing:-1.3px;margin:0 0 34px 12px}nav strong{white-space:nowrap}nav strong a{display:inline-flex;align-items:center;padding:0;font-weight:inherit}nav a{padding:12px 14px;border-radius:7px;font-weight:600}nav a:hover,nav a.active{background:#393a36;color:white}nav a.active{box-shadow:inset 3px 0 #ff651c}nav small{margin-top:auto;color:#bbb}main{margin-left:220px;padding:32px clamp(20px,4vw,64px);max-width:1530px}header,.flex,.line{display:flex;flex-wrap:wrap;gap:12px;align-items:center;justify-content:space-between}header{margin-bottom:20px}h1,h2,h3,p{margin:0}h1{font-size:30px;letter-spacing:-.06em}h2{font-size:19px;margin-bottom:12px}h3{font-size:16px}small,.sub{font-size:13px;color:#696961}button,input,select,textarea,.btn{background:white;border:1px solid #dbdbd5;border-radius:7px;padding:9px 13px;color:#222;font:inherit;max-width:100%;min-width:0}button,.btn,summary{cursor:pointer;font-weight:650}button:hover,.btn:hover,.line a:hover{color:#b43a00;border-color:#df6e36}button.black{background:#222;color:white}section,article{background:white;border:1px solid #e5e5df;padding:23px;border-radius:12px;min-width:0;scroll-margin-top:18px}section{margin:16px 0}.cols,.cards,.links{display:grid;gap:14px;grid-template-columns:repeat(2,minmax(0,1fr))}.cards{grid-template-columns:repeat(4,minmax(0,1fr))}.cards b{display:block;font-size:clamp(20px,2vw,30px);letter-spacing:-.045em;margin:10px 0;overflow-wrap:anywhere;font-variant-numeric:tabular-nums}.line{padding:15px 0;border-top:1px solid #eee;gap:6px}.line b{font-size:15px}.notice{background:#ffefe1;border-color:#ffdec1}.notice b,.hot{color:#a33500}.notice span{font-size:13px}article:nth-child(1){border-top:3px solid #ff641c}.links a{display:block;padding:14px 0;border-top:1px solid #eee}.links a:hover{color:#b94100}.links small,.line small{display:block}.pill{font-size:12px;padding:4px 9px;background:#efefeb;border-radius:5px;font-weight:650}form{display:flex;gap:10px;align-items:end;flex-wrap:wrap}label{font-size:13px;flex:1 1 110px}label input,label select{display:block;font-size:15px;width:100%;margin-top:6px}details{margin-top:15px}details p{margin:10px 0}textarea{width:100%;min-height:108px;font:14px monospace}#message{margin:10px 0;color:#a93e08}.track{height:6px;background:#eeeee9;border-radius:8px;overflow:hidden;margin-top:8px}.track i{display:block;height:100%;background:#fe6921}.entry{flex:1;min-width:130px}.right{font-variant-numeric:tabular-nums;text-align:right}footer{margin:18px 0;color:#63635b;font-size:13px}.cols>section{margin-bottom:0}.cols+section{margin-top:16px}\n@media(max-width:1030px){nav{position:static;width:auto;flex-direction:row;flex-wrap:wrap;padding:14px;align-items:center;gap:3px}nav a{font-size:13px;padding:8px}nav strong{margin:0 10px 0 0;font-size:22px}nav small{display:none}main{margin:0;padding:22px 4%}.cards{grid-template-columns:1fr 1fr}}@media(max-width:670px){.cols,.links{display:block}.cards{gap:9px}article,section{padding:16px}.line{font-size:14px}nav strong{width:100%;margin:0 0 8px 7px}nav strong a{font-size:inherit}.flex{gap:8px}h1{font-size:25px}.line button{padding:6px 8px}form button{width:100%}}\n</style>\n<nav><strong>AllKitBox</strong><a href=\"#overview\">운영 현황</a><a href=\"#alerts\">알림함</a><a href=\"#ledger\">수익 관리</a><a href=\"#sites\">서비스 관리</a><a href=\"#reports\">공식 보고서 ↗</a><small>올킷박스 통합 관리센터<br>이 브라우저에만 저장</small></nav>\n<main id=\"overview\"><header><div><small>AllKitBox　 /　 allkitbox.cloud</small><h1>운영 현황</h1></div><div class=\"flex\"><input type=\"month\" id=\"month\" aria-label=\"집계 월\"><a class=\"btn\" href=\"#alerts\" id=\"bell\">알림함</a></div></header>\n<section class=\"notice flex\"><div><b id=\"priority\">운영 점검</b><p id=\"hint\"></p></div><a href=\"#alerts\" class=\"btn\">확인하기 ↓</a></section>\n<div class=\"cards\"><article>원화 수익<b id=\"krw\"></b><small>월 누계 · KRW</small></article><article>달러 수익<b id=\"usd\"></b><small>월 누계 · USD</small></article><article>활성 사용자<b id=\"visits\"></b><small>GA4 · 선택한 월</small></article><article>광고 링크 클릭<b id=\"clicks\"></b><small>제휴처 보고서 기준</small></article></div>\n<div class=\"cols\"><section id=\"alerts\"><div class=\"flex\"><h2>알림함</h2><button id=\"all\">전체 보기</button></div><div id=\"tasks\"></div><small>운영 점검 기준일 2026.12.29 · 상태 변경 알림은 ChatGPT 예약 작업에서 전달됩니다. 여기서 읽음 처리는 이 기기에만 적용됩니다.</small></section>\n<section><h2>수익원별 월 누계</h2><div id=\"history\"></div><small>통화별 합계에서 차지하는 비중입니다. 미집계 항목은 합산하지 않습니다. 지급 여부는 공식 정산서에서 확인하세요.</small></section></div>\n<section id=\"ledger\"><h2>월별 실적 관리</h2><p class=\"sub\">같은 월·수익원·통화로 저장하면 기존 월 누계를 갱신합니다. 방문과 클릭은 해당 월의 전체 건수입니다.</p><br><form id=\"editor\"><label>실적 구분<select id=\"brand\"><option>AdSense</option><option>쿠팡</option><option>HubSpot</option><option>Make</option><option>Kit</option><option>기타</option><option>활성 사용자</option><option>제휴 클릭</option></select></label><label>통화<select id=\"cur\"><option>KRW</option><option>USD</option></select></label><label>월 누계<input type=\"number\" required min=\"0\" max=\"1000000000000\" step=\"0.01\" id=\"val\"></label><button class=\"black\">저장</button><button type=\"button\" id=\"remove\">기록 삭제</button></form>\n<p id=\"message\" role=\"status\"></p><details><summary>CSV 가져오기 및 백업</summary><p>올킷박스 백업 파일 또는 아래 형식의 월별 집계 자료를 불러오세요. 통화는 KRW, USD를 사용하고 건수는 COUNT로 입력하세요. 계좌나 회원 정보는 입력하지 마세요.</p><input type=\"file\" id=\"file\" accept=\".csv,text/csv\"><textarea id=\"csv\" aria-label=\"월별 실적 CSV\" placeholder=\"월,수익원,통화,금액\"></textarea><div class=\"flex\"><button id=\"load\">가져오기</button><button id=\"export\">전체 CSV 백업</button></div></details></section>\n<section id=\"sites\"><h2>배포된 서비스</h2><div class=\"links\" id=\"routes\"></div></section>\n<section id=\"reports\"><h2>공식 보고서와 관리 페이지</h2><div id=\"official\" class=\"links\"></div><p class=\"sub\">통계와 정산 정보는 로그인한 서비스에서만 볼 수 있습니다. 이 화면은 실시간 API에 연결되지 않았습니다.</p></section>\n<footer>주소는 공개되어 있으며 이 기기의 같은 브라우저 프로필에서만 장부를 공유합니다. 사이트 데이터를 지우기 전 백업하세요. 수익 정보는 서버로 전송하지 않습니다.</footer></main>"+"<script>("+dashboard.toString()+")()</script></body></html>")
}
