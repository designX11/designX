// Checkout Page JavaScript

let currentStep = 1;
let customerData = {};
let paymentData = {};

// Initialize checkout page
document.addEventListener('DOMContentLoaded', function() {
    loadOrderSummary();
    updateCartCount();
    initializeCheckoutInteractions();
    initializePaymentMethods();
    // Initialize EmailJS (replace with your real public key)
    try {
        if (window.emailjs) {
            emailjs.init('YOUR_PUBLIC_KEY');
            console.log('EmailJS initialized');
        } else {
            console.warn('EmailJS library not loaded');
        }
    } catch (e) {
        console.warn('EmailJS init failed or not available:', e);
    }
    
    // Check if cart is empty
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    if (cart.length === 0) {
        window.location.href = 'cart.html';
    }
});

// Load order summary
function loadOrderSummary() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const orderItemsContainer = document.getElementById('orderItems');
    
    orderItemsContainer.innerHTML = '';
    
    cart.forEach(item => {
        const orderItem = document.createElement('div');
        orderItem.className = 'order-item';
        orderItem.innerHTML = `
            <div class="order-item-image">
                <img src="${item.image || 'assets/Gemini_Generated_Image_9go7qg9go7qg9go7.png'}" alt="${item.title}" class="order-item-img">
            </div>
            <div class="order-item-details">
                <div class="order-item-title">${item.title}</div>
                <div class="order-item-variants">Size: ${item.size} | Color: ${item.color}</div>
                <div class="order-item-price">Rs. ${item.price.toLocaleString()} × ${item.quantity}</div>
            </div>
        `;
        orderItemsContainer.appendChild(orderItem);
    });
    
    updateOrderSummary();
}

// Update order summary
function updateOrderSummary() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const appliedCoupon = JSON.parse(localStorage.getItem('appliedCoupon'));
    
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = 0; // Free shipping for all t-shirts
    const tax = 0; // No tax for t-shirts
    let discount = 0;
    
    if (appliedCoupon) {
        if (appliedCoupon.type === 'percentage') {
            discount = Math.round(subtotal * appliedCoupon.discount / 100);
        } else {
            discount = appliedCoupon.discount;
        }
    }
    
    const total = subtotal + shipping + tax - discount;
    
    document.getElementById('summarySubtotal').textContent = `Rs. ${subtotal.toLocaleString()}`;
    document.getElementById('summaryShipping').textContent = 'Free';
    document.getElementById('summaryTax').textContent = 'Free';
    
    if (discount > 0) {
        document.getElementById('discountRow').style.display = 'flex';
        document.getElementById('summaryDiscount').textContent = `-Rs. ${discount.toLocaleString()}`;
    } else {
        document.getElementById('discountRow').style.display = 'none';
    }
    
    document.getElementById('summaryTotal').textContent = `Rs. ${total.toLocaleString()}`;
    
    // Update payment method amounts
    updatePaymentAmounts(total);
}

// Update payment amounts for Cash on Delivery
function updatePaymentAmounts(total) {
    document.getElementById('codAmount').textContent = `Rs. ${total.toLocaleString()}`;
}

// Initialize checkout interactions
function initializeCheckoutInteractions() {
    // Customer form submission
    document.getElementById('customerForm').addEventListener('submit', handleCustomerForm);
    
    // Payment form submission
    document.getElementById('paymentForm').addEventListener('submit', handlePaymentForm);
    
    // Card number formatting
    document.getElementById('cardNumber').addEventListener('input', formatCardNumber);
    
    // Expiry date formatting
    document.getElementById('expiryDate').addEventListener('input', formatExpiryDate);
    
    // CVV formatting
    document.getElementById('cvv').addEventListener('input', formatCVV);
}

// Initialize payment methods
function initializePaymentMethods() {
    // Cash on Delivery is the only option, no need for event listeners
    // Show Cash on Delivery form by default
    showPaymentForm('cod');
}

// Show appropriate payment form
function showPaymentForm(method) {
    // Only show Cash on Delivery form
    const codForm = document.getElementById('codForm');
    if (codForm) {
        codForm.style.display = 'block';
    }
}

