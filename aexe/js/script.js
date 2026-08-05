// DOM Elements
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const cartCount = document.querySelector('.cart-count');

// Hero Slogans
const slogans = [
    "Powerful Cleaning, Pure Protection",
    "Shine That Speaks Hygiene", 
    "Tough on Germs, Gentle on Home",
    "Puregenic – Clean Living Starts Here",
    "Clean Better. Live Better."
];

let currentSloganIndex = 0;

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    setupNavigation();
    setupHeroSlogans();
    setupScrollAnimations();
    updateCartCount();
    setupQuantityControls();
    setupProductImages();
    setupCartFunctionality();
    setupOrderForm();
    setupContactForm();
    setupStatistics();
    setupActiveNavigation();
}

// Navigation Setup
function setupNavigation() {
    if (hamburger) {
        hamburger.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            hamburger.classList.toggle('active');
        });
    }

    // Close mobile menu when clicking on a link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
        });
    });

    // Navbar scroll effect
    window.addEventListener('scroll', () => {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 100) {
            navbar.style.background = 'linear-gradient(135deg, rgba(46, 204, 113, 0.95), rgba(52, 152, 219, 0.95))';
            navbar.style.backdropFilter = 'blur(15px)';
        } else {
            navbar.style.background = 'linear-gradient(135deg, #2ecc71, #3498db)';
            navbar.style.backdropFilter = 'blur(10px)';
        }
    });
}

// Hero Slogans Animation
function setupHeroSlogans() {
    const heroSlogan = document.getElementById('heroSlogan');
    if (!heroSlogan) return;

    setInterval(() => {
        currentSloganIndex = (currentSloganIndex + 1) % slogans.length;
        
        // Fade out
        heroSlogan.style.opacity = '0';
        heroSlogan.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            heroSlogan.textContent = slogans[currentSloganIndex];
            // Fade in
            heroSlogan.style.opacity = '1';
            heroSlogan.style.transform = 'translateY(0)';
        }, 500);
    }, 3000);

    // Add transition styles
    heroSlogan.style.transition = 'all 0.5s ease';
}

// Scroll Animations
function setupScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    // Observe elements with fade-in class
    document.querySelectorAll('.fade-in').forEach(el => {
        observer.observe(el);
    });

    // Add fade-in class to product cards and other elements
    document.querySelectorAll('.product-card, .feature-item, .stat-item').forEach(el => {
        el.classList.add('fade-in');
        observer.observe(el);
    });
}

// Cart Functions
function getCart() {
    const cart = localStorage.getItem('puregenicCart');
    return cart ? JSON.parse(cart) : [];
}

function saveCart(cart) {
    localStorage.setItem('puregenicCart', JSON.stringify(cart));
    updateCartCount();
}

function updateCartCount() {
    const cart = getCart();
    const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
    if (cartCount) {
        cartCount.textContent = totalItems;
    }
}

function addToCart(productName, price, image) {
    const quantity = parseInt(document.getElementById('quantity').value);
    const cart = getCart();
    
    const existingItem = cart.find(item => item.name === productName);
    
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            id: Date.now(),
            name: productName,
            price: price,
            image: image,
            quantity: quantity
        });
    }
    
    saveCart(cart);
    
    // Show confirmation
    showNotification(`${productName} added to cart!`);
    
    // Redirect to cart after a short delay
    setTimeout(() => {
        window.location.href = 'cart.html';
    }, 1500);
}

function addToCartWithOptions() {
    const quantity = parseInt(document.getElementById('quantity').value);
    const sizeSelect = document.getElementById('size');
    const selectedOption = sizeSelect.options[sizeSelect.selectedIndex];
    const price = parseInt(selectedOption.getAttribute('data-price'));
    const size = selectedOption.value;
    
    const productName = `Puregenic Combo 5 in 1 (${size})`;
    const productImage = document.getElementById('mainProductImage').src;
    
    const cart = getCart();
    
    const existingItem = cart.find(item => item.name === productName);
    
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            id: Date.now(),
            name: productName,
            price: price,
            image: productImage,
            quantity: quantity,
            size: size
        });
    }
    
    saveCart(cart);
    
    // Show confirmation
    showNotification(`${productName} added to cart!`);
    
    // Redirect to cart after a short delay
    setTimeout(() => {
        window.location.href = 'cart.html';
    }, 1500);
}

