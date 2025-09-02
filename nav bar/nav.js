const dots = document.querySelectorAll('.dot');
const chars = ['S', 'H', 'A'];

function transform() {
    dots.forEach((dot, index) => {
        setTimeout(() => {
            dot.style.borderRadius = '0';
            dot.style.width = '12px';
            dot.style.height = '16px';
            dot.style.backgroundColor = 'transparent';
            dot.textContent = chars[index];
            dot.classList.add('char');
        }, index * 500);
    });

    setTimeout(() => {
        dots.forEach((dot, index) => {
            setTimeout(() => {
                dot.textContent = '';
                dot.style.borderRadius = '50%';
                dot.style.width = '16px';
                dot.style.height = '16px';
                dot.style.backgroundColor = '#000';
                dot.classList.remove('char');
            }, index * 500);
        });
    }, 2000);
}

transform();
setInterval(transform, 7000);

const menuToggle = document.getElementById('menuToggle');
const navLinks = document.querySelector('.nav-links');
const nav = document.querySelector('nav');

menuToggle.addEventListener('click', (e) => {
    e.stopPropagation();
    menuToggle.classList.toggle('active');
    navLinks.classList.toggle('show');
});

navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        menuToggle.classList.remove('active');
        navLinks.classList.remove('show');
    });
});

document.addEventListener('click', (e) => {
    if (!nav.contains(e.target) && navLinks.classList.contains('show')) {
        menuToggle.classList.remove('active');
        navLinks.classList.remove('show');
    }
});

nav.addEventListener('click', (e) => {
    e.stopPropagation();
});

const dropdowns = document.querySelectorAll('.dropdown');
dropdowns.forEach(dropdown => {
    const dropdownLink = dropdown.querySelector('a');
    const dropdownContent = dropdown.querySelector('.dropdown-content');

    dropdownLink.addEventListener('click', (e) => {
        if (window.innerWidth <= 768) {
            e.preventDefault();
            dropdownContent.classList.toggle('show');
        }
    });
});

document.addEventListener('click', (e) => {
    if (!e.target.closest('.dropdown')) {
        document.querySelectorAll('.dropdown-content').forEach(content => {
            content.classList.remove('show');
        });
    }
});