(function(){

function fixMenu(){

const input=document.getElementById('mythic');

if(input && !document.getElementById('mythic-menu')){
const label=input.previousElementSibling;
const menu=document.createElement('details');
menu.id='mythic-menu';

const title=document.createElement('summary');
title.textContent='Mythic Outfits';
menu.appendChild(title);

input.before(menu);

if(label && label.tagName==='LABEL'){
menu.appendChild(label);
}

menu.appendChild(input);
}

const search=[...document.querySelectorAll('input')]
.find(e=>/search|keres/i.test(e.placeholder));

const player=[...document.querySelectorAll('summary')]
.find(e=>e.textContent.trim()==='Player Information')
?.closest('details');

if(search && player){
player.before(search);
}

}

window.addEventListener('load',fixMenu);

})();
