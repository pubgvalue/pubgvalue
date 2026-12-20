(function(){
 function movePlayer(){
  const summary = [...document.querySelectorAll('summary')]
  .find(el=>el.textContent.trim()==='Player Information');

  if(!summary)return;

  const player = summary.parentElement;
  const heading = document.querySelector('h1');

  if(!heading)return;

  const search = [...document.querySelectorAll('input')]
  .find(el=>el.id==='skin-search' || el.type==='search' ||
   /search/i.test(el.placeholder||''));

  const anchor = search &&
   search.parentElement===heading.parentElement
   ? search : heading;

  if(anchor.nextElementSibling!==player){
   anchor.after(player);
  }
 }

 document.addEventListener('DOMContentLoaded',()=>{
  movePlayer();

  const observer = new MutationObserver(movePlayer);

  observer.observe(document.body,{
   childList:true,
   subtree:true
  });
 });
})();
