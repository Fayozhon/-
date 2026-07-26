// Countdown Timer for 27.06.2027 (Month is 0-indexed, so 5 is June)
const countdownDate = new Date(2027, 5, 27).getTime();

const x = setInterval(function() {
    const now = new Date().getTime();
    const distance = countdownDate - now;

    if (distance < 0) {
        clearInterval(x);
        document.getElementById("days").innerHTML = "00";
        document.getElementById("hours").innerHTML = "00";
        document.getElementById("minutes").innerHTML = "00";
        document.getElementById("seconds").innerHTML = "00";
        return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    // Add leading zero
    document.getElementById("days").innerHTML = days < 10 ? "0" + days : days;
    document.getElementById("hours").innerHTML = hours < 10 ? "0" + hours : hours;
    document.getElementById("minutes").innerHTML = minutes < 10 ? "0" + minutes : minutes;
    document.getElementById("seconds").innerHTML = seconds < 10 ? "0" + seconds : seconds;
}, 1000);

// Generate floating hearts background
function createHearts() {
    const heartsContainer = document.getElementById('floating-hearts');
    const colors = ['#ff4d6d', '#c9184a', '#ffb3c1'];
    const heartCount = window.innerWidth < 768 ? 10 : 25; // Less hearts on mobile
    
    for (let i = 0; i < heartCount; i++) {
        const heart = document.createElement('div');
        heart.classList.add('heart');
        
        // Random positioning and styling
        const leftPos = Math.random() * 100;
        const delay = Math.random() * 15;
        const duration = 12 + Math.random() * 15;
        const size = 0.4 + Math.random() * 0.8;
        const color = colors[Math.floor(Math.random() * colors.length)];
        
        heart.style.left = `${leftPos}%`;
        heart.style.animationDelay = `${delay}s`;
        heart.style.animationDuration = `${duration}s`;
        heart.style.transform = `scale(${size}) rotate(45deg)`;
        
        // The color needs to be applied to the pseudo-elements as well
        // We'll set a CSS variable on the element to inherit
        heart.style.setProperty('--heart-color', color);
        heart.style.background = color;
        
        heartsContainer.appendChild(heart);
    }
}

// Update CSS rules for pseudo-elements dynamically or just rely on inherit
// The CSS is already set to `background: inherit;` for pseudo-elements, so this should work perfectly.

document.addEventListener('DOMContentLoaded', createHearts);

// Running away button logic
const btnYes = document.getElementById('btnYes');
const btnNo = document.getElementById('btnNo');
const gameResult = document.getElementById('gameResult');

function moveButton(btn) {
    // Make it jump wildly across the screen
    const maxX = window.innerWidth - btn.clientWidth - 20;
    const maxY = window.innerHeight - btn.clientHeight - 20;
    
    // Calculate random position relative to current position
    const x = (Math.random() * maxX) - (maxX / 2);
    const y = (Math.random() * 300) - 150; // Jump up or down by 150px
    
    btn.style.transform = `translate(${x}px, ${y}px)`;
}

if (btnYes) {
    btnYes.addEventListener('mouseover', function() {
        moveButton(this);
    });
    
    // Fallback for mobile tap
    btnYes.addEventListener('touchstart', function(e) {
        e.preventDefault(); // Prevent click
        moveButton(this);
    }, {passive: false});
}

if (btnNo) {
    btnNo.addEventListener('click', function() {
        if (gameResult) {
            gameResult.classList.remove('hidden');
        }
        if (btnYes) {
            btnYes.style.display = 'none';
        }
        this.style.display = 'none';
    });
}
