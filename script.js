// ==========================
// PONNIE V2
// script.js
// ==========================

// Copy Contract Address

function copyCA(){

const contract =
"0xD394a1B8a07a6696A7924bed7FFE4d699dEbE389";

navigator.clipboard.writeText(contract);

const btn=document.querySelector("button");

btn.innerHTML="✅ Copied!";

setTimeout(()=>{

btn.innerHTML="Copy Contract";

},2000);

}

// Smooth Fade In

const observer=new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.style.opacity="1";

entry.target.style.transform="translateY(0)";

}

});

});

document.querySelectorAll(".glass,.card,.feature").forEach(el=>{

el.style.opacity="0";

el.style.transform="translateY(40px)";

el.style.transition="all .7s ease";

observer.observe(el);

});

// Floating Background Orbs

for(let i=0;i<10;i++){

const orb=document.createElement("div");

orb.className="orb";

orb.style.left=Math.random()*100+"vw";

orb.style.top=Math.random()*100+"vh";

orb.style.animationDuration=(8+Math.random()*10)+"s";

orb.style.animationDelay=Math.random()*5+"s";

document.body.appendChild(orb);

}

// Orb Styling

const style=document.createElement("style");

style.innerHTML=`

.orb{

position:fixed;

width:10px;

height:10px;

background:#00C805;

border-radius:50%;

opacity:.18;

pointer-events:none;

filter:blur(2px);

animation:floatOrb linear infinite;

z-index:-1;

}

@keyframes floatOrb{

0%{

transform:translateY(0px);

}

50%{

transform:translateY(-80px);

}

100%{

transform:translateY(0px);

}

}

`;

document.head.appendChild(style);

// Hero Image Easter Egg

let clicks=0;

const hero=document.querySelector(".hero-image");

if(hero){

hero.addEventListener("click",()=>{

clicks++;

hero.style.transform="scale(1.05)";

setTimeout(()=>{

hero.style.transform="";

},180);

if(clicks===10){

alert("🐶 Diamond Paws Unlocked! 💚");

clicks=0;

}

});

}

// Console Welcome

console.log("%c🐶 Welcome to PONNIE HQ 💚",
"color:#00C805;font-size:22px;font-weight:bold;");

// Footer Year (optional if you add a span later)

const year=document.getElementById("year");

if(year){

year.textContent=new Date().getFullYear();

}
