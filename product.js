// Product Page JavaScript

// Product data
const products = {
    1: {
        id: 1,
        title: "GYM Tshirt",
        price: 800,
        originalPrice: 1000,
        discount: 20,
        description: "Comfortable and stylish gym wear perfect for workouts and casual wear. Made from breathable cotton fabric with moisture-wicking technology. Features a modern fit and comfortable design for all-day wear.",
        images: ["assets/Gemini_Generated_Image_9go7qg9go7qg9go7.png", "assets/Gemini_Generated_Image_9go7qg9go7qg9go7.png", "assets/Gemini_Generated_Image_9go7qg9go7qg9go7.png", "assets/Gemini_Generated_Image_9go7qg9go7qg9go7.png"],
        sizes: [],
        colors: [],
        category: "sports",
        inStock: true
    },
    2: {
        id: 2,
        title: "Inspiration Tshirt",
        price: 850,
        originalPrice: 1000,
        discount: 15,
        description: "Motivational and inspiring designs that uplift your spirit. Made from premium cotton fabric with vibrant prints that spread positivity and motivation. Perfect for daily wear and special occasions.",
        images: ["assets/Gemini_Generated_Image_bolehvbolehvbole.png", "assets/Gemini_Generated_Image_bolehvbolehvbole.png", "assets/Gemini_Generated_Image_bolehvbolehvbole.png", "assets/Gemini_Generated_Image_bolehvbolehvbole.png"],
        sizes: [],
        colors: [],
        category: "inspirational",
        inStock: true
    },
    3: {
        id: 3,
        title: "Modern Tshirt",
        price: 849,
        originalPrice: 1000,
        discount: 15,
        description: "Contemporary and trendy designs that reflect modern fashion trends. Made from high-quality cotton blend fabric with stylish graphics and comfortable fit. Perfect for casual wear and social occasions.",
        images: ["assets/Gemini_Generated_Image_eu5bodeu5bodeu5b.png", "assets/Gemini_Generated_Image_eu5bodeu5bodeu5b.png", "assets/Gemini_Generated_Image_eu5bodeu5bodeu5b.png", "assets/Gemini_Generated_Image_eu5bodeu5bodeu5b.png"],
        sizes: [],
        colors: [],
        category: "modern",
        inStock: true
    },
    4: {
        id: 4,
        title: "Naruto Tshirt",
        price: 810,
        originalPrice: 950,
        discount: 15,
        description: "Anime-inspired designs for Naruto fans. Features iconic characters and symbols from the popular anime series. Made from high-quality cotton blend fabric with vibrant prints that showcase your love for the Hidden Leaf Village.",
        images: ["assets/Gemini_Generated_Image_hifbrahifbrahifb.png", "assets/Gemini_Generated_Image_hifbrahifbrahifb.png", "assets/Gemini_Generated_Image_hifbrahifbrahifb.png", "assets/Gemini_Generated_Image_hifbrahifbrahifb.png"],
        sizes: [],
        colors: [],
        category: "anime",
        inStock: true
    },
    5: {
        id: 5,
        title: "Samurai",
        price: 750,
        originalPrice: 900,
        discount: 17,
        description: "Traditional Japanese warrior-inspired designs. Features iconic samurai motifs, katana swords, and traditional Japanese patterns. Made from high-quality cotton blend fabric with detailed prints that honor the ancient warrior spirit.",
        images: ["assets/Gemini_Generated_Image_k3vtoik3vtoik3vt.png", "assets/Gemini_Generated_Image_k3vtoik3vtoik3vt.png", "assets/Gemini_Generated_Image_k3vtoik3vtoik3vt.png", "assets/Gemini_Generated_Image_k3vtoik3vtoik3vt.png"],
        sizes: [],
        colors: [],
        category: "traditional",
        inStock: true
    },
    8: {
        id: 8,
        title: "black cloth naruto",
        price: 789,
        originalPrice: 899,
        discount: 12,
        description: "Stylish graphic tee from the special collection.",
        images: ["assets/Gemini_Generated_Image_frfse6frfse6frfs.png"],
        sizes: [],
        colors: [],
        category: "special",
        inStock: true
    },
    9: {
        id: 9,
        title: "Street Hero Tshirt",
        price: 809,
        originalPrice: 920,
        discount: 12,
        description: "Comfortable graphic tee with modern print.",
        images: ["assets/Gemini_Generated_Image_iq75qfiq75qfiq75.png"],
        sizes: [],
        colors: [],
        category: "special",
        inStock: true
    },
    10: {
        id: 10,
        title: "Gentleman",
        price: 819,
        originalPrice: 930,
        discount: 12,
        description: "Premium cotton tee with unique graphic.",
        images: ["assets/Gemini_Generated_Image_j36fcdj36fcdj36f.png"],
        sizes: [],
        colors: [],
        category: "special",
        inStock: true
    },
    11: {
        id: 11,
        title: "Inspiration Tshirt Black",
        price: 799,
        originalPrice: 910,
        discount: 12,
        description: "Everyday tee with clean graphic style.",
        images: ["assets/Gemini_Generated_Image_j9br0yj9br0yj9br.png"],
        sizes: [],
        colors: [],
        category: "special",
        inStock: true
    },
    12: {
        id: 12,
        title: "Graphic Tee L1S8V7",
        price: 789,
        originalPrice: 899,
        discount: 12,
        description: "Soft tee with a minimalist graphic touch.",
        images: ["assets/Gemini_Generated_Image_l1s8v7l1s8v7l1s8.png"],
        sizes: [],
        colors: [],
        category: "special",
        inStock: true
    },
    13: {
        id: 13,
        title: "Gym Tshirt Black",
        price: 809,
        originalPrice: 920,
        discount: 12,
        description: "Trendy graphic tee to elevate your look.",
        images: ["assets/Gemini_Generated_Image_l36j8fl36j8fl36j.png"],
        sizes: [],
        colors: [],
        category: "special",
        inStock: true
    },
    14: {
        id: 14,
        title: "Samurai White",
        price: 799,
        originalPrice: 910,
        discount: 12,
        description: "Limited graphic tee from the special drop.",
        images: ["assets/Gemini_Generated_Image_pzrislpzrislpzri.png"],
        sizes: [],
        colors: [],
        category: "special",
        inStock: true
    }
};