function updatePrice() {
    const sizeSelect = document.getElementById('size');
    const selectedOption = sizeSelect.options[sizeSelect.selectedIndex];
    const price = parseInt(selectedOption.getAttribute('data-price'));
    
    // Update price display
    const priceElement = document.querySelector('.price-value');
    if (priceElement) {
        priceElement.textContent = `₹${price}`;
    }
    
    // Calculate and update MRP (32% higher)
    const mrpPrice = Math.round(price * 1.32);
    const mrpElement = document.querySelector('.mrp-price');
    if (mrpElement) {
        mrpElement.textContent = `₹${mrpPrice}`;
    }
    
    // Update savings percentage
    const savings = Math.round(((mrpPrice - price) / mrpPrice) * 100);
    const savingsElement = document.querySelector('.product-savings');
    if (savingsElement) {
        savingsElement.textContent = `Save ${savings}% - MRP ₹${mrpPrice}`;
    }
}

function removeFromCart(itemId) {
    const cart = getCart();
    const updatedCart = cart.filter(item => item.id !== itemId);
    saveCart(updatedCart);
    displayCartItems();
}

function updateCartItemQuantity(itemId, newQuantity) {
    if (newQuantity < 1) return;
    
    const cart = getCart();
    const item = cart.find(item => item.id === itemId);
    
    if (item) {
        item.quantity = newQuantity;
        saveCart(cart);
        displayCartItems();
    }
}

