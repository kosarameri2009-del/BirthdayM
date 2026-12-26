
const starsContainer = document.getElementById("stars");

for (let i = 0; i < 100; i++) {
    const star = document.createElement("div");
    star.classList.add("star");
    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";
    star.style.animationDelay = Math.random() * 4 + "s";
    starsContainer.appendChild(star);
}

// صفحات

const page1 = document.getElementById("page1");
const page2 = document.getElementById("page2");
const page3 = document.getElementById("page3");
const page4 = document.getElementById("page4");
const page5 = document.getElementById("page5");
const page6 = document.getElementById("page6");
const page7 = document.getElementById("page7");

// صفحه اول

const startBtn = document.getElementById("startBtn");
const envelope = document.getElementById("envelope");
const nextBtn = document.getElementById("nextBtn");

let opened = false;

startBtn.addEventListener("click", () => {
    page1.classList.add("hidden");
    page2.classList.remove("hidden");
});

// باز کردن پاکت

envelope.addEventListener("click", () => {
    if (opened) return;

    opened = true;
    envelope.classList.add("open");

    setTimeout(() => {
        nextBtn.classList.remove("hidden");
    }, 1400);
});

// ورود به جعبه آرزوها

nextBtn.addEventListener("click", () => {
    page2.classList.add("hidden");
    page3.classList.remove("hidden");
});

// پیام های جعبه ها

const wishes = [
    "امیدوارم امسال پر از اتفاق‌هایی باشه که مدت‌ها منتظرشون بودی. ✨",

    "امیدوارم همیشه آدم‌های خوب سر راهت قرار بگیرن و کلی دلیل برای خندیدن داشته باشی. 🌙",

    "و آرزوی آخر... امیدوارم سال جدید زندگیت حتی قشنگ‌تر از چیزهایی باشه که تصورش رو می‌کنی. 🎂"
];

const giftBoxes = document.querySelectorAll(".gift-box");

const wishMessage = document.getElementById("wishMessage");
const wishText = document.getElementById("wishText");
const closeWish = document.getElementById("closeWish");

const giftCounter = document.getElementById("giftCounter");
const birthdayBtn = document.getElementById("birthdayBtn");

let openedGifts = 0;

giftBoxes.forEach((gift) => {

    gift.addEventListener("click", () => {

        const index = Number(gift.dataset.gift);

        if (gift.classList.contains("opened")) return;

        gift.classList.add("opened");
        openedGifts++;

        wishText.textContent = wishes[index];
        wishMessage.classList.remove("hidden");

        giftCounter.textContent =
            `${openedGifts} از ۳ هدیه باز شده`;

        if (openedGifts === 3) {
            birthdayBtn.classList.remove("hidden");
        }

    });

});

// بستن پیام

closeWish.addEventListener("click", () => {
    wishMessage.classList.add("hidden");
});

// ورود به صفحه تولد

birthdayBtn.addEventListener("click", () => {
    page3.classList.add("hidden");
    page4.classList.remove("hidden");
});

// فوت کردن شمع ها

const blowBtn = document.getElementById("blowBtn");
const cakeArea = document.querySelector(".cake-area");
const birthdayMessage = document.getElementById("birthdayMessage");
const blowText = document.getElementById("blowText");

let candlesBlown = false;

blowBtn.addEventListener("click", () => {

    if (candlesBlown) return;

    candlesBlown = true;

    cakeArea.classList.add("blown");
    blowText.textContent = "آرزوت رو کردی؟ ✨";

    blowBtn.classList.add("hidden");

    setTimeout(() => {
        birthdayMessage.classList.remove("hidden");
        createConfetti();
    }, 1000);

});

// کاغذرنگی

function createConfetti() {

    const colors = [
        "#d7b875",
        "#fff0c8",
        "#c49a52",
        "#ffffff",
        "#e9c7a0"
    ];

    for (let i = 0; i < 80; i++) {

        const piece = document.createElement("div");

        piece.classList.add("confetti-piece");

        piece.style.left = Math.random() * 100 + "vw";

        piece.style.backgroundColor =
            colors[Math.floor(Math.random() * colors.length)];

        piece.style.animationDelay =
            Math.random() * 2 + "s";

        piece.style.animationDuration =
            (2 + Math.random() * 2) + "s";

        document.body.appendChild(piece);

        setTimeout(() => {
            piece.remove();
        }, 5000);

    }
}

