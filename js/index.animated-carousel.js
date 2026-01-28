const carousel = document.querySelector(".translate-carousel");

if (carousel) {
  const track = carousel.querySelector(".translate-carousel__track");
  const originalSlides = Array.from(
    carousel.querySelectorAll(".translate-carousel__slide")
  );
  const btnNext = carousel.querySelector(".translate-carousel__button--next");
  const btnPrev = carousel.querySelector(".translate-carousel__button--prev");

  let currentIndex = 1;
  let stepSize = 0;
  let autoplayId = null;
  let isTransitioning = false;

  function buildInfiniteTrack() {
    if (!track || originalSlides.length === 0) return;
    const firstClone = originalSlides[0].cloneNode(true);
    const lastClone = originalSlides[originalSlides.length - 1].cloneNode(true);
    firstClone.dataset.clone = "first";
    lastClone.dataset.clone = "last";
    track.insertBefore(lastClone, originalSlides[0]);
    track.appendChild(firstClone);
  }

  function getGapValue(element) {
    const styles = getComputedStyle(element);
    const gapValue = styles.columnGap || styles.gap || "0px";
    const parsed = parseFloat(gapValue);
    return Number.isNaN(parsed) ? 0 : parsed;
  }

  function updateStepSize() {
    const firstSlide = track.querySelector(".translate-carousel__slide");
    const gap = getGapValue(track);
    stepSize = (firstSlide?.offsetWidth || 0) + gap;
  }

  function setTransition(enabled) {
    track.style.transition = enabled ? "transform 350ms ease" : "none";
  }

  function updateTransform() {
    track.style.transform = `translateX(${-currentIndex * stepSize}px)`;
  }

  function goTo(index) {
    const total = originalSlides.length;
    if (total === 0) return;
    currentIndex = index;
    updateTransform();
  }

  function next() {
    if (isTransitioning) return;
    isTransitioning = true;
    setTransition(true);
    goTo(currentIndex + 1);
  }

  function prev() {
    if (isTransitioning) return;
    isTransitioning = true;
    setTransition(true);
    goTo(currentIndex - 1);
  }

  function startAutoplay() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    stopAutoplay();
    autoplayId = window.setInterval(next, 3000);
  }

  function stopAutoplay() {
    if (autoplayId) {
      window.clearInterval(autoplayId);
      autoplayId = null;
    }
  }

  btnNext?.addEventListener("click", next);
  btnPrev?.addEventListener("click", prev);

  carousel.addEventListener("pointerenter", stopAutoplay);
  carousel.addEventListener("pointerleave", startAutoplay);

  window.addEventListener("resize", () => {
    updateStepSize();
    setTransition(false);
    updateTransform();
  });

  track.addEventListener("transitionend", () => {
    const total = originalSlides.length;
    if (total === 0) return;
    if (currentIndex === 0) {
      setTransition(false);
      currentIndex = total;
      updateTransform();
    }
    if (currentIndex === total + 1) {
      setTransition(false);
      currentIndex = 1;
      updateTransform();
    }
    isTransitioning = false;
  });

  buildInfiniteTrack();
  updateStepSize();
  setTransition(false);
  updateTransform();
  startAutoplay();
}