// Get product ID from URL
function getProductId() {
    const urlParams = new URLSearchParams(window.location.search);
    const id = urlParams.get('id');
    console.log('URL parameter id:', id); // Debug log
    const productId = parseInt(id) || 1;
    console.log('Parsed product ID:', productId); // Debug log
    return productId;
}

// Load product data
function loadProduct() {
    const productId = getProductId();
    console.log('Loading product with ID:', productId); // Debug log
    console.log('Available products:', Object.keys(products)); // Debug log
    const product = products[productId];
    
    if (!product) {
        console.error('Product not found for ID:', productId);
        console.error('Available product IDs:', Object.keys(products));
        
        // Show error message to user
        document.getElementById('productTitle').textContent = 'Product Not Found';
        document.getElementById('productDescription').textContent = 'Sorry, the requested product could not be found.';
        document.getElementById('productPrice').textContent = 'Rs. 0';
        document.getElementById('originalPrice').textContent = 'Rs. 0';
        document.getElementById('discount').textContent = '0% OFF';
        document.getElementById('breadcrumbProduct').textContent = 'Product Not Found';
        
        return;
    }
    
    console.log('Product loaded:', product); // Debug log
    
    // Update page content
    document.getElementById('productTitle').textContent = product.title;
    document.getElementById('breadcrumbProduct').textContent = product.title;
    document.getElementById('productPrice').textContent = `Rs. ${product.price.toLocaleString()}`;
    document.getElementById('originalPrice').textContent = `Rs. ${product.originalPrice.toLocaleString()}`;
    document.getElementById('discount').textContent = `${product.discount}% OFF`;
    document.getElementById('productDescription').textContent = product.description;

    // Update images: main image and thumbnails from product.images
    try {
        const mainImage = document.getElementById('mainImage');
        if (mainImage && Array.isArray(product.images) && product.images.length > 0) {
            mainImage.src = product.images[0];
            mainImage.alt = product.title;
        }

        const thumbnailImgs = document.querySelectorAll('.thumbnail img');
        if (thumbnailImgs && thumbnailImgs.length > 0) {
            thumbnailImgs.forEach((imgEl, index) => {
                const src = product.images[index] || product.images[0] || imgEl.getAttribute('src');
                imgEl.setAttribute('src', src);
                imgEl.setAttribute('alt', `${product.title} View ${index + 1}`);
                const thumb = imgEl.closest('.thumbnail');
                if (thumb) {
                    if (index === 0) {
                        thumb.classList.add('active');
                    } else {
                        thumb.classList.remove('active');
                    }
                }
            });
        }
    } catch (err) {
        console.error('Error updating product images:', err);
    }
    
    // Update page title
    document.title = `${product.title} - designX`;
    
    // Store current product in session
    sessionStorage.setItem('currentProduct', JSON.stringify(product));
    console.log('Product stored in sessionStorage'); // Debug log
}

