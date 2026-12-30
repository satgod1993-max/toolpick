// AllKitBox-only, client-side, least-privilege Google reports. OAuth client ID is public;
// access tokens and report values must never be stored or sent to a AllKitBox server.
const CONFIGURED_CLIENT_ID='20935068962-kkcvvu9jg3jk19aduvo30gh71c0h7g37.apps.googleusercontent.com' // Public web OAuth client ID, never a secret.
const CONFIGURED_PROPERTY_ID='571749181' // AllKitBox resource identifier; access is enforced by Google OAuth.
const ORIGIN=process.env.URL||'https://toolpick-lab.pages.dev',HOST=new URL(ORIGIN).hostname
const MEASUREMENT='G-YLY9KD3NC1',PUB='pub-5292349498781829'
const SCOPES={ga:'https://www.googleapis.com/auth/analytics.readonly',gsc:'https://www.googleapis.com/auth/webmasters.readonly',ads:'https://www.googleapis.com/auth/adsense.readonly'}
const allowedHosts=['analyticsadmin.googleapis.com','analyticsdata.googleapis.com','www.googleapis.com','searchconsole.googleapis.com','adsense.googleapis.com']
function configValid(client,property){return /^\d+-[a-zA-Z0-9_-]+\.apps\.googleusercontent\.com$/.test(client)&&/^\d{5,15}$/.test(property)}
function reportRequest(property,dates,metrics,dimensions=[],limit){
 if(!/^\d{5,15}$/.test(property))throw Error('GA4 속성 설정 필요')
 const body={dateRanges:[dates],metrics:metrics.map(name=>({name})),dimensionFilter:{filter:{fieldName:'hostName',stringFilter:{matchType:'EXACT',value:HOST,caseSensitive:false}}}}
 if(dimensions.length)body.dimensions=dimensions.map(name=>({name}))
 if(limit){body.limit=String(limit);body.orderBys=[{metric:{metricName:metrics[0]},desc:true}]}
 return {url:'https://analyticsdata.googleapis.com/v1beta/properties/'+property+':runReport',body}
}
function gscRequest(part){return 'https://www.googleapis.com/webmasters/v3/sites/'+encodeURIComponent(ORIGIN+'/')+'/'+part}
function adReport(range){
 const query=new URLSearchParams({dateRange:range,filters:'OWNED_SITE_DOMAIN_NAME=='+HOST,currencyCode:'USD',languageCode:'en',limit:'1'})
 for(const m of ['ESTIMATED_EARNINGS','PAGE_VIEWS','IMPRESSIONS','PAGE_VIEWS_RPM'])query.append('metrics',m)
 return 'https://adsense.googleapis.com/v2/accounts/'+PUB+'/reports:generate?'+query
}
function num(value){if(value==null||value===''||typeof value==='boolean'||!['number','string'].includes(typeof value)||!Number.isFinite(Number(value)))return null;return Number(value)}
function fmt(value,decimals=0){const n=num(value);return n===null?'미집계':n.toLocaleString('ko-KR',{maximumFractionDigits:decimals})}
function money(value){const n=num(value);return n===null?'미집계':'USD '+n.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2})}
function sitemapRows(response){
 return ['sitemap.xml','sitemap.txt','automation-sitemap.xml'].map(file=>{
  const s=response.sitemap?.find(x=>x.path===ORIGIN+'/'+file)
  if(!s)return {file,state:'등록 보고서 없음',read:'—',submitted:'미집계',extra:'—'}
  const errors=num(s.errors),warnings=num(s.warnings),web=s.contents?.find(c=>c.type==='web')
  const read=s.lastDownloaded?new Date(s.lastDownloaded).toLocaleString('ko-KR',{timeZone:'Asia/Seoul'}):'읽은 날짜 없음'
  const state=errors>0?'오류 보고됨':s.isPending===true?'처리 대기':s.isPending===false&&s.lastDownloaded&&errors===0?'처리됨': '확인 필요'
  return {file,state,read,submitted:fmt(web?.submitted),extra:'오류 '+fmt(errors)+' · 경고 '+fmt(warnings)}
 })
}
function adsSite(sites){return sites?.find(s=>s.domain===HOST)}
function adsStatus(site){return ({GETTING_READY:'준비 중',READY:'준비됨',REQUIRES_REVIEW:'검토 필요',NEEDS_ATTENTION:'조치 필요'})[site?.state]||'확인 불가'}
function adValues(report){
 // Empty API rows are not known zero. Only use an actual site-filtered reported row.
 const cells=report.rows?.[0]?.cells
 if(!Array.isArray(cells))return [null,null,null,null]
 return ['ESTIMATED_EARNINGS','PAGE_VIEWS','IMPRESSIONS','PAGE_VIEWS_RPM'].map(metric=>{const i=report.headers?.findIndex(h=>h.name===metric);return i>=0?num(cells[i]?.value):null})
}
function gaValues(report){const cells=report.rows?.[0]?.metricValues;return (report.metricHeaders||[]).map((h,i)=>[h.name,num(cells?.[i]?.value)])}
function daysAgo(n){return new Date(Date.now()+9*3600000-n*86400000).toISOString().slice(0,10)}
function panel(){
 const get=id=>document.getElementById(id), root=get('google-live')
 if(!root)return
 const configKey='tp.google.live.config.v1'
 let token=null,expires=0,granted=new Set(),generation=0,working=false,expiryTimer,loader
 const status=get('gl-status'),connect=get('gl-connect'),refresh=get('gl-refresh'),logout=get('gl-logout')
 const prop=get('gl-property'),client=get('gl-client')
 function setText(id,value){get(id).textContent=value}
 function clear(){
 for(const id of ['gl-ga-yesterday','gl-ga-month','gl-ga-views','gl-ga-sessions','gl-ga-real','gl-gsc-clicks','gl-gsc-impressions','gl-gsc-index','gl-gsc-ctr','gl-ad-state','gl-ad-auto','gl-ad-today','gl-ad-month','gl-ad-impressions','gl-ad-rpm'])setText(id,'미연결')
 for(const id of ['gl-ga-note','gl-gsc-note','gl-ad-note'])setText(id,'Google 계정을 연결하면 조회합니다.')
 for(const id of ['gl-ga-pages','gl-sitemaps'])get(id).replaceChildren()
 }
 function ui(){const linked=Boolean(token&&Date.now()<expires);connect.disabled=working||linked;refresh.disabled=working||!linked;logout.disabled=!linked;get('gl-config').disabled=working||linked;prop.disabled=working||linked;client.disabled=working||linked}
 function reset(message){generation++;clearTimeout(expiryTimer);token=null;expires=0;granted.clear();working=false;clear();status.textContent=message;ui()}
 try{const c=JSON.parse(localStorage.getItem(configKey)||'{}');client.value=CONFIGURED_CLIENT_ID||(typeof c.client==='string'?c.client:'');prop.value=typeof c.property==='string'?c.property:''}catch{client.value=CONFIGURED_CLIENT_ID}
 if(CONFIGURED_CLIENT_ID){client.value=CONFIGURED_CLIENT_ID;client.readOnly=true}
 if(CONFIGURED_PROPERTY_ID){prop.value=CONFIGURED_PROPERTY_ID;prop.readOnly=true}
 if(configValid(client.value,prop.value)){get('gl-settings').open=false;status.textContent='연동 설정 완료 · 올킷박스에 사용하는 Google 계정을 연결하세요.'}
 if(CONFIGURED_CLIENT_ID&&CONFIGURED_PROPERTY_ID)get('gl-settings').hidden=true
 function saveConfig(){
 if(CONFIGURED_CLIENT_ID&&CONFIGURED_PROPERTY_ID)return configValid(CONFIGURED_CLIENT_ID,CONFIGURED_PROPERTY_ID)
 if(!configValid(client.value.trim(),prop.value.trim()))return false
 try{localStorage.setItem(configKey,JSON.stringify({client:client.value.trim(),property:prop.value.trim()}))}catch{}
 return true
 }
 get('gl-config').onclick=()=>{if(!saveConfig()){status.textContent='올바른 OAuth 웹 클라이언트 ID와 GA4 속성 ID를 입력하세요.';return}status.textContent='연동 설정을 이 브라우저에 저장했습니다. Google 계정을 연결하세요.';loadGIS().catch(()=>{})}
 function loadGIS(){
 if(window.google?.accounts?.oauth2)return Promise.resolve()
 if(loader)return loader
 loader=new Promise((resolve,reject)=>{
 const s=document.createElement('script');s.src='https://accounts.google.com/gsi/client';s.async=true;s.referrerPolicy='no-referrer'
 s.onload=()=>window.google?.accounts?.oauth2?resolve():reject(Error('Google 인증 모듈을 열지 못했습니다.'))
 s.onerror=()=>reject(Error('Google 인증 모듈을 열지 못했습니다.'));document.head.append(s)
 }).catch(e=>{loader=null;throw e})
 return loader
 }
 // Load the provider library once when configured, so a click can open the popup synchronously.
 // No report calls or analytics are made before the user connects.
 if(configValid(client.value,prop.value))loadGIS().catch(()=>{})
 async function api(url,body,access){
 const u=new URL(url);if(u.protocol!=='https:'||!allowedHosts.includes(u.hostname)||u.username||u.password)throw Error('허용되지 않은 조회 주소')
 let r
 try{r=await fetch(u.href,{method:body?'POST':'GET',headers:{Authorization:'Bearer '+access,...(body?{'Content-Type':'application/json'}:{})},body:body?JSON.stringify(body):undefined,cache:'no-store',credentials:'omit',referrerPolicy:'no-referrer',redirect:'error',signal:AbortSignal.timeout(20000)})}catch{throw Error('네트워크 또는 API 연결 실패')}
 if(r.status===401)throw Error('인증 만료 · 계정 재연결 필요')
 if(r.status===403)throw Error('권한 부족 또는 API 미활성')
 if(r.status===429)throw Error('조회 한도 도달 · 나중에 다시 확인')
 if(!r.ok)throw Error('공식 API 응답 오류 '+r.status)
 return r.json()
 }
 const validRun=(g)=>g===generation&&Boolean(token)&&Date.now()<expires
 const note=(id,g,text)=>{if(validRun(g))setText(id,text)}
 const metricIds={ga:['gl-ga-yesterday','gl-ga-month','gl-ga-views','gl-ga-sessions','gl-ga-real'],gsc:['gl-gsc-clicks','gl-gsc-impressions','gl-gsc-index','gl-gsc-ctr'],ads:['gl-ad-state','gl-ad-auto','gl-ad-today','gl-ad-month','gl-ad-impressions','gl-ad-rpm']}
 const unavailable=(scope,g,label)=>{if(validRun(g))for(const id of metricIds[scope])setText(id,label)}
 const task=async(g,scope,id,fn)=>{
 if(!granted.has(SCOPES[scope])){unavailable(scope,g,'권한 미동의');note(id,g,'읽기 권한 미동의 · 조회하지 않았습니다.');return}
 try{await fn()}catch(e){unavailable(scope,g,'확인 불가');note(id,g,'확인 불가 · '+e.message)}
 }
 function addRow(id,labels){const tr=document.createElement('tr');for(const label of labels){const td=document.createElement('td');td.textContent=label;tr.append(td)}get(id).append(tr)}
 async function ga(g,access,property){
 const streams=await api('https://analyticsadmin.googleapis.com/v1beta/properties/'+property+'/dataStreams?pageSize=200',null,access)
 const stream=streams.dataStreams?.find(s=>s.webStreamData?.measurementId===MEASUREMENT&&s.webStreamData?.defaultUri?.replace(/\/$/,'')===ORIGIN)
 if(!stream)throw Error('입력한 속성에서 올킷박스 현재 주소 및 측정 ID를 확인하지 못했습니다.')
 const yesterday=reportRequest(property,{startDate:'yesterday',endDate:'yesterday'},['activeUsers','screenPageViews','sessions'])
 const month=reportRequest(property,{startDate:daysAgo(0).slice(0,7)+'-01',endDate:'today'},['activeUsers'])
 const pages=reportRequest(property,{startDate:'7daysAgo',endDate:'yesterday'},['screenPageViews'],['pagePath'],10)
 const settled=await Promise.allSettled([yesterday,month,pages].map(q=>api(q.url,q.body,access)))
 if(!validRun(g))return
 const [y,m,p]=settled
 if(y.status==='fulfilled'){
 const v=Object.fromEntries(gaValues(y.value));setText('gl-ga-yesterday',fmt(v.activeUsers));setText('gl-ga-views',fmt(v.screenPageViews));setText('gl-ga-sessions',fmt(v.sessions))
 }else for(const id of ['gl-ga-yesterday','gl-ga-views','gl-ga-sessions'])setText(id,'확인 불가')
 setText('gl-ga-month',m.status==='fulfilled'?fmt(Object.fromEntries(gaValues(m.value)).activeUsers):'확인 불가')
 get('gl-ga-pages').replaceChildren()
 if(p.status==='fulfilled')for(const row of p.value.rows||[])addRow('gl-ga-pages',[row.dimensionValues?.[0]?.value||'—',fmt(row.metricValues?.[0]?.value)])
 if(!get('gl-ga-pages').children.length)addRow('gl-ga-pages',['보고된 페이지 없음 또는 조회 불가','—'])
 // Realtime API offers stream ID but not hostname. Do not pass it off as exact hostname traffic.
 const streamId=stream.name?.split('/').pop()
 if(/^\d+$/.test(streamId||'')){
 try{const rt=await api('https://analyticsdata.googleapis.com/v1beta/properties/'+property+':runRealtimeReport',{metrics:[{name:'activeUsers'}],dimensionFilter:{filter:{fieldName:'streamId',stringFilter:{matchType:'EXACT',value:streamId}}}},access)
 if(validRun(g))setText('gl-ga-real',fmt(rt.rows?.[0]?.metricValues?.[0]?.value))
 }catch{if(validRun(g))setText('gl-ga-real','확인 불가')}
 }
 const warning=settled.some(x=>x.status!=='fulfilled')?'일부 보고서 확인 불가 · ':''
 const threshold=settled.some(x=>x.status==='fulfilled'&&(x.value.metadata?.subjectToThresholding||x.value.metadata?.dataLossFromOtherRow))?' · 일부 데이터 제한 있음':''
 note('gl-ga-note',g,warning+'현재 도메인만 필터링 · GA4 속성 날짜 기준 · 보고 행 없음은 미집계'+threshold+' · 실시간은 확인한 GA4 스트림 단위(다른 호스트 포함 가능)')
 }
 async function gsc(g,access){
 const start=daysAgo(9),end=daysAgo(3)
 const settled=await Promise.allSettled([
 api(gscRequest('searchAnalytics/query'),{startDate:start,endDate:end,dataState:'final',type:'web',rowLimit:1},access),
 api(gscRequest('sitemaps'),null,access),
 api('https://searchconsole.googleapis.com/v1/urlInspection/index:inspect',{inspectionUrl:ORIGIN+'/',siteUrl:ORIGIN+'/',languageCode:'ko-KR'},access)])
 if(!validRun(g))return
 const [q,s,i]=settled
 if(q.status==='fulfilled'){
 const r=q.value.rows?.[0];setText('gl-gsc-clicks',fmt(r?.clicks));setText('gl-gsc-impressions',fmt(r?.impressions));setText('gl-gsc-ctr',num(r?.ctr)===null?'미집계':fmt(r.ctr*100,2)+'%')
 }else for(const id of ['gl-gsc-clicks','gl-gsc-impressions','gl-gsc-ctr'])setText(id,'확인 불가')
 get('gl-sitemaps').replaceChildren()
 if(s.status==='fulfilled')for(const row of sitemapRows(s.value))addRow('gl-sitemaps',[row.file,row.state,row.read,row.submitted,row.extra])
 else addRow('gl-sitemaps',['사이트맵 3종','확인 불가','—','—','—'])
 const idx=i.status==='fulfilled'?i.value.inspectionResult?.indexStatusResult:null
 setText('gl-gsc-index',idx?(idx.coverageState||({PASS:'색인 등록됨',FAIL:'색인 관련 문제',NEUTRAL:'등록 여부 확인 필요'})[idx.verdict]||'확인 불가'):'확인 불가')
 note('gl-gsc-note',g,(settled.some(x=>x.status!=='fulfilled')?'일부 조회 확인 불가 · ':'')+start+' ~ '+end+' (검색 실적 확정 데이터 기준, 지연 가능). 홈페이지 색인 상태는 사이트맵 처리와 별도입니다.')
 }
 async function ads(g,access){
 let sites=[],pageToken='',n=0
 do{
 const q=new URLSearchParams({pageSize:'100',fields:'sites(domain,state,autoAdsEnabled),nextPageToken'})
 if(pageToken)q.set('pageToken',pageToken)
 const res=await api('https://adsense.googleapis.com/v2/accounts/'+PUB+'/sites?'+q,null,access)
 sites.push(...(res.sites||[]));pageToken=res.nextPageToken||'';n++
 }while(!adsSite(sites)&&pageToken&&n<10)
 if(!validRun(g))return
 const site=adsSite(sites)
 setText('gl-ad-state',adsStatus(site));setText('gl-ad-auto',site?.autoAdsEnabled===true?'켜짐':site?.autoAdsEnabled===false?'꺼짐':'확인 불가')
 if(!site){note('gl-ad-note',g,'올킷박스 현재 사이트를 찾지 못해 수익을 조회하지 않았습니다.');return}
 const [today,month]=await Promise.allSettled([api(adReport('TODAY'),null,access),api(adReport('MONTH_TO_DATE'),null,access)])
 if(!validRun(g))return
 const t=today.status==='fulfilled'?adValues(today.value):[null,null,null,null],m=month.status==='fulfilled'?adValues(month.value):[null,null,null,null]
 setText('gl-ad-today',today.status==='fulfilled'?money(t[0]):'확인 불가')
 setText('gl-ad-month',month.status==='fulfilled'?money(m[0]):'확인 불가')
 setText('gl-ad-impressions',today.status==='fulfilled'?fmt(t[2]):'확인 불가')
 setText('gl-ad-rpm',today.status==='fulfilled'?money(t[3]):'확인 불가')
 note('gl-ad-note',g,(today.status==='rejected'||month.status==='rejected'?'일부 보고서 확인 불가 · ':'')+'올킷박스 사이트 필터 · USD · AdSense 계정 날짜 기준 · 예상 수익만. 준비됨은 실제 광고 노출과 별개입니다. 확정·입금은 사이트별로 분리 조회할 수 없어 아래 수동 장부를 유지합니다.')
 }
 async function update(){
 if(working||!token||Date.now()>=expires){if(!token||Date.now()>=expires)reset('Google 연결이 만료되었습니다. 다시 연결하세요.');return}
 const g=++generation,access=token,property=CONFIGURED_PROPERTY_ID||prop.value.trim()
 working=true;ui();clear();status.textContent='공식 API 조회 중…'
 await Promise.allSettled([task(g,'ga','gl-ga-note',()=>ga(g,access,property)),task(g,'gsc','gl-gsc-note',()=>gsc(g,access)),task(g,'ads','gl-ad-note',()=>ads(g,access))])
 if(!validRun(g))return
 status.textContent='공식 API 조회 완료 · '+new Date().toLocaleString('ko-KR',{timeZone:'Asia/Seoul'})+' KST · 항목별 연결 결과를 확인하세요.'
 working=false;ui()
 }
 connect.onclick=()=>{
 if(!saveConfig()){get('gl-settings').open=true;status.textContent='먼저 OAuth 웹 클라이언트 ID와 GA4 속성 ID를 설정하세요.';return}
 if(!window.google?.accounts?.oauth2){working=true;ui();status.textContent='인증 모듈 준비 중…';loadGIS().then(()=>{working=false;ui();status.textContent='인증 모듈이 준비되었습니다. Google 계정 연결을 누르세요.'},()=>{working=false;ui();status.textContent='인증 모듈 로드 실패. 잠시 후 다시 시도하세요.'});return}
 const g=++generation
 working=true;ui();status.textContent='Google 읽기 권한 동의를 기다리는 중…'
 try{
 const oauth=window.google.accounts.oauth2.initTokenClient({client_id:CONFIGURED_CLIENT_ID||client.value.trim(),scope:Object.values(SCOPES).join(' '),include_granted_scopes:false,
 callback:r=>{
 if(g!==generation)return
 working=false
 if(r.error||!r.access_token){reset('Google 연결 취소 또는 실패. 권한은 변경하지 않았습니다.');return}
 token=r.access_token;expires=Date.now()+Math.max(0,Number(r.expires_in||0)-15)*1000;granted=new Set(String(r.scope||'').split(/\s+/))
 if(expires<=Date.now()){reset('Google 인증 만료. 다시 연결하세요.');return}
 expiryTimer=setTimeout(()=>reset('Google 연결 만료 · 보안을 위해 조회 결과를 숨겼습니다.'),Math.max(0,expires-Date.now()))
 update()
 },error_callback:()=>{if(g===generation)reset('Google 인증 창이 닫혔거나 차단되었습니다.')}})
 oauth.requestAccessToken({prompt:''})
 }catch{reset('Google 인증 설정을 확인하세요.')}
 }
 refresh.onclick=update
 logout.onclick=()=>reset('연결을 종료했습니다. 화면과 메모리의 조회 데이터 및 토큰을 지웠습니다.')
 window.addEventListener('pagehide',()=>reset('페이지를 벗어나 Google 조회 화면을 지웠습니다. 다시 연결할 수 있습니다.'))
 clear();ui()
}
const html=`<section id="google-live" aria-labelledby="gl-title"><div class="flex"><div><h2 id="gl-title">Google 실시간 연동</h2><p class="sub">올킷박스 전용 · 읽기 전용 · 로그인한 브라우저에서만 조회</p></div><div class="flex"><button id="gl-connect" type="button" class="black">Google 계정 연결</button><button id="gl-refresh" type="button" disabled>새로고침</button><button id="gl-logout" type="button" disabled>연결 종료</button></div></div>
<p id="gl-status" role="status">초기 연동 설정과 Google 읽기 권한 동의가 필요합니다.</p>
<details id="gl-settings" open><summary>최초 1회 연동 설정</summary><p class="sub">Google Cloud에서 만든 웹 애플리케이션 OAuth 클라이언트 ID(공개 식별자)와 올킷박스 GA4 속성 ID를 입력하세요. 클라이언트 비밀키·API 키·비밀번호·토큰은 입력하지 마세요.</p><div class="gl-form"><label>OAuth 웹 클라이언트 ID<input id="gl-client" type="text" autocomplete="off" placeholder="…apps.googleusercontent.com"></label><label>GA4 속성 ID<input id="gl-property" type="text" inputmode="numeric" autocomplete="off" placeholder="숫자 속성 ID"></label><button type="button" id="gl-config">설정 저장</button></div><p><a href="https://console.cloud.google.com/auth/clients" target="_blank" rel="noopener noreferrer">Google Cloud OAuth 클라이언트 ↗</a> · <a href="https://analytics.google.com/" target="_blank" rel="noopener noreferrer">GA4 속성 관리 ↗</a></p></details>
<div class="gl-section"><h3>방문자 · Google Analytics</h3><div class="gl-cards"><div><small>전날 활성 사용자</small><b id="gl-ga-yesterday">미연결</b></div><div><small>이번 달 활성 사용자</small><b id="gl-ga-month">미연결</b></div><div><small>전날 페이지 조회</small><b id="gl-ga-views">미연결</b></div><div><small>전날 세션</small><b id="gl-ga-sessions">미연결</b></div><div><small>30분 활성 사용자 (스트림)</small><b id="gl-ga-real">미연결</b></div></div><p id="gl-ga-note" class="sub">Google 계정을 연결하면 조회합니다.</p><details><summary>최근 7일 인기 페이지</summary><div class="gl-table"><table><thead><tr><th>페이지</th><th>조회수</th></tr></thead><tbody id="gl-ga-pages"></tbody></table></div></details></div>
<div class="gl-section"><h3>구글 검색 · Search Console</h3><div class="gl-cards"><div><small>최근 확정 7일 클릭</small><b id="gl-gsc-clicks">미연결</b></div><div><small>최근 확정 7일 노출</small><b id="gl-gsc-impressions">미연결</b></div><div><small>클릭률</small><b id="gl-gsc-ctr">미연결</b></div><div><small>홈페이지 색인</small><b id="gl-gsc-index">미연결</b></div></div><p id="gl-gsc-note" class="sub"></p><div class="gl-table"><table><thead><tr><th>사이트맵</th><th>API 처리 상태</th><th>마지막 읽기 (KST)</th><th>API 제출 URL 수</th><th>오류·경고</th></tr></thead><tbody id="gl-sitemaps"></tbody></table></div><p class="sub">Search Console API의 제출 URL 수는 개별 URL의 색인 등록 수가 아닙니다. 구글 실제 URL 테스트와도 별도입니다.</p></div>
<div class="gl-section"><h3>광고 · Google AdSense</h3><div class="gl-cards"><div><small>사이트 승인 상태</small><b id="gl-ad-state">미연결</b></div><div><small>자동 광고 설정</small><b id="gl-ad-auto">미연결</b></div><div><small>오늘 예상 수익</small><b id="gl-ad-today">미연결</b></div><div><small>이번 달 예상 수익</small><b id="gl-ad-month">미연결</b></div><div><small>오늘 광고 노출</small><b id="gl-ad-impressions">미연결</b></div><div><small>오늘 페이지 RPM</small><b id="gl-ad-rpm">미연결</b></div></div><p id="gl-ad-note" class="sub"></p></div>
<div class="gl-section"><h3>그 외 서비스</h3><div class="line"><b>쿠팡 파트너스 · 제휴 수익</b><small>API 연동 미완료 · <a href="https://partners.coupang.com/" target="_blank" rel="noopener noreferrer">공식 보고서 ↗</a></small></div><div class="line"><b>HubSpot · Impact</b><small>API 연동 미완료 · <a href="https://app.impact.com/" target="_blank" rel="noopener noreferrer">공식 보고서 ↗</a></small></div><div class="line"><b>네이버 수집·색인</b><small>API 연동 미완료 · <a href="https://searchadvisor.naver.com/" target="_blank" rel="noopener noreferrer">공식 보고서 ↗</a></small></div><p class="sub">Make는 보류합니다. 하단 장부는 수동 입력값이며 실시간 API 조회액과 자동 합산하지 않습니다.</p></div>
<p class="sub">액세스 토큰과 조회 결과는 이 탭 메모리에서만 사용합니다. 탭 종료·연결 종료·인증 만료 시 조회 결과가 지워집니다. Google 권한을 완전히 해제하려면 <a href="https://myaccount.google.com/connections" target="_blank" rel="noopener noreferrer">Google 계정의 연결 관리</a>를 이용하세요.</p></section>`
const css=`<style>#google-live h3{margin:0 0 12px;font-size:17px}.gl-section{border-top:1px solid #e7e5df;margin-top:18px;padding-top:16px}.gl-cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(145px,1fr));gap:9px}.gl-cards>div{min-width:0;border:1px solid #e7e5df;border-radius:9px;background:#faf9f6;padding:12px}.gl-cards small{display:block;color:#62625e}.gl-cards b{display:block;font-size:clamp(16px,2vw,22px);overflow-wrap:anywhere;margin-top:5px}.gl-table{overflow-x:auto;max-width:100%}.gl-table table{border-collapse:collapse;width:100%;font-size:13px}.gl-table td,.gl-table th{border-bottom:1px solid #e6e5df;padding:10px 7px;text-align:left;overflow-wrap:anywhere}.gl-table th{font-weight:650;background:#f6f6f3}.gl-form{display:grid;grid-template-columns:minmax(0,2fr) minmax(0,1fr) auto;gap:9px;align-items:end}.gl-form input{min-width:0;width:100%}#gl-status{color:#a83c00;font-weight:600}#google-live a{text-decoration:underline;text-underline-offset:2px}#google-live .sub{overflow-wrap:anywhere} @media(max-width:670px){.gl-form{grid-template-columns:minmax(0,1fr)}.gl-cards{grid-template-columns:repeat(2,minmax(0,1fr))}}</style>`
function install({read,write,origin}){
 if(origin!==ORIGIN||!['https://toolpick-lab.pages.dev','https://allkitbox.cloud'].includes(origin))throw Error('Admin dashboard must use production canonical origin')
 const crypto=require('node:crypto')
 let doc=read('income.html')
 const script=Object.entries({ORIGIN,HOST,MEASUREMENT,PUB,SCOPES,allowedHosts,CONFIGURED_CLIENT_ID,CONFIGURED_PROPERTY_ID}).map(([key,v])=>'const '+key+'='+JSON.stringify(v)+';').join('\n')+'\n'+[configValid,reportRequest,gscRequest,adReport,num,fmt,money,sitemapRows,adsSite,adsStatus,adValues,gaValues,daysAgo,panel].map(f=>f.toString()).join('\n')+'\npanel();'
 new Function(script)
 const filename='admin-live-'+crypto.createHash('sha256').update(script).digest('hex').slice(0,12)+'.js'
 write(filename,script)
 const hashes=[...doc.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>"'sha256-"+crypto.createHash('sha256').update(m[1]).digest('base64')+"'")
 if(hashes.length!==1)throw Error('Unexpected income inline scripts')
 const csp="default-src 'none'; img-src 'self'; script-src 'self' https://accounts.google.com/gsi/client "+hashes.join(' ')+"; style-src 'unsafe-inline' https://accounts.google.com/gsi/style; connect-src 'self' https://accounts.google.com/gsi/ "+allowedHosts.map(h=>'https://'+h).join(' ')+"; frame-src https://accounts.google.com/gsi/; form-action 'none'; base-uri 'none'; object-src 'none';"
 doc=doc.replace(/<meta http-equiv="Content-Security-Policy" content="[^"]+">/,'<meta http-equiv="Content-Security-Policy" content="'+csp.replace(/'/g,'&apos;')+'">')
 if(!doc.includes('analyticsdata.googleapis.com'))throw Error('Missing admin CSP')
 doc=doc.replace('</head>',css+'</head>').replace('<a href="#alerts">','<a href="#google-live">Google 연동</a><a href="#alerts">').replace('<section class="notice flex">',(CONFIGURED_CLIENT_ID&&CONFIGURED_PROPERTY_ID?html.replace('초기 연동 설정과 Google 읽기 권한 동의가 필요합니다.','연동 설정 완료 · 올킷박스에 사용하는 Google 계정을 연결하세요.').replace('<details id="gl-settings" open>','<details id="gl-settings" hidden>'):html)+'<section class="notice flex">')

 .replace('이 화면은 실시간 API에 연결되지 않았습니다.','위 Google 연동에서 조회한 값만 API 집계입니다. 기타 정산은 공식 보고서를 확인하세요.')
 .replace('월별 실적 관리','월별 수동 실적 관리').replace('원화 예상 수익','원화 수동 예상 수익').replace('달러 예상 수익','달러 수동 예상 수익')
 .replace('<article>활성 사용자','<article>수동 활성 사용자').replace('<article>광고 링크 클릭','<article>수동 제휴 클릭')
 .replace('운영 점검 기준일 2026.12.29','올킷박스 도메인 이전 점검 기준일 2026.12.30')
 .replace('</body>','<script src="/'+filename+'"></script></body>')
 if(!doc.includes('id="google-live"')||!doc.includes('src="/'+filename+'"'))throw Error('Missing live panel')
 write('income.html',doc)
 let headers=read('_headers')
 const mark='/income\n  X-Robots-Tag: noindex\n  Cache-Control: no-store'
 if(!headers.includes(mark))throw Error('Missing income headers')
 headers=headers.replace(mark,mark+'\n  Cross-Origin-Opener-Policy: same-origin-allow-popups\n  X-Frame-Options: DENY')
 write('_headers',headers)
}
module.exports={install,configValid,reportRequest,gscRequest,adReport,num,fmt,money,sitemapRows,adsSite,adsStatus,adValues,gaValues}