function displayCartItems() {
    const cartItems = document.getElementById('cartItems');
    const cartSummary = document.getElementById('cartSummary');
    const emptyCart = document.getElementById('emptyCart');
    
    if (!cartItems) return;
    
    const cart = getCart();
    
    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="empty-cart" id="emptyCart">
                <i class="fas fa-shopping-cart"></i>
                <h3>Your cart is empty</h3>
                <p>Add some products to get started!</p>
                <a href="products.html" class="btn-primary">Shop Now</a>
            </div>
        `;
        cartSummary.style.display = 'none';
        return;
    }
    
    let cartHTML = '';
    let subtotal = 0;
    
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        subtotal += itemTotal;
        
        cartHTML += `
            <div class="cart-item">
                <div class="cart-item-image">
                    <img src="${item.image}" alt="${item.name}">
                </div>
                <div class="cart-item-details">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-price">₹${item.price}</div>
                    <div class="cart-item-quantity">
                        <button onclick="updateCartItemQuantity(${item.id}, ${item.quantity - 1})">-</button>
                        <input type="number" value="${item.quantity}" min="1" max="10" readonly>
                        <button onclick="updateCartItemQuantity(${item.id}, ${item.quantity + 1})">+</button>
                    </div>
                </div>
                <button class="cart-item-remove" onclick="removeFromCart(${item.id})">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `;
    });
    
    cartItems.innerHTML = cartHTML;
    
    // Update summary
    const sgst = subtotal * 0.09; // 9% SGST
    const cgst = subtotal * 0.09; // 9% CGST
    const total = subtotal + sgst + cgst;
    
    document.getElementById('subtotal').textContent = `₹${subtotal.toFixed(2)}`;
    document.getElementById('sgst').textContent = `₹${sgst.toFixed(2)}`;
    document.getElementById('cgst').textContent = `₹${cgst.toFixed(2)}`;
    document.getElementById('total').textContent = `₹${total.toFixed(2)}`;
    
    cartSummary.style.display = 'block';
}

// Quantity Controls
function setupQuantityControls() {
    window.changeQuantity = function(change) {
        const quantityInput = document.getElementById('quantity');
        if (!quantityInput) return;
        
        let newValue = parseInt(quantityInput.value) + change;
        if (newValue < 1) newValue = 1;
        if (newValue > 10) newValue = 10;
        
        quantityInput.value = newValue;
    };
}

// Product Image Gallery
function setupProductImages() {
    window.changeImage = function(imageSrc) {
        const mainImage = document.getElementById('mainProductImage');
        if (!mainImage) return;
        
        mainImage.style.opacity = '0';
        setTimeout(() => {
            mainImage.src = imageSrc;
            mainImage.style.opacity = '1';
        }, 300);
        
        // Update active thumbnail
        document.querySelectorAll('.thumbnail').forEach(thumb => {
            thumb.classList.remove('active');
            if (thumb.src.includes(imageSrc.split('/').pop())) {
                thumb.classList.add('active');
            }
        });
    };
    
    // Add transition to main image
    const mainImage = document.getElementById('mainProductImage');
    if (mainImage) {
        mainImage.style.transition = 'opacity 0.3s ease';
    }
}

// Cart Functionality
function setupCartFunctionality() {
    if (window.location.pathname.includes('cart.html')) {
        displayCartItems();
    }
}

// Order Form
function setupOrderForm() {
    window.showOrderForm = function() {
        const modal = document.getElementById('orderModal');
        if (modal) {
            modal.style.display = 'block';
            document.body.style.overflow = 'hidden';
        }
    };
    
    window.closeOrderForm = function() {
        const modal = document.getElementById('orderModal');
        if (modal) {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    };
    
    window.placeOrder = function(event) {
        event.preventDefault();
        
        const formData = new FormData(event.target);
        const cart = getCart();
        
        if (cart.length === 0) {
            showNotification('Your cart is empty!');
            return;
        }
        
        // Show order confirmation popup
        showOrderConfirmationPopup(formData, cart);
    };

    window.showOrderConfirmationPopup = function(formData, cart) {
        // Create confirmation popup
        const popup = document.createElement('div');
        popup.id = 'orderConfirmationPopup';
        popup.className = 'order-confirmation-popup';
        popup.innerHTML = `
            <div class="order-confirmation-content">
                <div class="order-confirmation-header">
                    <h3>📝 Note ! </h3>
                    <button class="order-confirmation-close" onclick="closeOrderConfirmationPopup()">&times;</button>
                </div>
                <div class="order-confirmation-body">
                    <h4>To Confirm Your Order.</h4>
                    <p>First click on Place Order Button in below 👇</p>
                    <p>After Redirect on WhatsApp Click on Send Button 📩</p>
                    <p><strong>Without Sending Confirm Message Your Order Will Not Be Confirmed </strong></p>
                    <div class="order-confirmation-buttons">
                        <button class="order-btn order-btn-cancel" onclick="closeOrderConfirmationPopup()">
                            Cancel
                        </button>
                        <button class="order-btn order-btn-confirm" onclick="confirmOrderOnWhatsApp()">
                            Place Order
                        </button>
                    </div>
                </div>
            </div>
        `;
        
        // Add to page
        document.body.appendChild(popup);
        document.body.style.overflow = 'hidden';
        
        // Show popup with animation
        setTimeout(() => {
            popup.classList.add('show');
        }, 100);
    };

    window.closeOrderConfirmationPopup = function() {
        const popup = document.getElementById('orderConfirmationPopup');
        if (popup) {
            popup.classList.remove('show');
            setTimeout(() => {
                document.body.removeChild(popup);
                document.body.style.overflow = 'auto';
            }, 300);
        }
    };

    window.confirmOrderOnWhatsApp = function() {
        const formData = new FormData(document.getElementById('orderForm'));
        const cart = getCart();
        
        // Build WhatsApp message
        let message = '*🛒 New Order - Puregenic*\n\n';
        message += '*Customer Details:*\n';
        message += `Name: ${formData.get('fullName')}\n`;
        message += `Mobile: ${formData.get('mobileNumber')}\n`;
        message += `Address: ${formData.get('buildingNumber')}, ${formData.get('streetName')}\n`;
        message += `${formData.get('city')}, ${formData.get('state')} - ${formData.get('pincode')}\n\n`;
        
        message += '*Order Items:*\n';
        let subtotal = 0;
        
        cart.forEach(item => {
            const itemTotal = item.price * item.quantity;
            subtotal += itemTotal;
            message += `• ${item.name} x ${item.quantity} = ₹${itemTotal}\n`;
        });
        
        const discount = 0; // No discount
        const sgst = subtotal * 0.09;
        const cgst = subtotal * 0.09;
        const total = subtotal + sgst + cgst;
        
        message += `\n*Order Summary:*\n`;
        message += `Subtotal: ₹${subtotal.toFixed(2)}\n`;
        message += `SGST (9%): ₹${sgst.toFixed(2)}\n`;
        message += `CGST (9%): ₹${cgst.toFixed(2)}\n`;
        message += `Total: ₹${total.toFixed(2)}\n\n`;

        message += '*Your tracking Id will be provided you shortly.*';
        message += '\n';
        message += '*Thank you for your order!*';
        message += '\n';
        message += '*For any query contact us on 9309962647 .*';
        
        // Encode message for URL
        const encodedMessage = encodeURIComponent(message);
        
        // WhatsApp number
        const whatsappNumber = '919309962647';
        
        // Create WhatsApp URL
        const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
        
        // Close confirmation popup
        closeOrderConfirmationPopup();
        
        // Close order form modal
        closeOrderForm();
        
        // Open WhatsApp
        window.open(whatsappURL, '_blank');
        
        // Clear cart and show success message
        localStorage.removeItem('puregenicCart');
        updateCartCount();
        
        showNotification('Order placed successfully! Redirecting to WhatsApp...');
        
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 2000);
    };

    // Close modal when clicking outside
    window.addEventListener('click', function(event) {
        const modal = document.getElementById('orderModal');
        if (event.target === modal) {
            closeOrderForm();
        }
    });
}

// Contact Functions
window.makeCall = function(phoneNumber) {
    window.location.href = `tel:${phoneNumber}`;
};

window.openEmail = function(email) {
    window.location.href = `mailto:${email}`;
};

window.openMap = function(address) {
    const encodedAddress = encodeURIComponent(address);
    window.open(`https://maps.google.com/?q=${encodedAddress}`, '_blank');
};

