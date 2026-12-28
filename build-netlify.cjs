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
 index:'툴픽 | 사진 압축·PDF 편집·글자 수 등 무료 도구 60개',
 en:'Toolpick | 60 free image, PDF, text and calculation tools',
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
  const value=title+(g||!['index','en'].includes(slug)?' · Toolpick':'')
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
 const meta = ['<meta property="og:type" content="website">','<meta property="og:site_name" content="Toolpick">','<meta property="og:url" content="'+(k==='index.html'?home:home+k)+'">']
 if(k==='index.html'){
  meta.push('<meta name="naver-site-verification" content="23b89e049cfedca52e3c35868aac4a4c1e6f13e1" />')
  meta.push('<script type="application/ld+json">'+JSON.stringify({'@context':'https://schema.org','@type':'WebSite',name:'툴픽',alternateName:'Toolpick',url:home,inLanguage:['ko','en']})+'</script>')
 }
 fs.writeFileSync(out+k,enhance(page,k).replace('</head>',meta.join('')+'</head>'))
}
for(const file of ['app.js','english.js','measure.js','style.css','kit.svg','qr.js','qr-license.txt','google4a61583c0d84bc26.html'])fs.copyFileSync(file,out+file)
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