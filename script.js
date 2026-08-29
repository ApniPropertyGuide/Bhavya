/* =====================================================
   💕 PERSONALIZATION
   Change these values to make the website yours.
===================================================== */

const GIRLFRIEND_NAME = "My Love";
const YOUR_NAME = "Your Name";


/* =====================================================
   LOADING SCREEN
===================================================== */

window.addEventListener("load", () => {

    setTimeout(() => {
        document.getElementById("loader").classList.add("hide");
    }, 1800);

});


/* =====================================================
   MOBILE MENU
===================================================== */

function toggleMenu() {

    const nav = document.getElementById("navLinks");

    nav.classList.toggle("active");

}


/* Close mobile menu after clicking a link */

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        document.getElementById("navLinks")
            .classList.remove("active");

    });

});


/* =====================================================
   OPEN MY HEART
===================================================== */

function openHeart() {

    createHeartExplosion();

    setTimeout(() => {

        document.getElementById("why")
            .scrollIntoView({
                behavior: "smooth"
            });

    }, 700);

}


/* =====================================================
   HEART EXPLOSION
===================================================== */

function createHeartExplosion() {

    const emojis = ["❤️", "💗", "💕", "💖", "💘", "💝"];

    for (let i = 0; i < 30; i++) {

        const heart = document.createElement("div");

        heart.innerHTML =
            emojis[Math.floor(Math.random() * emojis.length)];

        heart.style.position = "fixed";
        heart.style.left = "50%";
        heart.style.top = "50%";
        heart.style.fontSize =
            `${Math.random() * 25 + 15}px`;

        heart.style.zIndex = "5000";
        heart.style.pointerEvents = "none";

        const angle = Math.random() * Math.PI * 2;
        const distance = Math.random() * 300 + 100;

        const x = Math.cos(angle) * distance;
        const y = Math.sin(angle) * distance;

        heart.animate(
            [
                {
                    transform: "translate(-50%, -50%) scale(0)",
                    opacity: 1
                },
                {
                    transform:
                        `translate(calc(-50% + ${x}px), calc(-50% + ${y}px)) scale(1)`,
                    opacity: 0
                }
            ],
            {
                duration: 1000,
                easing: "ease-out"
            }
        );

        document.body.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 1000);
    }
}


/* =====================================================
   FLOATING HEARTS
===================================================== */

function createFloatingHeart() {

    const heart = document.createElement("div");

    const hearts = [
        "❤️",
        "💗",
        "💕",
        "💖",
        "💘",
        "🌸",
        "✨"
    ];

    heart.className = "heart";

    heart.innerHTML =
        hearts[Math.floor(Math.random() * hearts.length)];

    heart.style.left =
        Math.random() * 100 + "vw";

    heart.style.fontSize =
        Math.random() * 20 + 12 + "px";

    heart.style.animationDuration =
        Math.random() * 5 + 5 + "s";

    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 10000);
}

setInterval(createFloatingHeart, 700);


/* =====================================================
   BUCKET LIST
===================================================== */

function completeItem(item) {

    item.classList.toggle("completed");

    const checkbox = item.querySelector("span");

    if (item.classList.contains("completed")) {

        checkbox.innerHTML = "☑️";

        createHeartExplosion();

    } else {

        checkbox.innerHTML = "☐";

    }

}


/* =====================================================
   HUG POPUP
===================================================== */

function hug() {

    document
        .getElementById("hugPopup")
        .classList.add("show");

    createHeartExplosion();

}


function closePopup() {

    document
        .getElementById("hugPopup")
        .classList.remove("show");

}


/* Close popup when clicking outside */

document.getElementById("hugPopup")
    .addEventListener("click", function(event) {

        if (event.target === this) {
            closePopup();
        }

    });


/* =====================================================
   100 LITTLE THINGS
===================================================== */

