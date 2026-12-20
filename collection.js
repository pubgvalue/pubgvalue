const cars = [
 "Honor Moonflutter Surge",
 "Bugatti",
 "Lamborghini",
 "McLaren",
 "Aston Martin",
 "Koenigsegg",
 "Bentley",
 "Pagani",
 "Ferrari",
 "Lotus",
 "Maserati",
 "Tesla"
];

const section = document.createElement('div');

section.innerHTML = `
<h2>Player Information</h2>
<label>Player Name</label>
<input id="playername" type="text">
<label>PUBG Player ID</label>
<input id="playerid" type="text" inputmode="numeric">
<label>Collection Level</label>
<input id="collectionlevel" type="number" min="0" value="0">
<h2>Luxury Vehicles</h2>
`;

cars.forEach((car,i)=>{
 const card = document.createElement('div');
 card.style.cssText = 'background:#242832;padding:15px;margin:12px 0;border-radius:12px';
 card.innerHTML = `
 <img src="images/car${i}.jpg"
 onerror="this.style.display='none'"
 style="width:100%;height:160px;object-fit:contain">
 <h3>${car}</h3>
 <input class="car-count" type="number" min="0" value="0">
 `;
 section.appendChild(card);
});

document.querySelector('button').before(section);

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

 document.querySelectorAll('.car-count').forEach(s=>{
  value += Math.max(0,Number(s.value)||0)*100;
 });

 value += n('ultimate')*60 + n('mythic')*5;

 document.getElementById('result').textContent =
 '$'+Math.round(value*0.8)+
 ' - $'+Math.round(value*1.2);
};
