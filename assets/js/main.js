// ===================================
// LA VERA PIZZA - MAIN JAVASCRIPT
// ===================================

// ===================================
// LOADER
// ===================================
window.addEventListener('load', () => {
    const loader = document.getElementById('loader');
    if (loader) {
        setTimeout(() => {
            loader.classList.add('hidden');
        }, 500);
    }
});

// ===================================
// HEADER - Effet opaque au scroll
// ===================================
const header = document.querySelector('.header');

window.addEventListener('scroll', () => {
    if (header) {
        if (window.scrollY > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    }
});

// ===================================
// MOBILE MENU TOGGLE
// ===================================
const menuToggle = document.getElementById('menu-toggle');
const navMobile = document.getElementById('nav-mobile');

if (menuToggle && navMobile) {
    menuToggle.addEventListener('click', () => {
        menuToggle.classList.toggle('active');
        navMobile.classList.toggle('active');
        menuToggle.setAttribute('aria-expanded',
            menuToggle.getAttribute('aria-expanded') === 'true' ? 'false' : 'true'
        );
        document.body.style.overflow = navMobile.classList.contains('active') ? 'hidden' : '';
    });

    // Fermer le menu mobile au clic sur un lien
    navMobile.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            menuToggle.classList.remove('active');
            navMobile.classList.remove('active');
            menuToggle.setAttribute('aria-expanded', 'false');
            document.body.style.overflow = '';
        });
    });
}

// ===================================
// SCROLL REVEAL (Intersection Observer)
// ===================================
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
});

document.querySelectorAll('.reveal').forEach(el => {
    revealObserver.observe(el);
});

// ===================================
// COUNTER ANIMATION (stats)
// ===================================
function animateCounters() {
    document.querySelectorAll('[data-count]').forEach(counter => {
        if (counter.dataset.animated) return;
        const target = parseInt(counter.dataset.count);
        const duration = 2000;
        const start = performance.now();

        function update(now) {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            const value = Math.round(eased * target);
            counter.textContent = value >= 1000 ? value.toLocaleString('fr-FR') : value;
            if (progress < 1) {
                requestAnimationFrame(update);
            } else {
                counter.textContent = target >= 1000 ? target.toLocaleString('fr-FR') : target;
            }
        }

        counter.dataset.animated = 'true';
        requestAnimationFrame(update);
    });
}

const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateCounters();
        }
    });
}, { threshold: 0.3 });

document.querySelectorAll('.about-stats').forEach(el => {
    counterObserver.observe(el);
});

// ===================================
// SMOOTH SCROLL pour les liens d'ancrage
// ===================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href === '#') return;
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
            window.scrollTo({
                top: target.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// ===================================
// COOKIE BANNER
// ===================================
const cookieBanner = document.getElementById('cookie-banner');
const cookieAccept = document.getElementById('cookie-accept');
const cookieDecline = document.getElementById('cookie-decline');

if (cookieBanner) {
    if (localStorage.getItem('cookies-accepted') !== null) {
        cookieBanner.style.display = 'none';
    }

    if (cookieAccept) {
        cookieAccept.addEventListener('click', () => {
            localStorage.setItem('cookies-accepted', 'true');
            cookieBanner.style.display = 'none';
        });
    }

    if (cookieDecline) {
        cookieDecline.addEventListener('click', () => {
            localStorage.setItem('cookies-accepted', 'false');
            cookieBanner.style.display = 'none';
        });
    }
}

// ===================================
// TOAST NOTIFICATIONS
// ===================================
function showToast(message, type = 'success') {
    const container = document.getElementById('toast-container');
    if (!container) return;
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `<span style="color:var(--text-cream);font-size:0.9rem;">${message}</span>`;
    container.appendChild(toast);
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateX(100%)';
        toast.style.transition = 'all 0.3s ease';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// Rendre showToast accessible globalement
window.showToast = showToast;

// ===================================
// CONSOLE MESSAGE
// ===================================
console.log(
    '%c🍕 La Vera Pizza - Restaurant Italien Authentique',
    'font-size: 14px; color: #d4af37; font-weight: bold; padding: 10px;'
);
