// CodeCraft Hackathon 2025 - Interactive Features

// Event data
const eventData = {
    registrationDeadline: new Date('2025-10-10T23:59:59'),
    eventStart: new Date('2025-10-15T00:00:00'),
    eventEnd: new Date('2025-10-17T23:59:59')
};

// DOM Elements
const countdownElements = {
    days: document.getElementById('days'),
    hours: document.getElementById('hours'),
    minutes: document.getElementById('minutes')
};

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initCountdownTimer();
    initSmoothScrolling();
    initScrollAnimations();
    initNavigationHighlighting();
    
    // Add some interactive feedback
    console.log('🚀 CodeCraft Hackathon 2025 - Ready to Code!');
});

// Countdown Timer Functionality
function initCountdownTimer() {
    updateCountdown();
    // Update every minute
    setInterval(updateCountdown, 60000);
}

function updateCountdown() {
    const now = new Date().getTime();
    const deadline = eventData.registrationDeadline.getTime();
    const timeLeft = deadline - now;
    
    if (timeLeft > 0) {
        const days = Math.floor(timeLeft / (1000 * 60 * 60 * 24));
        const hours = Math.floor((timeLeft % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((timeLeft % (1000 * 60 * 60)) / (1000 * 60));
        
        // Update countdown display
        if (countdownElements.days) countdownElements.days.textContent = days.toString().padStart(2, '0');
        if (countdownElements.hours) countdownElements.hours.textContent = hours.toString().padStart(2, '0');
        if (countdownElements.minutes) countdownElements.minutes.textContent = minutes.toString().padStart(2, '0');
        
        // Add urgency styling if less than 24 hours left
        const countdownContainer = document.getElementById('countdown');
        if (countdownContainer) {
            if (timeLeft < 24 * 60 * 60 * 1000) {
                countdownContainer.style.color = '#ff5459';
                countdownContainer.style.animation = 'pulse 1s infinite';
            }
        }
    } else {
        // Registration deadline has passed
        if (countdownElements.days) countdownElements.days.textContent = '00';
        if (countdownElements.hours) countdownElements.hours.textContent = '00';
        if (countdownElements.minutes) countdownElements.minutes.textContent = '00';
        
        // Update the badge text
        const countdownLabel = document.querySelector('.countdown-label');
        if (countdownLabel) {
            countdownLabel.textContent = 'Registration closed';
        }
    }
}

// Smooth Scrolling Navigation
function initSmoothScrolling() {
    // Handle navigation links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const navHeight = document.querySelector('.nav').offsetHeight;
                const targetPosition = targetSection.offsetTop - navHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Scroll to specific sections (called by buttons)
function scrollToDetails() {
    const detailsSection = document.getElementById('details');
    if (detailsSection) {
        const navHeight = document.querySelector('.nav').offsetHeight;
        const targetPosition = detailsSection.offsetTop - navHeight - 20;
        
        window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
        });
    }
}

function scrollToRegister() {
    const registerSection = document.getElementById('register');
    if (registerSection) {
        const navHeight = document.querySelector('.nav').offsetHeight;
        const targetPosition = registerSection.offsetTop - navHeight - 20;
        
        window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
        });
    }
}

// Navigation highlighting based on scroll position
function initNavigationHighlighting() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    function highlightNavigation() {
        const scrollPos = window.scrollY + 100;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                // Remove active class from all nav links
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    link.style.color = 'rgba(255, 255, 255, 0.8)';
                });
                
                // Add active class to current section's nav link
                const activeLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
                if (activeLink) {
                    activeLink.classList.add('active');
                    activeLink.style.color = '#06b6d4';
                }
            }
        });
    }
    
    window.addEventListener('scroll', highlightNavigation);
    highlightNavigation(); // Run once on load
}

// Scroll animations for cards and elements
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                
                // Add staggered animation for cards in grids
                if (entry.target.classList.contains('detail-card') || 
                    entry.target.classList.contains('highlight-card') || 
                    entry.target.classList.contains('track-card')) {
                    
                    const cards = entry.target.parentElement.children;
                    Array.from(cards).forEach((card, index) => {
                        setTimeout(() => {
                            card.style.opacity = '1';
                            card.style.transform = 'translateY(0)';
                        }, index * 100);
                    });
                }
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    const animatedElements = document.querySelectorAll('.detail-card, .highlight-card, .track-card, .section-title');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// Registration functionality
function handleRegistration() {
    // Check if registration is still open
    const now = new Date().getTime();
    const deadline = eventData.registrationDeadline.getTime();
    
    if (now > deadline) {
        showNotification('Registration deadline has passed!', 'error');
        return;
    }
    
    // Simulate registration process
    showNotification('Redirecting to registration...', 'info');
    
    // In a real application, this would redirect to the registration form
    setTimeout(() => {
        showNotification('Registration form would open here!', 'success');
        // window.open('https://registration-link.com', '_blank');
    }, 1000);
    
    // Track registration click (analytics simulation)
    trackEvent('registration_click', {
        timestamp: new Date().toISOString(),
        source: 'cta_button'
    });
}

