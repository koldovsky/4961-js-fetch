const slides = [
    '<div><img src="img/baby-yoda.svg" alt="Baby Yoda"></div>',
    '<div><img src="img/banana.svg" alt="Banana"></div>',
    '<div><img src="img/girl.svg" alt="Girl"></div>',
    '<div><img src="img/viking.svg" alt="Viking"></div>'
];

let currentSlideIdx = 0;

function renderCarousel(slides, direction = 'next') {
    const slidesContainer = document.querySelector('.product-carousel__slides');
    slidesContainer.dataset.direction = direction;
    slidesContainer.innerHTML = slides[currentSlideIdx];
    if (window.matchMedia('(min-width: 600px)').matches) {
        const secondSlideIdx = (currentSlideIdx + 1) % slides.length;
        slidesContainer.innerHTML += slides[secondSlideIdx];
        if (window.matchMedia('(min-width: 900px)').matches) {
            const thirdSlideIdx = (currentSlideIdx + 2) % slides.length;
            slidesContainer.innerHTML += slides[thirdSlideIdx];
        }
    }
}
renderCarousel(slides, 'next');

function nextSlide() {
    currentSlideIdx = (currentSlideIdx + 1) % slides.length;
    renderCarousel(slides, 'next');
}

function prevSlide() {
    currentSlideIdx = (currentSlideIdx - 1 + slides.length) % slides.length;
    renderCarousel(slides, 'prev');
}

// setInterval(nextSlide, 3000);

const btnNext = document.querySelector('.product-carousel__button--next');
btnNext.addEventListener('click', nextSlide);

const btnPrev = document.querySelector('.product-carousel__button--prev');
btnPrev.addEventListener('click', prevSlide);

window.addEventListener('resize', () => renderCarousel(slides, 'next'));