// Filter products by category
function filterProducts() {
    const categoryFilter = document.getElementById('categoryFilter').value;
    const products = document.querySelectorAll('.product-card');
    
    products.forEach(product => {
        const category = product.getAttribute('data-category');
        
        if (categoryFilter === 'all') {
            product.style.display = 'block';
        } else {
            product.style.display = category === categoryFilter ? 'block' : 'none';
        }
    });
}

// Sort products by price
function sortProducts() {
    const priceFilter = document.getElementById('priceFilter').value;
    const productsGrid = document.getElementById('productsGrid');
    const products = Array.from(productsGrid.children);
    
    products.sort((a, b) => {
        const priceA = parseInt(a.getAttribute('data-price'));
        const priceB = parseInt(b.getAttribute('data-price'));
        
        switch(priceFilter) {
            case 'low-high':
                return priceA - priceB;
            case 'high-low':
                return priceB - priceA;
            default:
                return parseInt(a.getAttribute('data-original-order')) - parseInt(b.getAttribute('data-original-order'));
        }
    });
    
    // Re-append sorted products
    productsGrid.innerHTML = '';
    products.forEach(product => {
        productsGrid.appendChild(product);
    });
}

// Reset all filters
function resetFilters() {
    document.getElementById('categoryFilter').value = 'all';
    document.getElementById('priceFilter').value = 'default';
    
    const products = document.querySelectorAll('.product-card');
    const productsGrid = document.getElementById('productsGrid');
    
    // Reset to original order
    const sortedProducts = Array.from(products).sort((a, b) => {
        return parseInt(a.getAttribute('data-original-order')) - parseInt(b.getAttribute('data-original-order'));
    });
    
    productsGrid.innerHTML = '';
    sortedProducts.forEach(product => {
        productsGrid.appendChild(product);
    });
}

