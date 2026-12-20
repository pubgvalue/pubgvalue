const rareSection = document.createElement('details');

rareSection.innerHTML = `
<summary>Rare Collectibles</summary>

<label>Rare old Royale Pass outfits</label>
<input id="rare-rp" type="number" min="0" value="0">

<label>Rare limited outfits</label>
<input id="rare-outfits" type="number" min="0" value="0">

<label>Rare weapon skins</label>
<input id="rare-weapons" type="number" min="0" value="0">

<label>Rare titles</label>
<input id="rare-titles" type="number" min="0" value="0">
`;

document.querySelector('button').before(rareSection);

const breakdown = document.createElement('div');
breakdown.id = 'breakdown';
breakdown.style.cssText =
'background:#151922;padding:18px;border-radius:14px;margin-top:15px';

document.getElementById('result').after(breakdown);

calculate = function(){
 const xp = [0,40,65,90,130,180,250,350];
 const wp = [0,15,25,40,60,85,120,180];

 let x = 0;
 let w = 0;
 let c = 0;
 let u = 0;

 document.querySelectorAll('.skin-level').forEach(s=>{
  x += xp[Number(s.value)] || 0;
 });

 document.querySelectorAll('.weapon-level').forEach(s=>{
  w += wp[Number(s.value)] || 0;
 });

 document.querySelectorAll('.car-count').forEach(s=>{
  if(s.id.startsWith('car-')){
   c += n(s.id)*100;
  }
 });

 document.querySelectorAll('.ultimate-owned').forEach(s=>{
  if(s.value==='1') u += 60;
 });

 const mythic = n('mythic')*5;

 const rare =
 n('rare-rp')*20 +
 n('rare-outfits')*30 +
 n('rare-weapons')*15 +
 n('rare-titles')*10;

 const level = n('collectionlevel');

 const total = x+w+c+u+mythic+rare;

 document.getElementById('result').textContent =
 '$'+Math.round(total*0.8)+
 ' - $'+Math.round(total*1.2);

 breakdown.innerHTML = `
 <h2>Value Breakdown</h2>
 <p>X-Suits: $${x}</p>
 <p>Weapons: $${w}</p>
 <p>Vehicles: $${c}</p>
 <p>Ultimate Outfits: $${u}</p>
 <p>Mythic Outfits: $${mythic}</p>
 <p>Rare Collectibles: $${rare}</p>
 <p>Collection Level: ${level}</p>
 <hr>
 <h2>Total: $${total}</h2>
 <p>Demo estimate - not verified market value.</p>
 `;
};
