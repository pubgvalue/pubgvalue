window.addEventListener('load', async () => {
 const key = 'pubgvalue_collection';

 function fields() {
  return [...document.querySelectorAll(
   'input[id], .skin-level, .weapon-level, .car-count'
  )];
 }

 function restore() {
  try {
   const saved = JSON.parse(localStorage.getItem(key) || '{}');
   fields().forEach((el, i) => {
    const id = el.id || el.className + i;
    if(saved[id] !== undefined) el.value = saved[id];
   });
  } catch(e) {}
 }

 function save() {
  const data = {};
  fields().forEach((el, i) => {
   data[el.id || el.className + i] = el.value;
  });
  localStorage.setItem(key, JSON.stringify(data));
 }

 for(let i=0;i<50;i++){
  if(document.querySelector('.skin-level') && document.querySelector('.weapon-level')) break;
  await new Promise(r=>setTimeout(r,100));
 }

 restore();

 document.addEventListener('input',save);
 document.addEventListener('change',save);
});
