function register(){

const user={
name:document.getElementById("name").value,
email:document.getElementById("email").value,
phone:document.getElementById("phone").value,
address:document.getElementById("address").value,
favorite:document.getElementById("favorite").value,
username:document.getElementById("username").value,
password:document.getElementById("password").value
};

localStorage.setItem("user",JSON.stringify(user));

alert("Registracija uspešna");

location.href="login.html";

}

function login(){

const user = JSON.parse(localStorage.getItem("user"));

const u = document.getElementById("user").value;
const p = document.getElementById("pass").value;

if(user && user.username === u && user.password === p){

localStorage.setItem("loggedIn","true");

alert("Login uspešan");

location.href="index.html";

}else{

alert("Pogrešni podaci");

}

}