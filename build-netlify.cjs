const fs = require('node:fs')
const base = 'https://satgod1993-max.github.io/toolpick/'
const home = new URL('/',process.env.URL).href
if(!home.startsWith('https://')) throw Error('HTTPS URL required')
const out = 'public/'
fs.mkdirSync(out,{recursive:true})
const list = fs.readFileSync('sitemap.xml','utf8')
const pages = [...list.matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1].slice(base.length)||'index.html')
if(new Set(pages).size!==130) throw Error('Please verify the page list')

const guides = {
  "resize": [
    "사진 크기 조절 | 가로 픽셀 변경과 4:5 자르기",
    "가로 600px로 줄이면 세로는 몇 px일까?",
    "원본이 2400 × 1600px라면 ‘직접 입력’에서 가로를 600으로 지정하세요. 가로가 4분의 1이 되므로 세로도 400px로 줄어들어요. 사진 가장자리를 그대로 두고 싶을 때 적합해요.",
    "세로형 게시물에 맞출 때",
    "1080 × 1350px를 선택하면 중앙 기준으로 4:5 영역만 남아요. 양옆에 글자나 로고가 있다면 저장 전에 확인하세요. 용량 제한도 있다면 크기를 먼저 맞춘 뒤 압축하세요.",
    "compress",
    "사진 용량 줄이기",
    "Resize images in pixels | Custom width and 4:5 crop",
    "What happens when you set the width to 600 pixels?",
    "A 2400 × 1600 photo becomes 600 × 400 when you set a custom width of 600. Both dimensions shrink by the same factor, so you keep the entire frame.",
    "Preparing a portrait post",
    "The 1080 × 1350 preset crops the center to a 4:5 ratio. Check names and logos near the edges. If the upload also has a file size limit, compress the resized copy.",
    "Compress the resized photo"
  ],
  "split": [
    "PDF 페이지 추출 | 원하는 페이지만 골라 저장",
    "PDF에서 1~3쪽과 7쪽만 저장하려면?",
    "페이지 범위에 1-3,7을 입력하면 총 네 쪽이 남아요. 문서에 인쇄된 쪽 번호와 PDF 뷰어의 번호가 다르면 뷰어에서 표지를 1쪽으로 세어 확인하세요.",
    "표지가 한 장 있는 보고서라면",
    "표지 다음에 본문 1쪽이 시작하면 본문 5~8쪽의 실제 위치는 6~9쪽이에요. 6-9로 추출한 뒤 첫 장과 마지막 장 제목을 확인하세요.",
    "merge",
    "다른 PDF와 합치기",
    "Extract PDF pages | Save a page range as a new PDF",
    "How do I save pages 1 to 3 and page 7?",
    "Enter 1-3,7 in the range field for a four-page file. Count from the first page in the PDF viewer, including the cover. Printed numbers can differ.",
    "Allow for an extra cover sheet",
    "If printed page 1 follows a single cover, printed pages 5 through 8 are at positions 6 through 9. Enter 6-9 and check the first and last headings in the result.",
    "Merge with another PDF"
  ],
  "merge": [
    "PDF 합치기 | 여러 파일을 순서대로 병합",
    "견적서와 첨부 자료를 한 파일로 만드는 순서",
    "견적서 2쪽, 제안서 6쪽, 사진 자료 3쪽이라면 결과는 총 11쪽이에요. 선택 창에서 파일 순서를 확인하고 병합 후 1쪽, 3쪽, 9쪽에서 각각의 문서가 시작하는지 살펴보세요.",
    "병합 전에 일부 페이지만 남기려면",
    "불필요한 표지나 빈 페이지는 먼저 추출 도구로 제외해 주세요. 한 번에 2~12개 파일을 선택할 수 있고 전체 크기는 60MB 미만이어야 해요.",
    "split",
    "필요한 페이지만 추출",
    "Merge PDF files in order | Combine 2 to 12 documents",
    "How can I check the order of a merged PDF?",
    "A two-page quote, a six-page proposal and a three-page appendix should produce 11 pages. Check that each section starts on pages 1, 3 and 9. If the order is wrong, check the file list before merging again.",
    "Remove extra pages first",
    "Extract the pages you need to leave out blank sheets or duplicate covers. Select 2 to 12 PDFs with a combined size under 60 MB.",
    "Extract selected pages"
  ],
  "bytes": [
    "한글 바이트 계산기 | UTF-8 글자 수와 제한 확인",
    "한글 500자는 1,500바이트에 들어갈까?",
    "‘가’처럼 완성된 한글 음절은 UTF-8에서 보통 3바이트예요. 이런 글자만 500개라면 1,500바이트예요. 영문 A와 일반 공백은 각각 1바이트라서 “가 A”는 총 5바이트예요.",
    "마지막 몇 바이트가 초과될 때",
    "한글 음절 두 개를 지우면 6바이트를 줄일 수 있어요. 줄바꿈이나 이모지는 시스템별로 계산 방식이 다를 수 있으니 제출처 입력창에서도 확인하세요.",
    "count",
    "공백 포함·제외 글자 수 확인",
    "UTF-8 byte counter | Check text against a byte limit",
    "Why can three characters take five bytes?",
    "In UTF-8 the Korean syllable 가 takes three bytes. A space and the letter A take one byte each. Paste “가 A” without the quotation marks to check the five-byte total.",
    "Fitting a form limit",
    "Set the limit to 1500 for a 1,500-byte field. Removing two precomposed Korean syllables saves six bytes. Check the destination form too, as it may normalize line breaks differently.",
    "Count characters with and without spaces"
  ],
  "qr": [
    "QR 코드 만들기 | 링크와 텍스트를 이미지로 저장",
    "인쇄물에 넣은 QR로 들어온 방문자를 구분하려면?",
    "예를 들어 https://example.com/?utm_source=flyer 에서 example.com을 내 사이트로 바꾸고 링크를 입력하세요. 통계 도구가 캠페인 값을 수집하도록 설정돼 있으면 전단지 유입을 구분할 수 있어요.",
    "인쇄 직전 확인할 점",
    "주소에 이미 ?가 있으면 추가 항목 앞에 &를 붙이세요. QR 주변의 흰 여백을 유지하고 실제 인쇄 크기로 출력해 휴대폰으로 목적지까지 열리는지 확인하세요. 비밀번호나 개인 정보는 공개 QR에 넣지 마세요.",
    "bytes",
    "링크의 바이트 수 확인",
    "QR code generator | Turn a link or text into an image",
    "How can I distinguish visits from a flyer?",
    "Replace example.com in https://example.com/?utm_source=flyer with your own domain. If your analytics setup records campaign parameters, the source can help identify scans from printed flyers.",
    "Before you print",
    "If the link already contains a question mark, append the new parameter with an ampersand. Keep the white border intact and scan a printout at its final size. Avoid private information in public codes.",
    "Check the link size in bytes"
  ],
  "pdf": [
    "사진 PDF 변환 | 여러 장을 PDF로 저장",
    "여러 장의 사진을 PDF 한 개로 저장하는 방법",
    "사진을 순서대로 선택해 변환한 뒤 인쇄 화면의 프린터 목록에서 PDF로 저장을 선택하세요. Windows에서는 Microsoft Print to PDF로 표시되기도 해요. 저장 전 미리보기에서 순서와 방향을 확인해 주세요.",
    "작은 글자가 흐려 보일 때",
    "긴 변이 2,000px를 넘는 이미지는 축소돼요. 촬영한 서류 주변에 책상이 넓게 보인다면 먼저 여백을 잘라 문서가 화면을 채우게 해 보세요. 이미 PDF인 첨부물은 저장 후 병합할 수 있어요.",
    "merge",
    "저장한 PDF 병합",
    "Photos to PDF | Save multiple images in one document",
    "Where do I save the PDF?",
    "Select the images in order and convert them. In the print dialog choose Save as PDF or Microsoft Print to PDF. Check the orientation and sequence in the preview before saving.",
    "Keeping small type readable",
    "Photos longer than 2,000 pixels on the longest side are scaled down. Crop out unnecessary background around a scanned receipt first. If you also have a PDF appendix, merge it after saving.",
    "Merge the saved PDF"
  ]
}
const titles = {
 index:'올킷박스 | 사진 압축·PDF 편집·글자 수 등 무료 도구 60개',
 en:'AllKitBox | 60 free image, PDF, text and calculation tools',
 compress:'사진 용량 줄이기 | JPG 100KB·500KB·1MB 목표 압축',
 count:'글자 수 세기 | 공백 포함·제외와 단어 수',
 roas:'ROAS 계산기 | 광고비 대비 매출과 손익분기점 예시',
 margin:'마진율 계산기 | 판매가와 원가로 이익 계산',
 ads:'광고비 계산기 | 클릭당 단가와 클릭 수로 예산 계산'
}
function enhance(html,k){
 const en=k.startsWith('en-')||k==='en.html', prefix=en?'en-':''
 const slug=k.slice(0,-5), id=slug.slice(prefix.length)
 const g=guides[id], i=en?7:0
 const title=(g?g[i]:titles[slug])
 if(title){
  const value=title+(g||!['index','en'].includes(slug)?' · AllKitBox':'')
  html=html.replace(/<title>.*?<\/title>/,'<title>'+value+'</title>').replace(/<meta property="og:title" content="[^"]*">/,'<meta property="og:title" content="'+value+'">')
 }
 if(g){
  const guide='<article class="task-notes"><h2>'+g[i+1]+'</h2><p>'+g[i+2]+'</p><h2>'+g[i+3]+'</h2><p>'+g[i+4].replaceAll('&','&amp;')+'</p><a href="'+prefix+g[5]+'.html">'+g[en?12:6]+' →</a></article>'
  html=html.replace('</main>',guide+'</main>')
 }
 return html.replace(/(app|english)\.js\?v=4/g,'$1.js?v=6').replace('style.css?v=4','style.css?v=6')
}

