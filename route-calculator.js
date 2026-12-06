(function(){
"use strict";
const form=document.getElementById("route-form");
if(!form)return;
const el=id=>document.getElementById(id);
const money=new Intl.NumberFormat("en-US",{style:"currency",currency:"USD"});
function calculate(){
 if(!form.checkValidity()){el("form-error").textContent="Enter valid numbers within the indicated ranges.";return false;}
 const [boxes,pieces,price,cost,paid,expenses]=["boxes","pieces","price","cost","paid","expenses"].map(id=>el(id).valueAsNumber);
 if(![boxes,pieces,price,cost,paid,expenses].every(Number.isFinite))return false;
 const count=boxes*pieces,revenue=count*price*paid/100,candy=count*cost,net=revenue-candy-expenses;
 el("revenue").textContent=money.format(revenue);
 el("candy").textContent=money.format(candy);
 el("net").textContent=money.format(net);
 el("monthly").textContent=money.format(net*52/12);
 const max=count*price;
 const rate=max>0?(candy+expenses)/max*100:Infinity;
 el("breakeven").textContent=max===0?"No modeled collections at the entered volume or price.":rate>100?"Break-even is not possible with these assumptions, even if every piece is paid for.":"Break-even payment rate: "+rate.toFixed(1)+"% before equipment, taxes and labor.";
 el("form-error").textContent="";
 return true;
}
form.addEventListener("submit",function(e){e.preventDefault();if(calculate()&&typeof window.gtag==="function")window.gtag("event","route_calculator_used",{tool:"route_calculator"});});
form.addEventListener("input",calculate);
calculate();
})();