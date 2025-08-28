// Enhanced navigation with smooth transitions
function navigateToMenu() {
    document.body.style.opacity = '0.8';
    setTimeout(() => {
        window.location.href = 'menu.html';
    }, 300);
}

// Direct navigation to ingredients page from home page
function selectDish(dishName) {
    document.body.style.opacity = '0.8';
    setTimeout(() => {
        window.location.href = `ingredients.html?dish=${dishName}`;
    }, 300);
}

// Interactive cursor functionality
function initInteractiveCursor() {
    const cursor = document.getElementById('cursor');
    if (!cursor) return;
    
    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
    });
    
    // Enhance cursor on hover over interactive elements
    const interactiveElements = document.querySelectorAll('button, .food-card, a');
    interactiveElements.forEach(element => {
        element.addEventListener('mouseenter', () => {
            cursor.style.transform = 'scale(2)';
            cursor.style.background = 'radial-gradient(circle, rgba(78, 172, 254, 0.8) 0%, transparent 70%)';
        });
        
        element.addEventListener('mouseleave', () => {
            cursor.style.transform = 'scale(1)';
            cursor.style.background = 'radial-gradient(circle, rgba(255, 107, 107, 0.8) 0%, transparent 70%)';
        });
    });
}

// Advanced particle system
function initParticleSystem() {
    const particleSystem = document.querySelector('.particle-system');
    if (!particleSystem) return;
    
    // Add more dynamic particles
    for (let i = 9; i <= 20; i++) {
        const particle = document.createElement('div');
        particle.className = `particle particle-${i}`;
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 25 + 's';
        particle.style.animationDuration = (20 + Math.random() * 10) + 's';
        particleSystem.appendChild(particle);
    }
}

// Enhanced loading animation with staggered effects
window.addEventListener('load', function() {
    document.body.style.opacity = '0';
    
    setTimeout(() => {
        document.body.style.transition = 'opacity 1s ease-in-out';
        document.body.style.opacity = '1';
        
        // Staggered animation for title words
        const titleWords = document.querySelectorAll('.title-word');
        titleWords.forEach((word, index) => {
            word.style.opacity = '0';
            word.style.transform = 'translateY(50px)';
            setTimeout(() => {
                word.style.transition = 'all 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
                word.style.opacity = '1';
                word.style.transform = 'translateY(0)';
            }, 200 * index);
        });
        
        // Initialize interactive features
        initInteractiveCursor();
        initParticleSystem();
        initAdvancedAnimations();
        
    }, 100);
});

// Advanced animations and micro-interactions
function initAdvancedAnimations() {
    // Food cards enhanced hover effects
    const foodCards = document.querySelectorAll('.food-card');
    foodCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-15px) scale(1.05) rotateY(5deg)';
            this.style.boxShadow = '0 25px 50px rgba(0, 0, 0, 0.3)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1) rotateY(0deg)';
            this.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.2)';
        });
    });
    
    // Enhanced scroll indicator
    const scrollIndicator = document.querySelector('.scroll-indicator');
    if (scrollIndicator) {
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            if (scrolled > 100) {
                scrollIndicator.style.opacity = '0';
                scrollIndicator.style.transform = 'translateX(-50%) translateY(20px)';
            } else {
                scrollIndicator.style.opacity = '1';
                scrollIndicator.style.transform = 'translateX(-50%) translateY(0)';
            }
        });
    }
}

// Enhanced parallax effect for floating spices
window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const spices = document.querySelectorAll('.spice');
    
    spices.forEach((spice, index) => {
        const speed = 0.3 + (index * 0.05);
        const rotation = scrolled * 0.1;
        spice.style.transform = `translateY(${scrolled * speed}px) rotate(${rotation}deg)`;
    });
    
    // Parallax for particles
    const particles = document.querySelectorAll('.particle');
    particles.forEach((particle, index) => {
        const speed = 0.1 + (index * 0.02);
        particle.style.transform = `translateY(${scrolled * speed}px)`;
    });
});

// Enhanced ripple effect on button click
function createRipple(event) {
    const button = event.currentTarget;
    const ripple = document.createElement('span');
    const rect = button.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;
    
    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';
    ripple.classList.add('ripple');
    
    // Enhanced ripple styling
    ripple.style.position = 'absolute';
    ripple.style.borderRadius = '50%';
    ripple.style.background = 'rgba(255, 255, 255, 0.6)';
    ripple.style.transform = 'scale(0)';
    ripple.style.animation = 'ripple 0.6s linear';
    ripple.style.pointerEvents = 'none';
    
    button.appendChild(ripple);
    
    setTimeout(() => {
        ripple.remove();
    }, 600);
}

// Add enhanced interactions to elements
document.addEventListener('DOMContentLoaded', function() {
    const menuButton = document.querySelector('.menu-button');
    if (menuButton) {
        menuButton.addEventListener('click', createRipple);
        
        // Add button press effect
        menuButton.addEventListener('mousedown', function() {
            this.style.transform = 'translateY(-4px) scale(1.02)';
        });
        
        menuButton.addEventListener('mouseup', function() {
            this.style.transform = 'translateY(-8px) scale(1.05)';
        });
    }
    
    // Add CSS for ripple animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes ripple {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
        
        .menu-button {
            position: relative;
            overflow: hidden;
        }
    `;
    document.head.appendChild(style);
});

// Smooth scroll behavior
document.documentElement.style.scrollBehavior = 'smooth';

// Performance optimization for animations
function optimizeAnimations() {
    // Reduce animations on slower devices
    if (navigator.hardwareConcurrency && navigator.hardwareConcurrency < 4) {
        document.body.classList.add('reduced-motion');
    }
}

// Initialize performance optimizations
document.addEventListener('DOMContentLoaded', optimizeAnimations);

// Add click ripple effect to menu button
document.querySelector('.menu-button').addEventListener('click', function(e) {
    const button = e.currentTarget;
    const ripple = document.createElement('span');
    const rect = button.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;
    
    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';
    ripple.classList.add('ripple');
    
    button.appendChild(ripple);
    
    setTimeout(() => {
        ripple.remove();
    }, 600);
});

// Add CSS for ripple effect
const style = document.createElement('style');
style.textContent = `
    .menu-button {
        position: relative;
        overflow: hidden;
    }
    
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.6);
        transform: scale(0);
        animation: ripple-animation 0.6s linear;
        pointer-events: none;
    }
    
    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);
