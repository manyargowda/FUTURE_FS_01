// smooth scrolling

document.querySelectorAll('nav a').forEach(anchor =>{

anchor.addEventListener('click',function(e){

e.preventDefault()

document.querySelector(this.getAttribute('href')).scrollIntoView({

behavior:'smooth'

})

})

})



// dark mode toggle

function toggleMode(){

document.body.classList.toggle("dark-mode")

}



// contact message

function contactMessage(){

alert("Thank you for visiting my portfolio!")

}



// welcome message

window.onload=function(){

console.log("Portfolio Loaded Successfully")

}