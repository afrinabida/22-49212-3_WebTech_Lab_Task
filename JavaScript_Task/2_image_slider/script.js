let images = [
  "coxs (2).jpg",
  "srilanka.jpg",
  "R.jpg",
  "image (2).jpg"
];

let index = 0; 
let imgTag = document.getElementById("slider");

imgTag.src = images[index];

function nextImage() {
  index = (index + 1) % images.length;
  imgTag.src = images[index];
}

function prevImage() {
  index = (index - 1 + images.length) % images.length;
  imgTag.src = images[index];
}

let autoSlideInterval = setInterval(nextImage, 3000);

document.getElementById("nextBtn").addEventListener("click", function() {
  nextImage();
  clearInterval(autoSlideInterval);
  autoSlideInterval = setInterval(nextImage, 3000);
});

document.getElementById("prevBtn").addEventListener("click", function() {
  prevImage();
  clearInterval(autoSlideInterval);
  autoSlideInterval = setInterval(nextImage, 3000);
});