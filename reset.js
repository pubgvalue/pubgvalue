(function(){
 const button = document.createElement('button');

 button.type = 'button';
 button.textContent = 'RESET COLLECTION';

 button.style.cssText =
 'width:100%;margin-top:12px;background:transparent;color:#aaa;border:1px solid #444';

 button.onclick = function(){
  if(!confirm('Are you sure you want to reset your collection?')){
   return;
  }

  localStorage.removeItem('pubgvalue_collection');
  localStorage.removeItem('pubgvalue_collection_v2');

  location.reload();
 };

 const calc = [...document.querySelectorAll('button')]
 .find(b=>b.textContent.trim().toUpperCase()==='CALCULATE VALUE');

 if(calc) calc.after(button);
})();
