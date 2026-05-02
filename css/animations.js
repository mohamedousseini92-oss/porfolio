// Page Load Animation
window.addEventListener('load', () => {
    document.body.style.opacity = '1';
});

// Parallax effect for hero section
window.addEventListener('scroll', () => {
    const heroSection = document.querySelector('.hero');
    if (heroSection) {
        const scrollY = window.scrollY;
        heroSection.style.backgroundPosition = `0 ${scrollY * 0.5}px`;
    }
});

// Gradient text animation
const gradientTexts = document.querySelectorAll('.text-gradient');

// Add mouse move effect to floating cards
const floatingCards = document.querySelectorAll('.floating-card');
document.addEventListener('mousemove', (e) => {
    const mouseX = e.clientX / window.innerWidth;
    const mouseY = e.clientY / window.innerHeight;

    floatingCards.forEach((card, index) => {
        const moveX = (mouseX - 0.5) * 20 * (index + 1);
        const moveY = (mouseY - 0.5) * 20 * (index + 1);
        
        card.style.transform = `translate(${moveX}px, ${moveY}px)`;
    });
});

// Typewriter effect (optional, for special text)
function typewriterEffect(element, text, speed = 50) {
    let index = 0;
    element.textContent = '';

    function type() {
        if (index < text.length) {
            element.textContent += text.charAt(index);
            index++;
            setTimeout(type, speed);
        }
    }

    type();
}

// Add counter animation for stats
function animateCounter(element, target, duration = 2000) {
    let current = 0;
    const increment = target / (duration / 16); // 60fps
    
    const counter = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target;
            clearInterval(counter);
        } else {
            element.textContent = Math.floor(current);
        }
    }, 16);
}

// Trigger counters when stats are visible
const stats = document.querySelectorAll('.stat-number');
const observerOptions = {
    threshold: 0.5
};

const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.dataset.animated) {
            const text = entry.target.textContent;
            const numberMatch = text.match(/\d+/);
            if (numberMatch) {
                animateCounter(entry.target, parseInt(numberMatch[0]));
                entry.target.dataset.animated = 'true';
            }
        }
    });
}, observerOptions);

stats.forEach(stat => statsObserver.observe(stat));

// Cursor glow effect (premium effect)
document.addEventListener('mousemove', (e) => {
    const cursorGlow = document.createElement('div');
    cursorGlow.className = 'cursor-glow';
    cursorGlow.style.cssText = `
        position: fixed;
        left: ${e.clientX - 10}px;
        top: ${e.clientY - 10}px;
        width: 20px;
        height: 20px;
        background: radial-gradient(circle, rgba(0, 212, 255, 0.3) 0%, transparent 70%);
        border-radius: 50%;
        pointer-events: none;
        z-index: 9999;
    `;
    
    document.body.appendChild(cursorGlow);
    
    setTimeout(() => {
        cursorGlow.remove();
    }, 100);
});

// Navbar scroll effect
let lastScrollTop = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    
    if (scrollTop > 100) {
        navbar.style.background = 'rgba(10, 14, 39, 0.95)';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 212, 255, 0.1)';
    } else {
        navbar.style.background = 'rgba(10, 14, 39, 0.8)';
        navbar.style.boxShadow = 'none';
    }
    
    lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
});

console.log('Animations loaded successfully!');