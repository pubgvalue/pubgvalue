(function(){
 const previous = calculate;

 calculate = function(){
  previous();

  const report = document.getElementById('breakdown');
  if(!report)return;

  const weapons = [...document.querySelectorAll('.weapon-level')]
   .filter(el=>Number(el.value)>0);

  const custom = weapons.filter(el=>
   el.id.startsWith('custom-weapon-')
  );

  const maxed = weapons.filter(el=>
   Number(el.dataset.verifiedMax)>0 &&
   Number(el.value)===Number(el.dataset.verifiedMax)
  );

  const unknown = weapons.filter(el=>
   !Number(el.dataset.verifiedMax)
  );

  const regular = [...document.querySelectorAll('input[id^="regular-"]')]
   .reduce((a,el)=>a+Math.max(0,Math.floor(Number(el.value)||0)),0);

  document.getElementById('weapon-stats')?.remove();

  const stats = document.createElement('div');
  stats.id = 'weapon-stats';

  stats.innerHTML = `
  <h2 style="color:#ffbf00">WEAPON STATISTICS</h2>

  <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">
  ${[
   ['Upgradeable Weapons',weapons.length],
   ['Confirmed MAX Weapons',maxed.length],
   ['Unverified Max Levels',unknown.length],
   ['Regular Skins',regular],
   ['Custom Weapons',custom.length],
   ['Total Weapon Skins',weapons.length+regular]
  ].map(([name,count])=>`
   <div style="background:#242832;padding:12px;border-radius:10px">
    <strong style="font-size:26px;color:#ffbf00">${count}</strong>
    <p>${name}</p>
   </div>
  `).join('')}
  </div>
  `;

  report.prepend(stats);
 };
})();
