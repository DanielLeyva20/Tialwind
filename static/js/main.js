document.addEventListener('DOMContentLoaded', () => {
    const carousel = document.getElementById('carousel');
    const slides = carousel.children;
    let currentIndex = 0;

    function moveCarousel() {
        currentIndex++;
        if (currentIndex >= slides.length) {
            currentIndex = 0;
        }
        carousel.style.transform = `translateX(-${currentIndex * 100}%)`;
    }

    // Auto-play cada 5 segundos
    setInterval(moveCarousel, 5000);
});