for(const k of pages){
 if(!/^[a-z-]+\.html$/.test(k))throw Error('Unexpected filename')
 const page=fs.readFileSync(k,'utf8').replaceAll(base,home).replace('</head>','<meta name="google-adsense-account" content="ca-pub-5292349498781829"></head>')
 const meta = ['<meta property="og:type" content="website">','<meta property="og:site_name" content="AllKitBox">','<meta property="og:url" content="'+(k==='index.html'?home:home+k)+'">']
 if(k==='index.html'){
  meta.push('<meta name="naver-site-verification" content="23b89e049cfedca52e3c35868aac4a4c1e6f13e1" />')
  meta.push('<script type="application/ld+json">'+JSON.stringify({'@context':'https://schema.org','@type':'WebSite',name:'올킷박스',alternateName:'AllKitBox',url:home,inLanguage:['ko','en']})+'</script>')
 }
 fs.writeFileSync(out+k,enhance(page,k).replace('</head>',meta.join('')+'</head>'))
}
for(const file of ['allkitbox.svg','app.js','english.js','measure.js','style.css','kit.svg','qr.js','qr-license.txt','google4a61583c0d84bc26.html'])fs.copyFileSync(file,out+file)
for(const name of ['app.js','english.js']){
 const file=out+name
 const js=fs.readFileSync(file,'utf8')
  .replace('function init(){','const originalPageTitle=document.title;function init(){')
  .replace("'<h2>'+t.name+'</h2>", "'<h1>'+t.name+'</h1>")
  .replace('document.title=(active?', 'document.title=!location.hash?originalPageTitle:(active?')
 if(!js.includes("'<h1>'+t.name+'</h1>")) throw Error('Check tool heading')
 fs.writeFileSync(file,js)
}
const css=out+'style.css'
fs.writeFileSync(css,fs.readFileSync(css,'utf8').replaceAll('.panel h2','.panel :is(h1,h2)')+
'.panel h1{letter-spacing:-.055em}.task-notes{max-width:850px;margin:28px auto;padding:clamp(18px,4vw,36px);border:1px solid var(--line);border-radius:20px;background:var(--paper);overflow-wrap:anywhere}.task-notes h2{font-size:20px;margin:0 0 12px}.task-notes p{margin:0 0 24px;color:var(--sub);line-height:1.85}.task-notes a{color:var(--blue);font-weight:700}@media print{.task-notes{display:none}}')
fs.writeFileSync(out+'ads.txt','google.com, pub-5292349498781829, DIRECT, f08c47fec0942fa0\n')
fs.writeFileSync(out+'robots.txt','User-agent: *\nAllow: /\nSitemap: '+home+'sitemap.xml\n')
fs.writeFileSync(out+'sitemap.xml',list.replaceAll(base,home))
console.log('Built '+pages.length+' pages for '+home)
// Additional localized tools. Only static markup and browser-side calculations.
const languages=['ko','en','ja']
const landing=['index.html','en.html','ja.html']
const catalog={
 json:[
 ['JSON 정렬기','JSON 들여쓰기, 한 줄 압축, 문법 검사','JSON을 읽기 쉽게 정리하는 법','예시에서 들여쓰기 2칸을 고르면 객체와 배열의 경계가 드러납니다. 한 줄로 바꾸면 문자열 안의 공백은 유지되고 구조를 구분하던 공백만 빠집니다.','오류가 나면 마지막 항목 뒤의 쉼표와 작은따옴표를 먼저 확인하세요. 같은 키가 반복된 데이터는 원본을 따로 보관하세요. 이 도구는 키 순서와 큰 정수의 자릿수를 그대로 둡니다.'],
 ['JSON formatter','Pretty print, minify and validate JSON','Format JSON without rounding large IDs','Use two spaces to inspect a nested response. Choose compact output for a single line. Whitespace inside quoted strings stays intact. The formatter preserves the digits in long identifiers and keeps keys in their original order.','If validation fails, check for a trailing comma or single quotes. A valid document can still contain duplicate keys. Check those before importing it into another application.'],
 ['JSON整形ツール','インデント・一行圧縮・構文チェック','長い数値を変えずにJSONを整形する','入れ子になったデータはスペース2個で整形すると、配列とオブジェクトの境界が分かります。一行に圧縮しても文字列の中の空白や大きな整数の桁はそのままです。','エラーが出たら末尾のカンマと引用符を確認してください。構文が正しくても同じキーが複数あると、読み込み先で値が上書きされる場合があります。']],
 epoch:[
 ['유닉스 타임스탬프 변환기','초·밀리초를 UTC와 내 시간대로 변환','로그에 찍힌 숫자를 날짜로 읽는 방법','1704067200초와 1704067200000밀리초는 모두 UTC로 2024년 1월 1일 0시예요. 한국 시간으로는 오전 9시입니다. 먼저 기록이 초 단위인지 확인하세요.','결과가 1970년 근처로 나오면 초 단위 숫자를 밀리초로 해석했을 수 있어요. 다른 지역의 기록과 대조할 때는 UTC를 기준으로 비교하세요.'],
 ['Epoch Unix timestamp converter','Convert seconds or milliseconds to UTC and local time','How to read a timestamp from a log','1704067200 seconds and 1704067200000 milliseconds both point to midnight UTC on January 1, 2024. The local date can be different depending on your device time zone.','Unexpected dates near 1970 often mean you chose milliseconds for a value recorded in seconds. Compare UTC when checking logs from multiple time zones.'],
 ['Unixタイムスタンプ変換','秒・ミリ秒をUTCと現地時刻に変換','ログの時刻を読み取る方法','1704067200秒と1704067200000ミリ秒は同じ時刻です。UTCでは2024年1月1日0時、日本時間では午前9時になります。','1970年頃の日付になる場合は単位を確認してください。異なる地域のログを比べる場合はUTCにそろえると便利です。']],
 ordinal:[
 ['오늘은 올해 며칠째?','날짜별 연중 일수와 남은 날 계산','목표 날짜까지 연간 진도를 계산하려면','1월 1일을 1일째로 셉니다. 2024년 3월 1일은 윤년이라 61일째이고, 2025년 같은 날은 60일째입니다. 남은 날에는 선택한 날짜를 포함하지 않습니다.','매일 한 장씩 글을 쓰기로 했다면 오늘의 일차와 쓴 글 수를 비교하세요. 60일째에 53장을 썼다면 7장을 더 써야 계획에 맞습니다.'],
 ['What day of the year is it?','Day number and days left in the year','Count days from January 1','January 1 is day 1. March 1 is day 61 in 2024 but day 60 in 2025 because February has an extra day in a leap year. The remaining count excludes the selected day.','For a one-page-a-day writing goal, compare the day number with your page count. If you have 53 pages on day 60, you are seven pages behind.'],
 ['今日は今年の何日目？','指定日が年始から何日目かと残り日数','1月1日を1日目として計算','2024年3月1日はうるう年のため61日目、2025年3月1日は60日目です。残りの日数には選択した日を含みません。','毎日1ページ書く目標なら、60日目に53ページ書いた時点で、予定に追いつくにはあと7ページ必要です。']],
 isoweek:[
 ['오늘은 몇 주차?','ISO 주차와 월요일·일요일 날짜 확인','연말 주간 보고서에 넣을 주차 찾기','ISO 주차는 월요일부터 일요일까지입니다. 1월 4일이 들어 있는 주가 첫 주예요. 2024년 12월 30일은 2025년 1주차에 들어갑니다.','매체가 일요일부터 집계한다면 주차만 맞춰 비교하지 마세요. 시작일과 종료일을 같은 날짜로 지정해야 주간 광고비를 정확히 비교할 수 있습니다.'],
 ['What week of the year is it?','ISO week number and Monday to Sunday dates','Which year does a week belong to?','ISO weeks start on Monday. Week 1 contains January 4. For example, Monday December 30, 2024 belongs to 2025-W01 even though the calendar year is still 2024.','When comparing dashboards, check whether each week starts on Sunday or Monday. Use the actual date range for reports with different conventions.'],
 ['今日は第何週？','ISO週番号と月曜から日曜までの日付','年末年始の週番号の決め方','ISO方式は月曜始まりで、1月4日を含む週が第1週です。2024年12月30日は2025年の第1週に入ります。','日曜日始まりの広告レポートと比べる場合は、週番号だけでなく開始日と終了日も合わせてください。']]
}
const ids=Object.keys(catalog)
const localPath=(id,i)=>(['','en-','ja-'][i])+id+'.html'
const escapeText=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')

