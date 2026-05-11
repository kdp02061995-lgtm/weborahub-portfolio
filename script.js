// Navigation active state
const navLinks = document.querySelectorAll('.nav-menu a');
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});

// Hamburger Menu Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close menu when link is clicked
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Intersection Observer for scroll-triggered reveals
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

const reveals = document.querySelectorAll('.reveal');
reveals.forEach(element => {
    observer.observe(element);
});

// Skill progress bar animation
const skillsSection = document.querySelector('.skills');
let skillsAnimated = false;

const skillsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !skillsAnimated) {
            const skillItems = document.querySelectorAll('.skill-item');
            skillItems.forEach((item, index) => {
                setTimeout(() => {
                    item.style.opacity = '1';
                    item.style.animation = 'fadeUp 0.8s ease forwards';
                }, index * 50);
            });
            skillsAnimated = true;
        }
    });
}, observerOptions);

if (skillsSection) {
    skillsObserver.observe(skillsSection);
}

// Parallax effect for hero section
window.addEventListener('scroll', () => {
    const hero = document.querySelector('.hero');
    const parallaxOffset = window.pageYOffset * 0.5;
    hero.style.backgroundPosition = `0px ${parallaxOffset}px`;
});

// Smooth scroll behavior
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Floating animation for hero bg
const heroBg = document.querySelector('.hero-bg::before');
if (heroBg) {
    setInterval(() => {
        heroBg.style.animation = 'float 8s ease-in-out infinite';
    }, 8000);
}

// Add scroll event listener for navbar transparency
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.pageYOffset > 100) {
        navbar.style.borderBottomColor = 'rgba(185, 219, 220, 0.2)';
    } else {
        navbar.style.borderBottomColor = 'rgba(185, 219, 220, 0.1)';
    }
});

// Stagger animation for reveal elements
const staggerReveal = (selector) => {
    const elements = document.querySelectorAll(selector);
    elements.forEach((element, index) => {
        element.style.animationDelay = `${index * 0.1}s`;
    });
};

// Initialize stagger animations
staggerReveal('.service-card');
staggerReveal('.marketing-card');
staggerReveal('.dev-card');
staggerReveal('.branding-card');
staggerReveal('.benefit-card');
staggerReveal('.showcase-card');
staggerReveal('.project-item');
staggerReveal('.timeline-item');

// Hover effects for interactive elements
document.querySelectorAll('.service-card, .marketing-card, .dev-card, .branding-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transition = 'all 0.3s ease';
    });
});

// Add touch support for mobile
let touchStartX = 0;
let touchEndX = 0;

function handleSwipe() {
    if (touchEndX < touchStartX - 50) {
        // Swiped left
    }
    if (touchEndX > touchStartX + 50) {
        // Swiped right
    }
}

document.addEventListener('touchstart', e => {
    touchStartX = e.changedTouches[0].screenX;
}, false);

document.addEventListener('touchend', e => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
}, false);

// Initialize on page load
window.addEventListener('load', () => {
    console.log('Webora Hub Portfolio loaded successfully');
});
