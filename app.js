const $=s=>document.querySelector(s),icons={
all:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
star:'M12 2l3 6.6 7.2 1-5.2 5 1.2 7L12 18.2l-6.2 3.4 1.2-7-5.2-5 7.2-1Z',
clock:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 6v6l4 2',
moon:'M20.8 14a9 9 0 0 1-11-11A9.5 9.5 0 1 0 20.8 14Z',sun:'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 1v2m0 18v2M1 12h2m18 0h2M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2',
find:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0M16 16l5 5',
img:'M5 3h14q2 0 2 2v14q0 2-2 2H5q-2 0-2-2V5q0-2 2-2ZM3 17l5-5 4 4 4-5 5 5M10 8a1.5 1.5 0 1 1-3 0 1.5 1.5 0 1 1 3 0',
calc:'M6 2h12q2 0 2 2v16q0 2-2 2H6q-2 0-2-2V4q0-2 2-2ZM8 7h8M8 12h.1M12 12h.1M16 12h.1M8 17h.1M12 17h.1M16 17h.1',
text:'M4 7V4h16v3M12 4v16m-4 0h8',
biz:'M3 7h18v14H3zM8 7V4h8v3M3 12q9 3 18 0M12 13v2',
date:'M3 5h18v16H3zM7 3v4m10-4v4M3 10h18M8 14h1m4 0h2M8 17h1',
dice:'M6 3h12q3 0 3 3v12q0 3-3 3H6q-3 0-3-3V6q0-3 3-3ZM8 8h.2M16 8h.2M12 12h.2M8 16h.2M16 16h.2',
qr:'M3 3h6v6H3zM15 3h6v6h-6zM3 15h6v6H3zM15 15h2v2h-2zM21 14v3M14 21h3M21 21h.1',
doc:'M5 2h9l5 5v15H5ZM14 2v6h5M9 12h6M9 16h5',
per:'M5 19L19 5M10 7a3 3 0 1 1-6 0 3 3 0 1 1 6 0M20 17a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
wheel:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M2 12h20M12 2v20M5 5l14 14M5 19L19 5',
resize:'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6M8 8h8v8H8z',
bar:'M2 5v14M6 5v14M9 5v14M14 5v14M16 5v14M21 5v14',
sort:'M3 5h18M3 12h13M3 19h8'}
const icon=(k,w=19,fill=false)=>'<svg width="'+w+'" height="'+w+'" viewBox="0 0 24 24" fill="'+(fill?'currentColor':'none')+'" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+icons[k]+'"/></svg>'
const cats=['전체','이미지·PDF','금융·계산','텍스트·취업','비즈니스','생활 편의','랜덤·게임'],ci=['all','img','calc','text','biz','date','dice'],colors=['','8254e9','276af1','089c75','ec7631','e05283','7554de']
const data=`compress|1|사진 용량 줄이기|화질을 조절해 JPG 용량을 줄여요|img
count|3|글자 수 세기|공백 포함·제외, 바이트까지 확인해요|text
percent|2|퍼센트 계산기|비율과 할인 금액을 바로 계산해요|per
qr|4|QR 코드 만들기|링크와 텍스트를 QR로 만들어요|qr
pdf|1|사진 PDF 변환|여러 장의 사진을 PDF로 인쇄해요|doc
day|5|날짜 계산기|두 날짜의 차이와 디데이를 구해요|date
wheel|6|룰렛 돌리기|후보를 입력하고 하나를 뽑아요|wheel
vat|4|부가세 계산기|공급가액과 세액을 나눠 계산해요|calc
resize|1|사진 크기 조절|비율을 유지해 가로 폭을 바꿔요|resize
convert|1|JPG 변환|PNG와 WebP를 JPG로 바꿔요|img
passport|1|증명사진 자르기|가운데를 35 대 45 비율로 잘라요|resize
mark|1|워터마크 넣기|이미지에 나만의 문구를 더해요|text
loan|2|대출 계산기|원리금 균등 월 납입액을 구해요|calc
interest|2|이자 계산기|세전 단리와 월복리를 비교해요|per
car|2|자동차 할부 계산기|선수금을 반영해 납입액을 비교해요|calc
wage|2|시급 계산기|근무시간을 급여로 환산해요|clock
shift|2|근무시간 계산기|야간 근무와 휴게시간을 반영해요|clock
week|2|근무일수 계산기|주말을 제외한 평일 수를 세어요|date
words|3|단어 수 세기|단어와 문단 수를 확인해요|doc
grade|3|학점 계산기|이수 학점과 평점으로 평균을 구해요|calc
resume|3|이력서 만들기|기본 이력서를 작성하고 인쇄해요|doc
typing|3|타자 연습|한글 문장을 입력해 정확도를 확인해요|text
barcode|4|바코드 생성기|Code 39 바코드 이미지를 만들어요|bar
trade|4|거래명세서 작성|품목별 거래 내역을 정리해요|biz
quote|4|견적서 만들기|수량과 단가로 견적을 작성해요|doc
card|4|명함 만들기|이름과 연락처를 명함으로 만들어요|biz
age|5|만 나이 계산기|기준일에 맞춰 나이를 계산해요|date
unit|5|단위 변환기|길이와 무게, 면적을 환산해요|resize
calendar|5|달력 만들기|원하는 달을 선택해 인쇄해요|date
draw|6|랜덤 숫자 뽑기|중복 없이 번호를 추첨해요|dice
merge|1|PDF 합치기|여러 PDF를 선택 순서로 합쳐요|doc
split|1|PDF 페이지 추출|필요한 페이지만 새 PDF로 저장해요|doc
pixel|1|사진 모자이크|지정한 영역을 픽셀로 가려요|img
webp|1|WebP 변환|웹용으로 용량을 줄여 저장해요|img
clean|1|사진 정보 제거|재인코딩해 원본 EXIF를 제외해요|img
compound|2|복리 계산기|월 납입금을 포함한 잔액을 계산해요|per
mileage|2|연비 계산기|주행거리와 주유량을 비교해요|calc
gas|2|유류비 계산기|거리와 리터당 가격으로 예산을 잡아요|calc
margin|2|마진율 계산기|판매가 대비 이익률을 확인해요|per
raise|2|연봉 인상률|기존 연봉과 새 연봉을 비교해요|per
bytes|3|바이트 제한 검사|한글 포함 UTF-8 분량을 확인해요|text
keyboard|3|한영 오타 변환|영문으로 잘못 친 한글을 복원해요|text
space|3|공백 정리|여분의 공백과 줄바꿈을 정리해요|text
unique|3|중복 줄 제거|처음 나온 순서로 한 줄씩 남겨요|doc
diff|3|텍스트 비교|달라진 줄을 나란히 확인해요|doc
roas|4|ROAS 계산기|광고비 대비 매출을 확인해요|per
ads|4|광고비 계산기|클릭당 비용과 목표 클릭으로 예산 산출|calc
breakpoint|4|손익분기점 계산기|고정비를 회수할 판매량을 구해요|biz
price|4|가격표 제작기|상품명과 가격을 이미지로 만들어요|biz
wifi|4|와이파이 QR 만들기|매장용 접속 코드를 만들어요|qr
splitbill|5|더치페이 계산기|나머지 1원까지 나눠 정산해요|calc
area|5|평수 계산기|제곱미터를 평으로 바꿔요|resize
anniv|5|기념일 계산기|만난 날부터 100일과 1주년을 찾아요|date
shoe|5|신발 사이즈 비교|발 길이로 해외 사이즈를 추정해요|resize
world|5|세계 시간 변환|같은 시각을 여러 도시에서 확인해요|clock
ladder|6|사다리 타기|이름별 결과와 이동 경로를 확인해요|wheel
teams|6|랜덤 팀 나누기|인원 차이가 1명 이내가 되게 섞어요|dice
lunch|6|점심 메뉴 추천|후보 중 오늘의 한 끼를 골라요|dice
lot|6|제비뽑기|명단에서 당첨자를 무작위로 골라요|star
reflex|6|반응속도 테스트|신호가 바뀌면 바로 눌러보세요|clock`.split('\n').map(s=>{let [id,c,name,desc,k]=s.split('|');return{id,c:+c,name,desc,k}})
let newOnly=false,cat=0,mode=0,alpha=false,active,runId=0,timer
const read=k=>{try{return JSON.parse(localStorage.getItem('tp'+k))||[]}catch{return []}},save=(k,v)=>{try{localStorage.setItem('tp'+k,JSON.stringify(v))}catch{}}
let fav=read('fav'),recent=read('recent'),search=$('#search')
function theme(d){document.body.classList.toggle('dark',d);$('#theme').innerHTML=icon(d?'sun':'moon');save('dark',+d)}
theme(read('dark')===1);$('#theme').onclick=()=>theme(!document.body.classList.contains('dark'))
$('.search span').innerHTML=icon('find',23)
const badge=t=>'<span class="badge" style="--color:#'+colors[t.c]+';--tint:#'+colors[t.c]+'1c">'+icon(t.k,27)+'</span>'
function star(t){let v=fav.includes(t.id);return '<button aria-label="'+t.name+' 즐겨찾기" aria-pressed="'+v+'" class="star '+(v?'saved':'')+'" onclick="toggleFav(\''+t.id+'\',this)">'+icon('star',21,v)+'</button>'}
function toggleFav(id,b){fav=fav.includes(id)?fav.filter(x=>x!==id):[...fav,id];save('fav',fav);if(active)b.outerHTML=star(active);else list()}
function list(){shortcuts();
$('#tabs').innerHTML=cats.map((x,i)=>'<button class="'+(cat===i?'on':'')+'" onclick="cat='+i+';newOnly=false;list()">'+icon(ci[i])+x+'</button>').join('')
let q=search.value.toLowerCase().replace(/\s/g,''),shown=data.filter((t,i)=>(!newOnly||i>=30)&&(!mode||(mode===1?fav:recent).includes(t.id))&&(!cat||t.c===cat)&&(t.name+t.desc+t.id+cats[t.c]).replace(/\s/g,'').toLowerCase().includes(q))
if(alpha)shown.sort((a,b)=>a.name.localeCompare(b.name,'ko'));else if(mode===2)shown.sort((a,b)=>recent.indexOf(a.id)-recent.indexOf(b.id))
$('.heading h2').innerHTML=(q?'검색 결과':mode?['','즐겨찾기','최근 사용'][mode]:cat?cats[cat]:'전체 도구')+'<small>'+shown.length+'</small>'
$('#sort').innerHTML=icon('sort')+(alpha?'가나다순':mode===2?'최근순':'추천순')
$('#grid').innerHTML=shown.map(t=>'<article class="card"><a href="'+href(t.id)+'">'+badge(t)+'<b>'+t.name+'</b><p>'+t.desc+'</p></a>'+star(t)+'</article>').join('')||'<div class="empty">'+(q||cat?'조건에 맞는 도구가 없어요.':mode===1?'도구의 별을 누르면 여기에 모여요.':'최근 사용한 도구가 없어요.')+'<button style="margin:auto" onclick="location.hash=\'\';init()">전체 도구 보기</button></div>'
}
search.oninput=()=>{newOnly=false;list()};$('#sort').onclick=()=>{alpha=!alpha;list()}
onkeydown=e=>{if(e.key==='/'&&!active&&document.activeElement!==search){e.preventDefault();search.focus()}}
function init(){newOnly=false;urls.forEach(u=>URL.revokeObjectURL(u));urls=[];clearInterval(timer);runId++;let id=location.hash.slice(1)||document.body.dataset.tool||'';active=data.find(t=>t.id===id);mode=Math.max(0,['','favorites','recent'].indexOf(id));cat=0;alpha=false;search.value=''
$('nav').innerHTML=['전체 도구','즐겨찾기','최근 사용'].map((v,i)=>'<a class="'+(i===mode?'on':'')+'" href="#'+['','favorites','recent'][i]+'">'+icon(['all','star','clock'][i],17)+v+'</a>').join('')
$('#home').hidden=!!active;$('#tool').hidden=!active;$('#tool').innerHTML='';document.title=(active?active.name:'무료 온라인 도구')+' · AllKitBox'
if(active){recent=[id,...recent.filter(x=>x!==id)].slice(0,12);save('recent',recent);openTool(active)}else {cat=Number(id.match(/^cat([1-6])$/)?.[1]||0);list()}routes();scrollTo(0,0)}
onhashchange=init
document.addEventListener('click',e=>{if(e.target.closest('a[href="#"]')&&!location.hash&&!active)init()})
const dateStr=d=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-'),today=dateStr(new Date()),later=dateStr(new Date(Date.now()+86400000*14))
const esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const fmt=n=>Number(n).toLocaleString('ko-KR',{maximumFractionDigits:4}),won=n=>fmt(Math.round(n))+'원'
const dates=[['시작일',today,'date'],['종료일',later,'date']],finance=[['연이율 (%)',4.5],['기간 (개월)',36]],doc=[['공급자','올킷박스 스튜디오'],['거래처','샘플 상사'],['품목, 수량, 단가 (한 줄에 한 품목)','디자인, 2, 150000\n출력, 5, 12000','area']]
const sentence='오늘도 작은 도전이 새로운 기회를 만듭니다.'
const forms={compress:[['JPG 품질 (1~100)',70]],resize:[['가로 크기 (px)',800]],mark:[['워터마크 문구','AllKitBox']],percent:[['기준 금액',100000],['비율 (%)',15]],vat:[['금액',110000],['세율 (%)',10],['금액 기준',['세금 포함','세금 별도']]],day:dates,week:dates,age:[['생년월일','1995-05-10','date'],['기준일',today,'date']],loan:[['원금 (원)',10000000],...finance],car:[['차량 가격 (원)',35000000],['선수금 (원)',5000000],...finance],interest:[['원금 (원)',1000000],...finance],wage:[['시급 (원)',12000],['하루 근무시간',8],['근무일수',20]],shift:[['출근','09:00','time'],['퇴근','18:00','time'],['휴게시간 (분)',60]],unit:[['수치',84],['변환 방향',['㎡ → 평','평 → ㎡','cm → 인치','인치 → cm','kg → lb','lb → kg','km → 마일','마일 → km']]],count:[['분석할 글','','area']],words:[['분석할 글','','area']],typing:[['연습 문장',sentence],['위 문장을 따라 입력하세요','','area']],grade:[['이수 학점, 평점 (한 줄에 한 과목)','3, 4.5\n2, 3.5\n3, 4','area']],resume:[['이름','홍길동'],['연락처','hello@example.com'],['소개','지원 직무와 강점을 적어주세요.','area'],['경력 및 학력','기간과 주요 업무를 적어주세요.','area']],trade:doc,quote:doc,card:[['회사명','AllKitBox'],['이름','김지민'],['직함','디자이너'],['연락처','hello@example.com']],calendar:[['대상 월',today.slice(0,7),'month'],['제목','월간 일정']],wheel:[['후보 (쉼표 또는 줄바꿈으로 구분)','한식, 중식, 일식, 양식, 분식','area']],draw:[['시작 번호',1],['끝 번호',45],['추첨 개수',6]],qr:[['텍스트 또는 주소','https://example.com']],barcode:[['영문 대문자, 숫자, 공백, 하이픈 등 최대 32자','PICK-2026']]}
const names=['참여자 (쉼표로 구분)','지민, 지수, 서준, 현우'],baseText=['원본 텍스트','','area']
Object.assign(forms,{
compress:[['최대 용량',['500 KB','100 KB','1 MB','직접 품질 지정']],['최대 품질 (1~100)',90]],resize:[['크기',['직접 입력','정사각형 1080','세로형 1080×1350','가로형 1280×720']],['직접 입력 시 가로 (px)',800]],
split:[['페이지 범위','1']],pixel:[['왼쪽 (%)',25],['위 (%)',25],['폭 (%)',50],['높이 (%)',50]],webp:[['품질 (%)',80]],
compound:[['원금',1000000],['매월 말 납입액',100000],...finance],mileage:[['주행거리 (km)',450],['주유량 (L)',30]],gas:[['거리 (km)',150],['연비 (km/L)',15],['가격 (원/L)',1700]],margin:[['판매가',50000],['원가 및 비용',30000]],raise:[['기존 연봉',40000000],['새 연봉',42000000]],
bytes:[baseText,['제한 바이트',1000]],keyboard:[['두벌식 영문 입력','dkssudgktpdy','area']],space:[baseText,['정리 방식',['연속 공백 축소','모든 공백 제거','줄바꿈만 제거']]],unique:[baseText],diff:[baseText,['비교할 텍스트','','area']],
roas:[['광고비',100000],['광고 매출',450000]],ads:[['클릭당 단가 (원)',850],['목표 클릭 수',500]],breakpoint:[['고정비',1000000],['판매가',25000],['개당 변동비',15000]],price:[['매장명','픽 카페'],['상품명','아메리카노'],['가격 (원)',3500]],wifi:[['네트워크 이름',''],['비밀번호','','password'],['보안',['WPA','WEP','nopass']]],
splitbill:[['총액 (원)',100000],['인원',3]],area:[['면적 (㎡)',84]],anniv:[['첫날',today]],shoe:[['발 길이 (mm)',265]],world:[['기기 현지 날짜',today,'date'],['시각','12:00','time']],
ladder:[names,['결과 (쉼표로 구분)','커피, 통과, 통과, 통과']],teams:[names,['팀 수',2]],lunch:[['메뉴 후보','제육볶음, 쌀국수, 돈가스, 순두부, 김밥, 샐러드','area']],lot:[names,['당첨자 수',1]],reflex:[]})
function numberFrom(s){s=String(s).trim();check(/^-?(?:\d+|\d{1,3}(?:,\d{3})+)(?:\.\d+)?$/.test(s)&&Math.abs(Number(s.replaceAll(',','')))<=1e15,'숫자와 천 단위 쉼표를 확인하세요.');return Number(s.replaceAll(',',''))}
function hangul(s){
const first='rRseEfaqQtTdwWczxvg',mid=['k','o','i','O','j','p','u','P','h','hk','ho','hl','y','n','nj','np','nl','b','m','ml','l'],last=['','r','R','rt','s','sw','sg','e','f','fr','fa','fq','ft','fx','fv','fg','a','q','qt','t','T','d','w','c','z','x','v','g']
s=s.replace(/[A-Z]/g,x=>'REQTWOP'.includes(x)?x:x.toLowerCase())
let out='',i=0
while(i<s.length){let k=first.indexOf(s[i]),m=mid.indexOf(s[i+1]);if(k<0||m<0){out+=k>=0?'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ'[k]:mid.includes(s[i])?String.fromCharCode(12623+mid.indexOf(s[i])):s[i];i++;continue}
i+=2;let pair=mid.indexOf(s.slice(i-1,i+1));if(pair>=0&&i<s.length){m=pair;i++}
let l=0;if(last.includes(s[i])&&!mid.includes(s[i+1])){l=last.indexOf(s[i++]);let j=last.indexOf(s.slice(i-1,i+1));if(i<s.length&&j>0&&!mid.includes(s[i+1])){l=j;i++}}
out+=String.fromCharCode(44032+588*k+28*m+l)}return out}
function shuffle(x){for(let i=x.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[x[i],x[j]]=[x[j],x[i]]}return x}
function choices(s){return s.split(/[,\n]/).map(t=>t.trim()).filter(Boolean)}
function extraResult(id,[a,b,c,d],head){
let pos=n=>n>0&&Number.isInteger(n)
switch(id){
case 'compound':check(a>=0&&b>=0&&c>=0&&c<=100&&pos(d)&&d<=1200);let sum=a;for(let i=0;i<d;i++)sum=sum*(1+c/1200)+b;return head(won(sum),'월복리 · 세전 이자 '+won(sum-a-b*d))
case 'mileage':check(a>=0&&b>0);return head(fmt(a/b)+' km/L')
case 'gas':check(a>=0&&b>0&&c>=0);return head(won(a/b*c),fmt(a/b)+' L 사용')
case 'margin':check(a>0&&b>=0);return head(fmt(100*(a-b)/a)+'%','이익 '+won(a-b))
case 'raise':check(a>0&&b>=0);return head(fmt(100*(b-a)/a)+'%','차액 '+won(b-a))
case 'bytes':check(pos(b));let len=new TextEncoder().encode(a).length;return head(len+' B',Math.abs(len-b)+' B '+(len>b?'초과':'남음'))
case 'keyboard':return head(hangul(a))
case 'space':return head(b==='모든 공백 제거'?a.replace(/\s/g,''):b==='줄바꿈만 제거'?a.replace(/\n+/g,' '):a.trim().replace(/[ \t]+/g,' '))
case 'unique':return head([...new Set(a.split('\n').map(x=>x.trim()))].filter(Boolean).join('\n'))
case 'diff':{let x=a.split('\n'),y=b.split('\n'),z=[];for(let i=0;i<Math.max(x.length,y.length);i++)if(x[i]!==y[i])z.push((i+1)+'행　'+(x[i]??'없음')+' → '+(y[i]??'없음'));return head(z.length+'개 행이 달라요',z.join('\n'))}
case 'roas':check(a>0&&b>=0);return head(fmt(b/a*100)+'%','매출 ÷ 광고비 × 100')
case 'ads':check(a>=0&&pos(b));return head(won(a*b),'클릭 단가 × 클릭 수')
case 'breakpoint':check(a>=0&&b>c&&c>=0,'판매가가 변동비보다 커야 해요.');return head(fmt(Math.ceil(a/(b-c)))+'개','개당 기여이익 '+won(b-c))
case 'splitbill':check(pos(b)&&pos(a));return head(won(Math.floor(a/b))+' × '+(b-a%b)+'명',a%b?won(Math.floor(a/b)+1)+' × '+a%b+'명':'균등 분배')
case 'area':check(a>0);return head(fmt(a*.3025)+'평')
case 'anniv':{let z=new Date(a+'T12:00:00');check(!isNaN(z));return head('100일 · '+dateStr(new Date(z.getFullYear(),z.getMonth(),z.getDate()+99)),'1주년 · '+dateStr(new Date(z.getFullYear()+1,z.getMonth(),z.getDate())))}
case 'shoe':check(a>=220&&a<=310);return head('미국 남성 약 '+fmt((a-180)/10)+' · 여성 약 '+fmt((a-165)/10),'성인용 대략적인 환산치예요. 구매 전 브랜드별 실측표를 확인하세요.')
case 'world':return head('같은 순간의 현지 시각',['Asia/Seoul','Asia/Tokyo','Europe/London','America/New_York','America/Los_Angeles'].map(timeZone=>timeZone+'　'+new Date(a+'T'+b).toLocaleString('ko-KR',{timeZone})).join('\n'))
case 'lot':case 'teams':case 'ladder':case 'lunch':{let x=shuffle(choices(a));check(x.length&&x.length<=300&&new Set(x).size===x.length,'중복 없이 1~300개를 입력하세요.');if(id==='lunch')return head(x[0]);if(id==='ladder'){let y=choices(b);check(y.length===x.length&&x.length>=2&&x.length<=12,'참여자와 결과를 같은 수로 2~12개 입력하세요.');let rows=[],path=x.map((_,i)=>i);for(let j=0;j<x.length*3;j++){let k=Math.floor(Math.random()*(x.length-1));[path[k],path[k+1]]=[path[k+1],path[k]];rows.push('<path d="M'+(20+40*k)+' '+(25+j*10)+'h40"/>')}let h=30+rows.length*10;return '<svg style="display:block;width:100%;max-height:340px" viewBox="0 0 '+x.length*40+' '+(h+25)+'" stroke="currentColor" stroke-width="2">'+x.map((_,i)=>'<path d="M'+(20+40*i)+' 16V'+h+'"/><text fill="currentColor" stroke="none" text-anchor="middle" x="'+(20+40*i)+'" y="13">'+(i+1)+'</text>').join('')+rows.join('')+'</svg>'+esc(x.map((s,i)=>(i+1)+'. '+s+' → '+y[path.indexOf(i)]).join('\n'))}
check(pos(b)&&b<=x.length);return head(id==='lot'?x.slice(0,b).join(', '):Array.from({length:b},(_,j)=>(j+1)+'팀 · '+x.filter((_,i)=>i%b===j).join(', ')).join('\n'))}
}}
function reflex(out){let b=document.createElement('button'),stamp=0;b.type='button';b.className='primary';b.textContent='초록색이 되면 눌러주세요';out.append(b);timer=setTimeout(()=>{b.style.background='#047857';b.textContent='지금!';stamp=performance.now()},1000+Math.random()*2600);b.onclick=()=>{clearTimeout(timer);out.textContent=stamp?Math.round(performance.now()-stamp)+' ms':'너무 빨랐어요. 다시 시작해 보세요.'}}

