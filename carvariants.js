async function loadCarVariants(){

 const response = await fetch('carvariants.json?v=44');
 if(!response.ok)return;

 const data = await response.json();

 function enhance(){

  Object.entries(data).forEach(([brand,models])=>{

   Object.entries(models).forEach(([model,variants])=>{

    const id = ('car-'+brand+'-'+model)
    .toLowerCase().replace(/[^a-z0-9-]/g,'-');

    const input = document.getElementById(id);

    if(!input || input.dataset.variantsReady)return;

    input.dataset.variantsReady = '1';

    const box = document.createElement('div');
    box.style.cssText = 'padding:8px 0';

    const key = 'pubgvalue-variants-'+id;

    let saved = [];

    try{
     saved = JSON.parse(localStorage.getItem(key)||'[]');
    }catch(e){}

    const checks = [];

    const sync = ()=>{
     const selected = checks
     .filter(c=>c.checked)
     .map(c=>c.value);

     localStorage.setItem(key,JSON.stringify(selected));

     input.min = selected.length;
     input.value = Math.max(
      selected.length,
      Number(input.value)||0
     );

     input.dispatchEvent(
      new Event('change',{bubbles:true})
     );
    };

    variants.forEach((variant,i)=>{

     const label = document.createElement('label');
     label.style.cssText =
     'display:flex;align-items:center;gap:10px;padding:8px 0';

     const check = document.createElement('input');
     check.type = 'checkbox';
     check.id = id+'-variant-'+i;
     check.value = variant;
     check.checked = saved.includes(variant);
     check.style.cssText = 'width:20px;height:20px';

     checks.push(check);

     check.addEventListener('change',()=>{
      const previous = Number(input.min)||0;
      const extra = Math.max(
       0,(Number(input.value)||0)-previous
      );

      input.value = extra +
      checks.filter(c=>c.checked).length;

      sync();
     });

     label.append(
      check,
      document.createTextNode(variant)
     );

     box.appendChild(label);
    });

    input.addEventListener('change',()=>{
     input.value = Math.max(
      checks.filter(c=>c.checked).length,
      Number(input.value)||0
     );
    });

    input.before(box);

    input.min = checks.filter(c=>c.checked).length;
   });
  });
 }

 enhance();

 new MutationObserver(enhance).observe(
  document.body,
  {childList:true,subtree:true}
 );
}

loadCarVariants().catch(console.error);
