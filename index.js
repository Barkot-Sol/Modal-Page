let overlayEL = document.querySelector(".overlay");
let btnEl = document.getElementById("btn-el");
let removebtnEL = document.querySelector(".remove-btn");

btnEl.addEventListener("click", function(){
    overlayEL.classList.toggle("open-modal")
})

removebtnEL.addEventListener("click", function(){
    overlayEL.classList.remove("open-modal")
})
