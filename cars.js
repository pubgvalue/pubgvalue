async function loadCars(){
 const response = await fetch('cars.json?v=6');
 const cars = await response.json();

 document.querySelectorAll('.car-count').forEach(el=>{
  el.parentElement.style.display='none';
  el.value=0;
 });

 const section = document.createElement('details');
 section.innerHTML='<summary>Luxury Vehicle Models</summary>';

 Object.entries(cars).forEach(([brand,models])=>{
  const group=document.createElement('details');
  const summary=document.createElement('summary');
  summary.textContent=brand;
  group.appendChild(summary);

  models.forEach(model=>{
   const card=document.createElement('div');
   card.style.cssText='padding:12px;margin:8px 0;background:#242832;border-radius:10px';

   const id=('car-'+brand+'-'+model)
   .toLowerCase().replace(/[^a-z0-9-]/g,'-');

   card.innerHTML=`
   <h3>${brand} ${model}</h3>
   <label>Owned variants</label>
   <input id="${id}" class="car-count"
   type="number" min="0" step="1" value="0">
   `;

   group.appendChild(card);
  });

  section.appendChild(group);
 });

 document.querySelector('button').before(section);
}
loadCars();
