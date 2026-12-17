const menu = document.getElementById('menu');
const links = document.getElementById('navlinks');

function setMenu(open) {
  links.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
}

menu.addEventListener('click', () => {
  setMenu(!links.classList.contains('open'));
});

links.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => setMenu(false));
});

document.getElementById('year').textContent = new Date().getFullYear();

document.getElementById('contactForm').addEventListener('submit', event => {
  event.preventDefault();
  document.getElementById('notice').style.display = 'block';
});