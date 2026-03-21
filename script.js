const btnRecover = document.getElementById('btn-recover');
const errorScreen = document.getElementById('error-screen');
const mainContent = document.getElementById('main-content');
const chatBox = document.getElementById('chat-box');
const chatbot = document.getElementById('chatbot-container');

// Recuperación del sistema
if(btnRecover) {
    btnRecover.addEventListener('click', () => {
        errorScreen.style.display = 'none';
        mainContent.classList.remove('hidden');
        chatbot.style.display = 'flex';
    });
}

// Chatbot básico
document.getElementById('send-btn')?.addEventListener('click', () => {
    const input = document.getElementById('user-input');
    const msg = input.value.toLowerCase();
    const p = document.createElement('p');
    p.innerText = "Usuario: " + input.value;
    chatBox.appendChild(p);

    const botP = document.createElement('p');
    botP.style.color = "#00ff41";
    if(msg.includes("ayuda")) botP.innerText = "Bot: Mira la historia en el inicio.";
    else if(msg.includes("misterio")) botP.innerText = "Bot: El ataque fue orquestado desde un USB.";
    else botP.innerText = "Bot: No entiendo, intenta con 'ayuda'.";
    
    chatBox.appendChild(botP);
    input.value = "";
});

// Easter Egg: Escribe "RD"
let keys = "";
window.addEventListener("keydown", (e) => {
    keys += e.key.toUpperCase();
    if (keys.includes("RD")) {
        alert("¡Dominicano detectado! Sistema optimizado.");
        document.body.style.border = "5px solid #002d62";
        keys = "";
    }
});