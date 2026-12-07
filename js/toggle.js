const toggles = document.querySelectorAll('.has-sub > .toggle');
toggles.forEach((toggle) => {
    toggle.addEventListener('click', (e) => {
        e.preventDefault();

        const li = toggle.parentElement;
        li.classList.toggle('open');
    });
});