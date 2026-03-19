let user=JSON.parse(localStorage.getItem("user"));

document.getElementById("name").value=user?.name||"";
document.getElementById("email").value=user?.email||"";
document.getElementById("phone").value=user?.phone||"";
document.getElementById("address").value=user?.address||"";
document.getElementById("favorite").value=user?.favorite||"";

function saveProfile(){

user.name=document.getElementById("name").value;
user.email=document.getElementById("email").value;
user.phone=document.getElementById("phone").value;
user.address=document.getElementById("address").value;
user.favorite=document.getElementById("favorite").value;

localStorage.setItem("user",JSON.stringify(user));

alert("Profil sačuvan");

}
function logout(){

localStorage.removeItem("loggedIn");

alert("Uspešno ste se odjavili");

location.href="login.html";

}