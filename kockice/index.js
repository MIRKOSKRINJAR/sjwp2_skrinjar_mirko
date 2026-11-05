let randomNumber1 = Math.floor(Math.random() * 6) + 1; // od 1 do 6 random brojeve
let randomNumber2 = Math.floor(Math.random() * 6) + 1; // od 1 do 6 random brojeve

let randomImageSource1 = "images/dice" + randomNumber1 + ".png";
let randomImageSource2 = "images/dice" + randomNumber2 + ".png";

let image1 = document.querySelectorAll("img")[0];
image1.setAttribute("src", randomImageSource1);

let image2 = document.querySelectorAll("img")[1];
image2.setAttribute("src", randomImageSource2);

if (randomNumber1 > randomNumber2) {
  document.querySelector("h1").innerHTML = "Igrac 1 je pobjedio";
} else if (randomNumber1 < randomNumber2) {
  document.querySelector("h1").innerHTML = "Igrac 2 je pobjedio";
} else {
  document.querySelector("h1").innerHTML = "Isti su brojevi";
}
