async function loadSkins(){

 const button = [...document.querySelectorAll('button')]
 .find(b=>b.textContent.trim().toUpperCase()==='CALCULATE VALUE');

 if(!button)return;

 if(document.getElementById('xsuit-collection'))return;

 const section = document.createElement('details');
 section.id = 'xsuit-collection';
 section.innerHTML = '<summary>X-Suit Collection</summary>';

 const weapons = [...document.querySelectorAll('details')]
 .find(d=>d.querySelector('summary')?.textContent.trim()==='Upgradeable Weapons');

 if(weapons){
  weapons.before(section);
 }else{
  button.before(section);
 }

 try{
  const response = await fetch('skins.json?v=38');

  if(!response.ok)throw new Error('Database unavailable');

  const skins = await response.json();

  skins.forEach(skin=>{
   const card = document.createElement('div');

   card.style.cssText =
   'background:#242832;padding:15px;margin:12px 0;border-radius:12px';

   const title = document.createElement('h3');
   title.textContent = skin.name;

   const select = document.createElement('select');
   select.className = 'skin-level';

   select.id = 'xsuit-'+skin.name.toLowerCase()
   .replace(/[^a-z0-9]+/g,'-');

   select.add(new Option('Not owned',0));

   const max = Number(skin.max)||7;
   select.dataset.knownMax = skin.max || 0;

   for(let i=1;i<=max;i++){
    select.add(new Option('Level '+i+(skin.max && i===max?' - MAX':''),i));
   }

   card.append(title,select);
   section.appendChild(card);
  });

 }catch(e){
  section.append('Unable to load X-Suits. Please refresh.');
 }
}

document.addEventListener('DOMContentLoaded',loadSkins);
