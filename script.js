// Global scripts for Cakes_n_Candle

// Global scripts for Cakes_n_Candle

document.addEventListener('DOMContentLoaded', () => {
    // Parallax effect for the hero section
    const parallaxBg = document.querySelector('.hero-parallax-bg');
    
    window.addEventListener('scroll', () => {
        const scrolled = window.scrollY;
        
        // Only animate if in top portion of page to save performance
        if (scrolled < window.innerHeight && parallaxBg) {
            // Move background at half the speed of scroll
            parallaxBg.style.transform = `translateY(${scrolled * 0.5}px)`;
        }
    });

    // Cart Logic
    let cart = [];
    const cartBtn = document.getElementById('cartBtn');
    const checkoutModal = document.getElementById('checkoutModal');
    const closeModal = document.getElementById('closeModal');
    const cartItemsContainer = document.getElementById('cartItems');
    const cartSubtotal = document.getElementById('cartSubtotal');
    const addButtons = document.querySelectorAll('.add-to-cart-btn');

    // Toggle Modal
    cartBtn.addEventListener('click', () => {
        checkoutModal.classList.add('active');
        renderCart();
    });

    closeModal.addEventListener('click', () => {
        checkoutModal.classList.remove('active');
    });

    // Close on outside click
    checkoutModal.addEventListener('click', (e) => {
        if (e.target === checkoutModal) {
            checkoutModal.classList.remove('active');
        }
    });

    // Add to cart
    addButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const name = e.target.dataset.name;
            const price = parseFloat(e.target.dataset.price);
            
            const existingItem = cart.find(item => item.name === name);
            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                cart.push({ name, price, quantity: 1 });
            }
            
            updateCartCount();
            
            // Subtle feedback
            const originalText = e.target.innerText;
            e.target.innerText = "Added!";
            e.target.style.backgroundColor = "var(--color-text)";
            e.target.style.color = "var(--color-bg)";
            
            setTimeout(() => {
                e.target.innerText = originalText;
                e.target.style.backgroundColor = "transparent";
                e.target.style.color = "inherit";
            }, 1000);
        });
    });

    function updateCartCount() {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartBtn.innerText = `Cart (${totalItems})`;
    }

    function renderCart() {
        if (cart.length === 0) {
            cartItemsContainer.innerHTML = '<p>Your cart is magically empty.</p>';
            cartSubtotal.innerText = '$0';
            return;
        }

        let html = '';
        let total = 0;

        cart.forEach((item, index) => {
            const itemTotal = item.price * item.quantity;
            total += itemTotal;
            html += `
                <div style="display: flex; justify-content: space-between; margin-bottom: 1rem; align-items: center; border-bottom: 1px solid #f0f0f0; padding-bottom: 0.5rem;">
                    <div>
                        <h4 style="font-weight: 500;">${item.name}</h4>
                        <span style="font-size: 0.85rem; color: var(--color-text-light);">$${item.price} x ${item.quantity}</span>
                    </div>
                    <div style="display: flex; align-items: center; gap: 1rem;">
                        <span>$${itemTotal}</span>
                        <button onclick="removeCartItem(${index})" style="background:none; border:none; cursor:pointer; color:#999;">&times;</button>
                    </div>
                </div>
            `;
        });

        cartItemsContainer.innerHTML = html;
        cartSubtotal.innerText = `$${total}`;
    }

    // Expose global remove function
    window.removeCartItem = function(index) {
        cart.splice(index, 1);
        updateCartCount();
        renderCart();
    };
});