// Notification system
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification--${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span class="notification-icon">${getNotificationIcon(type)}</span>
            <span class="notification-message">${message}</span>
            <button class="notification-close" onclick="this.parentElement.parentElement.remove()">×</button>
        </div>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 80px;
        right: 20px;
        background: var(--color-surface);
        border: 1px solid var(--color-card-border);
        border-radius: var(--radius-lg);
        padding: 16px 20px;
        box-shadow: var(--shadow-lg);
        z-index: 1001;
        max-width: 350px;
        animation: slideInRight 0.3s ease;
        font-family: var(--font-family-primary);
    `;
    
    // Add to page
    document.body.appendChild(notification);
    
    // Auto-remove after 5 seconds
    setTimeout(() => {
        if (notification.parentElement) {
            notification.style.animation = 'slideOutRight 0.3s ease';
            setTimeout(() => notification.remove(), 300);
        }
    }, 5000);
}

function getNotificationIcon(type) {
    const icons = {
        success: '✅',
        error: '❌',
        warning: '⚠️',
        info: 'ℹ️'
    };
    return icons[type] || icons.info;
}

// Analytics simulation
function trackEvent(eventName, data = {}) {
    console.log(`📊 Event tracked: ${eventName}`, data);
    // In a real application, this would send to analytics service
    // Example: gtag('event', eventName, data);
}

// Enhanced button interactions
document.addEventListener('DOMContentLoaded', function() {
    // Add ripple effect to buttons
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            createRippleEffect(e, this);
        });
    });
    
    // Add hover sounds simulation (visual feedback)
    const interactiveElements = document.querySelectorAll('.btn, .nav-link, .card');
    interactiveElements.forEach(element => {
        element.addEventListener('mouseenter', function() {
            this.style.transition = 'all 0.2s ease';
        });
    });
});

// Ripple effect for buttons
function createRippleEffect(event, element) {
    const ripple = document.createElement('span');
    const rect = element.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;
    
    ripple.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        left: ${x}px;
        top: ${y}px;
        background: rgba(255, 255, 255, 0.3);
        border-radius: 50%;
        pointer-events: none;
        animation: ripple 0.6s ease-out;
    `;
    
    element.style.position = 'relative';
    element.style.overflow = 'hidden';
    element.appendChild(ripple);
    
    setTimeout(() => {
        ripple.remove();
    }, 600);
}

// Dynamic background effects
function initDynamicBackground() {
    const hero = document.querySelector('.hero');
    if (!hero) return;
    
    let mouseX = 0;
    let mouseY = 0;
    
    hero.addEventListener('mousemove', function(e) {
        const rect = hero.getBoundingClientRect();
        mouseX = (e.clientX - rect.left) / rect.width;
        mouseY = (e.clientY - rect.top) / rect.height;
        
        // Update background gradient based on mouse position
        const shapes = hero.querySelectorAll('.shape');
        shapes.forEach((shape, index) => {
            const moveX = (mouseX - 0.5) * 20 * (index + 1);
            const moveY = (mouseY - 0.5) * 20 * (index + 1);
            shape.style.transform = `translate(${moveX}px, ${moveY}px)`;
        });
    });
}

// Initialize dynamic effects when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initDynamicBackground();
});

// Share functionality simulation
function shareEvent() {
    if (navigator.share) {
        navigator.share({
            title: 'CodeCraft Hackathon 2025',
            text: 'Join me at CodeCraft Hackathon 2025! 48 hours of coding, ₹5,00,000 prize pool, and amazing networking opportunities.',
            url: window.location.href
        });
    } else {
        // Fallback: copy link to clipboard
        navigator.clipboard.writeText(window.location.href).then(() => {
            showNotification('Link copied to clipboard!', 'success');
        });
    }
    
    trackEvent('event_shared', {
        method: navigator.share ? 'native_share' : 'clipboard',
        url: window.location.href
    });
}

// Add CSS animations for notifications
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
    
    @keyframes ripple {
        from {
            transform: scale(0);
            opacity: 1;
        }
        to {
            transform: scale(1);
            opacity: 0;
        }
    }
    
    .notification-content {
        display: flex;
        align-items: center;
        gap: 12px;
    }
    
    .notification-close {
        background: none;
        border: none;
        font-size: 18px;
        cursor: pointer;
        color: var(--color-text-secondary);
        margin-left: auto;
        padding: 0;
        width: 20px;
        height: 20px;
        display: flex;
        align-items: center;
        justify-content: center;
    }
    
    .notification-close:hover {
        color: var(--color-text);
    }
`;
document.head.appendChild(style);

// Performance optimization: Lazy load heavy animations
let animationsLoaded = false;

function loadAnimations() {
    if (animationsLoaded) return;
    animationsLoaded = true;
    
    // Add more complex animations here if needed
    console.log('🎨 Enhanced animations loaded');
}

// Load animations when user starts interacting
document.addEventListener('scroll', loadAnimations, { once: true });
document.addEventListener('mousemove', loadAnimations, { once: true });

// Debug mode for development
if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
    console.log('🔧 Debug mode active');
    window.hackathonDebug = {
        eventData,
        countdownElements,
        updateCountdown,
        showNotification,
        trackEvent
    };
}