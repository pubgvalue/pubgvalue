(function(){
 const key = 'pubgvalue_custom_weapons';
 let items = [];

 try{
  items = JSON.parse(localStorage.getItem(key)||'[]');
 }catch(e){}

 const section = document.createElement('details');

 section.innerHTML = `
 <summary>Custom Weapon Skins</summary>

 <label>Weapon type</label>
 <input id="custom-type" placeholder="M416, AKM, etc.">

 <label>Skin name</label>
 <input id="custom-name" placeholder="Enter skin name">

 <label>Maximum level</label>
 <select id="custom-max">
 ${[4,5,7,8].map(n=>
 `<option value="${n}">${n}</option>`).join('')}
 </select>

 <label>Current level</label>
 <select id="custom-level"></select>

 <button type="button" id="custom-add">
 + ADD WEAPON
 </button>

 <div id="custom-list"></div>
 `;

 const calc = [...document.querySelectorAll('button')]
 .find(b=>b.textContent.trim().toUpperCase()==='CALCULATE VALUE');

 if(!calc)return;

 calc.before(section);

 const get = id=>document.getElementById(id);

 function updateLevels(){
  const max = Number(get('custom-max').value);

  get('custom-level').innerHTML =
  Array.from({length:max},(_,i)=>
  `<option value="${i+1}">Level ${i+1}</option>`
  ).join('');
 }

 function render(){
  const list = get('custom-list');
  list.replaceChildren();

  items.forEach((item,i)=>{
   const card = document.createElement('div');

   card.style.cssText =
   'background:#242832;padding:12px;margin:10px 0;border-radius:10px';

   const title = document.createElement('h3');
   title.textContent = item.name+' '+item.type;

   const level = document.createElement('select');
   level.className = 'weapon-level';
   level.id = 'custom-weapon-'+item.id;

   for(let n=0;n<=item.max;n++){
    level.add(new Option(
     n===0?'Not owned':
     'Level '+n+(n===item.max?' - MAX':''),
     n
    ));
   }

   level.value = item.level;

   level.onchange = ()=>{
    item.level = Number(level.value);
    save();
   };

   const remove = document.createElement('button');
   remove.type = 'button';
   remove.textContent = 'REMOVE';

   remove.onclick = ()=>{
    items.splice(i,1);
    save();
    render();
   };

   card.append(title,level,remove);
   list.appendChild(card);
  });
 }

 function save(){
  localStorage.setItem(key,JSON.stringify(items));
 }

 get('custom-max').onchange = updateLevels;

 get('custom-add').onclick = ()=>{
  const type = get('custom-type').value.trim();
  const name = get('custom-name').value.trim();

  if(!type || !name){
   alert('Enter weapon type and skin name.');
   return;
  }

  items.push({
   id:Date.now(),
   type,
   name,
   max:Number(get('custom-max').value),
   level:Number(get('custom-level').value)
  });

  save();
  render();

  get('custom-name').value='';
 };

 updateLevels();
 render();

 const reset = [...document.querySelectorAll('button')]
 .find(b=>b.textContent.trim()==='RESET COLLECTION');

 if(reset){
  reset.onclick = ()=>{
   if(confirm('Reset your entire collection?')){
    localStorage.removeItem(key);
    localStorage.removeItem('pubgvalue_collection');
    localStorage.removeItem('pubgvalue_collection_v2');
    location.reload();
   }
  };
 }
})();
