window.addEventListener('load',()=>{
 function movePlayer(){
  const player = [...document.querySelectorAll('details')]
  .find(el=>el.querySelector('summary')?.textContent.trim()
  ==='Player Information');

  if(!player)return;

  const first = document.querySelector('details');

  if(first && first!==player && !player.contains(first)){
   first.before(player);
  }
 }

 movePlayer();

 const observer = new MutationObserver(movePlayer);

 observer.observe(document.body,{
  childList:true,
  subtree:true
 });
});
