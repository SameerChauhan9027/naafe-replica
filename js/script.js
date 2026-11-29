// ----- Mobile menu -----
const navbar = document.querySelector('.navbar');
const menuToggle = document.getElementById('menuToggle');

menuToggle.addEventListener('click', function () {
    navbar.classList.toggle('open');
});

const menuLinks = document.querySelectorAll('.nav-links a, .nav-buttons a');

menuLinks.forEach(function (link) {
    link.addEventListener('click', function () {
        navbar.classList.remove('open');
    });
});

// ----- Live event counter in the hero panel -----
const eventCount = document.getElementById('eventCount');

function updateEventCount() {
    const randomCount = Math.floor(Math.random() * (14000 - 11000 + 1)) + 11000;
    eventCount.textContent = randomCount.toLocaleString('en-US');
}

setInterval(updateEventCount, 1500);

// ----- Count-up numbers in the problem section -----
const statNumbers = document.querySelectorAll('.stat-number');

function countUp(element) {
    const target = Number(element.dataset.target);
    const suffix = element.dataset.suffix;
    const steps = 50;
    const increment = target / steps;
    let current = 0;

    const timer = setInterval(function () {
        current = current + increment;

        if (current >= target) {
            current = target;
            clearInterval(timer);
        }

        element.textContent = Math.floor(current) + suffix;
    }, 30);
}

const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
        if (entry.isIntersecting) {
            countUp(entry.target);
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

statNumbers.forEach(function (number) {
    number.textContent = '0' + number.dataset.suffix;
    observer.observe(number);
});

// ----- Contact form validation -----
const contactForm = document.getElementById('contactForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const messageInput = document.getElementById('message');
const nameError = document.getElementById('nameError');
const emailError = document.getElementById('emailError');
const messageError = document.getElementById('messageError');
const formSuccess = document.getElementById('formSuccess');

contactForm.addEventListener('submit', function (event) {
    event.preventDefault();

    let isValid = true;

    nameError.textContent = '';
    emailError.textContent = '';
    messageError.textContent = '';
    formSuccess.textContent = '';

    if (nameInput.value.trim() === '') {
        nameError.textContent = 'Please enter your name.';
        isValid = false;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(emailInput.value.trim())) {
        emailError.textContent = 'Please enter a valid email address.';
        isValid = false;
    }

    if (messageInput.value.trim().length < 10) {
        messageError.textContent = 'Please write at least 10 characters.';
        isValid = false;
    }

    if (isValid) {
        formSuccess.textContent = 'Thank you! Your request was received. (Demo only: nothing was sent.)';
        contactForm.reset();
    }
});

// ----- Fade-in on scroll -----
const revealItems = document.querySelectorAll('section:not(.hero)');

const revealObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.1 });

revealItems.forEach(function (item) {
    item.classList.add('reveal');
    revealObserver.observe(item);
});