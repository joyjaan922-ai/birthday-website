// ==========================================
// PAGES
// ==========================================

const landingPage = document.getElementById("landingPage");
const introPage = document.getElementById("introPage");
const letterPage = document.getElementById("letterPage");
const giftPage = document.getElementById("giftPage");
const cakePage = document.getElementById("cakePage");
const finalPage = document.getElementById("finalPage");

// ==========================================
// BUTTONS
// ==========================================

const startBtn = document.getElementById("startBtn");
const continueBtn = document.getElementById("continueBtn");
const giftBox = document.getElementById("giftBox");
const blowBtn = document.getElementById("blowBtn");

const bgMusic = document.getElementById("bgMusic");

// ==========================================
// AUTO UNLOCK
// ==========================================

// Birthday Date
const birthday = new Date("2026-07-21T00:00:00");

// For Testing (10 seconds)
// const birthday = new Date(Date.now() + 10000);

function checkBirthday() {

    const now = new Date();

    if (now >= birthday) {

        startBtn.disabled = false;
        startBtn.innerHTML = "🎁 Open Surprise";
        startBtn.style.opacity = "1";
        startBtn.style.cursor = "pointer";

        document.getElementById("statusMessage").innerHTML =
            "❤️ Your Surprise Is Ready ❤️";

    } else {

        startBtn.disabled = true;
        startBtn.innerHTML = "🔒 Locked Until Birthday";
        startBtn.style.opacity = "0.5";
        startBtn.style.cursor = "not-allowed";

        document.getElementById("statusMessage").innerHTML =
            "🔐 This surprise will unlock on your birthday ❤️";

    }

}

checkBirthday();

setInterval(checkBirthday,1000);

// ==========================================
// LOVE LETTER
// ==========================================

const message = `Dear Meri Jaan ❤️

Happy Birthday to the most beautiful person in my life.

Every moment with you is my favorite memory.

Your smile makes my darkest days brighter.

Thank you for always being there.

I hope today brings you endless happiness.

This little surprise is made only for you.

I Love You Forever ❤️`;

const typingText = document.getElementById("typingText");

let index = 0;

function typeLetter(){

    if(index < message.length){

        typingText.innerHTML += message.charAt(index);

        index++;

        setTimeout(typeLetter,40);

    }

}
// ==========================================
// START BUTTON
// ==========================================

startBtn.addEventListener("click", () => {

    if (startBtn.disabled) return;

    bgMusic.currentTime = 0;
    bgMusic.volume = 0.4;
    bgMusic.play().catch(err => console.log(err));

    landingPage.classList.remove("active");
    introPage.classList.add("active");

    setTimeout(() => {

        introPage.classList.remove("active");
        letterPage.classList.add("active");

        typingText.innerHTML = "";
        index = 0;

        typeLetter();

    }, 3000);

});

// ==========================================
// CONTINUE TO GIFT
// ==========================================

continueBtn.addEventListener("click", () => {

    letterPage.classList.remove("active");

    giftPage.classList.add("active");

});

// ==========================================
// GIFT OPEN
// ==========================================

giftBox.addEventListener("click", () => {

    giftBox.classList.add("open");

    setTimeout(() => {

        giftPage.classList.remove("active");

        cakePage.classList.add("active");

    }, 1200);

});

// ==========================================
// FIREWORKS
// ==========================================

function fireworks() {

    const duration = 5000;

    const end = Date.now() + duration;

    (function frame() {

        confetti({

            particleCount: 6,
            angle: 60,
            spread: 70,
            origin: { x: 0 }

        });

        confetti({

            particleCount: 6,
            angle: 120,
            spread: 70,
            origin: { x: 1 }

        });

        if (Date.now() < end) {

            requestAnimationFrame(frame);

        }

    })();

}

// ==========================================
// CAKE BUTTON
// ==========================================

blowBtn.addEventListener("click", () => {

    // Disable button so it can't be clicked again
    blowBtn.disabled = true;
    blowBtn.innerHTML = "🎆 Celebrating...";

    // Start fireworks
    const fireworkInterval = setInterval(() => {
        fireworks();
    }, 800);

    // Stop fireworks after 10 seconds
    setTimeout(() => {

        clearInterval(fireworkInterval);

        // Go to final page
        cakePage.classList.remove("active");
        finalPage.classList.add("active");

    }, 10000);

});

// ==========================================
// FLOATING HEARTS
// ==========================================

setInterval(() => {

    const heart = document.createElement("div");

    heart.className = "heart";

    heart.innerHTML = "❤️";

    heart.style.left = Math.random() * 100 + "vw";

    heart.style.fontSize = (20 + Math.random() * 25) + "px";

    heart.style.animationDuration = (4 + Math.random() * 4) + "s";

    document.getElementById("hearts").appendChild(heart);

    setTimeout(() => {

        heart.remove();

    }, 8000);

}, 350);

// ==========================================
// SPARKLES
// ==========================================

setInterval(() => {

    const sparkle = document.createElement("div");

    sparkle.className = "sparkle";

    sparkle.style.left = Math.random() * 100 + "vw";

    sparkle.style.top = Math.random() * 100 + "vh";

    document.getElementById("sparkles").appendChild(sparkle);

    setTimeout(() => {

        sparkle.remove();

    }, 2000);

}, 250);

// ==========================================
// END
// ==========================================