// Initialize product page
document.addEventListener('DOMContentLoaded', function() {
    loadProduct();
    updateCartCount();
    initializeProductInteractions();
    initializeTabs();
});

// Product interactions
function initializeProductInteractions() {
    // Size selection (if size buttons exist)
    const sizeButtons = document.querySelectorAll('.size-btn');
    if (sizeButtons.length > 0) {
        sizeButtons.forEach(btn => {
            btn.addEventListener('click', function() {
                document.querySelectorAll('.size-btn').forEach(b => b.classList.remove('active'));
                this.classList.add('active');
            });
        });
    }
    
    // Color selection (if color buttons exist)
    const colorButtons = document.querySelectorAll('.color-btn');
    if (colorButtons.length > 0) {
        colorButtons.forEach(btn => {
            btn.addEventListener('click', function() {
                document.querySelectorAll('.color-btn').forEach(b => b.classList.remove('active'));
                this.classList.add('active');
            });
        });
    }
    
    // Quantity controls
    const decreaseBtn = document.getElementById('decreaseQty');
    const increaseBtn = document.getElementById('increaseQty');
    const quantityInput = document.getElementById('quantity');
    
    decreaseBtn.addEventListener('click', function() {
        const currentQty = parseInt(quantityInput.value);
        if (currentQty > 1) {
            quantityInput.value = currentQty - 1;
        }
    });
    
    increaseBtn.addEventListener('click', function() {
        const currentQty = parseInt(quantityInput.value);
        if (currentQty < 10) {
            quantityInput.value = currentQty + 1;
        }
    });
    
    // Add to cart
    document.getElementById('addToCart').addEventListener('click', addToCart);
    
    // Buy now
    document.getElementById('buyNow').addEventListener('click', buyNow);
    
    // Related products
    document.querySelectorAll('.product-card').forEach(card => {
        card.addEventListener('click', function() {
            const productId = this.getAttribute('data-product');
            window.location.href = `product.html?id=${productId}`;
        });
    });
}

// Add to cart functionality
function addToCart() {
    const product = JSON.parse(sessionStorage.getItem('currentProduct'));
    console.log('Product data:', product); // Debug log
    
    // Get selected size and color (if they exist)
    const sizeButton = document.querySelector('.size-btn.active');
    const colorButton = document.querySelector('.color-btn.active');
    const selectedSize = sizeButton ? sizeButton.getAttribute('data-size') : 'One Size';
    const selectedColor = colorButton ? colorButton.getAttribute('data-color') : 'Default';
    const quantity = parseInt(document.getElementById('quantity').value);
    
    console.log('Selected size:', selectedSize, 'color:', selectedColor, 'quantity:', quantity); // Debug log
    
    const cartItem = {
        id: product.id,
        title: product.title,
        price: product.price,
        size: selectedSize,
        color: selectedColor,
        quantity: quantity,
        image: product.images[0]
    };
    
    console.log('Cart item to add:', cartItem); // Debug log
    
    // Get existing cart
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    console.log('Existing cart:', cart); // Debug log
    
    // Check if item already exists with same size and color
    const existingItemIndex = cart.findIndex(item => 
        item.id === cartItem.id && 
        item.size === cartItem.size && 
        item.color === cartItem.color
    );
    
    if (existingItemIndex > -1) {
        // Update quantity
        cart[existingItemIndex].quantity += cartItem.quantity;
    } else {
        // Add new item
        cart.push(cartItem);
    }
    
    // Save to localStorage
    localStorage.setItem('cart', JSON.stringify(cart));
    console.log('Cart saved to localStorage:', cart); // Debug log
    
    // Update cart count
    updateCartCount();
    
    // Show success message
    showNotification('Product added to cart!', 'success');
    
    // Animate cart icon
    animateCartIcon();
}

// Buy now functionality
function buyNow() {
    addToCart();
    // Redirect to checkout
    setTimeout(() => {
        window.location.href = 'checkout.html';
    }, 1000);
}

// Update cart count in navigation
function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    console.log('Updating cart count to:', totalItems); // Debug log
    const cartCountElement = document.getElementById('cartCount');
    if (cartCountElement) {
        cartCountElement.textContent = totalItems;
    } else {
        console.error('Cart count element not found');
    }
}

