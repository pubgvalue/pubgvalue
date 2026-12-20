async function loadSkins() {
 const response = await fetch('skins.json');
 const skins = await response.json();

 const section = document.createElement('div');
 section.innerHTML = '<h2>X-Suit Collection</h2>';
 section.style.color = '#ffbf00';

 skins.forEach(skin => {
  const card = document.createElement('div');
  card.style.cssText = 'background:#242832;padding:15px;margin:12px 0;border-radius:12px';

  card.innerHTML = `
   <img src="${skin.image}"
   onerror="this.style.display='none'"
   style="width:100%;height:220px;object-fit:contain">
   <h3>${skin.name}</h3>
   <select class="skin-level"
   style="width:100%;padding:12px;border-radius:8px">
   <option value="0">Not owned</option>
   ${Array.from({length:skin.max || 7},(_,i)=>`<option value="${i+1}">Level ${i+1}</option>`).join("")}</select>`;

  section.appendChild(card);
 });

 document.querySelector('button').before(section);

 document.querySelector('button').addEventListener('click', () => {
  let total = 0;
  document.querySelectorAll('.skin-level').forEach(s => {
   if(Number(s.value)>0) total++;
  });
  document.getElementById('xsuit').value = total;
  document.getElementById('maxxsuit').value = 0;
  calculate();
 });
}
loadSkins();
