const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const nextBtn = document.getElementById("nextBtn");
const setDateBtn = document.getElementById("setDateBtn");

const firstScreen = document.querySelector(".container");
const secondScreen = document.getElementById("screen2");
const thirdScreen = document.getElementById("screen3");
const fifthScreen = document.getElementById("screen5");

let selectedDate = "";
let selectedTime = "";
let selectedFood = "";

// Move NO button
function moveButton(){

    const maxX = window.innerWidth - noBtn.offsetWidth - 20;
    const maxY = window.innerHeight - noBtn.offsetHeight - 20;

    const x = Math.random()*maxX;
    const y = Math.random()*maxY;

    noBtn.style.position="fixed";
    noBtn.style.left=x+"px";
    noBtn.style.top=y+"px";
}

noBtn.addEventListener("mouseover",moveButton);
noBtn.addEventListener("click",moveButton);

// YES
yesBtn.onclick=function(){

    firstScreen.style.display="none";
    secondScreen.style.display="block";

};

// Continue
nextBtn.onclick=function(){

    secondScreen.style.display="none";
    thirdScreen.style.display="block";

};

// Set Date
const fourthScreen = document.getElementById("screen4");

setDateBtn.onclick = function(){

    selectedDate = document.getElementById("datePicker").value;

    selectedTime = document.getElementById("timePicker").value;

    if(selectedDate==="" || selectedTime===""){

        alert("Please choose both date and time ❤️");

        return;

    }

    thirdScreen.style.display="none";

    fourthScreen.style.display="block";

};

const foods = document.querySelectorAll(".food");

foods.forEach(food=>{

    food.addEventListener("click",function(){

        selectedFood=this.dataset.food;

        fourthScreen.style.display="none";

        fifthScreen.style.display="block";

        document.getElementById("finalDate").textContent=selectedDate;

        document.getElementById("finalTime").textContent=selectedTime;

        document.getElementById("finalFood").textContent=selectedFood;

    });

});