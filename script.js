// Select elements
const menu = document.querySelector('#menu');
const nav = document.querySelector('#nav');
const theme = document.querySelector('#theme');


// ==============================
// Mobile Navigation Menu
// ==============================

menu.addEventListener('click', () => {
    const open = nav.classList.toggle('open');

    menu.setAttribute('aria-expanded', String(open));

    menu.textContent = open ? '✕' : '☰';
});


// Close menu when a navigation link is clicked
nav.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {

        nav.classList.remove('open');

        menu.setAttribute('aria-expanded', 'false');

        menu.textContent = '☰';
    });
});


// ==============================
// Dark and Light Theme
// ==============================

function applyTheme(light) {

    document.body.classList.toggle('light', light);

    theme.textContent = light ? '☾' : '☀';

    theme.setAttribute(
        'aria-label',
        light
            ? 'Switch to dark theme'
            : 'Switch to light theme'
    );
}


// Load previously saved theme
applyTheme(
    localStorage.getItem('portfolio-theme') === 'light'
);


// Change theme when button is clicked
theme.addEventListener('click', () => {

    const light = !document.body.classList.contains('light');

    applyTheme(light);

    localStorage.setItem(
        'portfolio-theme',
        light ? 'light' : 'dark'
    );
});


// ==============================
// Automatic Footer Year
// ==============================

document.querySelector('#year').textContent =
    new Date().getFullYear();
