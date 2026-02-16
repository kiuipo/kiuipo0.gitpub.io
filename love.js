/* ===============================
   ดึง element จาก HTML
================================ */
const lockScreen = document.getElementById("lockScreen");
const loveScreen = document.getElementById("loveScreen");
const envelopeScreen = document.getElementById("envelopeScreen");
const envelope = document.getElementById("envelope");
const passwordDisplay = document.getElementById("passwordDisplay");
const noBtn = document.getElementById("noBtn");
const cuteText = document.getElementById("cuteText");
const bgm = document.getElementById("bgm");

/* ===============================
   ตั้งค่า
================================ */
const correctPassword = "2407";
let input = "";

const floatImages = [
    "picture/01.jpg",
    "02.jpg",
    "03.jpg",
    "04.jpg",
    "05.jpg"
];

const cuteMessages = [
    "งื้อออ ใจร้ายจัง",
    "อย่ากดปุ่มนี้เลย",
    "เขิลนะ",
    "ปุ่มนี้หนีเก่งมาก",
    "ลองกดเป็นดูสิ 💕"
];

/* ===============================
   ระบบใส่รหัส
================================ */
function pressNum(n) {
    if (input.length < correctPassword.length) {
        input += n;
        updateDisplay();
    }
}

function clearPass() {
    input = input.slice(0, -1);
    updateDisplay();
}

function updateDisplay() {
    passwordDisplay.textContent =
        input.padEnd(correctPassword.length, "_");
}

function checkPass() {
    if (input === correctPassword) {
        lockScreen.style.display = "none";
        loveScreen.style.display = "block";
    } else {
        alert("รหัสไม่ถูกนะงับ");
        input = "";
        updateDisplay();
    }
}

/* ===============================
   ปุ่มไม่เป็นวิ่งหนี
================================ */
function moveNo() {
    noBtn.style.left = Math.random() * 200 + "px";
    noBtn.style.top = Math.random() * 80 + "px";

    cuteText.textContent =
        cuteMessages[Math.floor(Math.random() * cuteMessages.length)];
}

/* ===============================
   กดเป็น
================================ */
function acceptLove() {
    loveScreen.style.display = "none";
    envelopeScreen.style.display = "block";
    envelope.classList.add("open");

    bgm.play();

    setInterval(spawnHeart, 300);
    setInterval(spawnFloatImage, 900);
}

/* ===============================
   หัวใจลอย
================================ */
function spawnHeart() {
    const heart = document.createElement("div");
    heart.className = "heart";
    heart.textContent = "💖";
    heart.style.left = Math.random() * 100 + "vw";

    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 4000);
}

/* ===============================
   รูปลอย
================================ */
function spawnFloatImage() {
    const img = document.createElement("img");
    img.className = "float-img";
    img.src = floatImages[Math.floor(Math.random() * floatImages.length)];
    img.style.left = Math.random() * 80 + "vw";

    document.body.appendChild(img);
    setTimeout(() => img.remove(), 6000);
}