// Contact Form
function setupContactForm() {
    window.handleContactSubmit = function(event) {
        event.preventDefault();
        
        const formData = new FormData(event.target);
        
        // Build WhatsApp message for contact form
        let message = '*📞 New Contact Inquiry - Puregenic*\n\n';
        message += '*Contact Details:*\n';
        message += `Name: ${formData.get('name')}\n`;
        message += `Email: ${formData.get('email')}\n`;
        if (formData.get('phone')) {
            message += `Phone: ${formData.get('phone')}\n`;
        }
        message += `Subject: ${formData.get('subject')}\n\n`;
        message += '*Message:*\n';
        message += formData.get('message');
        
        // Encode message for URL
        const encodedMessage = encodeURIComponent(message);
        
        // WhatsApp number
        const whatsappNumber = '919309962647';
        
        // Create WhatsApp URL
        const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
        
        // Open WhatsApp
        window.open(whatsappURL, '_blank');
        
        // Show success message and reset form
        showNotification('Message sent successfully! We will contact you soon.');
        event.target.reset();
    };
}

// Statistics Animation
function setupStatistics() {
    const statNumbers = document.querySelectorAll('.stat-number');
    
    const animateStats = () => {
        statNumbers.forEach(stat => {
            const target = parseInt(stat.getAttribute('data-target'));
            const increment = target / 100;
            let current = 0;
            
            const updateNumber = () => {
                current += increment;
                if (current < target) {
                    stat.textContent = Math.ceil(current);
                    requestAnimationFrame(updateNumber);
                } else {
                    stat.textContent = target.toLocaleString();
                }
            };
            
            updateNumber();
        });
    };
    
    // Trigger animation when statistics section is visible
    const statsSection = document.querySelector('.statistics');
    if (statsSection) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateStats();
                    observer.unobserve(entry.target);
                }
            });
        });
        
        observer.observe(statsSection);
    }
}

