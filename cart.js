// Cart Page JavaScript

// Coupon codes
const coupons = {
    'WELCOME10': { discount: 10, type: 'percentage', minAmount: 1000 },
    'SAVE500': { discount: 500, type: 'fixed', minAmount: 2000 },
    'NEPAL20': { discount: 20, type: 'percentage', minAmount: 3000 }
};

// Initialize cart page
document.addEventListener('DOMContentLoaded', function() {
    console.log('Cart page loaded, initializing...'); // Debug log
    
    // Add a small delay to ensure all elements are ready
    setTimeout(() => {
        console.log('Starting cart initialization after delay...'); // Debug log
        loadCartItems();
        updateCartCount();
        initializeCartInteractions();
        initializeRecommendedProducts();
    }, 100);
});

// Load cart items from localStorage
function loadCartItems() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    console.log('Cart items loaded:', cart); // Debug log
    console.log('Cart length:', cart.length); // Debug log
    
    // Check if required DOM elements exist
    const cartEmpty = document.getElementById('cartEmpty');
    const cartItemsList = document.getElementById('cartItemsList');
    const cartSummary = document.getElementById('cartSummary');
    
    console.log('DOM elements check:', {
        cartEmpty: !!cartEmpty,
        cartItemsList: !!cartItemsList,
        cartSummary: !!cartSummary
    });
    
    if (!cartEmpty || !cartItemsList || !cartSummary) {
        console.error('Required DOM elements not found, retrying in 500ms...');
        setTimeout(loadCartItems, 500);
        return;
    }
    
    if (cart.length === 0) {
        console.log('Cart is empty, showing empty state'); // Debug log
        showEmptyCart();
    } else {
        console.log('Cart has items, showing cart items'); // Debug log
        showCartItems(cart);
        updateCartSummary(cart);
        showRecommendedProducts();
    }
}

// Show empty cart state
function showEmptyCart() {
    console.log('Showing empty cart state'); // Debug log
    document.getElementById('cartEmpty').style.display = 'block';
    document.getElementById('cartItemsList').style.display = 'none';
    document.getElementById('cartSummary').style.display = 'none';
    document.getElementById('recommendedProducts').style.display = 'none';
}

// Show cart items
function showCartItems(cart) {
    console.log('Showing cart items:', cart); // Debug log
    const cartItemsList = document.getElementById('cartItemsList');
    const cartEmpty = document.getElementById('cartEmpty');
    const cartSummary = document.getElementById('cartSummary');
    
    if (!cartItemsList || !cartEmpty || !cartSummary) {
        console.error('Required cart elements not found');
        return;
    }
    
    cartEmpty.style.display = 'none';
    cartItemsList.style.display = 'block';
    cartSummary.style.display = 'block';
    
    cartItemsList.innerHTML = '';
    
    cart.forEach((item, index) => {
        const cartItem = createCartItemElement(item, index);
        cartItemsList.appendChild(cartItem);
    });
    
    console.log('Cart items displayed successfully'); // Debug log
}

// Create cart item element
function createCartItemElement(item, index) {
    const cartItem = document.createElement('div');
    cartItem.className = 'cart-item';
    cartItem.setAttribute('data-item-id', item.id);
    cartItem.setAttribute('data-item-index', index);
    
    cartItem.innerHTML = `
        <div class="cart-item-image">
            <img src="${item.image || 'assets/Gemini_Generated_Image_9go7qg9go7qg9go7.png'}" alt="${item.title}" class="cart-item-img">
        </div>
        <div class="cart-item-details">
            <h3 class="cart-item-title">${item.title}</h3>
            <p class="cart-item-variants">Size: ${item.size} | Color: ${item.color}</p>
            <p class="cart-item-price">Rs. ${item.price.toLocaleString()}</p>
        </div>
        <div class="cart-item-controls">
            <div class="quantity-controls">
                <button class="qty-btn" onclick="updateQuantity(${index}, -1)">-</button>
                <input type="number" class="qty-input" value="${item.quantity}" min="1" max="10" onchange="updateQuantity(${index}, 0, this.value)">
                <button class="qty-btn" onclick="updateQuantity(${index}, 1)">+</button>
            </div>
            <button class="remove-item" onclick="removeItem(${index})" title="Remove item">
                <i class="fas fa-trash"></i>
            </button>
        </div>
    `;
    
    return cartItem;
}

