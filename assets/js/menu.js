// ===================================
// LA VERA PIZZA - MENU LOADER
// ===================================

(function () {
    const menuGrid = document.getElementById('menu-grid');
    const testimonialsGrid = document.getElementById('testimonials-grid');
    const filterButtons = document.querySelectorAll('.filter-btn');

    // Déterminer le chemin vers data.json selon la page
    const isSubPage = window.location.pathname.includes('/pages/');
    const dataPath = isSubPage ? '../data.json' : 'data.json';

    // Charger les données
    fetch(dataPath)
        .then(res => res.json())
        .then(data => {
            if (menuGrid) renderMenu(data.menu);
            if (testimonialsGrid) renderTestimonials(data.testimonials);
        })
        .catch(err => console.error('Erreur chargement données:', err));

    // ===================================
    // RENDER MENU CARDS
    // ===================================
    function renderMenu(menu) {
        const allItems = [];

        Object.keys(menu).forEach(category => {
            menu[category].forEach(item => {
                allItems.push({ ...item, category });
            });
        });

        // Stocker les items pour le filtrage
        window._menuItems = allItems;

        renderMenuItems(allItems);
        setupFilters(allItems);
    }

    function renderMenuItems(items) {
        if (!menuGrid) return;
        menuGrid.innerHTML = '';

        items.forEach((item, index) => {
            const card = document.createElement('div');
            card.className = 'menu-card reveal';
            card.setAttribute('data-category', item.category);
            card.style.animationDelay = `${index * 0.1}s`;

            const imagePath = window.location.pathname.includes('/pages/')
                ? `../assets/images/pizzas/${item.image}`
                : `assets/images/pizzas/${item.image}`;

            const allergensHTML = item.allergens.map(a =>
                `<span class="allergen-tag">${a}</span>`
            ).join('');

            const vegetarianHTML = item.vegetarian
                ? '<span class="vegetarian-badge">🌿 Végétarien</span>'
                : '';

            const popularBadge = item.popular
                ? '<span class="menu-card-badge">POPULAIRE</span>'
                : '';

            card.innerHTML = `
                <div class="menu-card-image">
                    <img src="${imagePath}" alt="${item.name}" loading="lazy" width="400" height="200"
                         onerror="this.style.display='none'; this.parentElement.innerHTML='<div style=\\'display:flex;align-items:center;justify-content:center;height:100%;color:var(--accent-gold);font-size:3rem;\\'>🍕</div>'">
                    ${popularBadge}
                </div>
                <div class="menu-card-content">
                    <div class="menu-card-header">
                        <h3 class="menu-card-name">${item.name}</h3>
                        <span class="menu-card-price">${item.price} €</span>
                    </div>
                    <p class="menu-card-description">${item.description}</p>
                    <div class="menu-card-allergens">${allergensHTML}</div>
                    <div class="menu-card-footer">
                        ${vegetarianHTML}
                        <button class="btn btn-gold-outline btn-add-cart" data-id="${item.id}" data-name="${item.name}" data-price="${item.price}">
                            Ajouter
                        </button>
                    </div>
                </div>
            `;

            menuGrid.appendChild(card);
        });

        // Observer les nouvelles cartes pour le reveal
        menuGrid.querySelectorAll('.reveal').forEach(el => {
            el.classList.add('visible');
        });

        // Attacher les événements du panier
        menuGrid.querySelectorAll('.btn-add-cart').forEach(btn => {
            btn.addEventListener('click', () => {
                if (window.addToCart) {
                    window.addToCart({
                        id: btn.dataset.id,
                        name: btn.dataset.name,
                        price: parseFloat(btn.dataset.price)
                    });
                }
            });
        });
    }

    // ===================================
    // FILTERS
    // ===================================
    function setupFilters(allItems) {
        filterButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                filterButtons.forEach(b => {
                    b.classList.remove('active');
                    b.setAttribute('aria-pressed', 'false');
                });
                btn.classList.add('active');
                btn.setAttribute('aria-pressed', 'true');

                const filter = btn.dataset.filter;
                const filtered = filter === 'all'
                    ? allItems
                    : allItems.filter(item => item.category === filter);

                renderMenuItems(filtered);
            });
        });
    }

    // ===================================
    // RENDER TESTIMONIALS
    // ===================================
    function renderTestimonials(testimonials) {
        if (!testimonialsGrid || !testimonials) return;

        testimonialsGrid.innerHTML = '';

        testimonials.forEach(t => {
            const stars = '★'.repeat(t.rating) + '☆'.repeat(5 - t.rating);
            const card = document.createElement('div');
            card.className = 'testimonial-card reveal visible';
            card.innerHTML = `
                <div class="testimonial-stars" aria-label="${t.rating} étoiles sur 5">${stars}</div>
                <p class="testimonial-text">"${t.text}"</p>
                <span class="testimonial-author">${t.name}</span>
            `;
            testimonialsGrid.appendChild(card);
        });
    }
})();
