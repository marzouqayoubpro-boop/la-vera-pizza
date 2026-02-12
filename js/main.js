// ===================================
// HEADER - Effet opaque au scroll
// ===================================
const header = document.querySelector('.header');

window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// ===================================
// FADE-IN AU SCROLL (Intersection Observer)
// ===================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Observer tous les éléments avec la classe fade-in
document.querySelectorAll('.fade-in').forEach(element => {
    fadeObserver.observe(element);
});

// ===================================
// MENU FILTERS
// ===================================
const filterButtons = document.querySelectorAll('.filter-btn');
const menuItems = document.querySelectorAll('.menu-item');

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Retirer la classe active de tous les boutons
        filterButtons.forEach(btn => btn.classList.remove('active'));
        // Ajouter la classe active au bouton cliqué
        button.classList.add('active');

        const filterValue = button.getAttribute('data-filter');

        menuItems.forEach(item => {
            const category = item.getAttribute('data-category');

            if (filterValue === 'all' || category === filterValue) {
                item.classList.remove('hidden');
                // Re-déclencher l'animation
                item.style.opacity = '0';
                item.style.transform = 'translateY(20px)';
                setTimeout(() => {
                    item.style.transition = 'all 0.5s ease';
                    item.style.opacity = '1';
                    item.style.transform = 'translateY(0)';
                }, 50);
            } else {
                item.classList.add('hidden');
            }
        });
    });
});

// ===================================
// SMOOTH SCROLL pour les liens d'ancrage
// ===================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));

        if (target) {
            const offsetTop = target.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ===================================
// PARALLAX EFFECT sur le Hero
// ===================================
const hero = document.querySelector('.hero');

window.addEventListener('scroll', () => {
    if (hero) {
        const scrollY = window.scrollY;
        if (scrollY < window.innerHeight) {
            hero.style.backgroundPositionY = `${scrollY * 0.5}px`;
        }
    }
});

// ===================================
// HOVER EFFECT sophistiqué sur les items du menu
// ===================================
const menuItemContents = document.querySelectorAll('.menu-item-content');

menuItemContents.forEach(item => {
    item.addEventListener('mousemove', (e) => {
        const rect = item.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        item.style.setProperty('--mouse-x', `${x}px`);
        item.style.setProperty('--mouse-y', `${y}px`);
    });
});

// Ajouter les styles dynamiques pour l'effet de lueur subtile
const style = document.createElement('style');
style.textContent = `
    .menu-item-content {
        position: relative;
        --mouse-x: 50%;
        --mouse-y: 50%;
    }

    .menu-item-content::after {
        content: '';
        position: absolute;
        width: 300px;
        height: 300px;
        background: radial-gradient(circle, rgba(201, 169, 97, 0.08), transparent 70%);
        border-radius: 50%;
        pointer-events: none;
        opacity: 0;
        transition: opacity 0.4s ease;
        left: var(--mouse-x);
        top: var(--mouse-y);
        transform: translate(-50%, -50%);
        z-index: 0;
    }

    .menu-item-content:hover::after {
        opacity: 1;
    }

    .menu-item-content > * {
        position: relative;
        z-index: 1;
    }
`;
document.head.appendChild(style);

// ===================================
// GALERIE - Effet zoom au survol amélioré
// ===== ==============================
const galerieItems = document.querySelectorAll('.galerie-item');

galerieItems.forEach(item => {
    item.addEventListener('mouseenter', () => {
        galerieItems.forEach(otherItem => {
            if (otherItem !== item) {
                otherItem.style.opacity = '0.5';
            }
        });
    });

    item.addEventListener('mouseleave', () => {
        galerieItems.forEach(otherItem => {
            otherItem.style.opacity = '1';
        });
    });
});

// ===================================
// LOADING ANIMATION
// ===================================
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.8s ease';
        document.body.style.opacity = '1';
    }, 100);
});

// ===================================
// ACTIVE NAV LINK au scroll
// ===================================
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    let current = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 200;
        const sectionHeight = section.offsetHeight;

        if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Style pour les liens actifs
const navStyle = document.createElement('style');
navStyle.textContent = `
    .nav-link.active {
        color: var(--gold);
    }
    .nav-link.active::after {
        width: 100%;
    }
`;
document.head.appendChild(navStyle);

// ===================================
// CONSOLE MESSAGE
// ===================================
console.log(
    '%c🍕 La Vera Pizza - Restaurant Italien Haut de Gamme',
    'font-size: 14px; color: #C9A961; font-weight: bold; padding: 10px;'
);