// Handle customer form submission
function handleCustomerForm(e) {
    e.preventDefault();
    
    if (validateCustomerForm()) {
        // Collect form data
        customerData = {
            firstName: document.getElementById('firstName').value,
            lastName: document.getElementById('lastName').value,
            email: document.getElementById('email').value,
            address: document.getElementById('address').value,
            city: document.getElementById('city').value,
            province: document.getElementById('province').value,
            notes: document.getElementById('notes').value
        };
        
        // Save to session storage
        sessionStorage.setItem('customerData', JSON.stringify(customerData));
        
        // Go to next step
        goToStep(2);
    }
}

// Handle payment form submission
function handlePaymentForm(e) {
    e.preventDefault();
    
    // Only Cash on Delivery is available
    processPayment();
}

// Validate customer form
function validateCustomerForm() {
    let isValid = true;
    
    const requiredFields = [
        'firstName', 'lastName', 'email', 
        'address', 'city', 'province'
    ];
    
    requiredFields.forEach(fieldId => {
        const field = document.getElementById(fieldId);
        const value = field.value.trim();
        
        if (!value) {
            showFieldError(field, 'This field is required');
            isValid = false;
        } else {
            clearFieldError(field);
        }
    });
    
    // Validate email
    const email = document.getElementById('email').value;
    if (email && !isValidEmail(email)) {
        showFieldError(document.getElementById('email'), 'Please enter a valid email address');
        isValid = false;
    }
    
    
    return isValid;
}

// Validate credit card form
function validateCreditCardForm() {
    let isValid = true;
    
    const cardNumber = document.getElementById('cardNumber').value.replace(/\s/g, '');
    const expiryDate = document.getElementById('expiryDate').value;
    const cvv = document.getElementById('cvv').value;
    const cardName = document.getElementById('cardName').value;
    
    if (!cardNumber || !isValidCardNumber(cardNumber)) {
        showFieldError(document.getElementById('cardNumber'), 'Please enter a valid card number');
        isValid = false;
    } else {
        clearFieldError(document.getElementById('cardNumber'));
    }
    
    if (!expiryDate || !isValidExpiryDate(expiryDate)) {
        showFieldError(document.getElementById('expiryDate'), 'Please enter a valid expiry date');
        isValid = false;
    } else {
        clearFieldError(document.getElementById('expiryDate'));
    }
    
    if (!cvv || !isValidCVV(cvv)) {
        showFieldError(document.getElementById('cvv'), 'Please enter a valid CVV');
        isValid = false;
    } else {
        clearFieldError(document.getElementById('cvv'));
    }
    
    if (!cardName.trim()) {
        showFieldError(document.getElementById('cardName'), 'Please enter the name on card');
        isValid = false;
    } else {
        clearFieldError(document.getElementById('cardName'));
    }
    
    return isValid;
}

// Show field error
function showFieldError(field, message) {
    const formGroup = field.closest('.form-group');
    formGroup.classList.add('error');
    
    let errorElement = formGroup.querySelector('.error-message');
    if (!errorElement) {
        errorElement = document.createElement('div');
        errorElement.className = 'error-message';
        formGroup.appendChild(errorElement);
    }
    errorElement.textContent = message;
}

// Clear field error
function clearFieldError(field) {
    const formGroup = field.closest('.form-group');
    formGroup.classList.remove('error');
    formGroup.classList.add('success');
    
    const errorElement = formGroup.querySelector('.error-message');
    if (errorElement) {
        errorElement.remove();
    }
}

// Format card number
function formatCardNumber(e) {
    let value = e.target.value.replace(/\s/g, '');
    let formattedValue = value.replace(/(.{4})/g, '$1 ').trim();
    e.target.value = formattedValue;
}

// Format expiry date
function formatExpiryDate(e) {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length >= 2) {
        value = value.substring(0, 2) + '/' + value.substring(2, 4);
    }
    e.target.value = value;
}

// Format CVV
function formatCVV(e) {
    e.target.value = e.target.value.replace(/\D/g, '');
}

// Validation functions
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function isValidPhone(phone) {
    const phoneRegex = /^[0-9+\-\s()]{10,}$/;
    return phoneRegex.test(phone);
}

function isValidCardNumber(cardNumber) {
    // Simple Luhn algorithm check
    const digits = cardNumber.replace(/\D/g, '');
    if (digits.length < 13 || digits.length > 19) return false;
    
    let sum = 0;
    let isEven = false;
    
    for (let i = digits.length - 1; i >= 0; i--) {
        let digit = parseInt(digits[i]);
        
        if (isEven) {
            digit *= 2;
            if (digit > 9) {
                digit -= 9;
            }
        }
        
        sum += digit;
        isEven = !isEven;
    }
    
    return sum % 10 === 0;
}