// Update quantity
function updateQuantity(index, change, newValue = null) {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    if (newValue !== null) {
        cart[index].quantity = parseInt(newValue);
    } else {
        cart[index].quantity += change;
    }
    
    // Ensure quantity is between 1 and 10
    cart[index].quantity = Math.max(1, Math.min(10, cart[index].quantity));
    
    // Remove item if quantity is 0
    if (cart[index].quantity === 0) {
        cart.splice(index, 1);
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    loadCartItems();
    updateCartCount();
    
    // Show notification
    if (cart.length > 0) {
        showNotification('Cart updated', 'success');
    }
}

// Remove item from cart
function removeItem(index) {
    if (confirm('Are you sure you want to remove this item from your cart?')) {
        const cart = JSON.parse(localStorage.getItem('cart')) || [];
        cart.splice(index, 1);
        localStorage.setItem('cart', JSON.stringify(cart));
        loadCartItems();
        updateCartCount();
        showNotification('Item removed from cart', 'info');
    }
}

// Update cart summary
function updateCartSummary(cart) {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = 0; // Free shipping for all t-shirts
    const tax = 0; // No tax for t-shirts
    const total = subtotal + shipping + tax;
    
    // Apply coupon discount if any
    const appliedCoupon = JSON.parse(localStorage.getItem('appliedCoupon'));
    let discount = 0;
    if (appliedCoupon) {
        if (appliedCoupon.type === 'percentage') {
            discount = Math.round(subtotal * appliedCoupon.discount / 100);
        } else {
            discount = appliedCoupon.discount;
        }
        total -= discount;
    }
    
    const subtotalElement = document.getElementById('subtotal');
    const totalElement = document.getElementById('total');
    
    if (subtotalElement) {
        subtotalElement.textContent = `Rs. ${subtotal.toLocaleString()}`;
    }
    if (totalElement) {
        totalElement.textContent = `Rs. ${total.toLocaleString()}`;
    }
    
    // Show applied coupon
    if (appliedCoupon) {
        showNotification(`Coupon "${appliedCoupon.code}" applied! You saved Rs. ${discount.toLocaleString()}`, 'success');
    }
}

// Initialize cart interactions
function initializeCartInteractions() {
    // Checkout button
    const checkoutBtn = document.getElementById('checkoutBtn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', proceedToCheckout);
        console.log('Checkout button event listener added');
    } else {
        console.error('Checkout button not found');
    }
}

// Apply coupon
function applyCoupon() {
    const couponCodeElement = document.getElementById('couponCode');
    if (!couponCodeElement) {
        showNotification('Coupon functionality not available on this page', 'error');
        return;
    }
    
    const couponCode = couponCodeElement.value.trim().toUpperCase();
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    if (!couponCode) {
        showCouponMessage('Please enter a coupon code', 'error');
        return;
    }
    
    if (coupons[couponCode]) {
        const coupon = coupons[couponCode];
        
        if (subtotal >= coupon.minAmount) {
            localStorage.setItem('appliedCoupon', JSON.stringify({
                code: couponCode,
                discount: coupon.discount,
                type: coupon.type
            }));
            
            updateCartSummary(cart);
            showCouponMessage(`Coupon "${couponCode}" applied successfully!`, 'success');
            couponCodeElement.value = '';
        } else {
            showCouponMessage(`Minimum order amount of Rs. ${coupon.minAmount.toLocaleString()} required for this coupon`, 'error');
        }
    } else {
        showCouponMessage('Invalid coupon code', 'error');
    }
}

// Show coupon message
function showCouponMessage(message, type) {
    const messageDiv = document.getElementById('couponMessage');
    if (messageDiv) {
        messageDiv.textContent = message;
        messageDiv.className = `coupon-message ${type}`;
        
        // Clear message after 5 seconds
        setTimeout(() => {
            messageDiv.textContent = '';
            messageDiv.className = 'coupon-message';
        }, 5000);
    } else {
        // Fallback to notification if coupon message element doesn't exist
        showNotification(message, type);
    }
}

// Proceed to checkout
function proceedToCheckout() {
    console.log('Proceed to checkout clicked');
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    console.log('Cart items for checkout:', cart);
    
    if (cart.length === 0) {
        console.log('Cart is empty, showing error');
        showNotification('Your cart is empty', 'error');
        return;
    }
    
    // Save cart data for checkout
    sessionStorage.setItem('checkoutCart', JSON.stringify(cart));
    console.log('Cart data saved to sessionStorage');
    
    // Redirect to checkout
    console.log('Redirecting to checkout.html');
    window.location.href = 'checkout.html';
}

// Initialize recommended products
function initializeRecommendedProducts() {
    document.querySelectorAll('.product-card').forEach(card => {
        card.addEventListener('click', function() {
            const productId = this.getAttribute('data-product');
            window.location.href = `product.html?id=${productId}`;
        });
    });
}

