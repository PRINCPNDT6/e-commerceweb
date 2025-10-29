let mySliderIndex = 0;
let mySliderInterval;

// Move Slider
function moveMySlider(direction) {
  const track = document.getElementById('mySliderTrack');
  const slides = document.querySelectorAll('.my-slider-item');
  const slideWidth = slides[0].offsetWidth;
  const slidesToShow = window.innerWidth <= 768 ? 2 : 3;
  const maxIndex = slides.length - slidesToShow;

  mySliderIndex += direction;

  if (mySliderIndex > maxIndex) mySliderIndex = 0;
  if (mySliderIndex < 0) mySliderIndex = maxIndex;

  track.style.transform = `translateX(-${mySliderIndex * slideWidth}px)`;
  track.style.transition = "0.5s ease";
}

// Auto Slide
function startMySliderAuto() {
  mySliderInterval = setInterval(() => moveMySlider(1), 3000);
}

// Stop Auto Slide
function stopMySliderAuto() {
  clearInterval(mySliderInterval);
}

// Manual Slide on Arrow Click
function manualMySlider(direction) {
  stopMySliderAuto();
  moveMySlider(direction);
  startMySliderAuto();
}

// Adjust on Resize
window.addEventListener('resize', () => moveMySlider(0));

// Start Auto Slide on Load
window.addEventListener('load', startMySliderAuto);



// slidwr

// const track = document.getElementById('mySliderTrack');
// let slides = Array.from(track.children);
// const totalSlides = slides.length;

// let mySliderIndex = 1; // start at first original slide
// let mySliderInterval;

// // Clone first and last for infinite queue
// const firstClone = slides[0].cloneNode(true);
// const lastClone = slides[slides.length - 1].cloneNode(true);

// track.appendChild(firstClone);
// track.insertBefore(lastClone, slides[0]);

// // Update slides array after cloning
// slides = Array.from(track.children);
// let slideWidth = slides[0].offsetWidth;

// // Initialize position
// track.style.transform = `translateX(-${slideWidth * mySliderIndex}px)`;

// // Move slider function
// function moveMySlider(direction) {
//   mySliderIndex += direction;
//   track.style.transition = "transform 0.5s ease";
//   track.style.transform = `translateX(-${slideWidth * mySliderIndex}px)`;

//   track.addEventListener('transitionend', handleTransitionEnd, { once: true });
// }

// // Handle transition for clone slides
// function handleTransitionEnd() {
//   if (mySliderIndex === 0) {
//     track.style.transition = "none";
//     mySliderIndex = totalSlides;
//     track.style.transform = `translateX(-${slideWidth * mySliderIndex}px)`;
//   }
//   if (mySliderIndex === totalSlides + 1) {
//     track.style.transition = "none";
//     mySliderIndex = 1;
//     track.style.transform = `translateX(-${slideWidth * mySliderIndex}px)`;
//   }
// }

// // Manual arrow control
// function manualMySlider(direction) {
//   stopMySliderAuto();
//   moveMySlider(direction);
//   startMySliderAuto();
// }

// // Auto slide
// function startMySliderAuto() {
//   mySliderInterval = setInterval(() => moveMySlider(1), 3000);
// }

// function stopMySliderAuto() {
//   clearInterval(mySliderInterval);
// }

// // Resize
// window.addEventListener('resize', () => {
//   slideWidth = slides[0].offsetWidth;
//   track.style.transition = "none";
//   track.style.transform = `translateX(-${slideWidth * mySliderIndex}px)`;
// });

// // Start auto on page load
// window.addEventListener('load', startMySliderAuto);
