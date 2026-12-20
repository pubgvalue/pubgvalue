calculate = function() {
 const prices = [0, 40, 65, 90, 130, 180, 250, 350];

 let value = 0;

 document.querySelectorAll('.skin-level').forEach(s => {
  value += prices[Number(s.value)] || 0;
 });

 value +=
 n('ultimate') * 60 +
 n('mythic') * 5 +
 n('weapon') * 20 +
 n('maxweapon') * 80 +
 n('car') * 100;

 document.getElementById('result').textContent =
 '$' + Math.round(value * 0.8) +
 ' - $' + Math.round(value * 1.2);
};