const single=document.body.hasAttribute('data-single'),href=id=>single?'#'+id:id?id+'.html':'index.html'
function routes(){if(single)return;document.querySelectorAll('a[href^="#"]').forEach(l=>{let id=l.getAttribute('href').slice(1);if(data.some(t=>t.id===id))l.href=href(id);else if(active)l.href='index.html#'+id})}
function track(id,type){window.tpMeasure?.(id,type);if(!prefs().stats)return;let rec=read('events');rec.push([today,id,type]);save('events',rec.slice(-3000))}
function prefs(){return read('prefs')||{}}
function copy(text,b){navigator.clipboard.writeText(text).then(()=>b.textContent='복사 완료').catch(()=>prompt('복사할 내용',text))}
function info(k){
let dlg=$('dialog'),stats=read('events'),labels={about:'올킷박스 소개',privacy:'개인정보 및 저장 설정',terms:'이용 안내',contact:'문의와 오류 제보',stats:'내 사용 통계'}
let h={about:'사진 정리부터 광고비 계산까지, 6개 분야의 도구를 무료로 이용할 수 있어요. 검색창에 필요한 작업을 입력하거나 별을 눌러 자주 쓰는 도구를 모아 보세요.',terms:'계산 결과는 입력값과 각 도구의 가정에 따른 참고치예요. 실제 계약, 세금, 증명사진 제출 전에는 해당 기관의 기준을 확인하세요. 원본 파일은 별도로 보관하세요. 추첨은 가벼운 놀이용이에요.',contact:'사용한 도구와 재현 순서를 알려주세요. 공개 게시판이므로 개인정보, 비밀번호, 실제 고객 파일은 첨부하지 마세요.<a class="action" target="_blank" rel="noopener" href="https://github.com/satgod1993-max/toolpick/issues/new">GitHub에서 제보하기</a>',privacy:'입력 내용과 파일은 브라우저에서 처리합니다. 즐겨찾기, 최근 도구, 화면 설정은 이 기기에 남습니다. PDF 편집과 ZIP 저장은 jsDelivr에서 코드를 불러옵니다. 호스팅 및 CDN에 IP 등 접속 정보가 전달될 수 있습니다. 광고는 꺼져 있습니다. 별도 동의 시 Google Analytics에서 쿠키와 기기 정보로 페이지 조회, 도구별 실행 및 오류를 분석합니다. 분석 쿠키는 갱신일로부터 최대 180일 설정이며 하단 방문 분석 설정에서 거절할 수 있습니다. 입력값과 파일은 전송하지 않습니다.<p><label><input id="statsOpt" type="checkbox" '+(prefs().stats?'checked':'')+'> 이 기기에 도구별 사용·오류 기록 저장 (최대 3,000건)</label></p><button class="action" id="clearLocal">내 기록과 설정 모두 지우기</button>',stats:'이 기기에서 기록에 동의한 뒤 집계한 최근 3,000건만 표시합니다.<p>오늘 실행 '+stats.filter(r=>r[0]===today&&r[2]==='run').length+'회 · 전체 오류 '+stats.filter(r=>r[2]==='error').length+'회</p>'+data.map(t=>[t.name,stats.filter(r=>r[1]===t.id&&r[2]==='run').length]).filter(r=>r[1]).sort((a,b)=>b[1]-a[1]).map(r=>r.join('　')+'회').join('<br>')}[k]
dlg.innerHTML='<h2>'+labels[k]+'</h2><div>'+h+'</div><button class="primary" id="close">닫기</button>';dlg.showModal();$('#close').onclick=()=>dlg.close();if(k==='privacy'){$('#statsOpt').onchange=e=>save('prefs',{stats:e.target.checked});$('#clearLocal').onclick=()=>{if(confirm('이 브라우저의 올킷박스 기록과 설정을 모두 삭제할까요?')){for(let k of ['fav','recent','events','prefs','dark'])localStorage.removeItem('tp'+k);location.reload()}}}}
function enhance(t){
let form=$('form'),out=$('#output'),f=form.querySelector('[type=file]');if(t.id==='wifi'){let p=form.querySelector('[type=password]'),m=form.querySelector('select');p.autocomplete='new-password';m.onchange=()=>{p.disabled=m.value==='nopass';p.required=!p.disabled};form.addEventListener('reset',()=>setTimeout(()=>m.onchange(),0))}if(f){let box=f.parentNode;box.className='drop';box.ondragover=e=>{e.preventDefault();box.classList.add('hover')};box.ondragleave=()=>box.classList.remove('hover');box.ondrop=e=>{e.preventDefault();box.classList.remove('hover');if(!f.multiple&&e.dataTransfer.files.length!==1)return alert('한 개의 파일만 선택하세요.');f.files=e.dataTransfer.files;f.dispatchEvent(new Event('input',{bubbles:true}))}}
let aux=document.createElement('div');aux.className='row aux';out.after(aux)
function button(label,action){let b=document.createElement('button');b.textContent=label;b.onclick=()=>action(b);aux.append(b);return b}
let cb=button('결과 복사',b=>copy(out.innerText,b));cb.hidden=true;new MutationObserver(()=>{cb.hidden=!out.innerText.trim()||!!out.querySelector('a,canvas,button');cb.textContent='결과 복사'}).observe(out,{childList:true,subtree:true})
if(!single)button('주소 복사',b=>copy(location.origin+location.pathname,b))
let hint=document.createElement('details');hint.className='how';hint.innerHTML='<summary>'+t.name+' 사용법과 자주 묻는 질문</summary><p>'+tips[t.id]+'</p><strong>다시 시작하려면?</strong><p>초기화를 누르면 입력 예시가 복원돼요. 다른 도구로 이동하면 입력한 내용은 사라져요.</p>';$('.panel').after(hint)
routes()
}
function shortcuts(){
let s=$('#quick');s.hidden=!!(mode||cat||search.value);if(s.hidden)return
let events=read('events').filter(a=>a[2]==='run'),ids=[...new Set(events.map(a=>a[1]))].sort((a,b)=>events.filter(r=>r[1]===b).length-events.filter(r=>r[1]===a).length)
s.innerHTML='<b>'+(ids.length?'자주 쓰는 도구':'빠른 실행')+'</b>'+ (ids.length?ids.slice(0,4):['compress','count','roas','wheel']).map(id=>'<a href="'+href(id)+'">'+data.find(t=>t.id===id).name+'</a>').join('')+'<button onclick="newOnly=!newOnly;list()">'+(newOnly?'전체 보기':'새 도구 30')+'</button>'}

