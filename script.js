const ADMIN_EMAIL="ishu23854@gmail.com";
const ADMIN_PASS="Ishu#2212";

function showLoader(){
loader.style.display="flex";
setTimeout(()=>loader.style.display="none",3000);
}

window.onload=showLoader;

function showRegister(){
showLoader();
loginPage.classList.add("hide");
registerPage.classList.remove("hide");
}

function register(){
localStorage.setItem(regEmail.value,regPass.value);
alert("Registered Successfully");
location.reload();
}

function login(){

showLoader();

let saved=localStorage.getItem(email.value);

if(saved===password.value){
loginSuccess();
}else{
alert("Wrong Login");
}
}

function adminLogin(){

let e=prompt("Admin Email");
let p=prompt("Password");

if(e===ADMIN_EMAIL && p===ADMIN_PASS){
loginSuccess();
adminPanel.classList.remove("hide");
}
}

function loginSuccess(){
loginPage.classList.add("hide");
registerPage.classList.add("hide");
homePage.classList.remove("hide");
loadContent();
}

function openTab(tab){

showLoader();

document.querySelectorAll(".tab").forEach(t=>t.classList.add("hide"));

setTimeout(()=>{
document.getElementById(tab).classList.remove("hide");
},3000);
}

function logout(){
location.reload();
}

function addVideo(){

let v=JSON.parse(localStorage.getItem("videos"))||[];
v.push(videoURL.value);
localStorage.setItem("videos",JSON.stringify(v));
loadContent();
}

function addImage(){

let i=JSON.parse(localStorage.getItem("images"))||[];
i.push(imageURL.value);
localStorage.setItem("images",JSON.stringify(i));
loadContent();
}

function loadContent(){

let videos=JSON.parse(localStorage.getItem("videos"))||[];
let images=JSON.parse(localStorage.getItem("images"))||[];

videoList.innerHTML="";
videos.forEach(v=>{
videoList.innerHTML+=`<iframe width="300" height="200" src="${v}"></iframe>`;
});

imageList.innerHTML="";
images.forEach(i=>{
imageList.innerHTML+=`<img src="${i}" width="200">`;
});
}