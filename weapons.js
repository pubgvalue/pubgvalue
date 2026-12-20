async function loadWeapons(){
 const response = await fetch("weapons.json?v=17");
 const weapons = await response.json();

 const section = document.createElement('div');
 section.innerHTML = '<h2>Upgradeable Weapons</h2>';

 Object.entries(weapons).forEach(([type,skins])=>{
  const group = document.createElement('details');
  const summary = document.createElement('summary');

  summary.textContent = type;
  group.appendChild(summary);

  skins.forEach(name=>{
   const card = document.createElement('div');
   card.style.cssText =
   'background:#242832;padding:12px;margin:10px 0;border-radius:10px';

   const id = ('weapon-'+type+'-'+name)
   .toLowerCase().replace(/[^a-z0-9-]/g,'-');

   card.innerHTML = `
   <h3>${name} ${type}</h3>
   <select id="${id}" class="weapon-level"
   style="width:100%">
   <option value="0">Not owned</option>
   ${Array.from({length:["Sealed Nether","Tidal Embrace","Roaring Immolation"].includes(name) ? 8 : 7},(_,i)=>
   `<option value="${i+1}">Level ${i+1}</option>`
   ).join('')}
   </select>`;

   group.appendChild(card);
  });

  section.appendChild(group);
 });

 document.querySelector('button').before(section);
}

loadWeapons();
