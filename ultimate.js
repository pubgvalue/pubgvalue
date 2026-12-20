async function loadUltimate(){

 const button = [...document.querySelectorAll('button')]
 .find(b=>b.textContent.trim().toUpperCase()==='CALCULATE VALUE');

 if(!button)return;
 if(document.getElementById('ultimate-collection'))return;

 const section = document.createElement('details');
 section.id = 'ultimate-collection';
 section.innerHTML = '<summary>Ultimate Outfits</summary>';

 button.before(section);

 const old = document.getElementById('ultimate');

 if(old){
  if(old.previousElementSibling){
   old.previousElementSibling.style.display='none';
  }
  old.style.display='none';
 }

 try{
  const response = await fetch('ultimate.json?v=40');
  if(!response.ok)throw new Error('Database error');

  const skins = await response.json();

  skins.forEach((name,i)=>{
   const card = document.createElement('div');

   card.style.cssText =
   'background:#242832;padding:12px;margin:10px 0;border-radius:10px';

   const title = document.createElement('h3');
   title.textContent = name;

   const select = document.createElement('select');
   select.id = 'ultimate-'+i;
   select.className = 'ultimate-owned';

   select.add(new Option('Not owned',0));
   select.add(new Option('Owned',1));

   card.append(title,select);
   section.appendChild(card);
  });

 }catch(e){
  section.append('Unable to load Ultimate Outfits.');
 }
}

loadUltimate();