// Animate cart icon
function animateCartIcon() {
    const cartIcon = document.querySelector('.cart-link');
    cartIcon.style.transform = 'scale(1.2)';
    cartIcon.style.color = 'var(--primary-red)';
    
    setTimeout(() => {
        cartIcon.style.transform = 'scale(1)';
        cartIcon.style.color = '';
    }, 300);
}

// Tab functionality
function initializeTabs() {
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabPanels = document.querySelectorAll('.tab-panel');
    
    tabBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const targetTab = this.getAttribute('data-tab');
            
            // Remove active class from all tabs and panels
            tabBtns.forEach(b => b.classList.remove('active'));
            tabPanels.forEach(p => p.classList.remove('active'));
            
            // Add active class to clicked tab and corresponding panel
            this.classList.add('active');
            document.getElementById(targetTab).classList.add('active');
        });
    });
}

// Image gallery functionality
function initializeImageGallery() {
    const thumbnails = document.querySelectorAll('.thumbnail');
    const mainImage = document.getElementById('mainImage');
    
    thumbnails.forEach(thumb => {
        thumb.addEventListener('click', function() {
            thumbnails.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            const img = this.querySelector('img');
            if (img && mainImage) {
                mainImage.src = img.getAttribute('src');
                const product = JSON.parse(sessionStorage.getItem('currentProduct'));
                if (product) {
                    mainImage.alt = `${product.title}`;
                }
            }
        });
    });
}

// Initialize image gallery
document.addEventListener('DOMContentLoaded', initializeImageGallery);

// Form validation for reviews (if you add a review form)
function validateReviewForm(form) {
    const name = form.querySelector('input[name="name"]').value;
    const email = form.querySelector('input[name="email"]').value;
    const rating = form.querySelector('input[name="rating"]:checked');
    const comment = form.querySelector('textarea[name="comment"]').value;
    
    if (!name || !email || !rating || !comment) {
        showNotification('Please fill in all fields', 'error');
        return false;
    }
    
    if (!isValidEmail(email)) {
        showNotification('Please enter a valid email address', 'error');
        return false;
    }
    
    return true;
}

// Email validation
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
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

// Wishlist functionality (optional)
function toggleWishlist() {
    const product = JSON.parse(sessionStorage.getItem('currentProduct'));
    let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
    
    const existingIndex = wishlist.findIndex(item => item.id === product.id);
    
    if (existingIndex > -1) {
        wishlist.splice(existingIndex, 1);
        showNotification('Removed from wishlist', 'info');
    } else {
        wishlist.push({
            id: product.id,
            title: product.title,
            price: product.price,
            image: product.images[0]
        });
        showNotification('Added to wishlist', 'success');
    }
    
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
}

// Share product functionality
function shareProduct() {
    const product = JSON.parse(sessionStorage.getItem('currentProduct'));
    const url = window.location.href;
    const text = `Check out this ${product.title} from Nepal Fashion!`;
    
    if (navigator.share) {
        navigator.share({
            title: product.title,
            text: text,
            url: url
        });
    } else {
        // Fallback - copy to clipboard
        navigator.clipboard.writeText(url).then(() => {
            showNotification('Product link copied to clipboard!', 'success');
        });
    }
}

// Zoom functionality for product images (if needed)
function initializeImageZoom() {
    const mainImage = document.getElementById('mainImage');
    
    mainImage.addEventListener('click', function() {
        // Create modal for image zoom
        const modal = document.createElement('div');
        modal.className = 'image-modal';
        modal.innerHTML = `
            <div class="modal-content">
                <span class="close-modal">&times;</span>
                <img src="${this.src}" alt="Product Image">
            </div>
        `;
        
        modal.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.9);
            display: flex;
            justify-content: center;
            align-items: center;
            z-index: 10000;
        `;
        
        document.body.appendChild(modal);
        
        // Close modal
        modal.querySelector('.close-modal').addEventListener('click', () => {
            modal.remove();
        });
        
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.remove();
            }
        });
    });
}

// Initialize image zoom
document.addEventListener('DOMContentLoaded', initializeImageZoom);

// Debug function to test product loading
function debugProductLoading() {
    console.log('=== DEBUG: Product Loading ===');
    console.log('Current URL:', window.location.href);
    console.log('URL Search:', window.location.search);
    console.log('Available products:', products);
    console.log('Current product ID:', getProductId());
    console.log('Product data:', products[getProductId()]);
    console.log('=== END DEBUG ===');
}

// Make debug function available globally
window.debugProductLoading = debugProductLoading;
