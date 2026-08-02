var sideNavMenu=document.getElementById("side-navbar-activate")
var sidenavbar = document.querySelector(".side-navbar")
sideNavMenu.addEventListener("click",function(){
    sidenavbar.style.marginLeft="0px"
})

document.getElementById("side-navbar-close").addEventListener("click",()=>{
    document.querySelector(".side-navbar").style.marginLeft = "-60%"
})

var contactForm = document.getElementById("contactForm")
var formStatus = document.getElementById("formStatus")

contactForm.addEventListener("submit", function(e){
    e.preventDefault()

    var name = document.getElementById("name").value.trim()
    var email = document.getElementById("email").value.trim()
    var message = document.getElementById("message").value.trim()
    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if(name.length < 2){
        formStatus.style.color = "#E27A50"
        formStatus.textContent = "Please enter your full name."
        return
    }
    if(!emailPattern.test(email)){
        formStatus.style.color = "#E27A50"
        formStatus.textContent = "Please enter a valid email address."
        return
    }
    if(message.length < 10){
        formStatus.style.color = "#E27A50"
        formStatus.textContent = "Message should be at least 10 characters."
        return
    }

    formStatus.style.color = "#9FD8A0"
    formStatus.textContent = "Message sent — thanks for reaching out! We'll reply within 24 hours."
    contactForm.reset()
})