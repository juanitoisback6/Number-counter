const increasebtn= document.getElementById("increase");
const decreasebtn= document.getElementById("decrease");
const output= document.getElementById("counter");


let counter = 0;




function updColor () {

output.style.color = counter === 0 ? "green" : "white";

}


function adding () {


counter ++;

output.textContent = counter;

 updColor();



}

function substracting () {


if (counter > 0){

counter --;

output.textContent = counter;

}

 updColor();

          
}



increasebtn.addEventListener("click", adding);

decreasebtn.addEventListener("click", substracting);