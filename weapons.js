async function loadWeapons(){
 const section = document.createElement('details');
 section.innerHTML = '<summary>Upgradeable Weapons</summary>';

 const button = [...document.querySelectorAll('button')]
 .find(b=>b.textContent.trim().toUpperCase()==='CALCULATE VALUE');

 if(!button) return;
 button.before(section);

 try{
  const response = await fetch('weapons.json?v=33');
  if(!response.ok) throw new Error('Database unavailable');

  const weapons = await response.json();

 const levels = await fetch('weaponlevels.json?v=34')
 .then(r => r.ok ? r.json() : {})
 .catch(() => ({}));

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

    const verifiedMax = levels[type]?.[name]; const max = verifiedMax ?? ([
     'Sealed Nether',
     'Tidal Embrace',
     'Roaring Immolation'
    ].includes(name) ? 8 : 7);

    card.innerHTML = `
    <h3>${name} ${type}</h3>${verifiedMax?"":"<small>Maximum level unverified</small>"}
    <select id="${id}" class="weapon-level" data-verified-max="${verifiedMax || 0}" style="width:100%">
    <option value="0">Not owned</option>
    ${Array.from({length:max},(_,i)=>
     `<option value="${i+1}">Level ${i+1}${verifiedMax && i+1===max?" - MAX":""}</option>`
    ).join('')}
    </select>`;

    group.appendChild(card);
   });

   section.appendChild(group);
  });

 }catch(error){
  const message = document.createElement('p');
  message.textContent = 'Unable to load weapons. Please refresh.';
  section.appendChild(message);
 }
}

loadWeapons();
