(function(){

const URL =
'https://docs.google.com/forms/d/e/1FAIpQLSfVigODCitmH6gUTCRkhcfRq0hBjZBE_MIpBzdYVGc8qz6aNg/viewform';

const panel=document.createElement('section');

panel.id='feedback-panel';
panel.hidden=true;

panel.style.cssText=
'background:#242832;border:1px solid #ffbf00;padding:18px;margin:20px 0;border-radius:14px;text-align:center';

const title=document.createElement('h3');
title.style.color='#ffbf00';

const description=document.createElement('p');

const link=document.createElement('a');

link.href=URL;
link.target='_blank';
link.rel='noopener noreferrer';

link.style.cssText=
'display:block;background:#ffbf00;color:#171b24;padding:14px;border-radius:8px;font-weight:bold;text-decoration:none';

const note=document.createElement('p');
note.style.cssText='font-size:12px;color:#aaa';

function updateLanguage(){

 const hu=document.body.dataset.language==='hu';

 title.textContent=hu
 ?'Számít a véleményed!'
 :'Your opinion matters!';

 description.textContent=hu
 ?'Segíts fejleszteni a PUBG Value weboldalt! Töltsd ki rövid kérdőívünket.'
 :'Help us improve PUBG Value! Complete our short feedback survey.';

 link.textContent=hu
 ?'VISSZAJELZÉS KÜLDÉSE'
 :'GIVE FEEDBACK';

 note.textContent=hu
 ?'Ingyenes - Nem kérünk e-mail-címet'
 :'Free - No email required';
}

panel.append(title,description,link,note);

const result=document.getElementById('result');

if(result){
 result.after(panel);
}else{
 document.body.appendChild(panel);
}

document.addEventListener('click',e=>{

 const button=e.target.closest('button');

 if(!button)return;

 if(button.textContent.trim().toUpperCase()
 ==='CALCULATE VALUE'){

  panel.hidden=false;
  updateLanguage();

 }
});

link.addEventListener('click',()=>{

 if(localStorage.getItem(
 'pubgvalue_analytics_consent')==='accepted'
 && typeof window.gtag==='function'){

  window.gtag('event','feedback_opened');

 }
});

new MutationObserver(updateLanguage).observe(
 document.body,{
 attributes:true,
 attributeFilter:['data-language']
});

updateLanguage();

})();
