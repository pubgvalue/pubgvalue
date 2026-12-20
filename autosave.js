(function(){
 const key = 'pubgvalue_collection_v2';
 const restored = new WeakSet();

 function read(){
  try{
   return JSON.parse(localStorage.getItem(key)||'{}');
  }catch(e){return {};}
 }

 function restore(){
  const data = read();

  document.querySelectorAll('input[id],select[id]').forEach(el=>{
   if(restored.has(el)) return;

   if(el.id in data){
    if(el.tagName === 'SELECT'){
     const valid = Array.from(el.options).some(
      o=>o.value===String(data[el.id])
     );
     if(!valid) return;
    }
    el.value = data[el.id];
   }

   restored.add(el);
  });
 }

 function save(e){
  const el = e.target;

  if(!el.matches('input[id],select[id]')) return;

  restored.add(el);

  try{
   const data = read();
   data[el.id] = el.value;
   localStorage.setItem(key,JSON.stringify(data));
  }catch(e){}
 }

 document.addEventListener('input',save,true);
 document.addEventListener('change',save,true);

 restore();

 const observer = new MutationObserver(restore);

 observer.observe(document.body,{
  childList:true,
  subtree:true
 });
})();
