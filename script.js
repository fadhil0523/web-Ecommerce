// Function to animate the number counter
function animateNumber(element, start, end, duration) {
  let startTime = null;

  function animation(currentTime) {
    if (startTime === null) startTime = currentTime;
    const progress = Math.min((currentTime - startTime) / duration, 1);
    const currentNumber = Math.floor(progress * (end - start) + start);
    element.textContent = currentNumber + "+";

    if (progress < 1) {
      requestAnimationFrame(animation);
    }
  }

  requestAnimationFrame(animation);
}

// Get the element with id 'number'
const numberElement = document.getElementById("number");

// Use IntersectionObserver to start animation when element appears on screen
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animateNumber(numberElement, 0, 100, 3000); // Animate from 0 to 50 over 3 seconds
        observer.unobserve(entry.target); // Stop observing after animation starts
      }
    });
  },
  { threshold: 0.1 },
); // Trigger when 10% of the element is visible

// Start observing the number element
observer.observe(numberElement);

// Swiper functionality
class Swiper {
  constructor(container, wrapper) {
    this.container = container;
    this.wrapper = wrapper;
    this.slides = wrapper.children;
    this.currentIndex = 0;
    this.slidesPerView = 4; // Show 4 slides at a time
    this.slideWidth = this.slides[0].offsetWidth + 16; // Include margin
    this.maxIndex = Math.max(0, this.slides.length - this.slidesPerView);
  }

  init() {
    this.updateTransform();
  }

  next() {
    if (this.currentIndex < this.maxIndex) {
      this.currentIndex++;
      this.updateTransform();
    }
  }

  prev() {
    if (this.currentIndex > 0) {
      this.currentIndex--;
      this.updateTransform();
    }
  }

  updateTransform() {
    const translateX = -this.currentIndex * this.slideWidth;
    this.wrapper.style.transform = `translateX(${translateX}px)`;
  }
}

// Initialize swipers for upper and under rows
const upperWrapper = document.querySelector(".upper");
const underWrapper = document.querySelector(".under");

if (upperWrapper && underWrapper) {
  const upperSwiper = new Swiper(
    document.querySelector(".swiper-container"),
    upperWrapper,
  );
  const underSwiper = new Swiper(
    document.querySelector(".swiper-container"),
    underWrapper,
  );

  upperSwiper.init();
  underSwiper.init();

  // Add event listeners to buttons
  document
    .querySelector(".swiper-button-next")
    .addEventListener("click", () => {
      upperSwiper.next();
      underSwiper.next();
    });

  document
    .querySelector(".swiper-button-prev")
    .addEventListener("click", () => {
      upperSwiper.prev();
      underSwiper.prev();
    });
}
