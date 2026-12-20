(function(){
 function fixCars(){
  document.querySelectorAll('details').forEach(d=>{
   const s = d.querySelector(':scope > summary');
   if(!s || s.textContent.trim()!=='Luxury Vehicles')return;

   if(d.querySelector('input[id^="car-"]')){
    d.style.display='';
    return;
   }

   if(d.id==='luxury-vehicles')return;

   if(d.querySelector('.car-count')){
    s.classList.add('legacy-vehicles');
    d.style.display='none';
   }
  });
 }

 window.addEventListener('load',fixCars);

 new MutationObserver(fixCars).observe(document.body,{
  childList:true,
  subtree:true
 });

 fixCars();
})();
