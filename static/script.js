
// =====================================
// 1. ОТКРЫТИЕ НОВОГОДНЕГО ПОЗДРАВЛЕНИЯ
// =====================================

const giftButton = document.getElementById("giftButton");
const giftModal = document.getElementById("giftModal");
const closeModal = document.getElementById("closeModal");

giftButton.addEventListener("click", () => {
    giftModal.classList.add("active");
});

closeModal.addEventListener("click", () => {
    giftModal.classList.remove("active");
});

giftModal.addEventListener("click", (event) => {
    if (event.target === giftModal) {
        giftModal.classList.remove("active");
    }
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        giftModal.classList.remove("active");
    }
});


// =====================================
// 2. МУЗЫКАЛЬНОЕ СОПРОВОЖДЕНИЕ
// =====================================

const music = document.getElementById("backgroundMusic");
const musicButton = document.getElementById("musicButton");
const giftButton = document.getElementById("giftButton");

let musicPlaying = false;

const isMobile = window.matchMedia("(pointer: coarse)").matches;

async function startMusic() {
    if (musicPlaying) return;

    try {
        await music.play();

        musicPlaying = true;
        musicButton.textContent = "♫ Выключить музыку";

        document.removeEventListener("pointerdown", firstInteraction);
        document.removeEventListener("keydown", firstInteraction);

    } catch (error) {
        console.error("Ошибка воспроизведения музыки:", error);
    }
}

function firstInteraction(event) {
    if (isMobile) {
        // На телефоне запускаем музыку только кнопкой подарка
        if (!event.target.closest("#giftButton")) return;
    } else {
        // На компьютере сохраняем прежнее поведение
        if (event.target.closest("#musicButton")) return;
    }

    startMusic();
}

document.addEventListener("pointerdown", firstInteraction);
document.addEventListener("keydown", firstInteraction);

// Ручное управление музыкой кнопкой
musicButton.addEventListener("click", async () => {
    if (!musicPlaying) {
        await startMusic();
    } else {
        music.pause();
        musicPlaying = false;
        musicButton.textContent = "♫ Включить музыку";
    }
});
// Запуск музыки при первом взаимодействии с открыткой
function firstInteraction(event) {
    if (event.target.closest("#musicButton")) return;
    startMusic();
}

document.addEventListener("pointerdown", firstInteraction);
document.addEventListener("keydown", firstInteraction);

// Ручное управление музыкой кнопкой
musicButton.addEventListener("click", async () => {
    if (!musicPlaying) {
        await startMusic();
    } else {
        music.pause();
        musicPlaying = false;
        musicButton.textContent = "♫ Включить музыку";
    }
});


// =====================================
// 3. КРАСИВЫЙ АНИМИРОВАННЫЙ СНЕГОПАД
// =====================================

const canvas = document.getElementById("snow");
const ctx = canvas.getContext("2d");

let width;
let height;
let snowflakes = [];

function resizeCanvas() {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);

    width = window.innerWidth;
    height = window.innerHeight;

    canvas.width = width * ratio;
    canvas.height = height * ratio;

    canvas.style.width = width + "px";
    canvas.style.height = height + "px";

    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
}

function createSnowflakes() {
    snowflakes = [];

    const amount = Math.min(
        180,
        Math.floor(width * height / 6500)
    );

    for (let i = 0; i < amount; i++) {
        snowflakes.push({
            x: Math.random() * width,
            y: Math.random() * height,
            radius: Math.random() * 2.5 + 0.5,
            speed: Math.random() * 1.2 + 0.4,
            wind: Math.random() * 0.6 - 0.3,
            opacity: Math.random() * 0.6 + 0.3
        });
    }
}

function drawSnow() {
    ctx.clearRect(0, 0, width, height);

    snowflakes.forEach((flake) => {
        ctx.beginPath();

        ctx.arc(
            flake.x,
            flake.y,
            flake.radius,
            0,
            Math.PI * 2
        );

        ctx.fillStyle =
            `rgba(255,255,255,${flake.opacity})`;

        ctx.fill();

        flake.y += flake.speed;
        flake.x += flake.wind;

        if (flake.y > height + 5) {
            flake.y = -5;
            flake.x = Math.random() * width;
        }

        if (flake.x > width + 5) {
            flake.x = -5;
        }

        if (flake.x < -5) {
            flake.x = width + 5;
        }
    });

    requestAnimationFrame(drawSnow);
}

resizeCanvas();
createSnowflakes();
drawSnow();

window.addEventListener("resize", () => {
    resizeCanvas();
    createSnowflakes();
});

console.log("Новогодняя открытка для Сони загружена! 🎄");
