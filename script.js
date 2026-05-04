// Intersection Observer for scroll animations
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.15
};

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show-anim');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.addEventListener('DOMContentLoaded', () => {
    const hiddenElements = document.querySelectorAll('.hidden-anim');
    hiddenElements.forEach((el) => observer.observe(el));

    // 3D Tilt Effect on mouse move
    const tiltCards = document.querySelectorAll('.tilt-effect'); // Disabled on glass-panels to prevent Edge glitches
    tiltCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const tiltX = ((y - centerY) / centerY) * -10; // 10 degrees tilt
            const tiltY = ((x - centerX) / centerX) * 10;

            card.style.transform = `perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale3d(1.02, 1.02, 1.02)`;
            card.style.transition = 'transform 0.1s ease-out';
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
            card.style.transition = 'transform 0.5s ease-out';
        });
    });

    // Hero Parallax Effect
    const heroSection = document.querySelector('.hero-section');
    const heroVisual = document.querySelector('.hero-visual');

    if (heroSection && heroVisual) {
        // Add smooth transitions for the parallax elements
        heroVisual.style.transition = 'transform 0.1s ease-out';

        heroSection.addEventListener('mousemove', (e) => {
            // Calculate movement relative to center of screen
            const x = (window.innerWidth / 2 - e.clientX) / 40;
            const y = (window.innerHeight / 2 - e.clientY) / 40;

            // Move visual slightly in one direction
            heroVisual.style.transform = `translateX(${-x}px) translateY(${-y}px)`;
        });

        heroSection.addEventListener('mouseleave', () => {
            // Reset to original positions
            heroVisual.style.transform = `translateX(0px) translateY(0px)`;
            heroVisual.style.transition = 'transform 0.5s ease-out';
        });

        heroSection.addEventListener('mouseenter', () => {
            heroVisual.style.transition = 'transform 0.1s ease-out';
        });
    }

    // Contact Form Submission (EmailJS API)
    const contactForm = document.getElementById('contactForm');
    const formStatus = document.getElementById('formStatus');
    const submitBtn = document.getElementById('submitBtn');

    if (contactForm) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            submitBtn.textContent = 'SENDING...';
            submitBtn.disabled = true;
            formStatus.style.display = 'none';

            try {
                const response = await fetch('https://formsubmit.co/ajax/sutarharsh071@gmail.com', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json'
                    },
                    body: JSON.stringify({
                        name: document.getElementById('name').value,
                        email: document.getElementById('email').value,
                        message: document.getElementById('message').value
                    })
                });

                const data = await response.json();

                if (data.success) {
                    formStatus.textContent = 'Message sent successfully!';
                    formStatus.style.color = '#00ffd5';
                    formStatus.style.display = 'block';
                    contactForm.reset();
                } else {
                    throw new Error('Server error');
                }
            } catch (error) {
                console.error('Submit Error:', error);
                formStatus.textContent = 'Error: Could not send message. Please try again later.';
                formStatus.style.color = '#ff5e00';
                formStatus.style.display = 'block';
            } finally {
                submitBtn.textContent = 'SEND MESSAGE';
                submitBtn.disabled = false;

                setTimeout(() => {
                    formStatus.style.display = 'none';
                }, 5000);
            }
        });
    }
});