// ورود به بلیت

document.getElementById("ticketBtn").addEventListener("click", () => {
    page4.classList.add("hidden");
    page5.classList.remove("hidden");
});

// ورود به اجرای گیتار

document.getElementById("enterConcert").addEventListener("click", () => {

    page5.classList.add("hidden");
    page6.classList.remove("hidden");

    guitarVideo.currentTime = 0;

    guitarVideo.play().catch(() => {
        console.log("برای پخش ویدئو روی دکمه Play بزن.");
    });

});
// ویدئوی گیتار

const guitarVideo = document.getElementById("guitarVideo");

// پایان ویدئو

guitarVideo.addEventListener("ended", () => {
    page6.classList.add("hidden");
    page7.classList.remove("hidden");
});

// تماشای دوباره

document.getElementById("replayBtn").addEventListener("click", () => {

    guitarVideo.pause();
    guitarVideo.currentTime = 0;

    page7.classList.add("hidden");
    page1.classList.remove("hidden");

});

// باز کردن پیام مخفی

const secretBtn = document.getElementById("secretBtn");
const secretMessage = document.getElementById("secretMessage");


secretBtn.addEventListener("click", () => {

    secretMessage.classList.toggle("hidden");

    if (secretMessage.classList.contains("hidden")) {

        secretBtn.textContent = "✉ یک پیام دیگه هم هست...";

    } else {

        secretBtn.textContent = "بستن پیام ♡";

        // بارش ستاره ها

        for (let i = 0; i < 35; i++) {

            const star = document.createElement("div");

            star.className = "magic-star";
            star.textContent = ["✦", "✧", "⋆"][Math.floor(Math.random() * 3)];

            star.style.left = Math.random() * 100 + "vw";

            star.style.animationDelay = Math.random() * 1.5 + "s";

            document.body.appendChild(star);

            setTimeout(() => {
                star.remove();
            }, 4500);

        }

    }

});
const smileBtn = document.getElementById("smileBtn");
const smileResult = document.getElementById("smileResult");

smileBtn.addEventListener("click", () => {

    smileResult.classList.remove("hidden");

    smileBtn.textContent = "این لبخند ثبت شد! ♡";

    smileBtn.disabled = true;

});

// تنظیم دکمه بازپخش ویدئو

guitarVideo.addEventListener("loadedmetadata", () => {
    console.log("ویدئوی گیتار آماده است.");
});

// جلوگیری از اجرای چندباره افکت پیام مخفی

secretBtn.addEventListener("click", () => {
    if (!secretMessage.classList.contains("hidden")) {
        return;
    }
});

// بازگشت کامل سورپرایز

function resetSurprise() {

    guitarVideo.pause();
    guitarVideo.currentTime = 0;

    page7.classList.add("hidden");
    page1.classList.remove("hidden");

    opened = false;
    openedGifts = 0;
    candlesBlown = false;

    envelope.classList.remove("open");

    nextBtn.classList.add("hidden");

    giftBoxes.forEach((gift) => {
        gift.classList.remove("opened");
    });

    giftCounter.textContent = "۰ از ۳ هدیه باز شده";

    birthdayBtn.classList.add("hidden");

    wishMessage.classList.add("hidden");
    birthdayMessage.classList.add("hidden");
    blowBtn.classList.remove("hidden");

    secretMessage.classList.add("hidden");
    smileResult.classList.add("hidden");

    secretBtn.textContent = "✉ یک پیام دیگه هم هست...";
    smileBtn.textContent = "یک لبخند برام داری؟ 😊";
    smileBtn.disabled = false;

    cakeArea.classList.remove("blown");
    blowText.textContent = "حالا وقتشه آرزو کنی...";

}

// اتصال دکمه بازپخش به بازنشانی کامل

document.getElementById("replayBtn").onclick = resetSurprise;
