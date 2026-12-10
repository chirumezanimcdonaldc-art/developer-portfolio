// Mobile Navigation Toggle
document.addEventListener('DOMContentLoaded', () => {
    // Mobile navigation toggle
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    const setExpanded = (expanded) => {
        if (hamburger) hamburger.setAttribute('aria-expanded', expanded ? 'true' : 'false');
    };

    const closeMenu = () => {
        if (!hamburger || !navMenu) return;
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
        setExpanded(false);
    };

    if (hamburger && navMenu) {
        // Toggle on button click
        hamburger.addEventListener('click', () => {
            const isActive = !hamburger.classList.contains('active');
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
            setExpanded(isActive);
        });

        // Close when clicking a nav link
        document.querySelectorAll('.nav-link').forEach((link) => {
            link.addEventListener('click', () => closeMenu());
        });

        // Close on Escape
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                closeMenu();
            }
        });

        // Reset menu state on resize to desktop
        window.addEventListener('resize', () => {
            if (window.innerWidth > 1024) {
                closeMenu();
            }
        });
    }
});

// Keep scroll-driven UI updates to at most one pass per animation frame.
const navbar = document.querySelector('.navbar');
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');
let scrollUpdateScheduled = false;

window.addEventListener('scroll', () => {
    if (scrollUpdateScheduled) return;
    scrollUpdateScheduled = true;

    window.requestAnimationFrame(() => {
        if (navbar) {
            navbar.style.background = window.scrollY > 100
                ? 'rgba(10, 10, 10, 0.98)'
                : 'rgba(10, 10, 10, 0.95)';
        }

        let currentSection = '';
        sections.forEach(section => {
            if (window.scrollY >= section.offsetTop - 200) {
                currentSection = section.id;
            }
        });

        navLinks.forEach(link => {
            link.classList.toggle('active', link.getAttribute('href') === `#${currentSection}`);
        });
        scrollUpdateScheduled = false;
    });
}, { passive: true });

// Reveal-on-scroll animations (no-JS / fail-safe: content stays visible by default).
// Elements are only hidden via JS just before observing, and force-revealed
// after a timeout so a slow observer never leaves the page blank.
const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};;

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            observer.unobserve(entry.target);
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for scroll animations
// Fail-safe: if IntersectionObserver is missing or slow, content remains visible.
document.addEventListener('DOMContentLoaded', () => {
    if (reduceMotion || !('IntersectionObserver' in window)) return;
    // Add animation classes to elements
    const animatedElements = document.querySelectorAll('.project-card, .skill-category, .about-content, .contact-content');
    
    animatedElements.forEach(el => {
        const rect = el.getBoundingClientRect();
        const inView = rect.top < window.innerHeight && rect.bottom > 0;
        if (inView) return; // already visible: leave it visible
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
    // Safety net: never leave content hidden longer than 2.5s
    setTimeout(() => {
        animatedElements.forEach(el => {
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        });
    }, 2500);
});

const yearElement = document.getElementById('current-year');
if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}

// Disabled parallax effect for better stability
// window.addEventListener('scroll', () => {
//     const scrolled = window.pageYOffset;
//     const hero = document.querySelector('.hero');
//     const heroContent = document.querySelector('.hero-content');
//     
//     if (hero && heroContent) {
//         heroContent.style.transform = `translateY(${scrolled * 0.5}px)`;
//     }
// });

// Skills animation on scroll
const skillItems = document.querySelectorAll('.skill-item');
const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            skillObserver.unobserve(entry.target);
            setTimeout(() => {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0) scale(1)';
            }, index * 100);
        }
    });
}, { threshold: 0.5 });

if (reduceMotion || !('IntersectionObserver' in window)) {
    // Leave skill items fully visible when animations are off / unsupported.
} else {
skillItems.forEach(item => {
    const rect = item.getBoundingClientRect();
    const inView = rect.top < window.innerHeight && rect.bottom > 0;
    if (inView) return;
    item.style.opacity = '0';
    item.style.transform = 'translateY(20px) scale(0.9)';
    item.style.transition = 'all 0.5s ease';
    skillObserver.observe(item);
});
setTimeout(() => {
    skillItems.forEach(item => {
        item.style.opacity = '1';
        item.style.transform = 'translateY(0) scale(1)';
    });
}, 2500);
}

// Contact form handling
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(contactForm);
        const name = formData.get('name');
        const email = formData.get('email');
        const subject = formData.get('subject');
        const message = formData.get('message');
        
        // Simple validation
        if (!name || !email || !subject || !message) {
            showNotification('Please fill in all fields', 'error');
            return;
        }
        
        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            showNotification('Please enter a valid email address', 'error');
            return;
        }
        
        // Simulate form submission
        showNotification('Message sent successfully! I\'ll get back to you soon.', 'success');
        contactForm.reset();
    });
}

// Notification system
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notification => notification.remove());
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // Add styles
    Object.assign(notification.style, {
        position: 'fixed',
        top: '20px',
        right: '20px',
        padding: '15px 20px',
        borderRadius: '8px',
        color: 'white',
        fontWeight: '500',
        zIndex: '10000',
        transform: 'translateX(100%)',
        transition: 'transform 0.3s ease',
        maxWidth: '300px',
        wordWrap: 'break-word'
    });
    
    // Set background color based on type
    switch (type) {
        case 'success':
            notification.style.background = 'linear-gradient(135deg, #10b981, #059669)';
            break;
        case 'error':
            notification.style.background = 'linear-gradient(135deg, #ef4444, #dc2626)';
            break;
        default:
            notification.style.background = 'linear-gradient(135deg, #3b82f6, #2563eb)';
    }
    
    // Add to DOM
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Remove after 5 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 5000);
}

// Add CSS for active nav link
const style = document.createElement('style');
style.textContent = `
    .nav-link.active {
        color: #3b82f6 !important;
    }
    .nav-link.active::after {
        width: 100% !important;
    }
`;
document.head.appendChild(style);

// Smooth reveal animation for stats
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            statsObserver.unobserve(entry.target);
            const statNumber = entry.target.querySelector('h3');
            const finalNumber = statNumber.textContent;
            
            // Extract number from text (e.g., "50+" -> 50)
            const numericValue = parseInt(finalNumber.replace(/\D/g, ''));
            const suffix = finalNumber.replace(/\d/g, '');
            
            let currentNumber = 0;
            const increment = numericValue / 50; // 50 steps
            
            const counter = setInterval(() => {
                currentNumber += increment;
                if (currentNumber >= numericValue) {
                    statNumber.textContent = finalNumber;
                    clearInterval(counter);
                } else {
                    statNumber.textContent = Math.floor(currentNumber) + suffix;
                }
            }, 30);
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('.stat').forEach(stat => {
    statsObserver.observe(stat);
});

