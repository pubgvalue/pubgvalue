(function(){
 const key = 'pubgvalue_collection_v2';

 function fields(){
  return document.querySelectorAll('input, select');
 }

 function fieldKey(el,i){
  return el.id || el.className+'-'+i;
 }

 function save(){
  try{
   const data = {};
   fields().forEach((el,i)=>{
    data[fieldKey(el,i)] = el.value;
   });
   localStorage.setItem(key,JSON.stringify(data));
  }catch(e){}
 }

 function restore(){
  try{
   const data = JSON.parse(
    localStorage.getItem(key)||'{}'
   );

   fields().forEach((el,i)=>{
    const k = fieldKey(el,i);
    if(k in data) el.value=data[k];
   });
  }catch(e){}
 }

 window.addEventListener('load',()=>{
  restore();

  const observer = new MutationObserver(()=>{
   restore();
  });

  observer.observe(document.body,{
   childList:true,
   subtree:true
  });

  document.addEventListener('input',save);
  document.addEventListener('change',save);
 });
})();
