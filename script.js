// --- Page Navigation with Smooth Transition ---
function nextPage(pageNum) {
    const current = document.querySelector('.page.active');
    const next = document.getElementById(`page-${pageNum}`);

    if (current) {
        current.classList.remove('active');
        current.classList.add('exit');
        
        // Wait for exit animation to finish
        setTimeout(() => {
            current.classList.remove('exit');
            // Ensure scroll resets to top for next page
            if (next) next.scrollTop = 0; 
        }, 500);
    }

    // Small delay to allow exit to start
    setTimeout(() => {
        if (next) {
            next.classList.add('active');
        }
    }, 100);
    
    // Trigger confetti
    createBurst(window.innerWidth / 2, window.innerHeight / 2);
}

// --- Floating Hearts (Baby Pink Theme) ---
function initFloatingHearts() {
    const container = document.getElementById('floating-hearts-container');
    const symbols = ['❤️', '💖', '🌸', '✨']; 
    
    setInterval(() => {
        const heart = document.createElement('div');
        heart.innerText = symbols[Math.floor(Math.random() * symbols.length)];
        heart.style.position = 'absolute';
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.bottom = '-50px';
        const size = Math.random() * 1 + 0.5;
        heart.style.fontSize = size + 'rem';
        heart.style.opacity = Math.random() * 0.5 + 0.2;
        
        // BABY PINK COLORS
        heart.style.color = Math.random() > 0.5 ? '#FFB7CE' : '#FF69B4';
        
        heart.style.animation = `floatUp ${Math.random() * 5 + 8}s linear`;
        container.appendChild(heart);

        setTimeout(() => { heart.remove(); }, 13000);
    }, 800);
}

// Add Float Animation
const styleSheet = document.createElement("style");
styleSheet.innerText = `
@keyframes floatUp {
    0% { transform: translateY(0) rotate(0deg); opacity: 0; }
    20% { opacity: 0.8; }
    100% { transform: translateY(-110vh) rotate(360deg); opacity: 0; }
}`;
document.head.appendChild(styleSheet);

// --- Simple Confetti ---
function createBurst(x, y) {
    for (let i = 0; i < 20; i++) {
        const p = document.createElement('div');
        p.style.position = 'fixed';
        p.style.left = x + 'px';
        p.style.top = y + 'px';
        p.style.width = '6px';
        p.style.height = '6px';
        p.style.backgroundColor = '#FFB7CE';
        p.style.borderRadius = '50%';
        p.style.zIndex = '1000';
        document.body.appendChild(p);

        const angle = Math.random() * Math.PI * 2;
        const velocity = Math.random() * 5 + 2;
        let tx = Math.cos(angle) * velocity;
        let ty = Math.sin(angle) * velocity;
        
        const anim = setInterval(() => {
            tx *= 0.95; ty *= 0.95; ty += 0.2;
            p.style.left = (parseFloat(p.style.left) + tx) + 'px';
            p.style.top = (parseFloat(p.style.top) + ty) + 'px';
            p.style.opacity = parseFloat(p.style.opacity || 1) - 0.02;
            
            if (p.style.opacity <= 0) {
                clearInterval(anim);
                p.remove();
            }
        }, 16);
    }
}

function celebrate() {
    setInterval(() => {
        createBurst(Math.random() * window.innerWidth, Math.random() * window.innerHeight);
    }, 200);
    alert("Love you!!! 💖");
}

initFloatingHearts();