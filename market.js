(function(){
 const currency = document.getElementById('currency');
 if(!currency)return;

 const section = document.createElement('div');
 section.id = 'market-section';
 section.style.cssText =
 'background:#151922;padding:15px;border-radius:12px;margin:12px 0';

 section.innerHTML = `
 <h2 style="color:#ffbf00">SELECT MARKET</h2>

 <select id="market-region" style="width:100%">
 <option value="global">🌍 Global Market</option>
 <option value="hu">🇭🇺 Hungarian Market</option>
 <option value="eu">🇪🇺 European Market</option>
 </select>

 <p id="market-status"></p>
 `;

 currency.before(section);

 const market = document.getElementById('market-region');
 const status = document.getElementById('market-status');

 const regions = {
  global:{currency:'USD',name:'Global Market'},
  hu:{currency:'HUF',name:'Hungarian Market'},
  eu:{currency:'EUR',name:'European Market'}
 };

 function updateMarket(){
  const region = regions[market.value];
  currency.value = region.currency;

  localStorage.setItem('pubgvalue_market',market.value);

  status.textContent = market.value==='global'
   ? 'Experimental global pricing'
   : 'Regional pricing under review. Global estimate only.';

  status.style.color='#ffbf00';
 }

 const previous = calculate;

 calculate = function(){
  previous();

  const report = document.getElementById('breakdown');
  if(!report)return;

  document.getElementById('market-report')?.remove();

  const info = document.createElement('p');
  info.id='market-report';
  info.style.color='#ffbf00';

  info.textContent = market.value==='global'
   ? 'Market: Global — experimental estimate'
   : 'Selected market: '+regions[market.value].name+
     ' — global estimate, regional data unavailable';

  report.prepend(info);
 };

 market.value =
 localStorage.getItem('pubgvalue_market') || 'global';

 if(!regions[market.value])market.value='global';

 market.addEventListener('change',()=>{
  updateMarket();
  if(document.getElementById('market-report')){
   calculate();
  }
 });

 window.addEventListener('load',()=>{
  const saved = localStorage.getItem('pubgvalue_market');
  market.value = regions[saved]?saved:'global';
  updateMarket();
 });

 updateMarket();
})();
