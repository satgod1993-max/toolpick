// Browser-only marketing tools. Input values are neither stored nor transmitted.
const escapeHtml=value=>String(value).replace(/[&<>"']/g,s=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[s]))
const fields=['utm_source','utm_medium','utm_campaign','utm_id','utm_term','utm_content','utm_source_platform']
function campaignUrls(raw,params){
 const keys=['utm_source','utm_medium','utm_campaign','utm_id','utm_term','utm_content','utm_source_platform']
 const lines=raw.split(/\r?\n/).map(x=>x.trim()).filter(Boolean)
 if(!lines.length||lines.length>50)throw Error('count')
 if(raw.length>100000)throw Error('length')
 if(!keys.slice(0,3).every(k=>String(params[k]||'').trim()))throw Error('required')
 if(keys.some(k=>String(params[k]||'').length>300))throw Error('length')
 return lines.map((line,i)=>{
  let url
  try{url=new URL(line)}catch{throw Error('url '+(i+1))}
  if(!['https:','http:'].includes(url.protocol)||url.username||url.password)throw Error('url '+(i+1))
  // Keep unrelated query parameters, the fragment, and existing optional campaign values.
  for(const key of keys){const value=String(params[key]||'').trim();if(value)url.searchParams.set(key,value)}
  return url.href
 })
}
function buildSignature(values){
 const esc=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
 const v={};for(const key of ['name','role','company','phone','email','website','address'])v[key]=String(values[key]||'').trim()
 if(!v.name)throw Error('name')
 if(Object.values(v).some(s=>s.length>300||/[\u0000-\u001f\u007f]/.test(s)))throw Error('length')
 const color=/^#[0-9a-fA-F]{6}$/.test(values.color||'')?values.color:'#b44306'
 const layout=['line','compact','border'].includes(values.layout)?values.layout:'line'
 if(v.email&&!/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(v.email))throw Error('email')
 let site=''
 if(v.website){
  try{const url=new URL(v.website);if(!['https:','http:'].includes(url.protocol)||url.username||url.password)throw 0;site=url.href}catch{throw Error('website')}
 }
 const tel=v.phone.replace(/[^+\d]/g,'')
 const contact=[
  v.phone?(tel.replace(/\D/g,'').length>=5&&/^\+?\d+$/.test(tel)?'<a href="tel:'+esc(tel)+'" style="color:'+color+';text-decoration:none">'+esc(v.phone)+'</a>':esc(v.phone)):'',
  v.email?'<a href="mailto:'+esc(encodeURIComponent(v.email))+'" style="color:'+color+';text-decoration:none">'+esc(v.email)+'</a>':'',
  site?'<a href="'+esc(site)+'" style="color:'+color+';text-decoration:none">'+esc(v.website)+'</a>':''
 ].filter(Boolean)
 const job=[v.role,v.company].filter(Boolean).map(esc).join(' · ')
 const row=(s,style='')=>s?'<tr><td style="padding:2px 0;'+style+'">'+s+'</td></tr>':''
 const name='<strong style="font-size:19px;color:#202322">'+esc(v.name)+'</strong>'
 const detail=row(job,'color:#4b5563;')+row(contact.join(layout==='compact'?' &nbsp; | &nbsp; ':'<br>'))+row(esc(v.address),'color:#4b5563;font-size:12px;')
 const base='font-family:Arial,sans-serif;font-size:14px;line-height:1.5;color:#202322;border-collapse:collapse;max-width:100%;'
 const html='<table role="presentation" cellpadding="0" cellspacing="0" style="'+base+'"><tbody>'+ (layout==='border'?'<tr><td style="border-left:4px solid '+color+';padding-left:13px"><table role="presentation" cellpadding="0" cellspacing="0" style="'+base+'"><tbody>'+row(name)+detail+'</tbody></table></td></tr>':row(name)+(layout==='line'?'<tr><td style="padding:0 0 5px;border-bottom:2px solid '+color+'"></td></tr>':'')+detail)+'</tbody></table>'
 return {html,text:[v.name,[v.role,v.company].filter(Boolean).join(' · '),v.phone,v.email,v.website,v.address].filter(Boolean).join('\n')}
}

const styles=`<style>.growth-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:18px;margin:20px 0;align-items:start}.growth-grid>*{min-width:0}.growth-grid label{display:block;line-height:1.5;margin:0 0 9px;color:#383733;font-weight:650}.growth-grid input:not([type=color]),.growth-grid select,.growth-grid textarea{width:100%;display:block;margin:5px 0 12px;min-width:0;max-width:100%;border:1px solid #d9d6d1;border-radius:7px;background:#fff;color:#202322;padding:10px 12px;font:inherit}.growth-grid textarea{min-height:120px;resize:vertical;white-space:pre-wrap;overflow-wrap:anywhere}.growth-grid .shortfields{display:grid;grid-template-columns:1fr 1fr;gap:0 10px}.growth-grid #result{min-height:160px;font-family:ui-monospace,monospace;font-size:14px}.growth-grid .status{min-height:24px;overflow-wrap:anywhere;color:#a33e10;font-size:14px}.growth-grid .preview{border:1px solid #e5e3df;border-radius:8px;padding:20px;min-height:140px;background:#faf9f7;overflow-wrap:anywhere}.growth-grid .preview a{font-weight:400;border:0;padding:0}.growth-grid button{min-height:44px}.growth-grid input[type=color]{display:block;height:44px;width:100%;margin:5px 0 12px;padding:4px}.growth-grid small{font-weight:400}.growth-grid .shortfields>*{min-width:0}.growth-grid .row{gap:6px} @media(max-width:760px){.growth-grid{grid-template-columns:1fr}.growth-grid .shortfields{grid-template-columns:1fr}.growth-grid input,.growth-grid textarea{font-size:16px}}</style>`
const l10n={
 ko:{
  utm:['UTM 생성기 · GA4 캠페인 URL 일괄 만들기','네이버·구글·메타 광고와 QR 링크에 UTM 태그를 붙이세요. 기존 쿼리와 앵커를 유지하며 최대 50개 URL을 한 번에 처리합니다.','캠페인 링크 만들기','원본 URL (한 줄에 하나, 최대 50개)','https://example.com/landing?product=1#info','매체 프리셋','직접 입력','구글 검색광고','네이버 검색광고','메타 광고','네이버 GFA','이메일','QR / 오프라인','소스 (필수)','매체 (필수)','캠페인명 (필수)','캠페인 ID','키워드','소재 구분','소스 플랫폼','UTM 링크 생성','예시 입력','비우기','생성 결과','링크 복사','0개 링크','개 링크 생성 완료','필수 소스·매체·캠페인명을 입력하세요.','URL을 확인하세요. 오류 행: ','1~50개의 정상적인 HTTP(S) URL을 입력하세요.','입력 길이를 줄여주세요.','복사했습니다.','텍스트를 선택했어요. 직접 복사하세요.','GA4에서 어디에 쓰나요?','utm_source, utm_medium, utm_campaign은 유입 출처·매체·캠페인을 구분합니다. 같은 이름은 같은 대소문자로 관리하고 자동 태깅을 쓰는 광고는 중복 추적을 확인하세요.','다른 매개변수와 #앵커는 유지되며 입력한 UTM 항목만 교체됩니다. URL 인코딩이 달라질 수 있으니 서명·인증이 포함된 링크는 입력하지 마세요. 목적지 연결 여부를 검사하거나 링크를 실행하지 않습니다.','광고 지표 계산기','광고 보고서 만들기','QR 코드 만들기','입력값·생성 링크는 이 기기에서만 처리합니다. 이메일·전화번호·인증키 같은 개인 정보는 추적 매개변수에 넣지 마세요.','1개 도착 주소에 여러 소재를 붙일 때는 소재 구분값을 바꾸세요. 여러 다른 주소에는 같은 캠페인 값을 일괄 적용할 수 있습니다.'],
  sig:['이메일 서명 만들기 · 무료 HTML 메일 서명','회사 및 개인 이메일용 서명을 만들고 Gmail·Outlook에 붙여넣으세요. 3가지 디자인, HTML·일반 텍스트 복사, 파일 저장을 지원합니다.','서명 정보','이름 (필수)','직함','회사명','전화번호','이메일','웹사이트 URL','주소','포인트 색상','디자인','가로 강조선','간결한 스타일','세로 강조선','서명 만들기','예시 입력','비우기','미리보기','서식 포함 복사','HTML 코드 복사','일반 텍스트 복사','HTML 다운로드','이름을 입력하세요.','이메일 주소를 확인하세요.','http:// 또는 https://로 시작하는 웹사이트 주소를 입력하세요.','입력 길이 또는 줄바꿈을 확인하세요.','서명을 만들었습니다.','복사했습니다.','복사가 지원되지 않으면 미리보기 서명을 선택해 복사하세요.','메일에 적용하기','Gmail은 설정 > 모든 설정 보기 > 기본설정 > 서명에서 새 서명을 만들고 서식 포함 결과를 붙여넣으세요. Outlook은 설정의 서명 또는 작성 및 회신 메뉴에 붙여넣습니다. 배치가 달라질 수 있으므로 테스트 메일로 확인하세요.','원격 로고와 추적 픽셀은 포함하지 않습니다. 이름과 연락처는 저장하거나 외부로 전송하지 않으며 도구가 메일을 발송하지도 않습니다.','명함 만들기','UTM 링크 만들기','글자 수 세기']
 },
 en:{
  utm:['Free UTM Builder — Bulk Campaign URL Generator','Create campaign tracking links for GA4, paid ads, email and QR codes. Add UTM tags to up to 50 URLs while preserving existing query fields and fragments.','Build campaign links','Destination URLs (one per line, up to 50)','https://example.com/landing?product=1#info','Channel preset','Custom','Google Search Ads','Naver Search Ads','Meta Ads','Naver Display','Email','QR / offline','Source (required)','Medium (required)','Campaign (required)','Campaign ID','Term','Content','Source platform','Generate links','Load example','Clear','Generated links','Copy links','0 links',' links generated','Enter source, medium and campaign.','Invalid HTTP(S) URL at row ','Enter 1–50 destination URLs.','Reduce the input length.','Copied.','Selected; copy the text manually.','How do UTM tags work in GA4?','utm_source, utm_medium and utm_campaign identify the origin, channel and campaign. Use consistent casing and check for conflicts with ad auto-tagging.','Unrelated parameters and fragments are retained; only supplied UTM fields are replaced. URL encoding can change, so avoid signed URLs or authentication links. This tool does not visit or test destinations.','Ad cost calculator','Campaign reporting tools','QR code maker','Inputs and outputs stay on your device. Never include personal data or authentication tokens in campaign tags.','Use different content values to distinguish creatives or apply identical campaign values to several destinations.'],
  sig:['Free Email Signature Generator — HTML & Plain Text','Create an email signature for work or personal mail. Preview three layouts, copy rich text, HTML or plain text, or download the HTML file.','Signature details','Name (required)','Job title','Company','Phone','Email','Website URL','Address','Accent color','Layout','Horizontal rule','Compact','Left accent','Generate signature','Load example','Clear','Preview','Copy formatted signature','Copy HTML','Copy plain text','Download HTML','Enter your name.','Check the email address.','Enter a website URL starting with http:// or https://.','Check input length and line breaks.','Signature generated.','Copied.','If formatted copying is unavailable, select and copy the preview.','Add to your email client','In Gmail, open Settings > See all settings > General > Signature, create a signature and paste the formatted result. In Outlook, use the signature or compose-and-reply settings. Send yourself a test message to check rendering.','No remote logos or tracking pixels are included. Contact details are not stored or uploaded, and the tool never sends email.','Business card maker','UTM builder','Character counter']
 }
}
function formField(id,label,type='text',placeholder=''){return '<label for="'+id+'">'+escapeHtml(label)+'<input id="'+id+'" type="'+type+'" maxlength="300" autocomplete="off" placeholder="'+escapeHtml(placeholder)+'"></label>'}
function utmBody(t,lang){
 const preset=[['','',t[6]],['google','cpc',t[7]],['naver','cpc',t[8]],['meta','paid_social',t[9]],['naver','display',t[10]],['newsletter','email',t[11]],['qr','offline',t[12]]]
 return styles+'<div class="growth-grid"><article><h2>'+t[2]+'</h2><label for="urls">'+t[3]+'</label><textarea id="urls" maxlength="100000" spellcheck="false" placeholder="'+t[4]+'"></textarea><label for="preset">'+t[5]+'</label><select id="preset">'+preset.map(([s,m,n])=>'<option value="'+s+'|'+m+'">'+n+'</option>').join('')+'</select><div class="shortfields">'+fields.map((k,i)=>formField(k,t[13+i])).join('')+'</div><div class="row"><button type="button" class="primary" id="go">'+t[20]+'</button><button type="button" id="example">'+t[21]+'</button><button type="button" id="clear">'+t[22]+'</button></div></article><article><h2>'+t[23]+'</h2><textarea id="result" readonly aria-label="'+t[23]+'"></textarea><button type="button" id="copy" disabled>'+t[24]+'</button><p class="status" role="status" id="status">'+t[25]+'</p><p>'+t[40]+'</p></article></div><aside><h2>'+t[33]+'</h2><p>'+t[34]+'</p><p>'+t[35]+'</p><p>'+t[39]+'</p><div class="row"><a href="'+(lang==='en'?'/en-ads':'/ads')+'">'+t[36]+'</a><a href="'+(lang==='en'?'/en-signature':'/auto-daily')+'">'+(lang==='en'?'Email signature generator':t[37])+'</a><a href="'+(lang==='en'?'/en-qr':'/qr')+'">'+t[38]+'</a></div></aside>'
}
function runUtm(t,keys){
 const get=id=>document.getElementById(id),out=get('result'),status=get('status'),copy=get('copy')
 const reset=()=>{out.value='';copy.disabled=true;status.textContent=t[25]}
 const run=()=>{try{const p=Object.fromEntries(keys.map(k=>[k,get(k).value]));const a=campaignUrls(get('urls').value,p);out.value=a.join('\n');copy.disabled=false;status.textContent=a.length+t[26];window.tpMeasure?.('utm','run')}catch(e){reset();const k=e.message;status.textContent=k==='required'?t[27]:k.startsWith('url ')?t[28]+k.slice(4):k==='count'?t[29]:t[30];window.tpMeasure?.('utm','error')}}
 get('preset').onchange=()=>{const [s,m]=get('preset').value.split('|');if(s){get('utm_source').value=s;get('utm_medium').value=m}reset()}
 get('go').onclick=run
 get('example').onclick=()=>{get('urls').value='https://example.com/landing?item=1#info\nhttps://example.com/product';get('preset').value='google|cpc';get('utm_source').value='google';get('utm_medium').value='cpc';get('utm_campaign').value='winter_sale';get('utm_content').value='banner_a';for(const k of ['utm_id','utm_term','utm_source_platform'])get(k).value='';reset()}
 get('clear').onclick=()=>{get('urls').value='';get('preset').value='|';keys.forEach(k=>get(k).value='');reset();get('urls').focus()}
 for(const k of ['urls',...keys])get(k).oninput=reset
 copy.onclick=async()=>{try{await navigator.clipboard.writeText(out.value);status.textContent=t[31]}catch{out.select();status.textContent=t[32]}}
}
function sigBody(t,lang){
 const ids=['name','role','company','phone','email','website','address']
 return styles+'<div class="growth-grid"><article><h2>'+t[2]+'</h2><div class="shortfields">'+ids.map((id,i)=>formField(id,t[3+i],id==='email'?'email':id==='website'?'url':id==='phone'?'tel':'text')).join('')+'</div><div class="shortfields"><label for="color">'+t[10]+'<input type="color" id="color" value="#b44306"></label><label for="layout">'+t[11]+'<select id="layout"><option value="line">'+t[12]+'</option><option value="compact">'+t[13]+'</option><option value="border">'+t[14]+'</option></select></label></div><div class="row"><button type="button" id="go" class="primary">'+t[15]+'</button><button type="button" id="example">'+t[16]+'</button><button type="button" id="clear">'+t[17]+'</button></div></article><article><h2>'+t[18]+'</h2><div id="preview" class="preview" aria-label="'+t[18]+'"></div><div class="row">'+[['rich',19],['html',20],['plain',21],['download',22]].map(([id,i])=>'<button type="button" id="'+id+'" disabled>'+t[i]+'</button>').join('')+'</div><textarea id="copyfallback" aria-label="'+t[21]+'" readonly style="display:none"></textarea><p class="status" role="status" id="status"></p></article></div><aside><h2>'+t[30]+'</h2><p>'+t[31]+'</p><p>'+t[32]+'</p><div class="row"><a href="'+(lang==='en'?'/en-card':'/card')+'">'+t[33]+'</a><a href="'+(lang==='en'?'/en-utm':'/utm')+'">'+t[34]+'</a><a href="'+(lang==='en'?'/en-count':'/count')+'">'+t[35]+'</a></div></aside>'
}
function runSig(t,lang){
 const get=id=>document.getElementById(id),ids=['name','role','company','phone','email','website','address','color','layout'],buttons=['rich','html','plain','download'],preview=get('preview'),status=get('status');let result=null;const fallback=get('copyfallback')
 const reset=()=>{fallback.style.display='none';fallback.value='';result=null;preview.replaceChildren();status.textContent='';buttons.forEach(id=>get(id).disabled=true)}
 get('go').onclick=()=>{try{result=buildSignature(Object.fromEntries(ids.map(id=>[id,get(id).value])));preview.innerHTML=result.html;buttons.forEach(id=>get(id).disabled=false);status.textContent=t[27];window.tpMeasure?.('signature','run')}catch(e){reset();status.textContent=t[({name:23,email:24,website:25,length:26})[e.message]||26];window.tpMeasure?.('signature','error')}}
 for(const id of ids)get(id).oninput=reset
 get('example').onclick=()=>{const v=lang==='ko'?['김하늘','마케팅 매니저','예시 회사','02-1234-5678','hello@example.com','https://example.com','서울']:['Alex Kim','Marketing manager','Example Company','+1 555 0100','hello@example.com','https://example.com',''];ids.slice(0,7).forEach((id,i)=>get(id).value=v[i]);reset()}
 get('clear').onclick=()=>{ids.slice(0,7).forEach(id=>get(id).value='');get('color').value='#b44306';get('layout').value='line';reset();get('name').focus()}
 const select=()=>{const range=document.createRange();range.selectNodeContents(preview);const sel=window.getSelection();sel.removeAllRanges();sel.addRange(range);status.textContent=t[29]}
 get('rich').onclick=async()=>{if(!result)return;try{await navigator.clipboard.write([new ClipboardItem({'text/html':new Blob([result.html],{type:'text/html'}),'text/plain':new Blob([result.text],{type:'text/plain'})})]);status.textContent=t[28]}catch{select()}}
 for(const [id,k] of [['html','html'],['plain','text']])get(id).onclick=async()=>{if(!result)return;try{await navigator.clipboard.writeText(result[k]);status.textContent=t[28]}catch{fallback.style.display='block';fallback.value=result[k];fallback.focus();fallback.select();status.textContent=lang==='ko'?'선택된 내용을 직접 복사하세요.':'Copy the selected text manually.'}}
 get('download').onclick=()=>{if(!result)return;const url=URL.createObjectURL(new Blob(['<!doctype html><html lang="'+lang+'"><meta charset="utf-8"><title>Email signature</title><body>'+result.html+'<'+'/body><'+'/html>'],{type:'text/html;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='email-signature.html';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)}
}
function generate({page,read,write,origin}){
 for(const id of ['utm','signature']) for(const lang of ['ko','en']){
  const t=l10n[lang][id==='utm'?'utm':'sig'],key=(lang==='en'?'en-':'')+id
  const script=id==='utm'?campaignUrls.toString()+';('+runUtm.toString()+')('+JSON.stringify(t)+','+JSON.stringify(fields)+')':buildSignature.toString()+';('+runSig.toString()+')('+JSON.stringify(t)+','+JSON.stringify(lang)+')'
  page(key,t[0],t[1],id==='utm'?utmBody(t,lang):sigBody(t,lang),script)
  let doc=read(key+'.html').replace('lang="ko"','lang="'+lang+'"').replace(/<nav>.*?<\/nav>/,'<nav><a href="/'+id+'">한국어</a><a href="/en-'+id+'">English</a><a href="'+(lang==='en'?'/en':'/')+'">'+(lang==='en'?'All tools':'전체 도구')+'</a></nav>').replace('</head>','<link rel="alternate" hreflang="ko" href="'+origin+'/'+id+'"><link rel="alternate" hreflang="en" href="'+origin+'/en-'+id+'"></head>')
  if(lang==='en')doc=doc.replace(' | 올킷박스',' | AllKitBox').replace('<header><a href="/">','<header><a href="/en">').replace('<a href="/privacy">개인정보 안내</a><a href="/contact">오류 제보</a>','<a href="/en-privacy">Privacy</a><a href="/en-contact">Contact</a>')
  write(key+'.html',doc)
 }
}
const entries=lang=>['utm','signature'].map(id=>{const t=l10n[lang][id==='utm'?'utm':'sig'];return {id,c:4,name:t[0].split(' · ')[0].split(' — ')[0],desc:t[1],k:'biz'}})
module.exports={generate,entries,campaignUrls,buildSignature}
