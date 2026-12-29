const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Tugma bosilganda 5 ta limon tushadi
function dropLemons() {
  if (calm) return;
  for (let i = 0; i < 5; i++) {
    const lemon = document.createElement('img');
    lemon.src = 'lemon.svg';
    lemon.alt = '';
    lemon.classList.add('falling-lemon');
    lemon.style.left = Math.random() * (window.innerWidth - 50) + 'px';
    lemon.addEventListener('animationend', () => lemon.remove());
    document.body.appendChild(lemon);
  }
}

document.querySelector('.main-button').addEventListener('click', () => {
  dropLemons();
  document.getElementById('menu').scrollIntoView({ behavior: calm ? 'auto' : 'smooth' });
});

// Bo'limlar ekranga kirganda paydo bo'ladi
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('show');
    observer.unobserve(entry.target);
  });
});
document.querySelectorAll('section').forEach((section) => observer.observe(section));

// Bu mashq sahifasi: serveri yo'q, xabar hech qayerga yuborilmaydi
document.querySelector('.contact-form').addEventListener('submit', (event) => {
  event.preventDefault();
  event.target.querySelector('.form-status').textContent = 'Demo page: the message was not sent anywhere.';
  event.target.reset();
});
