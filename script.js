// ===================================
// SCROLL ANIMATIONS & INTERACTIONS
// ===================================

// Navbar scroll effect
const navbar = document.getElementById('navbar');
let lastScrollY = window.scrollY;

window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    // Parallax effect for hero
    parallaxHero();

    // Reveal sections on scroll
    revealOnScroll();
});

// ===================================
// HERO PARALLAX EFFECT
// ===================================
function parallaxHero() {
    const heroVideo = document.querySelector('.hero-video');
    if (heroVideo) {
        const scrolled = window.scrollY;
        const parallaxSpeed = 0.5;
        heroVideo.style.transform = `translateY(${scrolled * parallaxSpeed}px) scale(1)`;
    }
}

// ===================================
// SCROLL REVEAL ANIMATIONS
// ===================================
function revealOnScroll() {
    const elements = document.querySelectorAll('.about-text, .about-image, .menu-card, .testimonial-card');

    elements.forEach((element, index) => {
        const elementTop = element.getBoundingClientRect().top;
        const elementBottom = element.getBoundingClientRect().bottom;
        const windowHeight = window.innerHeight;

        // Reveal when element is 80% visible in viewport
        if (elementTop < windowHeight * 0.8 && elementBottom > 0) {
            // Add staggered delay for menu cards
            if (element.classList.contains('menu-card')) {
                setTimeout(() => {
                    element.classList.add('visible');
                }, index * 100);
            } else {
                element.classList.add('visible');
            }
        }
    });
}

// ===================================
// SMOOTH SCROLL FOR NAVIGATION
// ===================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));

        if (target) {
            const offsetTop = target.offsetTop - 80; // Account for navbar height
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ===================================
// 3D TILT EFFECT FOR MENU CARDS
// ===================================
const menuCards = document.querySelectorAll('.menu-card');

menuCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = (y - centerY) / 10;
        const rotateY = (centerX - x) / 10;

        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
    });

    card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
    });
});

// ===================================
// ABOUT IMAGE PARALLAX ON SCROLL
// ===================================
window.addEventListener('scroll', () => {
    const aboutImageWrapper = document.querySelector('.about-image-wrapper');
    if (aboutImageWrapper) {
        const scrolled = window.scrollY;
        const aboutSection = document.querySelector('.about');
        const aboutTop = aboutSection.offsetTop;
        const aboutHeight = aboutSection.offsetHeight;

        // Only apply parallax when in view
        if (scrolled > aboutTop - window.innerHeight && scrolled < aboutTop + aboutHeight) {
            const parallaxValue = (scrolled - aboutTop) * 0.1;
            aboutImageWrapper.style.transform = `translateY(${parallaxValue}px)`;
        }
    }
});

// ===================================
// CONTACT FORM HANDLING
// ===================================
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Get form values
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const phone = document.getElementById('phone').value;
        const message = document.getElementById('message').value;

        // Simulate form submission
        const submitBtn = contactForm.querySelector('.btn-submit');
        const originalText = submitBtn.textContent;

        submitBtn.textContent = 'Sending...';
        submitBtn.style.opacity = '0.7';
        submitBtn.disabled = true;

        // Simulate API call
        setTimeout(() => {
            submitBtn.textContent = 'Message Sent! ✓';
            submitBtn.style.background = '#4CAF50';

            // Reset form
            contactForm.reset();

            // Reset button after 3 seconds
            setTimeout(() => {
                submitBtn.textContent = originalText;
                submitBtn.style.background = '';
                submitBtn.style.opacity = '1';
                submitBtn.disabled = false;
            }, 3000);
        }, 1500);
    });
}

// ===================================
// INTERSECTION OBSERVER FOR BETTER PERFORMANCE
// ===================================
const observerOptions = {
    threshold: 0.2,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Observe all animated elements
document.querySelectorAll('.about-text, .about-image, .menu-card, .testimonial-card').forEach(el => {
    observer.observe(el);
});

// ===================================
// BUTTON RIPPLE EFFECT
// ===================================
document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('click', function (e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;

        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.classList.add('ripple');

        this.appendChild(ripple);

        setTimeout(() => {
            ripple.remove();
        }, 600);
    });
});

// ===================================
// INITIALIZE ON PAGE LOAD
// ===================================
window.addEventListener('load', () => {
    // Trigger initial scroll reveal
    revealOnScroll();

    // Add loaded class to body for any additional animations
    document.body.classList.add('loaded');
});

// ===================================
// PERFORMANCE OPTIMIZATION
// ===================================
let ticking = false;

function requestTick(callback) {
    if (!ticking) {
        window.requestAnimationFrame(() => {
            callback();
            ticking = false;
        });
        ticking = true;
    }
}

// Optimized scroll handler
window.addEventListener('scroll', () => {
    requestTick(() => {
        parallaxHero();
        revealOnScroll();
    });
}, { passive: true });
