
//function to detect letter
function letterDetector(letter){
    switch (letter){
        case "w":
            var tom1 = new Audio("sounds/tom-1.mp3")
            tom1.play();
        break;
        case "a":
            var tom2 = new Audio("sounds/tom-2.mp3")
            tom2.play();
        break;
        case "s":
             var tom3 = new Audio("sounds/tom-3.mp3")
            tom3.play();
        break;
        case "d":
             var tom4 = new Audio("sounds/tom-4.mp3")
            tom4.play();
        break;
        case "j":
             var kick = new Audio("sounds/kick-bass.mp3")
            kick.play();
        break;
        case "k":
             var crash = new Audio("sounds/crash.mp3")
             crash.play();
        break;
        case "l":
            var snare = new Audio("sounds/snare.mp3")
            snare.play();
        break;   
        default:
            console.log(musicNote)   
    }
}

//funtion to play sound on click
var numberOfDrums = document.querySelectorAll(".drum").length
for (i=0 ;i<numberOfDrums; i++){

document.querySelectorAll("button")[i].addEventListener("click",
    function (){
       letterDetector(this.innerHTML)
       animation(this.innerHTML)
    })         
}


//function to play sound on pressing keys
document.addEventListener("keypress",function(event){
         letterDetector(event.key)
        animation(event.key)
})

function animation(button){
    
    var activeButton = document.querySelector("."+button).classList.add("pressed")
    setTimeout(function () {
        document.querySelector("."+button).classList.remove("pressed")
    }, 100);
    
    
}


