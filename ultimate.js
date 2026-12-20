const ultimateSkins = [
 "Psychophage",
 "Luminous Muse",
 "Inferno Fiend",
 "Glacial Bride",
 "Spectral Swan",
 "Other Ultimate Outfit"
];

const ultimateSection = document.createElement('details');
ultimateSection.innerHTML = '<summary>Ultimate Outfits</summary>';

ultimateSkins.forEach((name,i)=>{
 const card = document.createElement('div');
 card.style.cssText = 'background:#242832;padding:12px;margin:10px 0;border-radius:10px';

 card.innerHTML = `
 <h3>${name}</h3>
 <select id="ultimate-${i}" class="ultimate-owned" style="width:100%">
 <option value="0">Not owned</option>
 <option value="1">Owned</option>
 </select>`;

 ultimateSection.appendChild(card);
});

document.querySelector('button').before(ultimateSection);

const ultimateInput = document.getElementById('ultimate');

if(ultimateInput){
 ultimateInput.previousElementSibling.style.display='none';
 ultimateInput.style.display='none';
}

const oldCalculate = calculate;

calculate = function(){
 ultimateInput.value = [...document.querySelectorAll('.ultimate-owned')]
 .filter(s=>s.value==='1').length;
 oldCalculate();
};
