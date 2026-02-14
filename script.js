const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");

let yesScale = 1;
let noScale = 1;
let noClicks = 0;

const messages = [
    "Ну будь ласка 🥺",
    "Подумай ще раз 💭",
    "Можливо ти помилилась кнопкою 😅",
    "Спробуй ще раз ❤️",
    "Там є інша кнопочка 😌"
];

noBtn.addEventListener("click", () => {
    noClicks++;

    // random alert
    const randomMessage = messages[Math.floor(Math.random() * messages.length)];
    alert(randomMessage);

    // first 5 clicks -> resize buttons
    if (noClicks <= 5) {
        yesScale += 0.2;
        yesBtn.style.transform = `scale(${yesScale})`;

        noScale -= 0.1;
        if (noScale < 0.3) noScale = 0.3;
        noBtn.style.transform = `scale(${noScale})`;
    } 
    // after 5 -> RUN AWAY 😈
    else {
        moveButton();
    }
});

function moveButton() {
    const padding = 20;

    const maxX = window.innerWidth - noBtn.offsetWidth - padding;
    const maxY = window.innerHeight - noBtn.offsetHeight - padding;

    const randomX = Math.random() * maxX;
    const randomY = Math.random() * maxY;

    noBtn.style.position = "fixed";
    noBtn.style.left = randomX + "px";
    noBtn.style.top = randomY + "px";
}

yesBtn.addEventListener("click", () => {
    alert("❤️!❤️!❤️!❤️ ");
});

