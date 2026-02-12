let arrows = 3;
let correctHits = 0;
let correctAnswer = "YES";
let gameOver = false;

const arrow = document.getElementById("arrow");
const yesTarget = document.getElementById("yesTarget");
const noTarget = document.getElementById("noTarget");

const arrowsDisplay = document.getElementById("arrows");
const hitsDisplay = document.getElementById("hits");

const endScreen = document.getElementById("endScreen");
const endMessage = document.getElementById("endMessage");
const gameArea = document.getElementById("gameArea");

let mouseX = 0;
let mouseY = 0;

gameArea.addEventListener("mousemove", (e) => {
    if (gameOver) return;

    const rect = gameArea.getBoundingClientRect();
    mouseX = e.clientX - rect.left;
    mouseY = e.clientY - rect.top;

    // make arrow track cursor
    const dx = mouseX - arrow.offsetLeft;
    const dy = mouseY - arrow.offsetTop;
    const angle = Math.atan2(dy, dx);

    arrow.style.transform = `rotate(${angle}rad)`;
});


gameArea.addEventListener("click", () => {
    if (gameOver || arrows <= 0) return;
    shootArrow();
});

function shootArrow() {
    arrows--;
    arrowsDisplay.textContent = arrows;

    let posX = arrow.offsetLeft;
    let posY = arrow.offsetTop;

    const dxMouse = mouseX - posX;
    const dyMouse = mouseY - posY;

    const angle = Math.atan2(dyMouse, dxMouse);

    const dx = Math.cos(angle) * 12;
    const dy = Math.sin(angle) * 12;

    const interval = setInterval(() => {
        posX += dx;
        posY += dy;

        arrow.style.left = posX + "px";
        arrow.style.top = posY + "px";

        if (checkHit()) {
            clearInterval(interval);
            resetArrow();
        }

        if (posX > 900 || posY > 450 || posY < 0) {
            clearInterval(interval);
            resetArrow();
            checkEnd();
        }
    }, 16);
}

function checkHit() {
    const arrowRect = arrow.getBoundingClientRect();
    const yesRect = yesTarget.getBoundingClientRect();
    const noRect = noTarget.getBoundingClientRect();

    if (isColliding(arrowRect, yesRect)) {
        registerHit("YES");
        return true;
    }
    if (isColliding(arrowRect, noRect)) {
        registerHit("NO");
        return true;
    }
    return false;
}

function isColliding(a, b) {
    return !(
        a.right < b.left ||
        a.left > b.right ||
        a.bottom < b.top ||
        a.top > b.bottom
    );
}

function registerHit(target) {
    if (target === "YES") sparkleEffect(yesTarget);
    else gloomEffect(noTarget);

    if (target === correctAnswer) {
        correctHits++;
        hitsDisplay.textContent = correctHits;
    }

    checkEnd();
}

function checkEnd() {
    if (correctHits >= 2) showEnd("YAYAYYAYA Ilyssmmm ❤️❤️🥰");
    else if (correctHits + arrows < 2) showEnd("aww I was really hoping you would say yes.. I STILL LYYY 🥰");
}

function showEnd(text) {
    gameOver = true;
    endMessage.textContent = text;
    setTimeout(() => endScreen.classList.add("show"), 400);
}

function resetArrow() {
    arrow.style.left = "30px";
    arrow.style.top = "220px";
}

function sparkleEffect(element) {
    for (let i = 0; i < 8; i++) {
        const s = document.createElement("div");
        s.className = "sparkle";
        s.textContent = "✨";
        s.style.left = element.offsetLeft + 60 + Math.random() * 40 + "px";
        s.style.top = element.offsetTop + 60 + Math.random() * 40 + "px";
        gameArea.appendChild(s);
        setTimeout(() => s.remove(), 800);
    }
}

function gloomEffect(element) {
    const g = document.createElement("div");
    g.className = "gloom";
    g.textContent = "💨";
    g.style.left = element.offsetLeft + 60 + "px";
    g.style.top = element.offsetTop + 60 + "px";
    gameArea.appendChild(g);
    setTimeout(() => g.remove(), 1000);
}
