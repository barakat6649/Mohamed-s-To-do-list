// form valedation

let form = document.getElementById("myForm");
let places = document.getElementsByClassName("place");
let myname = document.getElementById("name");
let nameError = document.getElementById("nameError");
let password = document.getElementById("password");
let passwordError = document.getElementById("passwordError");
let but = document.getElementById("but");
let result = document.getElementById("result");
nameError.style.color = "red";
passwordError.style.color = "red";
function namestuf() {
  if ( myname.value !== "mohamed") {
    nameError.innerHTML = "your are not the guy!";
    return false;

  } else {
    nameError.innerHTML = "";
    return true;
  }
}

function passwordstuf(){

  if (password.value !== "12345678") {
    passwordError.innerHTML = "you are not mohamed!";
    return false

  }
  else{
    passwordError.innerHTML = "";
    return true;
  }
}
function valid(){
  let one =    namestuf();
let two = passwordstuf();
 return one  && two;
}
form.addEventListener("submit", function (e) {
        e.preventDefault();
  namestuf();
passwordstuf();
if(valid()) {
    result.innerHTML = "go to your future";
    result.className = "ok";
    window.location.href = "my.html";
  } 
  else {
    result.innerHTML = "who are you!";
    result.className = "error";
  }
});