const tips={"compress":"목표 용량과 최대 품질을 고르세요. 품질만으로 부족하면 해상도를 줄입니다. KB는 1,000바이트입니다.","count":"줄바꿈도 한 글자로 포함합니다. 이모지 조합은 화면의 글자 수와 차이가 날 수 있어요.","percent":"기준 금액에 비율을 곱합니다. 기준 10만 원, 15%면 할인액은 1만 5천 원입니다.","qr":"주소는 https://로 시작하세요. 이미지 저장 뒤 휴대전화 카메라로 확인하세요.","pdf":"사진을 선택하고 인쇄 창에서 PDF 저장을 고르세요. 머리글과 바닥글을 끄면 깔끔합니다.","day":"두 날짜가 같으면 차이는 0일, 양끝 포함은 1일입니다.","wheel":"쉼표나 줄바꿈으로 2~24개를 나누세요. 같은 이름은 각각 후보로 취급합니다.","vat":"세금 포함 시 합계를 1+세율로 나눈 뒤 원 단위로 반올림합니다.","resize":"직접 입력은 가로 세로 비율을 유지합니다. 고정 규격은 가운데 기준으로 잘라요.","convert":"투명 영역은 흰색으로 채웁니다. JPG는 손실 압축 형식입니다.","passport":"중앙을 413×531픽셀로 자릅니다. 얼굴 크기와 배경은 제출처 기준을 직접 확인하세요.","mark":"사진 오른쪽 아래에 문구를 넣어요. 원본과 결과를 비교하고 저장하세요.","loan":"고정 연이율을 12로 나눈 월금리를 씁니다. 금리가 0이면 원금을 기간으로 나눕니다.","interest":"매달 이자가 원금에 더해지는 경우와 원금에만 이자가 붙는 경우를 비교합니다.","car":"차량 가격에서 선수금을 뺀 금액으로 계산합니다. 총 지출에는 선수금이 포함됩니다.","wage":"시급 × 하루 근무시간 × 근무일수입니다. 별도 수당과 공제는 포함하지 않아요.","shift":"퇴근이 더 이르면 다음 날로 봅니다. 시작과 종료가 같으면 0시간으로 계산합니다.","week":"두 날짜를 포함해 월요일부터 금요일까지 셉니다. 법정 공휴일은 별도로 빼주세요.","words":"공백을 기준으로 단어를 세고 빈 줄은 문단 수에서 제외합니다.","grade":"한 줄에 이수학점과 평점을 쉼표로 구분하세요. 평점은 0~4.5 사이로 적으세요.","resume":"이름과 연락처를 교체하고 경력을 적은 다음 미리보기에서 확인하세요.","typing":"예문을 따라 입력하면 같은 위치에 맞게 쓴 글자 비율이 표시됩니다.","barcode":"Code 39 규격입니다. 소문자는 대문자로 바뀝니다. 실제 인쇄 전 스캔하세요.","trade":"한 줄에 품목, 수량, 단가를 적습니다. 예시 ‘출력, 2, 150,000’의 합계는 30만 원입니다.","quote":"엑셀 3열을 붙여넣거나 쉼표로 구분하세요. 단가에 세금을 별도로 더하지 않습니다.","card":"회사명과 연락처를 넣어 1080×600픽셀 PNG로 저장하세요.","age":"기준일 기준으로 생일이 지나지 않았으면 연도 차이에서 1을 뺍니다.","unit":"환산 방향을 확인하세요. 1인치는 2.54cm로 계산합니다.","calendar":"연월을 선택하고 제목을 쓰세요. 공휴일 표시는 포함되지 않습니다.","draw":"범위의 양끝을 포함합니다. 같은 번호가 두 번 뽑히지 않아요.","merge":"PDF를 2개 이상 고르세요. 암호화·전자서명 문서는 지원하지 않아요.","split":"1-3,5처럼 추출할 원본 쪽 번호를 적으세요. 원본의 첫 장이 1입니다.","pixel":"왼쪽과 위쪽 시작 위치, 영역의 폭과 높이를 사진 크기 대비 백분율로 적습니다. 민감한 정보는 불투명하게 지우는 것이 더 안전합니다.","webp":"품질이 높을수록 파일이 커질 수 있어요. 투명한 영역은 흰색으로 변환됩니다.","clean":"캔버스에 다시 그려 JPG로 저장합니다. 사진에 찍힌 글자나 위치 단서는 그대로 남아요.","compound":"월마다 이자를 더한 다음 납입액을 합산합니다. 세금과 수수료는 제외합니다.","mileage":"주행거리와 소비한 연료량을 입력하세요. 두 값은 같은 구간을 기준으로 합니다.","gas":"왕복이면 전체 거리를 입력하세요. 통행료와 주차비는 별도입니다.","margin":"판매가에서 모든 비용을 뺀 이익을 판매가로 나눕니다.","raise":"현재 연봉과 새 연봉을 같은 단위로 입력하세요. 감소한 경우 음수입니다.","bytes":"UTF-8에서 보통 한글 한 음절은 3바이트입니다. 채용 사이트의 기준과 다를 수 있어요.","keyboard":"dkssud을 입력하면 안녕으로 변환됩니다. 표준 두벌식 기준입니다.","space":"문서에 붙여넣을 때 연속 공백, 줄바꿈 또는 모든 공백을 제거할 수 있어요.","unique":"줄 앞뒤 공백을 없애고 대소문자를 구분해 첫 줄만 남깁니다.","diff":"같은 줄 번호끼리 비교합니다. 줄을 추가하면 뒤쪽도 다른 줄로 표시됩니다.","roas":"전환 매출을 광고비로 나눠 백분율로 표시합니다. 원가와 마진은 반영하지 않아요.","ads":"평균 CPC에 목표 클릭 수를 곱합니다. 매체별 별도 비용은 포함되지 않습니다.","breakpoint":"고정비를 한 개 판매 시 남는 금액으로 나누고 올림합니다.","price":"매장명, 품목, 금액을 적고 PNG를 저장하세요.","wifi":"개인용 WPA와 WEP를 지원합니다. QR 이미지에 비밀번호가 포함되므로 공유 범위에 유의하세요.","splitbill":"총액을 정수로 나누고 남는 원을 한 명당 1원씩 배분합니다.","area":"제곱미터에 0.3025를 곱해 평으로 변환합니다.","anniv":"첫날을 1일로 셉니다. 윤일의 다음 해 기념일은 3월 1일로 표시합니다.","shoe":"성인 신발 길이 기준 추정치입니다. 브랜드별 차이가 있으니 구매 전 사이즈표를 확인하세요.","world":"현재 기기에 설정한 시간대를 기준으로 현지 시간을 변환합니다.","ladder":"참여자와 결과를 같은 개수로 적으세요. 왼쪽에서 세어 경로를 따라가세요.","teams":"팀 수는 사람 수 이하로 입력하세요. 인원이 일정하지 않으면 앞 팀에 한 명씩 더 배정합니다.","lunch":"메뉴를 쉼표로 나누면 같은 확률로 한 가지를 골라요.","lot":"동명이인은 번호를 붙여 구분하세요. 한 사람은 한 번만 선정됩니다.","reflex":"시작 후 초록색이 될 때까지 기다렸다 누르세요. 화면과 입력 장치의 지연도 포함됩니다."}
function openTool(t){
let id=t.id,f=forms[id]||[],photo=t.c===1,printable=['quote','trade','calendar','resume','pdf'].includes(id)
$('#tool').innerHTML='<div class="row"><a href="#">전체 도구</a> / <button id="back">'+cats[t.c]+'</button></div><div class="panel" style="position:relative">'+star(t)+'<div class="row">'+badge(t)+'<h2>'+t.name+'</h2></div><p style="margin:12px 0" class="muted">'+t.desc+'</p><form><div id="fields" class="row">'+(photo?'<label style="flex-basis:100%">'+(['merge','split'].includes(id)?'PDF':'JPG · PNG · WebP')+' 선택 또는 끌어놓기<input required type="file" accept="'+(['merge','split'].includes(id)?'application/pdf':'image/jpeg,image/png,image/webp')+'" '+(id!=='split'?'multiple':'')+'></label>':'')+f.map(([name,v,k])=>'<label style="'+(k==='area'?'flex-basis:100%':'')+'">'+name+(Array.isArray(v)?'<select>'+v.map(a=>'<option>'+a+'</option>').join('')+'</select>':k==='area'?'<textarea>'+esc(v)+'</textarea>':'<input required type="'+(k||(typeof v==='number'?'number':'text'))+'" step="'+(k==='time'?60:'any')+'" value="'+esc(v)+'">')+'</label>').join('')+'</div><div class="row"><button class="primary">'+(id==='reflex'?'시작하기':id==='wheel'?'룰렛 돌리기':id==='draw'?'추첨하기':photo?'변환하기':printable?'미리보기':['qr','barcode','card'].includes(id)?'이미지 만들기':['count','typing','words'].includes(id)?'결과 확인':'계산하기')+'</button><button type="reset">초기화</button><button id="print" type="button" hidden>인쇄 / PDF 저장</button></div></form><div id="output" aria-live="polite"></div></div><h3>같은 전문관의 도구</h3><div id="others">'+data.filter(a=>a.c===t.c&&a.id!==id).map(a=>'<a class="action" href="#'+a.id+'">'+a.name+'</a>').join('')+'</div>'
document.querySelectorAll('input[type=number]').forEach(x=>{x.type='text';x.inputMode='decimal';x.dataset.numeric='1'});enhance(t);$('#back').onclick=()=>location.href=(single?'':'index.html')+'#cat'+t.c
let form=$('form'),out=$('#output'),pr=$('#print'),started=0,live=['count','words','typing'].includes(id)
pr.style.display='none';pr.onclick=()=>window.print()
function reset(){urls.forEach(u=>URL.revokeObjectURL(u));urls=[];runId++;clearInterval(timer);out.innerHTML='';pr.style.display='none'}
async function submit(e){e?.preventDefault();reset();let seq=runId;try{
let v=Array.from($('#fields').querySelectorAll('input,textarea,select')).map(x=>x.dataset.numeric?numberFrom(x.value):x.type==='number'?x.valueAsNumber:x.type==='file'?x.files:x.value)
if(id==='wifi'){let safe=s=>s.replace(/([\\;,:"])/g,'\\$1');check(v[0].trim()&&(v[1]||v[2]==='nopass'),'네트워크 이름과 비밀번호를 입력하세요.');graphic('qr',['WIFI:T:'+v[2]+';S:'+safe(v[0])+';P:'+(v[2]==='nopass'?'':safe(v[1]))+';;'],out)}else if(id==='price'){check(v[2]>=0);graphic('card',[v[0],v[1],'',won(v[2])],out)}else if(id==='reflex')reflex(out);else if(photo){await picture(id,v,out,seq)}else if(id==='wheel'){spin(v[0],out)}else if(['qr','barcode','card'].includes(id)){graphic(id,v,out)}else out.innerHTML=result(id,v,started)
if(e&&!live)track(id,'run');if(printable&&seq===runId){pr.hidden=false;pr.style.display='flex'}
}catch(err){if(seq!==runId)return;track(id,"error");out.textContent=typeof err==='string'?err:'입력값이나 파일 형식을 다시 확인해 주세요.'}}
form.onsubmit=submit;form.onreset=()=>{reset();started=0};form.oninput=e=>{reset();if(live){if(!form.counted){form.counted=true;track(id,'run')}if(id==='typing'&&(!started||!form.querySelector('textarea').value))started=Date.now();submit()}else if(photo&&e.target.type==='file'&&e.target.files.length)submit(e)}
if(live||(!photo&&!['wheel','draw','ladder','teams','lot','lunch','reflex','wifi','keyboard','space','unique','diff'].includes(id)))submit()
}
function check(ok,msg='입력 범위를 확인해 주세요.'){if(!ok)throw msg}
function result(id,v,start){
let [a,b,c,d]=v,head=(h,x='')=>'<b>'+esc(h)+'</b>\n'+esc(x),paper=x=>'<div class="paper">'+x+'</div>',int=Number.isInteger;
check(v.every(n=>typeof n!=='number'||(Number.isFinite(n)&&Math.abs(n)<=1e15)))
let additional=extraResult(id,v,head);if(additional!==undefined)return additional;
if(id==='count'||id==='words'){let words=a.trim()?a.trim().split(/\s+/).length:0;return head(id==='count'?fmt([...a].length)+'자 (공백 포함)':fmt(words)+'단어','공백 제외 '+fmt([...a.replace(/\s/g,'')].length)+'자 · UTF-8 '+fmt(new TextEncoder().encode(a).length)+'바이트\n'+fmt(words)+'단어 · '+a.split(/\n+/).filter(x=>x.trim()).length+'개 문단')}
if(id==='typing'){let ref=[...a],correct=[...b].filter((x,i)=>x===ref[i]).length;return head(correct+' / '+[...a].length+'자 일치','입력 정확도 '+(b?Math.round(100*correct/[...b].length):0)+'%'+(b&&b===a?' · 완료! '+((Date.now()-start)/1000).toFixed(1)+'초':''))}
if(id==='percent')return head(fmt(a*b/100),'할인 후 '+fmt(a*(1-b/100))+' · 증가 후 '+fmt(a*(1+b/100)))
if(id==='vat'){check(a>=0&&b>=0);let net=Math.round(c==='세금 포함'?a/(1+b/100):a),total=Math.round(c==='세금 포함'?a:a*(1+b/100));return head('합계 '+won(total),'공급가액 '+won(net)+' · 세액 '+won(total-net)+'\n직접 입력한 세율 기준, 원 단위 반올림')}
if(['day','week','age'].includes(id)){let diff=(Date.parse(b)-Date.parse(a))/86400000;check(Number.isFinite(diff));if(id==='day')return head(Math.abs(diff)+'일 차이','양끝 날짜 포함 '+(Math.abs(diff)+1)+'일 · 시작일 기준 D'+(diff>0?'-'+diff:diff<0?'+'+(-diff):'-Day'))
check(diff>=0,'뒤 날짜가 앞 날짜보다 빠릅니다.');if(id==='age')return head('만 '+(Number(b.slice(0,4))-Number(a.slice(0,4))-(b.slice(5)<a.slice(5)))+'세',fmt(diff)+'일 경과')
let n=Math.floor((diff+1)/7)*5;for(let i=0;i<(diff+1)%7;i++)if((new Date(a).getUTCDay()+i+6)%7<5)n++;return head(n+'일','시작일과 종료일 포함 · 별도 공휴일 미반영')}
if(id==='shift'){let min=x=>+x.slice(0,2)*60+Number(x.slice(3)),n=(min(b)-min(a)+1440)%1440-c;check(n>=0&&int(c)&&c>=0,'휴게시간을 확인해 주세요.');return head(Math.floor(n/60)+'시간 '+n%60+'분',b<a?'다음 날 퇴근으로 계산했어요.':'당일 근무 기준')}
if(id==='wage'){check(a>=0&&b>=0&&b<=24&&c>=0&&int(c));return head(won(a*b*c),'총 '+fmt(b*c)+'시간 · 추가 수당과 공제 제외')}
if(['loan','car','interest'].includes(id)){let p=id==='car'?a-b:a,r=(id==='car'?c:b)/1200,m=id==='car'?d:c;check(p>=0&&b>=0&&r>=0&&r<=1&&int(m)&&m>0&&m<=1200,'금리, 원금, 기간(1~1,200개월)을 확인해 주세요.')
if(id==='interest'){let val=p*Math.expm1(m*Math.log1p(r));check(Number.isFinite(val));return head('단리 이자 '+won(p*r*m),'월복리 이자 '+won(val)+'\n만기 일시 수령 · 세전 기준')}
let pay=r?p*r/-Math.expm1(-m*Math.log1p(r)):p/m;return head('월 '+won(pay),'이자 합계 '+won(pay*m-p)+' · 총 지출 '+won(pay*m+(id==='car'?b:0))+'\n고정금리 원리금 균등 방식 · 추가 비용 제외')}
if(id==='unit')return head(fmt(a*[.3025,1/.3025,1/2.54,2.54,1/.45359237,.45359237,1/1.609344,1.609344][forms.unit[1][1].indexOf(b)])+' '+b.split(' ')[2])
if(id==='draw'){check(v.every(int)&&b>=a&&b-a<100000&&c>0&&c<=Math.min(1000,b-a+1),'범위는 최대 10만 개, 추첨은 최대 1,000개까지 가능해요.');let pool=Array.from({length:b-a+1},(_,i)=>a+i);return head(Array.from({length:c},()=>pool.splice(Math.floor(Math.random()*pool.length),1)[0]).join(', '))}
if(id==='grade'){let sum=0,n=0;for(let s of a.trim().split('\n')){let parts=s.split(/[,\t]/);check(parts.length===2&&parts.every(x=>x.trim()),'이수 학점과 평점을 모두 입력하세요.');let [w,g]=parts.map(numberFrom);check(w>0&&w<=1000&&g>=0&&g<=4.5,'예시처럼 학점과 평점(0~4.5)을 넣어주세요.');sum+=w*g;n+=w}return head((sum/n).toFixed(2)+'점','총 '+fmt(n)+'학점')}
if(id==='calendar'){let [y,m]=a.split('-').map(Number);check(y>=100&&y<10000);let arr=Array(new Date(y,m-1,1).getDay()).fill('');for(let i=1;i<=new Date(y,m,0).getDate();i++)arr.push(i);while(arr.length%7)arr.push('');return paper('<h2>'+esc(b)+' · '+a+'</h2><table><tr>'+[...'일월화수목금토'].map(w=>'<th>'+w+'</th>').join('')+'</tr>'+arr.map((x,i)=>(i%7?'':'<tr>')+'<td style="height:58px">'+x+'</td>'+(i%7===6?'</tr>':'')).join('')+'</table>')}
if(id==='resume')return paper('<h2>'+esc(a)+'</h2>'+esc(b)+'<hr><h3>소개</h3>'+esc(c)+'<h3>경력 및 학력</h3>'+esc(d))
let total=0,rows=c.trim().split('\n').map(s=>{let [name,count,...rest]=s.split(s.includes('\t')?'\t':',');let q=numberFrom(count),p=numberFrom(rest.join(','));check(name.trim()&&Number.isSafeInteger(q)&&Number.isSafeInteger(p)&&Number.isSafeInteger(total+q*p),'품목명과 정수 수량, 원 단위 단가를 확인하세요.');check(name&&q>0&&p>=0&&Number.isFinite(q*p),'품목, 수량, 단가 순으로 입력해 주세요.');total+=q*p;return '<tr><td>'+esc(name)+'</td><td>'+fmt(q)+'</td><td>'+fmt(p)+'</td><td>'+fmt(q*p)+'</td></tr>'}).join('')
return paper('<h2>'+(id==='quote'?'견적서':'거래명세서')+'</h2>'+today+'\n공급자　'+esc(a)+'\n거래처　'+esc(b)+'<table><tr><th>품목</th><th>수량</th><th>단가</th><th>금액</th></tr>'+rows+'</table>합계　'+won(total)+' (입력 단가 기준)')}
function canvas(w,h){let el=document.createElement('canvas');el.width=w;el.height=h;let ctx=el.getContext('2d');ctx.fillStyle='white';ctx.fillRect(0,0,w,h);ctx.fillStyle='#111';return ctx}
function show(out,g,url=g.canvas.toDataURL(),ext='png'){let a=document.createElement('a');a.download='allkitbox.'+ext;a.href=url;a.textContent=ext.toUpperCase()+' 저장하기';out.append(g.canvas,a)}
async function library(k,path){if(!window[k])await new Promise((yes,no)=>{let s=document.createElement('script');s.src='https://cdn.jsdelivr.net/npm/'+path;s.onload=yes;s.onerror=()=>no('라이브러리 연결 실패 · 인터넷 연결을 확인하세요.');document.head.append(s)});return window[k]}
let urls=[]
function link(blob,name){let a=document.createElement('a');a.href=URL.createObjectURL(blob);urls.push(a.href);a.download=name;a.textContent=name+' 저장';return a}
async function docs(id,[files,s],out,seq){
check(files.length>=(id==='merge'?2:1)&&files.length<=12&&[...files].reduce((t,f)=>t+f.size,0)<60000000,'병합은 2~12개, 추출은 1개, 총 60MB 미만의 PDF를 선택하세요.')
let {PDFDocument}=await library('PDFLib','pdf-lib@1.17.1/dist/pdf-lib.min.js'),dst=await PDFDocument.create()
for(let f of files){let src=await PDFDocument.load(await f.arrayBuffer()),pages=src.getPageIndices()
if(id==='split'){pages=[];for(let chunk of s.split(',')){let m=chunk.trim().match(/^(\d+)(?:-(\d+))?$/);check(m,'1-3,5 형식으로 입력하세요.');let start=+m[1],end=Number(m[2]||start);check(start>0&&end>=start&&end<=src.getPageCount()&&pages.length+end-start<1000,'페이지 범위 또는 원본 쪽수를 확인하세요.');for(let i=start;i<=end;i++)pages.push(i-1)}}
for(let page of await dst.copyPages(src,pages))dst.addPage(page)}
let file=new Blob([await dst.save()],{type:'application/pdf'});if(seq===runId)out.replaceChildren(dst.getPageCount()+'쪽 · '+file.size+' bytes',link(file,'allkitbox.pdf'))}
async function picture(id,[files,opt,opt2,ww,hh],out,seq){
if(['merge','split'].includes(id))return docs(id,[files,opt],out,seq)
check(files.length&&files.length<=12,'사진을 1~12장 선택해 주세요.');let i=0,assets=[]
for(let file of files){check(file.size<25000000&&['image/png','image/jpeg','image/webp'].includes(file.type),'25MB 미만 JPG, PNG, WebP만 지원해요.')
let img=await createImageBitmap(file);if(seq!==runId){img.close();return}let w=img.width,h=img.height,sw=w,sh=h
if(id==='resize'&&opt==='직접 입력'){check(opt2>0&&opt2<=8192&&Number.isInteger(opt2),'가로 크기는 1~8192px으로 지정해 주세요.');h=Math.max(1,Math.round(opt2*h/w));w=opt2}
if(id==='passport'||id==='resize'&&opt!=='직접 입력'){let [x,y]=id==='passport'?[413,531]:[[1080,1080],[1080,1350],[1280,720]][forms.resize[0][1].indexOf(opt)-1];sw=Math.min(w,h*x/y);sh=sw*y/x;w=x;h=y}
if(id==='pdf'&&Math.max(w,h)>2000){let k=2000/Math.max(w,h);w=Math.max(1,Math.round(w*k));h=Math.max(1,Math.round(h*k))}
check(w*h<=32000000&&Math.max(w,h)<=16384,'사진 해상도가 너무 높아요.')
let g=canvas(w,h);g.drawImage(img,(img.width-sw)/2,(img.height-sh)/2,sw,sh,0,0,w,h);img.close()
if(id==='mark'){check(opt.trim());g.textAlign='right';g.fillStyle='#fffe';g.shadowBlur=6;g.shadowColor='#000';g.font='bold '+Math.max(1,Math.round(w/17))+'px sans-serif';g.fillText(opt,w*.95,h*.92,w*.9)}
if(id==='pixel'){check(opt>=0&&opt2>=0&&ww>0&&hh>0&&opt+ww<=100&&opt2+hh<=100,'영역이 이미지 안에 들어와야 해요.')
let x=w*opt/100,y=h*opt2/100,p=w*ww/100,q=h*hh/100,small=canvas(Math.max(1,Math.floor(p/24)),Math.max(1,Math.floor(q/24)));small.drawImage(g.canvas,x,y,p,q,0,0,small.canvas.width,small.canvas.height);g.imageSmoothingEnabled=false;g.drawImage(small.canvas,x,y,p,q)}
let ext=id==='webp'?'webp':'jpg',mime=ext==='jpg'?'image/jpeg':'image/webp',quality=id==='compress'?opt2:id==='webp'?opt:93
check(quality>=1&&quality<=100,'품질은 1~100 범위로 입력해 주세요.')
let encode=q=>new Promise(resolve=>g.canvas.toBlob(resolve,mime,q/100)),blob=await encode(quality);check(blob&&blob.type===mime,'현재 브라우저가 이 출력 형식을 지원하지 않아요.')
if(id==='compress'){let limit=({'100 KB':100000,'500 KB':500000,'1 MB':1000000})[opt]
if(limit&&blob.size>limit){let lo=1,hi=quality,best;for(let j=0;j<8;j++){let q=(hi+lo)/2,b=await encode(q);if(b.size<=limit){best=b;lo=q}else hi=q}if(!best){for(let k=0;k<12;k++){let next=canvas(Math.max(1,Math.floor(w*.75)),Math.max(1,Math.floor(h*.75)));w=next.canvas.width;h=next.canvas.height;next.drawImage(g.canvas,0,0,w,h);g=next;best=await encode(Math.min(quality,68));if(best.size<=limit)break}}check(best.size<=limit,'크기 조절 후 다시 시도하세요.');blob=best}}
if(seq!==runId)return
let name='allkitbox-'+(++i)+'.'+ext,saveAs=link(blob,name),im=new Image();im.src=saveAs.href;im.alt='결과 '+i
if(id==='pdf'){out.append(im);await im.decode();continue}
let box=document.createElement('div'),original=new Image();original.src=URL.createObjectURL(file);urls.push(original.src);original.alt='원본 '+i;box.className='compare';box.append(original,im)
out.append(file.name+' · '+w+' × '+h+' px\n원본 '+fmt(file.size)+' B　결과 '+fmt(blob.size)+' B',box,saveAs);assets.push([name,blob]);g.canvas.width=1}
if(assets.length>1){let b=document.createElement('button');b.type='button';b.className='primary';b.textContent='ZIP으로 모두 저장';out.prepend(b);b.onclick=async()=>{try{let Z=await library('JSZip','jszip@3.10.1/dist/jszip.min.js'),z=new Z();assets.forEach(([n,f])=>z.file(n,f));let a=link(await z.generateAsync({type:'blob'}),'AllKitBox.zip');b.replaceWith(a);a.click()}catch{b.textContent='ZIP 실패 · 개별 저장을 이용하세요'}}}}
function graphic(id,[a,b,c,d],out){
let g
if(id==='qr'){let bytes=new TextEncoder().encode(a);check(bytes.length>0&&bytes.length<=1000,'1~1,000바이트를 입력하세요.');let q=new QR(-1,1);q.addData(String.fromCharCode(...bytes));q.make();let n=q.getModuleCount();g=canvas((n+8)*9,(n+8)*9);for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(q.isDark(i,j))g.fillRect((j+4)*9,(i+4)*9,9,9)}
else if(id==='barcode'){a=a.toUpperCase();let alphabet='0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ-. $/+%',patterns='034 121 061 160 031 130 070 025 124 064 109 049 148 019 118 058 00D 10C 04C 01C 103 043 142 013 112 052 007 106 046 016 181 0C1 1C0 091 190 0D0 085 184 0C4 0A8 0A2 08A 02A'.split(' ')
check(a.length&&a.length<=32&&[...a].every(x=>alphabet.includes(x)),'영문, 숫자, 공백 또는 -. $/+% 만 사용할 수 있어요.')
g=canvas(((a.length+2)*16+22)*3,250);let x=33
for(let l of '*'+a+'*'){let code=l==='*'?148:parseInt(patterns[alphabet.indexOf(l)],16);for(let i=8;i>=0;i--){let w=code&(1<<i)?9:3;if(!(i%2))g.fillRect(x,16,w,170);x+=w}x+=3}g.font='32px monospace';g.textAlign='center';g.fillText(a,g.canvas.width/2,226)}
else{g=canvas(1080,600);g.fillStyle='#112754';g.fillRect(0,0,1080,600);g.fillStyle='#94caff';g.font='bold 45px sans-serif';g.fillText(a,74,105,920);g.fillStyle='white';g.font='bold 80px sans-serif';g.fillText(b,74,308,920);g.font='34px sans-serif';g.fillText(c,74,385,920);g.fillText(d,74,521,920)}
show(out,g)}
function spin(a,out){
let items=a.split(/[,\n]/).map(s=>s.trim()).filter(Boolean),n=items.length;check(n>1&&n<=24,'후보를 2~24개 입력해 주세요.')
let g=canvas(600,600),step=2*Math.PI/n,pick=Math.floor(Math.random()*n)
g.canvas.style.width='min(100%,360px)';g.canvas.style.borderRadius='50%';g.translate(300,300)
items.forEach((s,i)=>{g.save();g.rotate(i*step);g.beginPath();g.moveTo(0,0);g.arc(0,0,300,-step/2,step/2);g.fillStyle=['#2966df','#7745db','#09857b','#de692f','#cf357a'][i%5];g.fill();g.strokeStyle='white';g.stroke();g.textAlign='center';g.fillStyle='white';g.font='bold 28px sans-serif';g.fillText(s.slice(0,12),175,10,214);g.restore()})
out.style.textAlign='center';out.textContent='▼';out.append(g.canvas);let angle=360*5-90-pick*360/n
g.canvas.animate([{transform:'rotate(0)'},{transform:'rotate('+angle+'deg)'}],{duration:2100,easing:'cubic-bezier(.16,.65,.25,1)',fill:'forwards'}).onfinish=()=>{if(g.canvas.isConnected){let b=document.createElement('b');b.textContent=items[pick];out.append(b)}}}
init()