function compute(id,x,unit){
 if(id==='json'){
  if(x.length>250000)throw Error('limit')
  JSON.parse(x)
  let out='',depth=0,quoted=false,escaped=false,last=''
  const newline=()=>unit?'\n'+' '.repeat(unit*depth):''
  for(let j=0;j<x.length;j++){
   const ch=x[j]
   if(quoted){out+=ch;if(escaped)escaped=false;else if(ch==='\\')escaped=true;else if(ch==='"'){quoted=false;last='"'};continue}
   if(/\s/.test(ch))continue
   if(']}'.includes(ch)){depth--;if(!'[{'.includes(last))out+=newline()}
   else if(last&&'[{,'.includes(last))out+=newline()
   if(ch==='"')quoted=true
   if('[{'.includes(ch)&&++depth>100)throw Error('limit')
   out+=ch===':'&&unit?': ':ch
   if(out.length>2500000)throw Error('limit')
   last=ch
  }
  return [out]
 }
 if(id==='epoch'){
  if(!/^-?\d+$/.test(x.trim()))throw Error()
  const d=new Date(Number(x)*unit)
  return [d.toISOString(),d.toLocaleString(undefined,{dateStyle:'medium',timeStyle:'long'})+' · '+String(d.getMilliseconds()).padStart(3,'0')+' ms']
 }
 if(!/^\d{4}-\d{2}-\d{2}$/.test(x)||+x.slice(0,4)<1000||+x.slice(0,4)>9998)throw Error()
 const date=new Date(x+'T00:00:00Z'),day=86400000,year=date.getUTCFullYear()
 if(date.toISOString().slice(0,10)!==x)throw Error()
 if(id==='ordinal')return [1+(date-Date.UTC(year,0,1))/day,(Date.UTC(year+1,0,1)-date)/day-1]
 const monday=+date-(date.getUTCDay()+6)%7*day,thu=new Date(monday+3*day),yr=thu.getUTCFullYear()
 const fmt=t=>new Date(t).toISOString().slice(0,10)
 return [yr+'-W'+String(1+Math.floor((thu-Date.UTC(yr,0,1))/(7*day))).padStart(2,'0'),fmt(monday)+' – '+fmt(monday+6*day)]
}
function interact(id,i){
 const pick=(...a)=>a[i], by=k=>document.getElementById(k)
 const field=by('value'),mode=by('mode'),output=by('answer'),form=by('run')
 const today=()=>{let d=new Date();return new Date(+d-d.getTimezoneOffset()*60000).toISOString().slice(0,10)}
 if(field.type==='date')field.value=today()
 function calculate(manual){
  try{
   const a=compute(id,field.value,mode?Number(mode.value):0)
   output.textContent=a.map((v,j)=>id==='ordinal'?v+[[ '일째',' day number','日目'],['일 남음',' days left','日残り']][j][i]:v).join('\n')
   if(id==='ordinal'&&i===1)output.textContent='Day '+a[0]+'\n'+a[1]+' days left'
   by('copy').hidden=false
   if(manual)window.tpMeasure?.(id,'run')
  }catch(e){
   output.textContent=e.message==='limit'?pick('입력이나 출력이 너무 큽니다.','Input or output too large.','入力または出力が大きすぎます。'):id==='json'?pick('JSON 문법을 확인하세요. 키는 큰따옴표로 감싸고 마지막 쉼표를 지워 주세요.','Invalid JSON. Check double quotes and trailing commas.','JSONの引用符と末尾のカンマを確認してください。'):pick('값과 단위를 확인하세요.','Check the value and units.','値と単位を確認してください。')
   by('copy').hidden=true
   if(manual)window.tpMeasure?.(id,'error')
  }
 }
 form.onsubmit=e=>{e.preventDefault();calculate(true)}
 form.oninput=()=>{output.textContent='';by('copy').hidden=true}
 if(mode)mode.onchange=()=>calculate(true)
 if(field.type==='date')field.onchange=()=>calculate(true)
 if(by('now'))by('now').onclick=()=>{field.value=Math.floor(Date.now()/Number(mode.value));calculate(true)}
 by('copy').onclick=async()=>{try{await navigator.clipboard.writeText(output.textContent);by('copy').textContent=pick('복사 완료','Copied','コピーしました');setTimeout(()=>by('copy').textContent=pick('결과 복사','Copy','コピー'),1300)}catch{let r=document.createRange();r.selectNodeContents(output);let s=getSelection();s.removeAllRanges();s.addRange(r)}}
 calculate(false)
 try{let r=JSON.parse(localStorage.getItem('tprecent')||'[]');localStorage.setItem('tprecent',JSON.stringify([id,...r.filter(x=>x!==id)].slice(0,12)))}catch{}
}