const things = [

    "Your smile",
    "Your laugh",
    "Your voice",
    "Your eyes",
    "Your kindness",
    "Your personality",
    "Your sense of humor",
    "The way you talk",
    "Your little habits",
    "Your random messages",
    "Your good morning texts",
    "Your goodnight messages",
    "The way you care",
    "The way you listen",
    "Your patience",
    "Your honesty",
    "Your cute expressions",
    "Your reactions",
    "Your energy",
    "Your presence",
    "The way you make me laugh",
    "The way you make me smile",
    "Your confidence",
    "Your softness",
    "Your little jokes",
    "Your beautiful heart",
    "Your imagination",
    "Your dreams",
    "Your ambitions",
    "Your strength",
    "Your courage",
    "Your kindness to others",
    "Your little surprises",
    "Your random thoughts",
    "Your favorite things",
    "The way you get excited",
    "The way you tell stories",
    "The way you say my name",
    "Your sleepy side",
    "Your excited side",
    "Your funny side",
    "Your serious side",
    "Your caring side",
    "Your adventurous side",
    "Your cute messages",
    "Your pictures",
    "Your compliments",
    "Your support",
    "Your encouragement",
    "Your trust",
    "Your honesty with me",
    "The memories we have",
    "The conversations we share",
    "The jokes only we understand",
    "The silly moments",
    "The quiet moments",
    "The unexpected moments",
    "The way you brighten my day",
    "The way you make ordinary days special",
    "The way you understand me",
    "The way you notice little things",
    "The way you care about my feelings",
    "The way you make me feel appreciated",
    "The way you make me feel important",
    "Your beautiful soul",
    "Your unique personality",
    "Your little imperfections",
    "The way you are completely yourself",
    "Your dreams for the future",
    "Your determination",
    "Your curiosity",
    "Your creativity",
    "Your beautiful mind",
    "Your warmth",
    "Your positivity",
    "Your emotional side",
    "Your playful side",
    "Your thoughtful side",
    "Your spontaneous side",
    "Your funny reactions",
    "Your random laughter",
    "Your beautiful smile",
    "Your cute voice",
    "Your adorable expressions",
    "Your little stories",
    "Your favorite memories",
    "The way you make me feel calm",
    "The way you make me feel happy",
    "The way you make me feel loved",
    "The way you make me want to be better",
    "The way you inspire me",
    "The way you believe in me",
    "The way you care about us",
    "The memories we haven't made yet",
    "The adventures waiting for us",
    "The future moments I hope we share",
    "Everything that makes you YOU",
    "And finally... simply YOU ❤️"

];


const thingsList = document.getElementById("thingsList");

things.forEach((thing, index) => {

    const div = document.createElement("div");

    div.className = "thing";

    div.innerHTML = `
        <strong>${index + 1}.</strong>
        ${thing}
    `;

    thingsList.appendChild(div);

});


/* =====================================================
   FINAL SURPRISE
===================================================== */

function finalSurprise() {

    createHeartExplosion();

    document.getElementById("final-message").style.display = "block";

    for (let i = 0; i < 50; i++) {

        setTimeout(() => {
            createFloatingHeart();
        }, i * 80);

    }

}


/* =====================================================
   MUSIC
===================================================== */

let musicPlaying = false;

const musicBtn = document.getElementById("musicBtn");

let audio = null;


/*
    To add your own song:

    1. Put an MP3 file in your project folder.
    2. Rename it to "love-song.mp3".
    3. Uncomment the line below.

*/

// audio = new Audio("love-song.mp3");


function toggleMusic() {

    if (!audio) {

        alert(
            "Add your song as 'love-song.mp3' in the website folder first ❤️"
        );

        return;
    }

    if (musicPlaying) {

        audio.pause();

        musicBtn.innerHTML = "🎵";

        musicPlaying = false;

    } else {

        audio.loop = true;

        audio.play();

        musicBtn.innerHTML = "🔊";

        musicPlaying = true;

    }

}


/* =====================================================
   PERSONALIZE PAGE
===================================================== */

document.title =
    `For ${GIRLFRIEND_NAME} ❤️`;


/* =====================================================
   SCROLL REVEAL
===================================================== */

const observer = new IntersectionObserver(
    entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";

            }

        });

    },
    {
        threshold: 0.12
    }
);


document.querySelectorAll(
    ".reason-card, .memory-card, .thing, .bucket-item, .letter"
).forEach(element => {

    element.style.opacity = "0";
    element.style.transform = "translateY(30px)";
    element.style.transition = "opacity 0.7s ease, transform 0.7s ease";

    observer.observe(element);

});