async function loadCars(){

 const button = [...document.querySelectorAll('button')]
 .find(b=>b.textContent.trim().toUpperCase()==='CALCULATE VALUE');

 if(!button)return;

 document.querySelectorAll('.car-count').forEach(el=>{
  if(!el.id.startsWith('car-')){
   el.parentElement.style.display='none';
   el.value=0;
  }
 });

 document.querySelectorAll('h2, summary').forEach(el=>{
  if(el.textContent.trim()==='Luxury Vehicles'){
   const old = el.closest('details');
   if(old) old.style.display='none';
   else el.style.display='none';
  }
 });

 const section = document.createElement('details');
 section.id = 'luxury-vehicles';
 section.innerHTML = '<summary>Luxury Vehicles</summary>';
 section.open = false;

 button.before(section);

 try{
  const response = await fetch('cars.json?v=29');
  if(!response.ok) throw new Error('Database error');

  const cars = await response.json();

  Object.entries(cars).forEach(([brand,models])=>{

   const group = document.createElement('details');
   const summary = document.createElement('summary');

   summary.textContent = brand;
   group.appendChild(summary);

   models.forEach(model=>{

    const card = document.createElement('div');

    card.style.cssText =
    'background:#242832;padding:12px;margin:10px 0;border-radius:10px';

    const id = ('car-'+brand+'-'+model)
    .toLowerCase().replace(/[^a-z0-9-]/g,'-');

    card.innerHTML = `
    <h3>${brand} ${model}</h3>
    <label>Owned variants</label>
    <input id="${id}" class="car-count"
    type="number" min="0" step="1" value="0">
    `;

    group.appendChild(card);
   });

   section.appendChild(group);
  });

 }catch(e){
  section.append('Unable to load vehicles. Please refresh.');
 }
}

loadCars();