const newPages=[]
const write=(k,s)=>fs.writeFileSync(out+k,s)
const read=k=>fs.readFileSync(out+k,'utf8')
const anchor=(path,text)=>'<a href="'+path+'">'+text+'</a>'
const example='{"campaign":"Spring sale","daily":[120,175],"id":9007199254740993}'
for(let i=0;i<3;i++){
 const l=(...t)=>t[i], lang=languages[i]
 function shell(id,title,desc,body){
  const path=id?localPath(id,i):landing[i], url=home+path
  const variants=languages.map((lang,j)=>'<link rel="alternate" hreflang="'+lang+'" href="'+home+(id?localPath(id,j):j?landing[j]:'')+'">').join('')
  const langs=languages.map((_,j)=>j===i?'':anchor(id?localPath(id,j):landing[j],['한국어','EN','日本語'][j])).join('')
  const html='<!doctype html><html lang="'+lang+'"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+title+' · AllKitBox</title><meta name="description" content="'+escapeText(desc)+'"><link rel="canonical" href="'+url+'">'+variants+'<meta property="og:title" content="'+title+'"><meta property="og:url" content="'+url+'"><meta property="og:description" content="'+escapeText(desc)+'"><meta name="google-adsense-account" content="ca-pub-5292349498781829"><link rel="stylesheet" href="style.css?v=7"></head><body class="studio"><header><div class="wrap row"><a class="logo" href="'+landing[i]+'">AllKitBox</a>'+langs+'</div></header><main class="wrap">'+body+'</main><footer class="wrap"><div class="row">'+anchor(landing[i],l('전체 도구','All tools','ツール一覧'))+anchor(i?'en-privacy.html':'privacy.html',l('개인정보 처리 안내','Privacy','プライバシー (EN)'))+anchor(i?'en-contact.html':'contact.html',l('문의','Contact','お問い合わせ (EN)'))+'</div></footer><script src="measure.js?v=7"></script></body></html>'
  write(path,html)
  newPages.push(path)
 }
 const related=id=>'<div class="picks">'+ids.filter(k=>k!==id).map(k=>anchor(localPath(k,i),'<b>'+catalog[k][i][0]+'</b><span>'+catalog[k][i][1]+' →</span>')).join('')+'</div>'
 if(i===2)shell('','無料オンラインツール 日本語版','JSON整形、Unix時刻変換、年始からの日数とISO週番号をブラウザで確認できます。','<section class="intro"><small>ALLKITBOX / 日本語</small><h1>日付とデータのツール</h1><p>入力したデータはブラウザ内で処理されます。登録は不要です。</p></section>'+related(''))
 for(const id of ids){
  const [name,desc,h,p,q]=catalog[id][i]
  const json=id==='json',epoch=id==='epoch'
  const opts=json?[[2,l('2칸','2 spaces','2スペース')],[4,l('4칸','4 spaces','4スペース')],[0,l('한 줄 압축','Minify','一行に圧縮')]]:epoch?[[1000,l('초','Seconds','秒')],[1,l('밀리초','Milliseconds','ミリ秒')]]:[]
  const controls='<form id="run"><label for="value">'+(json?'JSON':epoch?'Unix timestamp':l('날짜 선택','Select date','日付を選択'))+'</label>'+(json?'<textarea id="value" rows="5" spellcheck="false" maxlength="250001">'+example+'</textarea>':epoch?'<input id="value" inputmode="numeric" value="1704067200">':'<input id="value" type="date" min="1000-01-01" max="9998-12-31">')+'<div class="row">'+(opts.length?'<select id="mode" aria-label="'+l('방식','Mode','形式')+'">'+opts.map(([v,label])=>'<option value="'+v+'">'+label+'</option>').join('')+'</select>':'')+'<button class="primary">'+(json?l('정렬하기','Format','整形'):epoch?l('변환하기','Convert','変換'):l('계산하기','Calculate','計算'))+'</button>'+(epoch?'<button id="now" type="button">'+l('현재 시각','Now','現在時刻')+'</button>':'')+'</div></form>'
  shell(id,name+' | '+desc,desc+'. '+p,'<section class="intro"><small>'+l('브라우저에서 바로 처리','PROCESSED IN YOUR BROWSER','ブラウザ内で処理')+'</small><h1>'+name+'</h1><p>'+desc+'</p></section><section class="work">'+controls+'<pre id="answer" aria-live="polite"></pre><button id="copy" class="action">'+l('결과 복사','Copy','コピー')+'</button></section><article class="task-notes"><h2>'+h+'</h2><p>'+p+'</p><p>'+q+'</p></article><h2>'+l('함께 쓰는 도구','Related tools','関連ツール')+'</h2>'+related(id)+'<script>'+compute.toString()+';('+interact.toString()+')("'+id+'",'+i+')</script>')
 }
}

