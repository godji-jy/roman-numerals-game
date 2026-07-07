// ชุดข้อมูลจับคู่ (Value เดียวกันคือคู่กัน)
const cardData = [
    { name: '1', value: 1, type: 'arabic' },
    { name: 'I', value: 1, type: 'roman' },
    { name: '5', value: 5, type: 'arabic' },
    { name: 'V', value: 5, type: 'roman' },
    { name: '10', value: 10, type: 'arabic' },
    { name: 'X', value: 10, type: 'roman' },
    { name: '50', value: 50, type: 'arabic' },
    { name: 'L', value: 50, type: 'roman' },
    { name: '100', value: 100, type: 'arabic' },
    { name: 'C', value: 100, type: 'roman' },
    { name: '500', value: 500, type: 'arabic' },
    { name: 'D', value: 500, type: 'roman' },
    { name: '1000', value: 1000, type: 'arabic' },
    { name: 'M', value: 1000, type: 'roman' },
    { name: '9', value: 9, type: 'arabic' },
    { name: 'IX', value: 9, type: 'roman' }
];

let flippedCards = [];
let matchedCount = 0;
let flipCount = 0;
let lockBoard = false;

const gameGrid = document.getElementById('gameGrid');
const flipsDisplay = document.getElementById('flips');
const matchesDisplay = document.getElementById('matches');
const restartBtn = document.getElementById('restartBtn');

// ฟังก์ชันสลับตำแหน่งการ์ด (Shuffle)
function shuffle(array) {
    return array.sort(() => Math.random() - 0.5);
}

// ฟังก์ชันสร้างบอร์ดเกม
function createBoard() {
    gameGrid.innerHTML = '';
    const shuffledCards = shuffle([...cardData]);
    
    shuffledCards.forEach((data, index) => {
        const card = document.createElement('div');
        card.classList.add('card');
        card.dataset.value = data.value;
        card.dataset.index = index;

        card.innerHTML = `
            <div class="card-back">?</div>
            <div class="card-front">${data.name}</div>
        `;

        card.addEventListener('click', flipCard);
        gameGrid.appendChild(card);
    });
}

// ฟังก์ชันพลิกการ์ด
function flipCard() {
    if (lockBoard) return;
    if (this === flippedCards[0]) return; // คลิกซ้ำการ์ดเดิมไม่ได้

    this.classList.add('flipped');
    flippedCards.push(this);

    if (flippedCards.length === 2) {
        flipCount++;
        flipsDisplay.textContent = flipCount;
        checkMatch();
    }
}

// ฟังก์ชันตรวจสอบความถูกต้อง
function checkMatch() {
    const [card1, card2] = flippedCards;
    const isMatch = card1.dataset.value === card2.dataset.value;

    if (isMatch) {
        disableCards();
    } else {
        unflipCards();
    }
}

// ถ้าจับคู่ถูก
function disableCards() {
    flippedCards[0].classList.add('matched');
    flippedCards[1].classList.add('matched');
    
    matchedCount++;
    matchesDisplay.textContent = matchedCount;
    
    resetTurn();

    if (matchedCount === cardData.length / 2) {
        setTimeout(() => {
            alert(`🎉 ยินดีด้วยคุณชนะแล้ว! ใช้จำนวนการพลิกไปทั้งหมด ${flipCount} ครั้ง`);
        }, 500);
    }
}

// ถ้าจับคู่ผิด ให้พลิกกลับ
function unflipCards() {
    lockBoard = true;
    setTimeout(() => {
        flippedCards[0].classList.remove('flipped');
        flippedCards[1].classList.remove('flipped');
        resetTurn();
    }, 1000);
}

function resetTurn() {
    flippedCards = [];
    lockBoard = false;
}

// รีเซ็ตเกมใหม่
function restartGame() {
    flippedCards = [];
    matchedCount = 0;
    flipCount = 0;
    lockBoard = false;
    flipsDisplay.textContent = '0';
    matchesDisplay.textContent = '0';
    createBoard();
}

restartBtn.addEventListener('click', restartGame);

// เริ่มต้นเกมเมื่อโหลดหน้าเว็บ
createBoard();
