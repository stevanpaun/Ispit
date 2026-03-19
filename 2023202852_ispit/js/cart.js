if(localStorage.getItem("loggedIn") !== "true"){

alert("Morate biti ulogovani!");

location.href = "login.html";

}
let cart = JSON.parse(localStorage.getItem("cart")) || [];

const list = document.getElementById("cartList");
const total = document.getElementById("total");

function draw(){

list.innerHTML="";

let sum = 0;

cart.forEach((t,i)=>{

sum += t.cena;

const div = document.createElement("div");

div.className = "toy";

div.innerHTML = `
<h3>${t.naziv}</h3>

<p><b>Opis:</b> ${t.opis}</p>
<p><b>Tip:</b> ${t.tip}</p>
<p><b>Uzrast:</b> ${t.uzrast}</p>
<p><b>Ciljna grupa:</b> ${t.grupa}</p>
<p><b>Cena:</b> ${t.cena}</p>

<p><b>Ocena:</b> ${"⭐".repeat(t.ocena)}</p>

<select onchange="rateToy(${i}, this.value)">
<option value="">Oceni</option>
<option value="1">⭐</option>
<option value="2">⭐⭐</option>
<option value="3">⭐⭐⭐</option>
<option value="4">⭐⭐⭐⭐</option>
<option value="5">⭐⭐⭐⭐⭐</option>
</select>

<button onclick="removeToy(${i})">Obriši</button>
`;

list.appendChild(div);

});

if(cart.length === 0){

total.innerHTML = "Korpa je prazna";

}else{

total.innerHTML = `
<h3>Ukupna cena: ${sum} RSD</h3>

<button onclick="pay()">Plati</button>
`;

}

}

window.removeToy = function(i){

cart.splice(i,1);

localStorage.setItem("cart",JSON.stringify(cart));

draw();

}

window.pay = function(){

if(cart.length === 0){

alert("Korpa je prazna");

return;

}

alert("Uspešno plaćeno!");

cart = [];

localStorage.setItem("cart",JSON.stringify(cart));

draw();

}

draw();
window.rateToy = function(i,stars){

let cart = JSON.parse(localStorage.getItem("cart"));

cart[i].ocena = parseInt(stars);

localStorage.setItem("cart",JSON.stringify(cart));

alert("Hvala na oceni!");

draw();

}