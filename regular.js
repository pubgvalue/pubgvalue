(function(){
 if(document.getElementById('regular-weapons'))return;

 const button = [...document.querySelectorAll('button')]
 .find(b=>b.textContent.trim().toUpperCase()==='CALCULATE VALUE');

 if(!button)return;

 const section = document.createElement('details');
 section.id = 'regular-weapons';

 section.innerHTML = '<summary>Regular Weapon Skins</summary>';

 const categories = [
  'Common',
  'Uncommon',
  'Rare',
  'Epic',
  'Legendary',
  'Mythic'
 ];

 categories.forEach(name=>{
  const card = document.createElement('div');
  card.style.cssText =
  'background:#242832;padding:12px;margin:10px 0;border-radius:10px';

  const label = document.createElement('h3');
  label.textContent = name;

  const input = document.createElement('input');
  input.type = 'number';
  input.min = '0';
  input.step = '1';
  input.value = '0';
  input.id = 'regular-'+name.toLowerCase();

  card.append(label,input);
  section.appendChild(card);
 });

 const custom = document.getElementById('custom-list')
 ?.closest('details');

 if(custom){
  custom.before(section);
 }else{
  button.before(section);
 }
})();
