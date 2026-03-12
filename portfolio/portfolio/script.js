// Initialize AOS (Animate On Scroll)
AOS.init({
    duration: 1000, // animation duration
    once: true // animation runs only once
});

// Dynamic button effect
document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('mouseover', () => {
        btn.style.transform = 'scale(1.1)';
    });
    btn.addEventListener('mouseout', () => {
        btn.style.transform = 'scale(1)';
    });
});