import { toys } from "./toys.js";

const list = document.getElementById("toyList");

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function draw(data){

list.innerHTML="";

data.forEach(t=>{

const div=document.createElement("div");
div.className="toy";

div.innerHTML=`
<h3>${t.naziv}</h3>
<p>${t.opis}</p>
<p>Tip: ${t.tip}</p>
<p>Uzrast: ${t.uzrast}</p>
<p>Grupa: ${t.grupa}</p>
<p>Cena: ${t.cena}</p>
<p>Ocena: ${"⭐".repeat(t.ocena)}</p>
<p>${t.recenzije.join("<br>")}</p>

<button onclick="reserve(${t.id})">Rezerviši</button>
`;

list.appendChild(div);

});

}

window.reserve=function(id){

const toy=toys.find(t=>t.id===id);

toy.status="rezervisano";

cart.push(toy);

localStorage.setItem("cart",JSON.stringify(cart));

alert("Igračka rezervisana");

}

window.filter=function(){

const text=document.getElementById("search").value.toLowerCase();
const tip=document.getElementById("tip").value;
const grupa=document.getElementById("grupa").value;
const maxCena=document.getElementById("maxCena").value;

let filtered=toys.filter(t=>
(t.naziv.toLowerCase().includes(text) || t.opis.toLowerCase().includes(text)) &&
(!tip || t.tip===tip) &&
(!grupa || t.grupa===grupa) &&
(!maxCena || t.cena<=maxCena)
);

draw(filtered);

}

draw(toys);