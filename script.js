// Navigation Background Change on Scroll
const nav = document.querySelector('nav');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        nav.style.background = 'rgba(5, 5, 16, 0.8)';
        nav.style.padding = '10px 30px';
    } else {
        nav.style.background = 'rgba(255, 255, 255, 0.05)';
        nav.style.padding = '15px 40px';
    }
});

// Scroll Reveal Observer
const revealElements = document.querySelectorAll('section, .about-card, .service-item, .project-item');

const revealCallback = (entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in');
            observer.unobserve(entry.target);
        }
    });
};

const revealObserver = new IntersectionObserver(revealCallback, {
    threshold: 0.15
});

revealElements.forEach(el => {
    // Hide initially
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'all 0.8s ease-out';
    revealObserver.observe(el);
});

// Update the reveal logic to play with the CSS class
document.styleSheets[0].insertRule(`
    .reveal-active {
        opacity: 1 !important;
        transform: translateY(0) !important;
    }
`, 0);

const activeReveal = (entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('reveal-active');
        }
    });
};

const activeObserver = new IntersectionObserver(activeReveal, {
    threshold: 0.1
});

revealElements.forEach(el => activeObserver.observe(el));

// Form Submission (Simulated)
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = contactForm.querySelector('button');
        const originalText = btn.innerText;
        btn.innerText = 'Sending...';
        btn.disabled = true;

        setTimeout(() => {
            btn.innerText = 'Message Sent!';
            btn.style.background = 'var(--accent-blue)';
            contactForm.reset();

            setTimeout(() => {
                btn.innerText = originalText;
                btn.style.background = 'var(--gradient-1)';
                btn.disabled = false;
            }, 3000);
        }, 1500);
    });
}
