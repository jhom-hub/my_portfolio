// navbar toggler
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// Close menu when a link is clicked on mobile
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});

// Copy email address button
const copyEmailBtn = document.getElementById('copyEmailBtn');

if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', () => {
        const email = copyEmailBtn.getAttribute('data-email');
        const originalHTML = copyEmailBtn.innerHTML;

        const showCopied = () => {
            copyEmailBtn.textContent = 'Email Copied!';
            setTimeout(() => {
                copyEmailBtn.innerHTML = originalHTML;
                feather.replace();
            }, 2000);
        };

        // Modern Clipboard API (works on HTTPS / localhost)
        if (navigator.clipboard && window.isSecureContext) {
            navigator.clipboard.writeText(email)
                .then(showCopied)
                .catch(() => fallbackCopy(email, showCopied));
        } else {
            // Fallback for file:/// or older browsers
            fallbackCopy(email, showCopied);
        }
    });
}

function fallbackCopy(text, onSuccess) {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();

    try {
        if (document.execCommand('copy')) {
            onSuccess();
        }
    } catch (err) {
        console.error('Failed to copy email:', err);
    } finally {
        document.body.removeChild(textarea);
    }
}

// ================= SCROLL REVEAL ANIMATIONS =================
document.addEventListener('DOMContentLoaded', () => {
    // 1. Hero left/right intro
    const heroLeft = document.querySelector('#home .col-lg-6:first-child');
    const heroRight = document.querySelector('#home .col-lg-6:last-child');
    if (heroLeft) heroLeft.classList.add('reveal-left');
    if (heroRight) heroRight.classList.add('reveal-right');

    // 2. General elements to fade & slide up
    const revealSelectors = [
        '.section-header',
        '.about-bio',
        '.currently-learning',
        '.stat-card',
        '.timeline-card',
        '.skill-card',
        '.project-card',
        '.contact-cta-card'
    ];

    revealSelectors.forEach((selector) => {
        const elements = document.querySelectorAll(selector);
        elements.forEach((el, index) => {
            el.classList.add('reveal');

            // Add a subtle stagger delay for cards inside grids
            if (
                selector === '.stat-card' ||
                selector === '.timeline-card' ||
                selector === '.skill-card' ||
                selector === '.project-card'
            ) {
                const delay = (index % 3) * 100; // 0ms, 100ms, 200ms
                el.style.transitionDelay = `${delay}ms`;
            }
        });
    });

    // 3. Observe when elements enter the viewport
    const observer = new IntersectionObserver(
        (entries, obs) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    obs.unobserve(entry.target); // Animate once only
                }
            });
        },
        {
            threshold: 0.12,
            rootMargin: '0px 0px -40px 0px'
        }
    );

    document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach((el) => {
        observer.observe(el);
    });
});