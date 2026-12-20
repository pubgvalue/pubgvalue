(function(){
 function fixLayout(){
  const currency = document.getElementById('currency');

  const button = [...document.querySelectorAll('button')]
   .find(b=>b.textContent.trim().toUpperCase()==='CALCULATE VALUE');

  if(currency && button &&
     currency.nextElementSibling !== button){
   button.before(currency);
  }
 }

 const observer = new MutationObserver(fixLayout);

 observer.observe(document.body,{
  childList:true,
  subtree:true
 });

 fixLayout();
})();
