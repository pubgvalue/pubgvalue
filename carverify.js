const unverifiedCars = [
 "Bugatti Chiron",
 "Aston Martin DBS",
 "Aston Martin DBX",
 "Pagani Huayra",
 "Lotus Eletre",
 "Maserati Levante",
 "Tesla Model Y"
];

function markUnverifiedCars(){
 document.querySelectorAll('#luxury-vehicles h3')
 .forEach(h=>{
  if(!unverifiedCars.includes(h.textContent.trim()))return;
  if(h.dataset.marked)return;

  h.dataset.marked='1';

  const note=document.createElement('p');
  note.textContent='Unverified model';
  note.style.cssText=
  'color:#eab308;font-size:12px;margin:5px 0';

  h.after(note);
 });
}

markUnverifiedCars();

new MutationObserver(markUnverifiedCars)
.observe(document.body,{
 childList:true,
 subtree:true
});
