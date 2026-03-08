const messages = [
"I loviu you so 🙈❤️",
"En mis sueños siempre estas tu 😴💭✨",
"Por eso me gusta tanto dormir 💖😴💭✨🌖",
"Sabes cuanto te amo 🤔",
"de aqui ❤️",
"a la luna 🌖",
"estoy loko por ti 😵‍💫❤️🥰",
"Sin ti estoy perdido 🥺",
"Llevo perdido un largo tiempo ⌛😵‍💫🥺",
"Gracias por estar en mi vida ☀️",
"Tu sonrisa me ilumina 💫",
"Mi corazon es tuyo 💘",
"Eres lo mejor que me ha pasado 😍",
"Nunca te traicionare 🙅"
];

function createTextBubble(){

const bubble = document.createElement("div");
bubble.className = "text-bubble";

bubble.innerText =
messages[Math.floor(Math.random()*messages.length)];

const left = Math.random()*80+10;
const top = Math.random()*80+10;

bubble.style.left = left + "vw";
bubble.style.top = top + "vh";

document.getElementById("bubbles-text").appendChild(bubble);

setTimeout(()=>{
bubble.remove();
},8000);

}

setInterval(createTextBubble,500);


document.addEventListener("click",function(){

const musica=document.getElementById("musica");
musica.play();

});