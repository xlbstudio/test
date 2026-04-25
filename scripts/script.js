const slides = document.querySelector('.slides');
const dots = document.querySelectorAll('.dot');
const header = document.querySelector('.header');
let current = 0;
let interval;

function goTo(i) {
    current = i;
    slides.style.transform = 'translateX(-' + (i * 100) + '%)';
    dots.forEach(function(d, idx) {
        d.classList.toggle('active', idx === i);
    });
}

function next() {
    goTo((current + 1) % dots.length);
}

function start() {
    interval = setInterval(next, 5000);
}

dots.forEach(function(d) {
    d.addEventListener('click', function() {
        goTo(Number(d.dataset.i));
    });
});

header.addEventListener('mouseenter', function() {
    clearInterval(interval);
});

header.addEventListener('mouseleave', start);


const toggleBtn = document.querySelector('.menu-toggle');
const navContainer = document.querySelector('.nav-container');

toggleBtn.addEventListener('click', () => {
    navContainer.classList.toggle('active');
    toggleBtn.classList.toggle('active');

    setTimeout(() => {
        if (toggleBtn.classList.contains('active')) {
            toggleBtn.textContent = '✕';
        } else {
            toggleBtn.textContent = '☰';
        }
    }, 150);
});

document.addEventListener('click', (e) => {
    if (!navContainer.contains(e.target) && !toggleBtn.contains(e.target)) {
        navContainer.classList.remove('active');
        toggleBtn.classList.remove('active');
        
        setTimeout(() => {
            toggleBtn.textContent = '☰';
        }, 150);
    }
});


start();