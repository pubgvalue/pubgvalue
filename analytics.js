(function(){

const ID = 'G-RQH9GN1V9T';
const KEY = 'pubgvalue_analytics_consent';

let active = false;
let choice = localStorage.getItem(KEY);

function startAnalytics(){

 if(active || choice !== 'accepted')return;

 active = true;

 window.dataLayer = window.dataLayer || [];

 window.gtag = function(){
  window.dataLayer.push(arguments);
 };

 gtag('js', new Date());

 gtag('config', ID, {
  allow_google_signals:false,
  allow_ad_personalization_signals:false,
  page_location:location.origin+location.pathname,
  page_referrer:'',
  send_page_view:true
 });

 const script=document.createElement('script');
 script.async=true;
 script.src=
 'https://www.googletagmanager.com/gtag/js?id='+ID;

 document.head.appendChild(script);
}

const style=document.createElement('style');

style.textContent=`
#cookie-banner{
 position:fixed;
 bottom:12px;
 left:12px;
 right:12px;
 max-width:520px;
 margin:auto;
 padding:20px;
 background:#242832;
 color:white;
 border:1px solid #555;
 border-radius:14px;
 z-index:99999;
 box-shadow:0 5px 25px #0008;
}
#cookie-banner button{
 flex:1;
 padding:12px;
 margin:0;
 font-size:14px;
}
#cookie-settings{
 display:block;
 margin:20px auto;
 background:transparent;
 color:#aaa;
 font-size:12px;
 width:auto;
}
`;

document.head.appendChild(style);

function showBanner(){

 if(document.getElementById('cookie-banner'))return;

 const hu=document.body.dataset.language==='hu';

 const banner=document.createElement('div');
 banner.id='cookie-banner';

 banner.innerHTML=`
 <h3 style="color:#ffbf00">
 ${hu?'Sütibeállítások':'Cookie settings'}
 </h3>

 <p>${hu
 ?'Opcionális Google Analytics sütiket használunk a látogatottság és a kalkulátor használatának mérésére.'
 :'We use optional Google Analytics cookies to measure website traffic and calculator usage.'}</p>

 <div style="display:flex;gap:10px">
 <button id="cookie-reject"
 style="background:#414550;color:white">
 ${hu?'Elutasítás':'Reject'}
 </button>

 <button id="cookie-accept"
 style="background:#ffbf00;color:#171b24">
 ${hu?'Elfogadás':'Accept'}
 </button>
 </div>
 `;

 document.body.appendChild(banner);

 document.getElementById('cookie-accept')
 .onclick=()=>{

  choice='accepted';
  localStorage.setItem(KEY,choice);
  banner.remove();
  startAnalytics();
 };

 document.getElementById('cookie-reject')
 .onclick=()=>{

  choice='rejected';
  localStorage.setItem(KEY,choice);

  window['ga-disable-'+ID]=true;

  document.cookie.split(';').forEach(c=>{
   const name=c.split('=')[0].trim();

   if(name==='_ga' || name.startsWith('_ga_')){
    document.cookie=name+
    '=; Max-Age=0; path=/';
   }
  });

  banner.remove();

  if(active)location.reload();
 };
}

const settings=document.createElement('button');

settings.id='cookie-settings';
settings.type='button';
settings.textContent='Cookie settings / Sütibeállítások';
settings.onclick=showBanner;

document.body.appendChild(settings);

document.addEventListener('click',e=>{

 const button=e.target.closest('button');

 if(!button)return;

 if(button.textContent.trim().toUpperCase()
 !=='CALCULATE VALUE')return;

 if(choice==='accepted' && active && window.gtag){
  gtag('event','valuation_requested');
 }

});

if(choice==='accepted'){
 startAnalytics();
}else if(choice!=='rejected'){
 showBanner();
}

})();
