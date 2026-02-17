// ===================================
// LA VERA PIZZA - CART SYSTEM
// ===================================

(function () {
    let cart = JSON.parse(localStorage.getItem('vera-cart') || '[]');

    // DOM Elements
    const cartToggle = document.getElementById('cart-toggle');
    const cartSidebar = document.getElementById('cart-sidebar');
    const cartOverlay = document.getElementById('cart-overlay');
    const cartClose = document.getElementById('cart-close');
    const cartItems = document.getElementById('cart-items');
    const cartEmpty = document.getElementById('cart-empty');
    const cartFooter = document.getElementById('cart-footer');
    const cartCount = document.getElementById('cart-count');
    const cartTotal = document.getElementById('cart-total');
    const cartCheckout = document.getElementById('cart-checkout');
    const cartClear = document.getElementById('cart-clear');
    const orderModal = document.getElementById('order-modal');

    // ===================================
    // TOGGLE CART SIDEBAR
    // ===================================
    function openCart() {
        if (cartSidebar) cartSidebar.classList.add('active');
        if (cartOverlay) cartOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeCart() {
        if (cartSidebar) cartSidebar.classList.remove('active');
        if (cartOverlay) cartOverlay.classList.remove('active');
        document.body.style.overflow = '';
    }

    if (cartToggle) cartToggle.addEventListener('click', openCart);
    if (cartClose) cartClose.addEventListener('click', closeCart);
    if (cartOverlay) cartOverlay.addEventListener('click', closeCart);

    // ===================================
    // ADD TO CART
    // ===================================
    window.addToCart = function (item) {
        const existing = cart.find(c => c.id === item.id);
        if (existing) {
            existing.quantity++;
        } else {
            cart.push({ ...item, quantity: 1 });
        }
        saveCart();
        renderCart();
        if (window.showToast) {
            window.showToast(`${item.name} ajouté au panier`);
        }
    };

    // ===================================
    // SAVE CART
    // ===================================
    function saveCart() {
        localStorage.setItem('vera-cart', JSON.stringify(cart));
    }

    // ===================================
    // RENDER CART
    // ===================================
    function renderCart() {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

        // Update count badge
        if (cartCount) {
            cartCount.textContent = totalItems;
            cartCount.classList.toggle('hidden', totalItems === 0);
        }

        // Update total
        if (cartTotal) {
            cartTotal.textContent = totalPrice.toFixed(2).replace('.', ',') + ' €';
        }

        // Show/hide empty state and footer
        if (cartEmpty) cartEmpty.style.display = cart.length === 0 ? 'block' : 'none';
        if (cartFooter) cartFooter.style.display = cart.length > 0 ? 'block' : 'none';

        // Render items
        if (!cartItems) return;

        // Remove old items but keep empty div
        cartItems.querySelectorAll('.cart-item').forEach(el => el.remove());

        cart.forEach(item => {
            const div = document.createElement('div');
            div.className = 'cart-item';
            div.innerHTML = `
                <div class="cart-item-details">
                    <span class="cart-item-name">${item.name}</span>
                    <span class="cart-item-price">${item.price.toFixed(2).replace('.', ',')} €</span>
                    <div class="cart-item-quantity">
                        <button class="qty-btn" data-action="decrease" data-id="${item.id}" aria-label="Diminuer la quantité">−</button>
                        <span>${item.quantity}</span>
                        <button class="qty-btn" data-action="increase" data-id="${item.id}" aria-label="Augmenter la quantité">+</button>
                    </div>
                </div>
                <button class="cart-item-remove" data-id="${item.id}" aria-label="Retirer ${item.name}">
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
                </button>
            `;
            cartItems.appendChild(div);
        });

        // Event delegation for quantity buttons and remove
        cartItems.querySelectorAll('.qty-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const id = btn.dataset.id;
                const action = btn.dataset.action;
                const item = cart.find(c => c.id === id);
                if (!item) return;

                if (action === 'increase') {
                    item.quantity++;
                } else if (action === 'decrease') {
                    item.quantity--;
                    if (item.quantity <= 0) {
                        cart = cart.filter(c => c.id !== id);
                    }
                }
                saveCart();
                renderCart();
            });
        });

        cartItems.querySelectorAll('.cart-item-remove').forEach(btn => {
            btn.addEventListener('click', () => {
                cart = cart.filter(c => c.id !== btn.dataset.id);
                saveCart();
                renderCart();
            });
        });
    }

    // ===================================
    // CHECKOUT
    // ===================================
    if (cartCheckout) {
        cartCheckout.addEventListener('click', () => {
            if (cart.length === 0) return;
            cart = [];
            saveCart();
            renderCart();
            closeCart();
            if (orderModal) {
                orderModal.classList.add('visible');
                orderModal.setAttribute('aria-hidden', 'false');
            }
        });
    }

    // ===================================
    // CLEAR CART
    // ===================================
    if (cartClear) {
        cartClear.addEventListener('click', () => {
            cart = [];
            saveCart();
            renderCart();
        });
    }

    // ===================================
    // MODAL STYLES
    // ===================================
    const modalStyle = document.createElement('style');
    modalStyle.textContent = `
        .modal-overlay {
            position: fixed;
            inset: 0;
            background: rgba(0,0,0,0.8);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 600;
            opacity: 0;
            visibility: hidden;
            transition: all 0.3s ease;
        }
        .modal-overlay.visible {
            opacity: 1;
            visibility: visible;
        }
        .modal-content {
            background: var(--bg-secondary, #242424);
            padding: 3rem;
            border-radius: 16px;
            text-align: center;
            max-width: 400px;
            width: 90%;
            border: 1px solid rgba(212,175,55,0.2);
        }
        .modal-icon { font-size: 3rem; margin-bottom: 1rem; }
        .modal-text {
            color: var(--text-gray, #a0a0a0);
            margin: 1rem 0 2rem;
        }
    `;
    document.head.appendChild(modalStyle);

    // Initial render
    renderCart();
})();