function isValidExpiryDate(expiryDate) {
    const [month, year] = expiryDate.split('/');
    if (!month || !year) return false;
    
    const currentDate = new Date();
    const currentYear = currentDate.getFullYear() % 100;
    const currentMonth = currentDate.getMonth() + 1;
    
    const expMonth = parseInt(month);
    const expYear = parseInt(year);
    
    if (expMonth < 1 || expMonth > 12) return false;
    if (expYear < currentYear) return false;
    if (expYear === currentYear && expMonth < currentMonth) return false;
    
    return true;
}

function isValidCVV(cvv) {
    return /^\d{3,4}$/.test(cvv);
}

// Process payment
function processPayment() {
    // Show loading state
    const placeOrderBtn = document.getElementById('placeOrderBtn');
    const originalText = placeOrderBtn.innerHTML;
    placeOrderBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
    placeOrderBtn.disabled = true;
    
    // Simulate payment processing
    setTimeout(() => {
        // Collect payment data
        paymentData = {
            method: 'cod',
            timestamp: new Date().toISOString()
        };
        
        // Save payment data
        sessionStorage.setItem('paymentData', JSON.stringify(paymentData));
        
        // Create order
        createOrder();
        
        // Go to confirmation step
        goToStep(3);
        
        // Reset button
        placeOrderBtn.innerHTML = originalText;
        placeOrderBtn.disabled = false;
    }, 2000);
}

// Create order
function createOrder() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const customerData = JSON.parse(sessionStorage.getItem('customerData')) || {};
    const paymentData = JSON.parse(sessionStorage.getItem('paymentData')) || {};
    const appliedCoupon = JSON.parse(localStorage.getItem('appliedCoupon'));
    
    const order = {
        id: generateOrderId(),
        date: new Date().toISOString(),
        customer: customerData,
        items: cart,
        payment: paymentData,
        coupon: appliedCoupon,
        status: 'confirmed',
        total: calculateOrderTotal()
    };
    
    // Save order
    const orders = JSON.parse(localStorage.getItem('orders')) || [];
    orders.push(order);
    localStorage.setItem('orders', JSON.stringify(orders));

    // Send order email notification
    sendOrderEmail(order, customerData);
    
    // Clear cart
    localStorage.removeItem('cart');
    localStorage.removeItem('appliedCoupon');
    
    // Update confirmation page
    updateConfirmationPage(order);
    
    // Update cart count
    updateCartCount();
}

// Send order email notification using PHP script
function sendOrderEmail(order, customerData) {
    const emailData = {
        order_id: order.id,
        order_date: new Date(order.date).toLocaleString(),
        customer_name: `${customerData.firstName || ''} ${customerData.lastName || ''}`.trim(),
        customer_email: customerData.email || 'N/A',
        customer_address: `${customerData.address || ''}, ${customerData.city || ''}, ${customerData.province || ''}`,
        payment_method: order.payment.method || 'Cash on Delivery',
        order_total: `Rs. ${order.total.toLocaleString()}`,
        order_items: order.items.map(i => `${i.title} x${i.quantity} (Rs. ${i.price})`).join(', ')
    };

    // Send email via Node.js server
    fetch('http://localhost:3001/send-email', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(emailData)
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            console.log('Order email sent successfully');
        } else {
            console.warn('Email sending failed:', data.message);
        }
    })
    .catch(error => {
        console.warn('Email sending error:', error);
    });
}


// Test email function
function testOrderEmail() {
    const testOrder = {
        id: 'TEST123',
        date: new Date().toISOString(),
        total: 1000,
        items: [
            { title: 'Test Tshirt', quantity: 1, price: 1000 }
        ],
        payment: { method: 'Cash on Delivery' }
    };
    
    const testCustomer = {
        firstName: 'Test',
        lastName: 'Customer',
        email: 'test@example.com',
        address: 'Test Address',
        city: 'Test City',
        province: 'Test Province'
    };
    
    sendOrderEmail(testOrder, testCustomer);
}

// Generate order ID
function generateOrderId() {
    const timestamp = Date.now();
    const random = Math.floor(Math.random() * 1000);
    return `NF${timestamp}${random}`;
}

