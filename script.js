/* Navbar mobile menu */
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');
const iconMenu   = document.getElementById('icon-menu');
const iconClose  = document.getElementById('icon-close');

hamburger.addEventListener('click', () => {
  const isOpen = mobileMenu.classList.toggle('open');
  iconMenu.classList.toggle('hidden', isOpen);
  iconClose.classList.toggle('hidden', !isOpen);
  hamburger.setAttribute('aria-expanded', String(isOpen));
});

mobileMenu.querySelectorAll('a').forEach(a =>
  a.addEventListener('click', () => {
    mobileMenu.classList.remove('open');
    iconMenu.classList.remove('hidden');
    iconClose.classList.add('hidden');
    hamburger.setAttribute('aria-expanded', 'false');
  })
);

/* Testimonials carousel */
const track   = document.getElementById('testimonials-track');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');

function cardWidth() {
  const card = track.firstElementChild;
  return card ? card.offsetWidth + 16 : 300; /* 16 = gap: 1rem */
}

prevBtn.addEventListener('click', () => track.scrollBy({ left: -cardWidth(), behavior: 'smooth' }));
nextBtn.addEventListener('click', () => track.scrollBy({ left:  cardWidth(), behavior: 'smooth' }));

function updateCarouselButtons() {
  prevBtn.disabled = track.scrollLeft <= 0;
  nextBtn.disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 1;
}

track.addEventListener('scroll', updateCarouselButtons, { passive: true });
updateCarouselButtons();
