document.addEventListener('click', (e) => {
    if (!e.target.closest('.navbar')) closeAll();
});
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAll();
});
const navbar = document.querySelector('.navbar');
const burger = document.querySelector('.hamburger');

burger.addEventListener('click', () => {
    navbar.classList.toggle('open');
    burger.textContent = navbar.classList.contains('open') ? '✕' : '☰';
});
const links = document.querySelectorAll('.navbar a:not(.toggle)');
links.forEach((a) => {
    a.addEventListener('click', () => {
    navbar.classList.remove('open');
    burger.textContent = '☰';
    });
});