// Calculate order total
function calculateOrderTotal() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const appliedCoupon = JSON.parse(localStorage.getItem('appliedCoupon'));
    
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = 0; // Free shipping for all t-shirts
    const tax = 0; // No tax for t-shirts
    let discount = 0;
    
    if (appliedCoupon) {
        if (appliedCoupon.type === 'percentage') {
            discount = Math.round(subtotal * appliedCoupon.discount / 100);
        } else {
            discount = appliedCoupon.discount;
        }
    }
    
    return subtotal + shipping + tax - discount;
}

// Update confirmation page
function updateConfirmationPage(order) {
    document.getElementById('orderNumber').textContent = order.id;
    document.getElementById('orderDate').textContent = new Date(order.date).toLocaleDateString();
    document.getElementById('orderTotal').textContent = `Rs. ${order.total.toLocaleString()}`;
    document.getElementById('orderPayment').textContent = getPaymentMethodName(order.payment.method);
}

// Get payment method name
function getPaymentMethodName(method) {
    return 'Cash on Delivery';
}

// Go to specific step
function goToStep(step) {
    // Hide all steps
    document.querySelectorAll('.checkout-step').forEach(stepEl => {
        stepEl.classList.remove('active');
    });
    
    // Remove active class from all step indicators
    document.querySelectorAll('.step').forEach(stepEl => {
        stepEl.classList.remove('active', 'completed');
    });
    
    // Show current step
    document.getElementById(`step${step}`).classList.add('active');
    
    // Update step indicators
    for (let i = 1; i <= step; i++) {
        const stepEl = document.querySelector(`[data-step="${i}"]`);
        if (i < step) {
            stepEl.classList.add('completed');
        } else if (i === step) {
            stepEl.classList.add('active');
        }
    }
    
    currentStep = step;
}

// Go back to cart
function goBack() {
    window.location.href = 'cart.html';
}

// Print order
function printOrder() {
    window.print();
}

// Update cart count
function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById('cartCount').textContent = totalItems;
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
if (!document.querySelector('#checkout-notification-styles')) {
    const style = document.createElement('style');
    style.id = 'checkout-notification-styles';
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

// Coupon System
const availableCoupons = {
    'WELCOME10': {
        type: 'percentage',
        discount: 10,
        description: '10% off on first order',
        minAmount: 0
    },
    'SAVE50': {
        type: 'fixed',
        discount: 50,
        description: 'Rs. 50 off on orders above Rs. 1000',
        minAmount: 1000
    },
    'FREESHIP': {
        type: 'fixed',
        discount: 0,
        description: 'Free shipping (already applied)',
        minAmount: 0
    }
};

function applyCoupon() {
    const couponCode = document.getElementById('couponCode').value.trim().toUpperCase();
    const messageDiv = document.getElementById('couponMessage');
    
    if (!couponCode) {
        showCouponMessage('Please enter a coupon code', 'error');
        return;
    }
    
    if (availableCoupons[couponCode]) {
        const coupon = availableCoupons[couponCode];
        const cart = JSON.parse(localStorage.getItem('cart')) || [];
        const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        
        if (subtotal >= coupon.minAmount) {
            // Store applied coupon
            localStorage.setItem('appliedCoupon', JSON.stringify({
                code: couponCode,
                type: coupon.type,
                discount: coupon.discount,
                description: coupon.description
            }));
            
            showCouponMessage(`Coupon "${couponCode}" applied successfully! ${coupon.description}`, 'success');
            updateOrderSummary();
            
            // Clear input
            document.getElementById('couponCode').value = '';
        } else {
            showCouponMessage(`Minimum order amount of Rs. ${coupon.minAmount} required for this coupon`, 'error');
        }
    } else {
        showCouponMessage('Invalid coupon code. Please check and try again.', 'error');
    }
}

function showCouponMessage(message, type) {
    const messageDiv = document.getElementById('couponMessage');
    messageDiv.textContent = message;
    messageDiv.className = `coupon-message ${type}`;
    
    // Auto-hide success messages after 5 seconds
    if (type === 'success') {
        setTimeout(() => {
            messageDiv.className = 'coupon-message';
            messageDiv.textContent = '';
        }, 5000);
    }
}

function removeCoupon() {
    localStorage.removeItem('appliedCoupon');
    showCouponMessage('Coupon removed successfully', 'success');
    updateOrderSummary();
}

// Add event listener for Enter key in coupon input
document.addEventListener('DOMContentLoaded', function() {
    const couponInput = document.getElementById('couponCode');
    if (couponInput) {
        couponInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                applyCoupon();
            }
        });
    }
});
