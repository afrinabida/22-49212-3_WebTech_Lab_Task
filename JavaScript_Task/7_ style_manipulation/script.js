
let defaultFontSize = 12;
let currentFontSize = defaultFontSize;

function myFunction() {
   var element = document.body;
   element.classList.toggle("color");
}

function alignFunction() {
  document.getElementById("body").style.MozTextAlignLast = "center"; 
  document.getElementById("body").style.textAlignLast = "center";
}

function fontFunction() {
    currentFontSize += 2;
    document.getElementById("body").style.fontSize = currentFontSize + "px";
}

function styleFunction(){
    document.getElementById("body").style.background = "white";
    document.getElementById("body").style.textAlignLast = "left";
    currentFontSize = defaultFontSize;
    document.getElementById("body").style.fontSize = currentFontSize + "px";



}


