const text = [
    "Web Developer",
    "UI Designer",
    "JavaScript Programmer"
];

let index = 0;
let char = 0;

function typingEffect() {

    if(char < text[index].length){

        document.getElementById("typing").textContent += text[index].charAt(char);

        char++;

        setTimeout(typingEffect,100);

    }

    else{

        setTimeout(eraseText,1500);

    }

}

function eraseText(){

    if(char>0){

        document.getElementById("typing").textContent=text[index].substring(0,char-1);

        char--;

        setTimeout(eraseText,50);

    }

    else{

        index++;

        if(index>=text.length){

            index=0;

        }

        setTimeout(typingEffect,500);

    }

}

typingEffect();

document.getElementById("contactForm").addEventListener("submit",function(e){

e.preventDefault();

let name=document.getElementById("name").value.trim();

let email=document.getElementById("email").value.trim();

let message=document.getElementById("message").value.trim();

let output=document.getElementById("formMessage");

if(name=="" || email=="" || message==""){

output.style.color="red";

output.innerHTML="Please fill in all fields.";

return;

}

let pattern=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if(!pattern.test(email)){

output.style.color="red";

output.innerHTML="Enter a valid email.";

return;

}

output.style.color="green";

output.innerHTML="Message sent successfully!";

this.reset();

});

const dark=document.getElementById("darkMode");

dark.onclick=function(){

document.body.classList.toggle("dark");

}

let topBtn=document.getElementById("topBtn");

window.onscroll=function(){

if(document.documentElement.scrollTop>300){

topBtn.style.display="block";

}

else{

topBtn.style.display="none";

}

}

topBtn.onclick=function(){

window.scrollTo({

top:0,

behavior:"smooth"

});

}
