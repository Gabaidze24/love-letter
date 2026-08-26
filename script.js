const yesBtn = document.getElementById('yes-btn');
const noBtn = document.getElementById('no-btn');
const questionText = document.getElementById('question-txt');

let noCount = 0;
const messages = [
    "nah that's not right...",
    "try again 😭",
    "be serious...",
    "okay now you're just playing...",
    "okay last chance..."
];

noBtn.addEventListener('click', () => {
    if (noCount < messages.length) {
        questionText.innerText = messages[noCount];
    } else {
        questionText.innerText = "okay last chance...";
    }

    noCount++;

    // YES იზრდება
    const yesSize = parseFloat(window.getComputedStyle(yesBtn).fontSize);
    yesBtn.style.fontSize = (yesSize * 1.3) + "px";
    yesBtn.style.padding = "15px 35px";

    // NO პატარავდება
    const noSize = parseFloat(window.getComputedStyle(noBtn).fontSize);
    const newNoSize = Math.max(noSize * 0.75, 8); // 8px-ზე ნაკლებად აღარ პატარავდება
    noBtn.style.fontSize = newNoSize + "px";
    noBtn.style.padding = "6px 12px";
});

yesBtn.addEventListener('click', () => {
    switchScreen('question-screen', 'gifts-screen');
});

function switchScreen(fromId, toId) {
    document.querySelectorAll('.screen').forEach(screen => screen.classList.remove('active'));
    document.getElementById(toId).classList.add('active');
}

function openGift(giftNumber) {
    switchScreen('gifts-screen', 'gift-' + giftNumber + '-screen');
}

function showGifts() {
    document.querySelectorAll('.screen').forEach(screen => screen.classList.remove('active'));
    document.getElementById('gifts-screen').classList.add('active');
}