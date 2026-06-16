// ======================
// MUSIC
// ======================

const introMusic = document.getElementById("introMusic");
const memoryMusic = document.getElementById("memoryMusic");
const letterMusic = document.getElementById("letterMusic");
const husbandVideo = document.getElementById("husbandVideo");

// Start intro music after first user interaction
document.addEventListener("click", () => {

    if (introMusic.paused) {
        introMusic.volume = 0.4;

        introMusic.play().catch(() => {});
    }

}, { once: true });


// ======================
// SECTIONS
// ======================

const proposal = document.getElementById("proposal");
const birthday = document.getElementById("birthday");
const memories = document.getElementById("memories");
const letter = document.getElementById("letter");
const finalScreen = document.getElementById("final");


// ======================
// BUTTONS
// ======================

const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");

const memoryBtn = document.getElementById("memoryBtn");
const letterBtn = document.getElementById("letterBtn");
const openLetter = document.getElementById("openLetter");
const finalBtn = document.getElementById("finalBtn");


// ======================
// NO BUTTON ESCAPE
// ======================

function moveNoButton() {

    const x = Math.random() * 400 - 200;
    const y = Math.random() * 150 - 75;

    noBtn.style.position = "relative";
    noBtn.style.left = x + "px";
    noBtn.style.top = y + "px";
}

noBtn.addEventListener("mouseenter", moveNoButton);
noBtn.addEventListener("click", moveNoButton);
noBtn.addEventListener("touchstart", moveNoButton);


// ======================
// YES BUTTON
// ======================

yesBtn.addEventListener("click", () => {

    proposal.classList.remove("active");
    birthday.classList.add("active");

    burstHearts();
});


// ======================
// BIRTHDAY -> MEMORIES
// ======================

memoryBtn.addEventListener("click", () => {

    birthday.classList.remove("active");
    memories.classList.add("active");

    window.scrollTo(0, 0);

    introMusic.pause();

    memoryMusic.volume = 0.4;
    memoryMusic.play().catch(() => {});

});

// ======================
// MEMORIES -> LETTER
// ======================

letterBtn.addEventListener("click", () => {

    memories.classList.remove("active");
    letter.classList.add("active");

    memoryMusic.pause();

    letterMusic.volume = 0.35;
    letterMusic.play().catch(() => {});

});


// ======================
// OPEN LETTER
// ======================

openLetter.addEventListener("click", () => {

    document.querySelector(".letter-content").style.display = "block";

    openLetter.style.display = "none";

    introMusic.pause();

    letterMusic.volume = 0.5;

    letterMusic.play().catch(() => {});

});


// ======================
// LETTER -> FINAL
// ======================

finalBtn.addEventListener("click", () => {

    letter.classList.remove("active");
    finalScreen.classList.add("active");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

    burstHearts();
});

// ======================
// HEARTS
// ======================

function createHeart(){

    const heart = document.createElement("div");

    heart.classList.add("heart");

   const symbols = [
    "❤️"
];

    heart.innerHTML =
        symbols[
            Math.floor(Math.random()*symbols.length)
        ];

    heart.style.left =
        Math.random()*100 + "vw";

    heart.style.fontSize =
        (12 + Math.random()*10) + "px";

    document.body.appendChild(heart);

    setTimeout(()=>{
        heart.remove();
    },8000);
}


// Continuous hearts

setInterval(() => {

    createHeart();

}, 2500);

// Big celebration

function burstHearts() {

    for(let i = 0; i < 40; i++){

        setTimeout(() => {

            createHeart();

        }, i * 60);

    }

}
// VIDEO MUSIC CONTROL

husbandVideo.addEventListener("play", () => {

    introMusic.pause();

});

husbandVideo.addEventListener("pause", () => {

    introMusic.play().catch(() => {});

});

husbandVideo.addEventListener("ended", () => {

    introMusic.play().catch(() => {});

});