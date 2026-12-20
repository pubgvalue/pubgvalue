(function(){

const translations = {
"Mythic Outfits":"Mythic ruhák",
"Account Value Calculator":"Fiókértékbecslő",
"Regular Weapon Skins":"Normál fegyverskinek",
"Custom Weapon Skins":"Egyedi fegyverskinek",
"Owned":"Megvan",
"Not owned":"Nincs meg",
"Owned vehicles":"Birtokolt járművek",
"Unique models":"Különböző modellek",
"Completed models":"Teljes modellek",
"Based on the current database":"A jelenlegi adatbázis alapján",
"Search outfits...":"Ruhák keresése...",
"Search skins...":"Skinek keresése...",
"Estimated Value":"Becsült érték",
"Collection Statistics":"Gyűjtemény statisztika",
"Market Region":"Piaci régió",
"Global":"Nemzetközi",
"Hungary":"Magyarország",
"Europe":"Európa",
"Download Report":"Jelentés letöltése",
"Copy Report":"Jelentés másolása",
"Share Report":"Jelentés megosztása",
"Add Weapon":"Fegyver hozzáadása",
"Remove":"Eltávolítás",
"Weapon Name":"Fegyver neve",
"Weapon Type":"Fegyver típusa",
"Max Level":"Maximális szint",
"Current Level":"Jelenlegi szint",

 "Player Information":"Játékos adatai",
 "Player Name":"Játékos neve",
 "Player ID":"Játékos azonosítója",
 "Collection Level":"Gyűjteményszint",
 "X-Suit Collection":"X-Suit gyűjtemény",
 "Upgradeable Weapons":"Fejleszthető fegyverek",
 "Ultimate Outfits":"Ultimate ruhák",
 "Luxury Vehicles":"Luxusjárművek",
 "Rare Collectibles":"Ritka gyűjtemények",
 "Regular Weapons":"Normál fegyverskinek",
 "Custom Weapons":"Egyedi fegyverek",
 "CALCULATE VALUE":"ÉRTÉK KISZÁMÍTÁSA",
 "RESET COLLECTION":"GYŰJTEMÉNY TÖRLÉSE",
 "Owned variants":"Birtokolt változatok",
 "Vehicle Collection Statistics":"Járműgyűjtemény statisztika",
 "Unverified model":"Nem ellenőrzött modell",
 "Currency":"Pénznem"
};

const style=document.createElement('style');

style.textContent=`
body[data-language="hu"] .translated-label {
 font-size:0!important;
}
body[data-language="hu"] .translated-label::after {
 content:attr(data-hu);
 font-size:var(--original-size,16px);
}
#language-picker {
 display:flex;
 justify-content:flex-end;
 gap:8px;
 margin:12px 0;
}
#language-picker button {
 width:auto;
 padding:8px 14px;
 font-size:14px;
}
#language-picker button.active-language {
 background:#ffbf00;
 color:#171b24;
}
`;

document.head.appendChild(style);

function translate(){

 document.querySelectorAll(
 'summary,button,h2,h3,label,p'
 ).forEach(el=>{

  if(el.closest('#language-picker'))return;
  if(el.children.length)return;

  const original=el.textContent.trim();
  const translated=translations[original];

  if(!translated)return;

  if(!el.style.getPropertyValue('--original-size')){
el.style.setProperty('--original-size',
getComputedStyle(el).fontSize);
}
el.classList.add('translated-label');
  el.dataset.hu=translated;
 });

}

const picker=document.createElement('div');
picker.id='language-picker';

function setLanguage(lang){

 document.body.dataset.language=lang;

 localStorage.setItem('pubgvalue_language',lang);

 picker.querySelectorAll('button').forEach(b=>{
  b.classList.toggle(
   'active-language',
   b.dataset.lang===lang
  );
 });

 translate();
}

[['en','🇬🇧 EN'],['hu','🇭🇺 HU']]
.forEach(([lang,name])=>{

 const b=document.createElement('button');
 b.type='button';
 b.dataset.lang=lang;
 b.textContent=name;
 b.onclick=()=>setLanguage(lang);

 picker.appendChild(b);
});

const heading=document.querySelector('h1');

if(heading){
 heading.before(picker);
}else{
 document.body.prepend(picker);
}

setLanguage(
 localStorage.getItem('pubgvalue_language')==='hu'
 ?'hu':'en'
);

new MutationObserver(translate).observe(
 document.body,
 {childList:true,subtree:true}
);

})();