// Show recommended products
function showRecommendedProducts() {
    document.getElementById('recommendedProducts').style.display = 'block';
}

// Update cart count in navigation
function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const cartCount = document.getElementById('cartCount');
    
    cartCount.textContent = totalItems;
    
    // Animate cart count update
    cartCount.classList.add('updated');
    setTimeout(() => {
        cartCount.classList.remove('updated');
    }, 500);
}

// Clear cart
function clearCart() {
    if (confirm('Are you sure you want to clear your entire cart?')) {
        localStorage.removeItem('cart');
        localStorage.removeItem('appliedCoupon');
        loadCartItems();
        updateCartCount();
        showNotification('Cart cleared', 'info');
    }
}

// Show notification
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span class="notification-message">${message}</span>
            <button class="notification-close">&times;</button>
        </div>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? '#4CAF50' : type === 'error' ? '#f44336' : '#2196F3'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        z-index: 10000;
        max-width: 400px;
        animation: slideInRight 0.3s ease;
    `;
    
    // Add to page
    document.body.appendChild(notification);
    
    // Close button functionality
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.addEventListener('click', () => {
        notification.remove();
    });
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.remove();
        }
    }, 5000);
}

// Add CSS for notification animations (only if not already added)
if (!document.querySelector('#cart-notification-styles')) {
    const style = document.createElement('style');
    style.id = 'cart-notification-styles';
    style.textContent = `
        @keyframes slideInRight {
            from {
                opacity: 0;
                transform: translateX(100%);
            }
            to {
                opacity: 1;
                transform: translateX(0);
            }
        }
        
        .notification-content {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 1rem;
        }
        
        .notification-close {
            background: none;
            border: none;
            color: white;
            font-size: 1.5rem;
            cursor: pointer;
            padding: 0;
            width: 24px;
            height: 24px;
            display: flex;
            align-items: center;
            justify-content: center;
        }
        
        .notification-close:hover {
            opacity: 0.8;
        }
    `;
    document.head.appendChild(style);
}

// Auto-save cart changes
function autoSaveCart() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    if (cart.length > 0) {
        // You can add auto-save functionality here
        // For example, save to server or update user preferences
    }
}

// Initialize auto-save
setInterval(autoSaveCart, 30000); // Auto-save every 30 seconds

// Handle page visibility change (save cart when user leaves)
document.addEventListener('visibilitychange', function() {
    if (document.hidden) {
        autoSaveCart();
    }
});

// Handle beforeunload event
window.addEventListener('beforeunload', function() {
    autoSaveCart();
});

// Add cart persistence across sessions
function persistCart() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    if (cart.length > 0) {
        // Store cart with timestamp
        const cartData = {
            items: cart,
            timestamp: Date.now()
        };
        localStorage.setItem('persistentCart', JSON.stringify(cartData));
    }
}

// Load persistent cart on page load
function loadPersistentCart() {
    const persistentCart = JSON.parse(localStorage.getItem('persistentCart'));
    if (persistentCart) {
        const now = Date.now();
        const cartAge = now - persistentCart.timestamp;
        const maxAge = 7 * 24 * 60 * 60 * 1000; // 7 days
        
        if (cartAge < maxAge) {
            // Cart is still valid
            localStorage.setItem('cart', JSON.stringify(persistentCart.items));
        } else {
            // Cart is too old, remove it
            localStorage.removeItem('persistentCart');
        }
    }
}

// Initialize persistent cart
document.addEventListener('DOMContentLoaded', loadPersistentCart);

// Save cart periodically
setInterval(persistCart, 60000); // Save every minute

// Debug function to check cart state
function debugCart() {
    console.log('=== CART DEBUG ===');
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    console.log('Cart from localStorage:', cart);
    console.log('Cart length:', cart.length);
    console.log('Cart items:', cart);
    
    // Force reload cart items
    console.log('Force reloading cart items...');
    loadCartItems();
    
    // Check DOM elements
    const cartEmpty = document.getElementById('cartEmpty');
    const cartItemsList = document.getElementById('cartItemsList');
    const cartSummary = document.getElementById('cartSummary');
    
    console.log('Cart empty element:', cartEmpty);
    console.log('Cart items list element:', cartItemsList);
    console.log('Cart summary element:', cartSummary);
    
    if (cart.length > 0) {
        console.log('Cart has items, forcing display...');
        showCartItems(cart);
        updateCartSummary(cart);
    }
    
    alert(`Cart Debug:\nItems in cart: ${cart.length}\nCheck console for details.`);
}
