document.addEventListener('DOMContentLoaded', () => {
    
    // 1. TYPEWRITER EFFECT (Hanya di Home)
    const typingElement = document.getElementById('typing-text');
    if (typingElement) {
        const text = "Unggul, Berkarakter, dan Siap Menghadapi Era Industri 5.0.";
        let i = 0;
        function type() {
            if (i < text.length) {
                typingElement.innerHTML += text.charAt(i);
                i++;
                setTimeout(type, 50);
            } else {
                typingElement.style.borderRight = "none";
            }
        }
        setTimeout(type, 1500);
    }

    // 2. SCROLL REVEAL ANIMATION (Untuk Semua Card & Neon Box)
    const cards = document.querySelectorAll('.card');
    if (cards.length > 0) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('show');
                }
            });
        }, { threshold: 0.1 });

        cards.forEach((card, index) => {
            card.style.transitionDelay = `${(index % 4) * 0.1}s`;
            observer.observe(card);
        });
    }
});