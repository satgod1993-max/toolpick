(()=>{
const id="G-YLY9KD3NC1",key="toolpick.analytics.v1",en=document.documentElement.lang==='en',say=(ko,us)=>en?us:ko
let enabled=false,choice
try{choice=localStorage.getItem(key)}catch{}
function tag(){window.dataLayer.push(arguments)}
function start(){
 if(enabled)return
 enabled=true; window.dataLayer=window.dataLayer||[]
 const script=document.createElement('script');script.async=true;script.referrerPolicy='no-referrer';script.src='https://www.googletagmanager.com/gtag/js?id='+id
 window.gtag=tag
 tag('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'})
 tag('js',new Date())
 let ref='';try{ref=new URL(document.referrer).origin+'/'}catch{}
 tag('config',id,{cookie_domain:'none',cookie_prefix:'tp',cookie_expires:15552000,allow_google_signals:false,allow_ad_personalization_signals:false,page_location:location.origin+location.pathname,page_referrer:ref,page_title:document.title,send_page_view:true})
 document.head.append(script)
}
window.tpMeasure=(tool,type)=>{if(enabled&&/^[a-z]{1,20}$/.test(tool))tag('event',type==='run'?'tool_complete':'tool_error',{tool_id:tool,tool_language:['ko','en','ja'].includes(document.documentElement.lang)?document.documentElement.lang:'ko',send_to:id})}
function decide(yes){
 try{localStorage.setItem(key,yes?'yes':'no')}catch{}
 document.getElementById('consentBox')?.remove()
 if(yes)start()
 else if(enabled){window['ga-disable-'+id]=true;for(let c of document.cookie.split(';')){let name=c.trim().split('=')[0];if(/^tp_?ga/.test(name))document.cookie=name+'=; Max-Age=0; Path=/'}location.reload()}
}
function show(){
 document.getElementById('consentBox')?.remove()
 let box=document.createElement('aside');box.id='consentBox';box.setAttribute('aria-label',say('방문 분석 선택','Analytics choice'))
 let p=document.createElement('p');p.textContent=say('방문 통계에 참여할까요? 동의하면 Google Analytics가 쿠키와 기기 정보로 페이지 조회와 도구 실행·오류를 집계해요. 입력한 내용과 파일은 보내지 않아요. 하단에서 언제든 변경할 수 있어요.','Allow analytics? Google Analytics uses cookies and device data for page views, tool uses and errors. Files and form values stay local. Change this choice in the footer.')
 box.append(p);let bar=document.createElement('div');bar.className='row';box.append(bar)
 for(const [yes,label] of [[false,say('거절','Decline')],[true,say('허용','Allow')]]){let b=document.createElement('button');b.textContent=label;b.className='action';b.onclick=()=>decide(yes);bar.append(b)}
 document.querySelector('header').after(box)
}
let button=document.createElement('button');button.textContent=say('방문 분석 설정','Analytics settings');button.onclick=()=>{show();scrollTo(0,0)};document.querySelector('footer .row').append(button)
if(choice==='yes')start();else if(choice!=='no')show()
})()