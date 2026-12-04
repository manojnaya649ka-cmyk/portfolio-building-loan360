const amount=document.getElementById('amount'),rate=document.getElementById('rate'),months=document.getElementById('months');
function calculate(){const p=Number(amount.value),annual=Number(rate.value),n=Number(months.value);if(!p||!n||p<0||n<1){document.getElementById('emi').textContent='Check inputs';return;}
const r=annual/1200;const emi=r===0?p/n:(p*r*Math.pow(1+r,n))/(Math.pow(1+r,n)-1);
document.getElementById('emi').textContent=emi.toLocaleString('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:0});
document.getElementById('summary').textContent=`${n} monthly payments at ${annual}% annual interest.`;}
document.getElementById('calculate').addEventListener('click',calculate);
document.getElementById('loanForm').addEventListener('submit',e=>{e.preventDefault();calculate();document.getElementById('status').innerHTML=`<strong>${document.getElementById('customer').value}</strong>: Demo application submitted. Status: <span class="badge text-bg-warning">Pending review</span>`;});
calculate();