// Active Navigation Highlight
function setupActiveNavigation() {
    const currentPath = window.location.pathname;
    const currentPage = currentPath.split('/').pop() || 'index.html';
    
    navLinks.forEach(link => {
        const linkPage = link.getAttribute('href');
        if (linkPage === currentPage) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

// Wholesale Popup Functions
window.showWholesalePopup = function() {
    // Create popup modal
    const popup = document.createElement('div');
    popup.id = 'wholesalePopup';
    popup.className = 'wholesale-popup';
    popup.innerHTML = `
        <div class="wholesale-popup-content">
            <div class="wholesale-popup-header">
                <h3>🛍️ Wholesale Orders Available!</h3>
                <button class="wholesale-popup-close" onclick="closeWholesalePopup()">&times;</button>
            </div>
            <div class="wholesale-popup-body">
                <p>We are accepting wholesale orders also!</p>
                <p>Get special discounts on bulk purchases for your business.</p>
                <p>To know more about details contact us on <h5>9309962647</h5></p>
                <p>Or by our social media handles links in the footer.</p>
                <div class="wholesale-popup-buttons">
                    <button class="wholesale-btn wholesale-btn-primary" onclick="redirectToProducts()">
                        Continue Shopping
                    </button>
                    <button class="wholesale-btn wholesale-btn-secondary" onclick="closeWholesalePopup()">
                        Close
                    </button>
                </div>
            </div>
        </div>
    `;
    
    // Add to page
    document.body.appendChild(popup);
    document.body.style.overflow = 'hidden';
    
    // Show popup with animation
    setTimeout(() => {
        popup.classList.add('show');
    }, 100);
};

window.closeWholesalePopup = function() {
    const popup = document.getElementById('wholesalePopup');
    if (popup) {
        popup.classList.remove('show');
        setTimeout(() => {
            document.body.removeChild(popup);
            document.body.style.overflow = 'auto';
        }, 300);
    }
};

window.redirectToProducts = function() {
    closeWholesalePopup();
    setTimeout(() => {
        window.location.href = 'products.html';
    }, 300);
};

// Notification System
function showNotification(message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.innerHTML = `
        <i class="fas fa-check-circle"></i>
        <span>${message}</span>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: linear-gradient(135deg, #27ae60, #229954);
        color: white;
        padding: 15px 20px;
        border-radius: 10px;
        box-shadow: 0 5px 20px rgba(0, 0, 0, 0.2);
        z-index: 9999;
        display: flex;
        align-items: center;
        gap: 10px;
        animation: slideInRight 0.3s ease;
        max-width: 300px;
    `;
    
    // Add to page
    document.body.appendChild(notification);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Add notification animations to style
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
    
    /* Wholesale Popup Styles */
    .wholesale-popup {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.5);
        display: flex;
        justify-content: center;
        align-items: center;
        z-index: 10000;
        opacity: 0;
        visibility: hidden;
        transition: all 0.3s ease;
    }
    
    .wholesale-popup.show {
        opacity: 1;
        visibility: visible;
    }
    
    .wholesale-popup-content {
        background: white;
        border-radius: 15px;
        max-width: 400px;
        width: 90%;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
        transform: scale(0.8);
        transition: transform 0.3s ease;
    }
    
    .wholesale-popup.show .wholesale-popup-content {
        transform: scale(1);
    }
    
    .wholesale-popup-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 20px 25px;
        background: linear-gradient(135deg, #2ecc71, #3498db);
        color: white;
        border-radius: 15px 15px 0 0;
    }
    
    .wholesale-popup-header h3 {
        margin: 0;
        font-size: 18px;
        font-weight: 600;
    }
    
    .wholesale-popup-close {
        background: none;
        border: none;
        color: white;
        font-size: 24px;
        cursor: pointer;
        padding: 0;
        width: 30px;
        height: 30px;
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 50%;
        transition: background 0.3s ease;
    }
    
    .wholesale-popup-close:hover {
        background: rgba(255, 255, 255, 0.2);
    }
    
    .wholesale-popup-body {
        padding: 25px;
        text-align: center;
    }
    
    .wholesale-popup-body p {
        margin: 0 0 15px 0;
        color: #333;
        font-size: 16px;
        line-height: 1.5;
    }
    
    .wholesale-popup-body p:first-of-type {
        font-weight: 600;
        color: #27ae60;
        font-size: 18px;
    }
    
    .wholesale-popup-buttons {
        display: flex;
        gap: 15px;
        margin-top: 25px;
        justify-content: center;
    }
    
    .wholesale-btn {
        padding: 12px 25px;
        border: none;
        border-radius: 8px;
        font-size: 16px;
        font-weight: 600;
        cursor: pointer;
        transition: all 0.3s ease;
        text-decoration: none;
        display: inline-block;
    }
    
    .wholesale-btn-primary {
        background: linear-gradient(135deg, #2ecc71, #3498db);
        color: white;
    }
    
    .wholesale-btn-primary:hover {
        transform: translateY(-2px);
        box-shadow: 0 5px 15px rgba(46, 204, 113, 0.3);
    }
    
    .wholesale-btn-secondary {
        background: #f8f9fa;
        color: #6c757d;
        border: 2px solid #e9ecef;
    }
    
    .wholesale-btn-secondary:hover {
        background: #e9ecef;
        color: #495057;
    }
    
    @media (max-width: 480px) {
        .wholesale-popup-content {
            width: 95%;
            margin: 20px;
        }
        
        .wholesale-popup-header {
            padding: 15px 20px;
        }
        
        .wholesale-popup-body {
            padding: 20px;
        }
        
        .wholesale-popup-buttons {
            flex-direction: column;
            gap: 10px;
        }
        
        .wholesale-btn {
            width: 100%;
        }
    }
    
    /* Order Confirmation Popup Styles */
    .order-confirmation-popup {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.5);
        display: flex;
        justify-content: center;
        align-items: center;
        z-index: 10001;
        opacity: 0;
        visibility: hidden;
        transition: all 0.3s ease;
    }
    
    .order-confirmation-popup.show {
        opacity: 1;
        visibility: visible;
    }
    
    .order-confirmation-content {
        background: white;
        border-radius: 15px;
        max-width: 450px;
        width: 90%;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
        transform: scale(0.8);
        transition: transform 0.3s ease;
    }
    
    .order-confirmation-popup.show .order-confirmation-content {
        transform: scale(1);
    }
    
    .order-confirmation-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 20px 25px;
        background: linear-gradient(135deg, #11b43aff, #34d434ff);
        color: white;
        border-radius: 15px 15px 0 0;
    }
    
    .order-confirmation-header h3 {
        margin: 0;
        font-size: 20px;
        font-weight: 600;
    }
    
    .order-confirmation-close {
        background: none;
        border: none;
        color: white;
        font-size: 24px;
        cursor: pointer;
        padding: 0;
        width: 30px;
        height: 30px;
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 50%;
        transition: background 0.3s ease;
    }
    
    .order-confirmation-close:hover {
        background: rgba(255, 255, 255, 0.2);
    }
    
    .order-confirmation-body {
        padding: 25px;
        text-align: center;
    }
    
    .order-confirmation-body h4 {
        margin: 0 0 20px 0;
        color: #e74c3c;
        font-size: 18px;
        font-weight: 600;
    }
    
    .order-confirmation-body p {
        margin: 0 0 15px 0;
        color: #333;
        font-size: 16px;
        line-height: 1.5;
    }
    
    .order-confirmation-body p:last-of-type {
        color: #e74c3c;
        font-weight: 600;
        font-size: 16px;
        margin-bottom: 25px;
    }
    
    .order-confirmation-buttons {
        display: flex;
        gap: 15px;
        margin-top: 25px;
        justify-content: center;
    }
    
    .order-btn {
        padding: 12px 25px;
        border: none;
        border-radius: 8px;
        font-size: 16px;
        font-weight: 600;
        cursor: pointer;
        transition: all 0.3s ease;
        text-decoration: none;
        display: inline-block;
    }
    
    .order-btn-cancel {
        background: #f8f9fa;
        color: #6c757d;
        border: 2px solid #e9ecef;
    }
    
    .order-btn-cancel:hover {
        background: #e9ecef;
        color: #495057;
    }
    
    .order-btn-confirm {
        background: linear-gradient(135deg, #2bca33ff, #2bc03fff);
        color: white;
    }
    
    .order-btn-confirm:hover {
        transform: translateY(-2px);
        box-shadow: 0 5px 15px rgba(231, 76, 60, 0.3);
    }
    
    @media (max-width: 480px) {
        .order-confirmation-content {
            width: 95%;
            margin: 20px;
        }
        
        .order-confirmation-header {
            padding: 15px 20px;
        }
        
        .order-confirmation-body {
            padding: 20px;
        }
        
        .order-confirmation-buttons {
            flex-direction: column;
            gap: 10px;
        }
        
        .order-btn {
            width: 100%;
        }
    }
`;
document.head.appendChild(style);

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Lazy loading for images
function setupLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

// Initialize lazy loading
setupLazyLoading();

// Page load animations
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// Error handling for images
document.querySelectorAll('img').forEach(img => {
    img.addEventListener('error', function() {
        this.src = 'ImgVid/placeholder.jpg';
    });
});

// Console message
console.log('%c🌿 Puregenic - Clean Living Starts Here 🌿', 'font-size: 20px; color: #27ae60; font-weight: bold;');
