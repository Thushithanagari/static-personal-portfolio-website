// Contact form message
document.getElementById('contactForm').addEventListener('submit', function(event) {
    event.preventDefault();
    alert("✅ Your message has been sent successfully!");
});

// Scroll Animation
const fadeElements = document.querySelectorAll('.fade-up, .zoom-in');

window.addEventListener('scroll', () => {
    fadeElements.forEach(el => {
        const position = el.getBoundingClientRect().top;
        const screenHeight = window.innerHeight;
        if (position < screenHeight - 100) {
            el.style.animationPlayState = 'running';
        }
    });
});
