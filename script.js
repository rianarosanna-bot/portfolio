let slides = document.querySelectorAll('.slider img');
let current = 0;
slides[current].classList.add('active');
setInterval(()=>{
  slides[current].classList.remove('active');
  current = (current+1)%slides.length;
  slides[current].classList.add('active');
}, 3000);
