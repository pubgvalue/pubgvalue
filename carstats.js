function updateCarStats(){

 const section =
 document.getElementById('luxury-vehicles');

 if(!section)return;

 let panel =
 document.getElementById('vehicle-stats');

 if(!panel){

  panel=document.createElement('div');
  panel.id='vehicle-stats';

  panel.style.cssText=
  'background:#242832;padding:15px;margin:12px 0;border-radius:12px';

  section.querySelector('summary').after(panel);
 }

 const inputs=[...section.querySelectorAll(
  'input.car-count'
 )];

 let owned=0;
 let unique=0;
 let selected=0;
 let available=0;
 let completed=0;

 inputs.forEach(input=>{

  const count=Math.max(
   0,Math.floor(Number(input.value)||0)
  );

  owned+=count;

  if(count>0)unique++;

  const card=input.parentElement;

  const checks=[...card.querySelectorAll(
   'input[type="checkbox"]'
  )];

  const checked=checks.filter(c=>c.checked).length;

  selected+=checked;
  available+=checks.length;

  if(checks.length>0 &&
     checked===checks.length){
   completed++;
  }
 });

 const percent=available
 ? (selected/available*100).toFixed(1)
 : '0.0';

 const html=`
 <h3 style="color:#ffbf00">
 Vehicle Collection Statistics
 </h3>

 <div style="display:grid;
 grid-template-columns:1fr 1fr;gap:12px">

 <div>Owned vehicles<br><strong>${owned}</strong></div>

 <div>Unique models<br><strong>${unique}</strong></div>

 <div>Owned variants<br><strong>${selected}</strong></div>

 <div>Completed models<br><strong>${completed}</strong></div>

 </div>

 <p>Variant collection progress: ${percent}%</p>

 <div style="background:#414550;
 height:8px;border-radius:10px">

 <div style="background:#ffbf00;
 width:${percent}%;height:8px;
 border-radius:10px"></div>

 </div>

 <p>${selected} / ${available} listed variants</p>

 <small>Based on the current database</small>
 `;

 if(panel.innerHTML!==html){
  panel.innerHTML=html;
 }
}

document.addEventListener('input',updateCarStats);
document.addEventListener('change',updateCarStats);

window.addEventListener('load',updateCarStats);

setInterval(updateCarStats,1000);

updateCarStats();
