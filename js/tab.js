const buttons = document.querySelectorAll('.tab-btn');
const panels = document.querySelectorAll('.panel');

buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
    
    buttons.forEach((b) => b.classList.remove('active'));
    panels.forEach((p) => p.classList.remove('active'));

    btn.classList.add('active');

    const target = document.querySelector('#' + btn.dataset.tab);
    target.classList.add('active');
    });
});