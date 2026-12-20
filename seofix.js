(function(){
function updateSEO(){
const hu=document.body.dataset.language==='hu';
const en=document.getElementById('seo-en');
const magyar=document.getElementById('seo-hu');

if(en)en.style.setProperty(
'display',hu?'none':'block','important');

if(magyar)magyar.style.setProperty(
'display',hu?'block':'none','important');
}

new MutationObserver(updateSEO).observe(
document.body,{
attributes:true,
attributeFilter:['data-language']
});

window.addEventListener('load',updateSEO);
updateSEO();
})();
