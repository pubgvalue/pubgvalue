const previousCalculate = calculate;

calculate = function(){
 previousCalculate();

 const report = document.getElementById('breakdown');

 const content =
 'PUBG MOBILE ACCOUNT VALUATION\n\n' +
 document.getElementById('result').innerText +
 '\n\n' + report.innerText +
 '\n\nhttps://pubgvalue.github.io/pubgvalue/';

 const actions = document.createElement('div');
 actions.style.cssText =
 'display:grid;gap:10px;margin-top:20px';

 function addButton(label,action){
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.textContent = label;
  btn.onclick = action;
  actions.appendChild(btn);
 }

 addButton('DOWNLOAD REPORT',()=>{
  const blob = new Blob([content],{
   type:'text/plain;charset=utf-8'
  });

  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');

  a.href = url;
  a.download = 'PUBG-Value-Report.txt';
  a.click();

  setTimeout(()=>URL.revokeObjectURL(url),1000);
 });

 addButton('SHARE REPORT',async()=>{
  try{
   if(navigator.share){
    await navigator.share({
     title:'PUBG Mobile Account Value',
     text:content
    });
   }else{
    await navigator.clipboard.writeText(content);
    alert('Report copied!');
   }
  }catch(e){
   if(e.name!=='AbortError'){
    alert('Sharing unavailable.');
   }
  }
 });

 addButton('COPY REPORT',async()=>{
  try{
   await navigator.clipboard.writeText(content);
   alert('Report copied!');
  }catch(e){
   alert('Copy unavailable.');
  }
 });

 report.appendChild(actions);
};
