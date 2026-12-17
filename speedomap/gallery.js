const gallery = document.querySelector('.gallery');
const slides = Array.from(gallery.querySelectorAll('img'));
const [previous, next] = gallery.querySelectorAll('button');
const dots = gallery.querySelector('.dots');
let index = 0;

for (const slide of slides) dots.append(document.createElement('i'));
function show(offset) {
  index = (index + offset + slides.length) % slides.length;
  slides.forEach((slide, i) => {
    slide.hidden = i !== index;
    dots.children[i].classList.toggle('current', i === index);
  });
}

previous.hidden = next.hidden = false;
previous.onclick = () => show(-1);
next.onclick = () => show(1);
gallery.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft') show(-1);
  if (event.key === 'ArrowRight') show(1);
});
show(0);
