const weapons = [
 {name:"Glacier M416",image:"glacier.jpg",max:7},
 {name:"Sealed Nether M416",image:"sealednether.jpg",max:7},
 {name:"The Fool M416",image:"thefool.jpg",max:7},
 {name:"Lizard Roar M416",image:"lizardroar.jpg",max:7},
 {name:"Glacier AKM",image:"glacierakm.jpg",max:7}
];

const weaponSection = document.createElement('div');
weaponSection.innerHTML = '<h2>Upgradeable Weapons</h2>';
weaponSection.style.color = '#ffbf00';

weapons.forEach(w => {
 const card = document.createElement('div');
 card.style.cssText = 'background:#242832;padding:15px;margin:12px 0;border-radius:12px';

 let options = '<option value="0">Not owned</option>';

 for(let i=1;i<=w.max;i++){
  options += `<option value="${i}">Level ${i}</option>`;
 }

 card.innerHTML = `
 <img src="images/${w.image}"
 onerror="this.style.display='none'"
 style="width:100%;height:160px;object-fit:contain">
 <h3>${w.name}</h3>
 <select class="weapon-level"
 style="width:100%;padding:12px;border-radius:8px">
 ${options}
 </select>`;

 weaponSection.appendChild(card);
});

document.querySelector('button').before(weaponSection);

calculate = function(){
 const xp = [0,40,65,90,130,180,250,350];
 const wp = [0,15,25,40,60,85,120,180];

 let value = 0;

 document.querySelectorAll('.skin-level').forEach(s=>{
  value += xp[Number(s.value)] || 0;
 });

 document.querySelectorAll('.weapon-level').forEach(s=>{
  value += wp[Number(s.value)] || 0;
 });

 value += n('ultimate')*60 +
 n('mythic')*5 +
 n('car')*100;

 document.getElementById('result').textContent =
 '$'+Math.round(value*0.8)+
 ' - $'+Math.round(value*1.2);
};
