const currencySelect = document.createElement('select');

currencySelect.id = 'currency';
currencySelect.style.cssText =
'width:100%;margin:12px 0;padding:12px';

currencySelect.innerHTML = `
<option value="USD">USD - US Dollar</option>
<option value="EUR">EUR - Euro</option>
<option value="HUF">HUF - Hungarian Forint</option>
`;

document.querySelector('button').before(currencySelect);

const rates = {
 USD:1,
 EUR:0.90,
 HUF:350
};

function formatMoney(value){
 const cur = currencySelect.value;

 return new Intl.NumberFormat('en-US',{
  style:'currency',
  currency:cur,
  maximumFractionDigits:0
 }).format(value*rates[cur]);
}

const baseReport = calculate;

calculate = function(){
 baseReport();

 ['result','breakdown'].forEach(id=>{
  const el=document.getElementById(id);
  if(!el)return;

  const walker=document.createTreeWalker(
   el,NodeFilter.SHOW_TEXT
  );

  while(walker.nextNode()){
   const node=walker.currentNode;

   node.nodeValue=node.nodeValue.replace(
    /\$(\d+)/g,
    (_,value)=>formatMoney(Number(value))
   );
  }
 });
};

currencySelect.addEventListener('change',()=>{
 calculate();
});