const tutorials=[
 ['ad-report','광고비 80만 원으로 상담 20건, 광고 성과 보고서 쓰는 법','클릭부터 유효 상담, 매출까지 순서대로 검산해 보세요.','광고·매출',[
 ['ads','클릭 단가로 매체 지출 확인하기','광고비 계산기','평균 클릭당 비용 800원과 클릭 수 1,000회를 넣으면 80만 원입니다. 매체별 청구 금액과 차이가 나면 날짜 범위와 세금 포함 여부를 먼저 맞추세요. 평균 단가가 반올림된 경우에는 매체에 실제로 기록된 지출을 쓰세요.'],
 ['percent','중복 상담을 뺀 전환율 계산하기','퍼센트 계산기','상담 신청이 20건이면 클릭 대비 전환율은 2%입니다. 이 중 중복이 4건이라면 유효 전환율은 16 ÷ 1,000 × 100 = 1.6%예요. 기준 금액에 1000, 비율에 1.6을 입력해 16건인지 검산해 보세요. 유효 상담 한 건당 지출은 80만 원 ÷ 16 = 5만 원입니다.'],
 ['roas','실제 매출이 확인된 뒤 ROAS 추가하기','ROAS 계산기','확정된 광고 매출이 320만 원이면 320만 ÷ 80만 × 100 = 400%입니다. 매체 두 곳에서 같은 계약을 전환으로 집계했다면 한 번만 더하세요. 매출이 확정되기 전 보고서에는 상담 단가를 쓰고 ROAS는 미집계로 두세요.']]],
 ['photo-upload','사진을 가로 600px, JPG 500KB 이하로 만드는 순서','제출 사이트가 크기와 용량을 동시에 제한할 때 확인할 세 가지예요.','사진·파일',[
 ['convert','허용 파일 형식부터 확인하기','JPG 변환','PNG나 WebP를 받지 않는 신청서라면 JPG로 변환하세요. 파일 이름의 확장자만 바꿔도 원래 이미지 형식은 그대로입니다. 이미 JPG라면 다음 단계부터 진행하세요.'],
 ['resize','픽셀 수를 먼저 줄이기','사진 크기 조절','가로 2400px, 세로 1800px 사진을 직접 입력 모드에서 가로 600px로 줄이면 세로는 450px가 됩니다. 원본의 16분의 1에 해당하는 픽셀 수예요. 세로 규격이 따로 있다면 자동 비율 결과가 맞는지 확인하세요.'],
 ['compress','최종 파일을 500KB 이하로 압축하기','사진 용량 줄이기','저장한 파일이 500,000바이트보다 클 때만 압축하세요. 500 KB를 고른 뒤 내려받은 사본의 픽셀 수도 다시 확인하세요. 압축기가 목표 용량에 맞추기 위해 크기를 추가로 줄일 수 있습니다. 재시도할 때는 원본에서 다시 시작하면 화질 저하를 줄일 수 있어요.']]],
 ['application-text','자기소개서 500자와 1,500바이트 제한 맞추기','글자 수가 맞는데도 문장이 잘리는 문제를 점검합니다.','텍스트·취업',[
 ['count','공백 포함과 제외 구분하기','글자 수 세기','“매출 20% 증가”는 공백 포함 9자, 공백 제외 7자예요. 두 수치의 차이는 단어 사이의 공백 두 칸입니다. 채용 사이트에 공백 기준이 없을 때는 같은 문장을 넣어 비교하세요.'],
 ['space','의도치 않은 공백 정리하기','공백 정리','문서에서 옮겨 온 내용은 줄 끝 공백과 빈 줄을 확인하세요. 연속 공백을 줄이되 문단을 나눴던 줄바꿈까지 사라지지 않았는지 읽어 보세요. 모든 공백을 한꺼번에 없애면 가독성이 떨어질 수 있어요.'],
 ['bytes','UTF-8 기준과 제출처 비교하기','바이트 제한 검사','위 예시의 한글 4자는 12바이트, 숫자와 기호는 3바이트, 공백은 2바이트로 총 17바이트입니다. 1,500바이트가 한글 500자와 일치하는 것은 3바이트짜리 글자로만 채울 때예요. 마지막에 제출 창에 붙여 넣어 끝 문장까지 남았는지 확인하세요.']]]
]
const guideLinks=tutorials.map(([slug,title,,category])=>anchor(slug+'.html','<small>'+category+'</small><b>'+title+'</b>')).join('')
for(const [slug,title,desc,category,steps] of tutorials){
 const k=slug+'.html'
 const content=steps.map(([id,h,label,text],j)=>'<article><small>0'+(j+1)+'</small><h2>'+h+'</h2><p>'+text+'</p>'+anchor(id+'.html',label+' →')+'</article>').join('')
 write(k,'<!doctype html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+title+' · 올킷박스</title><meta name="description" content="'+desc+'"><link rel="canonical" href="'+home+k+'"><meta property="og:title" content="'+title+'"><meta property="og:url" content="'+home+k+'"><meta name="google-adsense-account" content="ca-pub-5292349498781829"><link rel="stylesheet" href="style.css?v=7"></head><body class="studio"><header><div class="wrap row"><a class="logo" href="/">AllKitBox</a>'+anchor('index.html','전체 도구')+'</div></header><main class="wrap"><section class="intro"><small>'+category+' · 활용 가이드</small><h1>'+title+'</h1><p>'+desc+'</p></section><section class="work lessons">'+content+'</section></main><footer class="wrap"><div class="row">'+anchor('privacy.html','개인정보 처리 안내')+anchor('contact.html','문의')+'</div></footer><script src="measure.js?v=7"></script></body></html>')
 newPages.push(k)
 for(const [id] of steps)write(id+'.html',read(id+'.html').replace('</main>','<div class="learn">'+anchor(k,'활용 가이드 · '+title+' →')+'</div></main>'))
}

for(const [i,f] of ['app.js','english.js'].entries()){
 const additions=ids.map((id,j)=>({id,c:j===0?3:5,name:catalog[id][i][0],desc:catalog[id][i][1],k:['text','clock','date','date'][j]}))
 write(f,read(f).replace('let newOnly=', 'data.push(...'+JSON.stringify(additions)+');\nlet newOnly=')
 .replace('active=data.find(t=>t.id===id);','if('+JSON.stringify([...ids,'qr','wifi'])+'.includes(id)&&location.hash&&document.body.dataset.tool!==id){location.replace(href(id));return}active=data.find(t=>t.id===id);')
 .replace('새 도구 30','새 도구 34').replace('New tools 30','New tools 34').replaceAll('60개','64개').replaceAll('60가지','64가지'))
 const k=landing[i],quick=ids.map(id=>anchor(localPath(id,i),catalog[id][i][0])).join('')
 write(k,read(k).replace('<div id="quick">','<div class="newlinks"><strong>'+(i?'New':'신규')+'</strong>'+quick+'</div><div id="quick">')
 .replace('<a class="lang"', '<a class="lang" href="ja.html" lang="ja">JA</a><a class="lang"')
 .replace('</section><section id="tool"',(i?'':'<section class="manual"><h2>올킷박스 활용 가이드</h2><div class="picks">'+guideLinks+'</div></section>')+'</section><section id="tool"'))
}
write('measure.js',read('measure.js').replace('say=(ko,us)=>en?us:ko',
 'say=(ko,us)=>document.documentElement.lang==="ja"?({"Decline":"拒否","Allow":"許可","Analytics choice":"アクセス解析","Analytics settings":"アクセス解析の設定"}[us]||"アクセス解析を許可しますか？ Google Analytics がクッキーと端末情報を使って閲覧、ツール利用、エラーを集計します。入力内容は送信しません。ページ下部で変更できます。"):en?us:ko'))
write('style.css',read('style.css')+[
'.studio{word-break:normal;overflow-wrap:anywhere}.studio .wrap{max-width:890px}.studio header .row{min-height:68px;gap:18px}.studio .logo{margin-right:auto;color:var(--blue)}.studio .intro{margin:36px 0 24px}.studio small,.picks small{font-weight:750;letter-spacing:.035em;color:var(--blue)}.studio .intro h1{margin:10px 0;font-size:clamp(25px,4.4vw,40px);text-wrap:balance}.studio p,.picks span{color:var(--sub);line-height:1.72}.studio .work,.picks a{background:var(--paper);border:1px solid var(--line);border-radius:18px;padding:clamp(16px,3vw,28px)}.studio label{font-weight:700}.studio input,.studio textarea,.studio select{background:var(--bg);border:1px solid var(--line);color:inherit;border-radius:10px;padding:12px;min-width:0;max-width:100%;font-size:16px}.studio input,.studio textarea{width:100%;margin:8px 0 12px;display:block}.studio textarea{font-family:monospace;resize:vertical}.studio .row{flex-wrap:wrap}.studio .row>*{flex:none}.studio button,.studio select{min-height:44px}.studio .primary{padding:10px 20px;background:var(--blue);color:white}.studio #answer{background:var(--bg);padding:16px;max-height:45vh;overflow:auto;white-space:pre-wrap;border-radius:12px;font:600 16px/1.65 monospace;user-select:text}.studio .task-notes{max-width:100%}.studio .task-notes p:last-child{margin:0}.lessons article+article{margin-top:26px;padding-top:24px;border-top:1px solid var(--line)}.lessons h2{margin:6px 0 12px}.lessons a,.learn a{display:inline-block;padding:12px 0;color:var(--blue);font-weight:700}.learn{max-width:850px;margin:10px auto}.picks{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,230px),1fr));gap:12px;margin-top:14px}.picks b,.picks span{display:block;margin-top:6px}.picks a:hover{border-color:var(--blue)}.manual{margin:40px 0}.newlinks{display:flex;flex-wrap:wrap;gap:6px 14px;align-items:center;font-size:14px;margin-top:15px}.newlinks strong{color:var(--blue)}.newlinks a:hover{text-decoration:underline}.newlinks a{padding:6px 0}.bar .lang+.lang{margin-left:-42px}.studio button[hidden]{display:none!important}',
'@media(max-width:980px){.bar .lang+.lang{margin-left:0}.bar{gap:8px}.bar .lang{margin:0;padding:0 9px}.studio header .row{gap:10px}}',
'@media(max-width:760px){body{overflow-wrap:anywhere}.wrap{width:93%}.bar .logo{font-size:22px}.bar .logo svg{width:25px}.bar .lang{padding:0 8px;font-size:13px}.panel input,.panel textarea,.panel select,#search{font-size:16px;min-width:0;max-width:100%}.panel label,.card,.row>*{min-width:0}.panel button,#tabs button,#consentBox button,.action,.star,.bar .lang,#theme{min-height:44px}.star{min-width:44px;right:4px;top:5px}.newlinks{flex-wrap:nowrap;overflow:auto;white-space:nowrap;gap:14px;margin:10px 0 0}.newlinks a{padding:12px 0}.newlinks strong{position:sticky;left:0;background:var(--bg);padding-right:5px}.panel .row{flex-wrap:wrap}.panel .row button{max-width:100%}.panel #output{overflow-x:auto}#consentBox{font-size:13px;padding:12px}.studio .intro{margin:22px 0 16px}.studio header .row{min-height:58px}.studio .work .row>*{flex:1 1 auto}.studio h2{font-size:19px}.studio .work{padding:14px}.studio .logo{font-size:23px}footer{padding-bottom:calc(96px + env(safe-area-inset-bottom))}}',
'@media print{.learn,.manual,.newlinks{display:none!important}}'
].join('\n'))
// Content-addressed files can be reused across pages and are invalidated when their contents change.
const assets=['app.js','english.js','style.css','measure.js','qr.js','kit.svg']
const headers=[]
const assetMap=assets.map(name=>{
 const digest=require('node:crypto').createHash('sha256').update(fs.readFileSync(out+name)).digest('hex').slice(0,16)
 const target=name.replace('.', '-'+digest+'.')
 fs.copyFileSync(out+name,out+target)
 headers.push('/'+target+'\n  Cache-Control: public, max-age=31536000, immutable')
 return [name,target]
})
write('_headers',headers.join('\n')+'\n')
for(const k of [...pages,...newPages]){
 let s=read(k).replaceAll('60가지','64가지').replaceAll('60개','64개').replaceAll('60 free','64 free')
 if(!/^(en-)?(qr|wifi)\.html$/.test(k))s=s.replace('<script src="qr.js"></script>','')
 if(landing.slice(0,2).includes(k))s=s.replace('</head>','<link rel="alternate" hreflang="ja" href="'+home+'ja.html"></head>')
 for(const [name,target] of assetMap)s=s.replace(new RegExp('((?:src|href)=")'+name.replace('.','\\.')+'(?:\\?v=\\d+)?"','g'),'$1'+target+'"')
 write(k,s)
}
write('sitemap.xml',read('sitemap.xml').replace('</urlset>',newPages.map(k=>'<url><loc>'+home+k+'</loc></url>').join('\n')+'\n</urlset>'))
console.log('Total pages',pages.length+newPages.length)
