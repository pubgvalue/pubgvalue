(function(){

const footer=document.createElement('footer');

footer.style.cssText=
'background:#171b24;border-top:1px solid #444;margin-top:35px;padding:25px 15px;text-align:center;border-radius:12px;color:#aaa;font-size:13px';

function render(){

const hu=document.body.dataset.language==='hu';

footer.innerHTML=`
<h2 style="color:#ffbf00">PUBG VALUE</h2>

<p>${hu
?'Független PUBG Mobile értékbecslő'
:'Independent PUBG Mobile Account Valuation Tool'}</p>

<hr style="border:0;border-top:1px solid #444">

<p>
<a style="color:#ffbf00"
href="mailto:pubgvalue.contact@gmail.com">
${hu?'Kapcsolat':'Contact'}
</a>
&nbsp; | &nbsp;
<a style="color:#ffbf00"
target="_blank" rel="noopener noreferrer"
href="https://docs.google.com/forms/d/e/1FAIpQLSfVigODCitmH6gUTCRkhcfRq0hBjZBE_MIpBzdYVGc8qz6aNg/viewform">
${hu?'Visszajelzés':'Feedback'}
</a>
</p>

<p><a style="color:#ffbf00"
href="privacy.html#${hu?'hu':'en'}">
${hu?'Adatvédelmi tájékoztató':'Privacy Policy'}
</a></p>
<p>pubgvalue.contact@gmail.com</p>

<p>${hu
?'A PUBG Value nem áll kapcsolatban a PUBG MOBILE, Tencent vagy KRAFTON vállalatokkal. Az értékbecslések tájékoztató jellegűek.'
:'PUBG Value is not affiliated with PUBG MOBILE, Tencent or KRAFTON. All valuations are estimates.'}</p>

<hr style="border:0;border-top:1px solid #444">

<p>© ${new Date().getFullYear()} PUBG Value</p>
<p>Beta Version</p>
`;

}

document.body.appendChild(footer);

render();

new MutationObserver(render).observe(
document.body,{
attributes:true,
attributeFilter:['data-language']
});

})();
