(function(){

const words = {
 "Owned":"Megvan",
 "Not owned":"Nincs meg",
 "Owned vehicles":"Birtokolt járművek",
 "Unique models":"Különböző modellek",
 "Owned variants":"Birtokolt változatok",
 "Completed models":"Teljes modellek",
 "Global":"Nemzetközi",
 "Hungary":"Magyarország",
 "Europe":"Európa"
};

function refresh(){

 const hu=document.body.dataset.language==='hu';

 document.querySelectorAll('option').forEach(el=>{

  if(!el.dataset.originalText){
   el.dataset.originalText=el.textContent;
   if(!el.hasAttribute('value')){
    el.value=el.textContent;
   }
  }

  const original=el.dataset.originalText;

  const translated=words[original] ||
   original.replace(/^Level (\d+)/,'$1. szint');

  const target=hu?translated:original;

  if(el.textContent!==target){
   el.textContent=target;
  }
 });

 document.querySelectorAll('input[placeholder]')
 .forEach(el=>{

  if(!el.dataset.originalPlaceholder){
   el.dataset.originalPlaceholder=el.placeholder;
  }

  const original=el.dataset.originalPlaceholder;

  el.placeholder=hu
   ?(el.id==='skin-search'?'Skinek és járművek keresése...':original.replace(/^Search/i,'Keresés'))
   :original;
 });
}

new MutationObserver(refresh).observe(
 document.body,{
 childList:true,
 subtree:true
});

new MutationObserver(refresh).observe(
 document.body,{
 attributes:true,
 attributeFilter:['data-language']
});

refresh();

})();
