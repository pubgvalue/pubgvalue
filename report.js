calculate = function(){

 const xp = [0,40,65,90,130,180,250,350];
 const wp = [0,15,25,40,60,85,120,180,250];

 const read = id => Math.max(0,
 Math.floor(Number(document.getElementById(id)?.value)||0));

 const selected = selector =>
 [...document.querySelectorAll(selector)]
 .filter(el=>Number(el.value)>0);

 const xsuits = selected('.skin-level');
 const weapons = selected('.weapon-level');
 const ultimate = selected('.ultimate-owned');

 const cars = [...document.querySelectorAll('.car-count')]
 .filter(el=>el.id.startsWith('car-'));

 const carCount = cars.reduce(
 (sum,el)=>sum+read(el.id),0);

 const rareCount = read('rare-rp')+
 read('rare-outfits')+
 read('rare-weapons')+
 read('rare-titles');

 const rows = [
 ['X-Suits',xsuits.length,
 xsuits.reduce((sum,el)=>
 sum+(xp[Number(el.value)]||0),0)],

 ['Upgradeable Weapons',weapons.length,
 weapons.reduce((sum,el)=>
 sum+(wp[Number(el.value)]||0),0)],

 ['Luxury Vehicles',carCount,carCount*100],

 ['Ultimate Outfits',ultimate.length,
 ultimate.length*60],

 ['Mythic Outfits',read('mythic'),
 read('mythic')*5],

 ['Rare Collectibles',rareCount,
 read('rare-rp')*20+
 read('rare-outfits')*30+
 read('rare-weapons')*15+
 read('rare-titles')*10]
 ];

 const total = rows.reduce((sum,r)=>sum+r[2],0);

 const result = document.getElementById('result');

 result.textContent =
 '$'+Math.round(total*0.8)+
 ' - $'+Math.round(total*1.2);

 let report = document.getElementById('breakdown');

 if(!report){
  report = document.createElement('div');
  report.id = 'breakdown';
  result.after(report);
 }

 report.style.cssText =
 'background:#151922;padding:16px;border-radius:14px;margin-top:15px';

 report.innerHTML = `
 <h2 style="color:#ffbf00">ACCOUNT VALUE REPORT</h2>

 <p id="report-player"></p>
 <p id="report-id"></p>

 <p>Collection Level: ${read('collectionlevel')}</p>

 <table style="width:100%;font-size:13px;border-collapse:collapse">
 <tr>
 <th align="left">Category</th>
 <th>Owned</th>
 <th align="right">Value</th>
 </tr>

 ${rows.map(r=>`
 <tr style="border-bottom:1px solid #343842">
 <td style="padding:12px 0">${r[0]}</td>
 <td align="center">${r[1]}</td>
 <td align="right">$${r[2]}</td>
 </tr>`).join('')}

 </table>

 <h3>Selected weapons</h3>

 ${weapons.map(el=>`
 <p>${el.parentElement.querySelector('h3')?.textContent||'Weapon'}
 - Level ${Number(el.value)}
 - $${wp[Number(el.value)]||0}</p>
 `).join('')}

 <h2 style="color:#ffbf00">Total: $${total}</h2>

 <p>Demo estimate - not verified market value.</p>
 `;

 document.getElementById('report-player').textContent =
 'Player: '+(document.getElementById('playername')?.value||'-');

 document.getElementById('report-id').textContent =
 'Player ID: '+(document.getElementById('playerid')?.value||'-');

 report.scrollIntoView({
 behavior:'smooth',block:'start'
 });
};
