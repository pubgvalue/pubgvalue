(function(){
 const previous = calculate;

 calculate = function(){
  previous();

  const report = document.getElementById('breakdown');
  if(!report)return;

  const suits = [...document.querySelectorAll('.skin-level')]
   .filter(el=>Number(el.value)>0);

  const maxed = suits.filter(el=>
   Number(el.dataset.knownMax)>0 &&
   Number(el.value)===Number(el.dataset.knownMax)
  );

  const unknown = suits.filter(el=>
   !Number(el.dataset.knownMax)
  );

  document.getElementById('xsuit-stats')?.remove();

  const section = document.createElement('div');
  section.id='xsuit-stats';

  section.innerHTML=`
  <h2 style="color:#ffbf00">X-SUIT STATISTICS</h2>

  <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">
  ${[
   ['Owned X-Suits',suits.length],
   ['MAX X-Suits',maxed.length],
   ['Unverified Levels',unknown.length],
   ['Total Upgrade Levels',suits.reduce((a,e)=>a+Number(e.value),0)]
  ].map(([name,count])=>`
   <div style="background:#242832;padding:12px;border-radius:10px">
    <strong style="font-size:26px;color:#ffbf00">${count}</strong>
    <p>${name}</p>
   </div>
  `).join('')}
  </div>`;

  report.prepend(section);
 };
})();
