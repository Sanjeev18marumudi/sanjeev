// Smooth scroll navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
            updateActiveNavLink(this.getAttribute('href'));
        }
    });
});

// Update active navigation link on scroll
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');

    sections.forEach(section => {
        const rect = section.getBoundingClientRect();
        const sectionId = '#' + section.getAttribute('id');

        if (rect.top <= 100 && rect.bottom >= 100) {
            navLinks.forEach(link => link.classList.remove('active'));
            const activeLink = document.querySelector(`.nav-link[href="${sectionId}"]`);
            if (activeLink) {
                activeLink.classList.add('active');
            }
        }
    });
});

// Update active nav link
function updateActiveNavLink(href) {
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
    });
    const activeLink = document.querySelector(`.nav-link[href="${href}"]`);
    if (activeLink) {
        activeLink.classList.add('active');
    }
}

// Contact form handling
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();

        // Get form data
        const name = this.querySelector('input[type="text"]').value;
        const email = this.querySelector('input[type="email"]').value;
        const message = this.querySelector('textarea').value;

        // Basic validation
        if (!name || !email || !message) {
            alert('Please fill in all fields');
            return;
        }

        // Show success message
        const originalHTML = this.innerHTML;
        this.innerHTML = '<p style="color: green; font-weight: 600; text-align: center;">Message sent successfully! Thank you for reaching out.</p>';

        // Reset form after 2 seconds
        setTimeout(() => {
            this.reset();
            this.innerHTML = originalHTML;
            reattachFormListener();
        }, 2000);
    });
}

// Reattach form listener after reset
function reattachFormListener() {
    const form = document.getElementById('contactForm');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();

            const name = this.querySelector('input[type="text"]').value;
            const email = this.querySelector('input[type="email"]').value;
            const message = this.querySelector('textarea').value;

            if (!name || !email || !message) {
                alert('Please fill in all fields');
                return;
            }

            const originalHTML = this.innerHTML;
            this.innerHTML = '<p style="color: green; font-weight: 600; text-align: center;">Message sent successfully! Thank you for reaching out.</p>';

            setTimeout(() => {
                this.reset();
                this.innerHTML = originalHTML;
                reattachFormListener();
            }, 2000);
        });
    }
}

// Animate progress bars on scroll
const observerOptions = {
    threshold: 0.5,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const progressBars = entry.target.querySelectorAll('.progress');
            progressBars.forEach(bar => {
                bar.style.animation = 'none';
                setTimeout(() => {
                    bar.style.animation = '';
                }, 10);
            });
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

const skillsSection = document.querySelector('.skills');
if (skillsSection) {
    observer.observe(skillsSection);
}

// Add animation for skill progress bars
const style = document.createElement('style');
style.textContent = `
    @keyframes fillProgress {
        from {
            width: 0 !important;
        }
        to {
            width: var(--final-width) !important;
        }
    }
`;
document.head.appendChild(style);

// Scroll animation for cards
const cards = document.querySelectorAll('.skill-card, .hobby-card, .contact-item');
const cardObserver = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.6s ease forwards';
            cardObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.1 });

cards.forEach(card => {
    card.style.opacity = '0';
    cardObserver.observe(card);
});

// Mobile menu toggle could be added here if needed
console.log('Portfolio script loaded successfully!');
