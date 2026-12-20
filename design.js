document.addEventListener('DOMContentLoaded',()=>{
 document.querySelectorAll('h2').forEach(h=>{
  if(h.textContent === 'Account Value Calculator') return;

  const details = document.createElement('details');
  const summary = document.createElement('summary');

  summary.textContent = h.textContent;
  details.appendChild(summary);
  h.before(details);

  let next = h.nextElementSibling;
  h.remove();

  while(next && next.tagName !== 'H2'){
   const current = next;
   next = next.nextElementSibling;
   details.appendChild(current);
  }
 });

 const search = document.createElement('input');
 search.id='skin-search';
 search.placeholder = 'Search skins and vehicles...';
 document.querySelector('h1').after(search);

 search.addEventListener('input',()=>{
  const q = search.value.toLowerCase();
  document.querySelectorAll('h3').forEach(h=>{
   h.parentElement.style.display =
   h.textContent.toLowerCase().includes(q) ? '' : 'none';

   if(q && h.textContent.toLowerCase().includes(q)){
    const d = h.closest('details');
    if(d) d.open = true;
   }
  });
 });

 ['xsuit','maxxsuit','weapon','maxweapon','car'].forEach(id=>{
  const el = document.getElementById(id);
  if(el){
   if(el.previousElementSibling?.tagName==='LABEL'){
    el.previousElementSibling.style.display='none';
   }
   el.style.display='none';
  }
 });
});
