const menuBar = document.getElementById('menu-Bar');
const sideBar = document.getElementById('side-Bar');
    
 
  
        menuBar.addEventListener('click', () => {
          sideBar.classList.toggle('open');
           
        });
      
  

        
        const close = document.getElementById('Close')
        
        close.addEventListener('click', () => {
            sideBar.classList.toggle('open');
         
            });

            const contactClose = document.getElementById('sidebar-contact')
            contactClose.addEventListener('click', () => {
          
            sideBar.classList.remove('open');
         
            });


         


 // second slider ke lie
let index2 = 0;
let autoSlide2;

function moveSlide2(direction) {
  const track = document.getElementById("accessoryTrack-2");
  const slides = document.querySelectorAll(".accessory-item2");
  const slideWidth = slides[0].offsetWidth;

  const slidesToShow = window.innerWidth <= 768 ? 2 : 3;
  const maxIndex = slides.length - slidesToShow;

  index2 += direction;

  if (index2 > maxIndex) { 
    index2 = 0; 
  }
  if (index2 < 0) {
    index2 = maxIndex;
  }

  track.style.transform = `translateX(-${index2 * slideWidth}px)`;
}

function startAutoSlide2() {
  autoSlide2 = setInterval(() => {
    moveSlide2(1);
  }, 3000);
}

function stopAutoSlide2() {
  clearInterval(autoSlide2);
}

function manualSlide2(direction) {
  stopAutoSlide2();
  moveSlide2(direction);
  startAutoSlide2();
}

window.addEventListener("resize", () => {
  moveSlide2(0);
});

startAutoSlide2();
 

  //  feed back slider <script>
 
let slideIndex = 0;
const track = document.getElementById("feedbackTrack");
const slides = document.querySelectorAll(".feedback-slide");
const totalSlides = slides.length;
let autoSlideInterval;

function showSlide(index) {
  if (index >= totalSlides) slideIndex = 0;
  if (index < 0) slideIndex = totalSlides - 1;
  track.style.transform = `translateX(-${slideIndex * 100}%)`;
}

function moveSlide(n) {
  slideIndex += n;
  showSlide(slideIndex);
  resetAutoSlide();
}

function autoSlide() {
  slideIndex++;
  showSlide(slideIndex);
}

function resetAutoSlide() {
  clearInterval(autoSlideInterval);
  autoSlideInterval = setInterval(autoSlide, 5000); // every 5 sec
}

document.addEventListener("DOMContentLoaded", () => {
  showSlide(slideIndex);
  autoSlideInterval = setInterval(autoSlide, 5000);
});
 
 