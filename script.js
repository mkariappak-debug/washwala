// ============================================
// HERO SECTION - GRADIENT ANIMATION
// ============================================

function initHeroGradient() {
    const heroGradient = document.querySelector('.hero-gradient-bg');
    if (!heroGradient) {
        const canvasHero = document.getElementById('canvas-hero');
        if (canvasHero) {
            canvasHero.classList.add('hero-gradient-bg');
        }
    }
}

// Legacy: Three.js initialization removed (using CSS gradient instead)

// ============================================
// GSAP ANIMATIONS & SCROLL EFFECTS
// ============================================

gsap.registerPlugin(ScrollTrigger);

function initGSAPAnimations() {
    // Parallax effect
    gsap.to('.parallax-bg', {
        backgroundPosition: '0% 100%',
        scrollTrigger: {
            trigger: '.cart-section',
            start: 'top center',
            end: 'bottom center',
            scrub: 1,
            markers: false,
        },
    });

    // Service cards fade in
    gsap.utils.toArray('.service-card').forEach((card, index) => {
        gsap.from(card, {
            opacity: 0,
            y: 30,
            duration: 0.6,
            delay: index * 0.1,
            scrollTrigger: {
                trigger: card,
                start: 'top 80%',
                end: 'top 50%',
                scrub: 1,
            },
        });
    });

    // Why choose cards animation
    gsap.utils.toArray('.why-card').forEach((card, index) => {
        gsap.from(card, {
            opacity: 0,
            x: -30,
            duration: 0.6,
            delay: index * 0.1,
            scrollTrigger: {
                trigger: card,
                start: 'top 80%',
                toggleActions: 'play none none none',
            },
        });
    });
}

// ============================================
// CART FUNCTIONALITY
// ============================================

let cart = [];

// Initialize event listeners for "Add to Cart" buttons
document.addEventListener('DOMContentLoaded', function() {
    initializeCartButtons();
});

function initializeCartButtons() {
    const addButtons = document.querySelectorAll('.add-btn');
    
    addButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const serviceName = this.dataset.service;
            const price = parseInt(this.dataset.price);
            const unit = this.dataset.unit;
            
            // Add 1 item to cart
            addNewItem(serviceName, price, unit);
            
            // Toggle UI
            const container = this.closest('.btn-container');
            const button = container.querySelector('.add-btn');
            const controls = container.querySelector('.quantity-control');
            
            button.style.display = 'none';
            controls.style.display = 'flex';
        });
    });
    
    // Quantity control listeners
    const decreaseButtons = document.querySelectorAll('.quantity-control .qty-decrease');
    const increaseButtons = document.querySelectorAll('.quantity-control .qty-increase');
    
    decreaseButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const serviceName = this.dataset.service;
            decreaseItemQuantity(serviceName);
        });
    });
    
    increaseButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const serviceName = this.dataset.service;
            increaseItemQuantity(serviceName);
        });
    });
}

function addNewItem(serviceName, price, unit) {
    const existingItem = cart.find(
        (item) => item.name === serviceName && item.unit === unit
    );

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            name: serviceName,
            price: price,
            unit: unit,
            quantity: 1,
        });
    }

    updateCart();
    updateQuantityDisplays();
    showNotification(`${serviceName} added to cart!`);
}

function increaseItemQuantity(serviceName) {
    const item = cart.find(item => item.name === serviceName);
    if (item) {
        item.quantity += 1;
        updateCart();
        updateQuantityDisplays();
    }
}

function decreaseItemQuantity(serviceName) {
    const item = cart.find(item => item.name === serviceName);
    if (item) {
        if (item.quantity > 1) {
            item.quantity -= 1;
            updateCart();
            updateQuantityDisplays();
        } else {
            // Remove from cart and show Add to Cart button
            cart = cart.filter(cartItem => cartItem.name !== serviceName);
            updateCart();
            
            const container = document.querySelector(`[data-service="${serviceName}"]`).closest('.btn-container');
            const button = container.querySelector('.add-btn');
            const controls = container.querySelector('.quantity-control');
            
            button.style.display = 'block';
            controls.style.display = 'none';
            updateQuantityDisplays();
        }
    }
}

function updateQuantityDisplays() {
    const allDisplays = document.querySelectorAll('.qty-display');
    allDisplays.forEach(display => {
        const serviceName = display.dataset.service;
        const item = cart.find(item => item.name === serviceName);
        display.textContent = item ? item.quantity : '0';
    });
}

function increaseServiceQuantity(serviceName) {
    const input = document.getElementById(`qty-${serviceName}`);
    if (input) {
        input.value = Math.min(parseInt(input.value) + 1, 999);
    }
}

function decreaseServiceQuantity(serviceName) {
    const input = document.getElementById(`qty-${serviceName}`);
    if (input) {
        input.value = Math.max(parseInt(input.value) - 1, 1);
    }
}

function addToCartWithQuantity(serviceName, price, unit) {
    const input = document.getElementById(`qty-${serviceName}`);
    const quantity = input ? parseInt(input.value) : 1;
    
    const existingItem = cart.find(
        (item) => item.name === serviceName && item.unit === unit
    );

    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            name: serviceName,
            price: price,
            unit: unit,
            quantity: quantity,
        });
    }

    updateCart();
    showNotification(`${serviceName} x${quantity} added to cart!`);
    
    // Reset quantity input to 1
    if (input) {
        input.value = 1;
    }
}

function addToCart(serviceName, price, unit) {
    const existingItem = cart.find(
        (item) => item.name === serviceName && item.unit === unit
    );

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            name: serviceName,
            price: price,
            unit: unit,
            quantity: 1,
        });
    }

    updateCart();
    showNotification(`${serviceName} added to cart!`);
}

function updateCart() {
    const cartItemsDiv = document.getElementById('cart-items');
    const subtotalDiv = document.getElementById('subtotal');
    const totalDiv = document.getElementById('total');
    const cartCountDiv = document.getElementById('cart-count');

    if (cart.length === 0) {
        cartItemsDiv.innerHTML = `
            <div class="empty-cart">
                <p>Your cart is empty</p>
                <p class="empty-cart-subtitle">Add services to get started</p>
            </div>
        `;
        subtotalDiv.textContent = '₹0';
        totalDiv.textContent = '₹0';
        cartCountDiv.textContent = '0';
        return;
    }

    let subtotal = 0;
    cartItemsDiv.innerHTML = '';

    cart.forEach((item, index) => {
        const itemTotal = item.price * item.quantity;
        subtotal += itemTotal;

        const cartItemHTML = `
            <div class="cart-item">
                <div class="cart-item-info">
                    <h3>${item.name}</h3>
                    <p>₹${item.price}/${item.unit}</p>
                </div>
                <div class="cart-item-quantity">
                    <button class="qty-btn" onclick="decreaseQuantity(${index})">−</button>
                    <span>${item.quantity}</span>
                    <button class="qty-btn" onclick="increaseQuantity(${index})">+</button>
                </div>
                <div class="cart-item-price">₹${itemTotal}</div>
                <button class="btn-remove" onclick="removeFromCart(${index})">Remove</button>
            </div>
        `;
        cartItemsDiv.innerHTML += cartItemHTML;
    });

    subtotalDiv.textContent = `₹${subtotal}`;
    totalDiv.textContent = `₹${subtotal}`;
    cartCountDiv.textContent = cart.length;

    // Update final total for checkout
    document.getElementById('final-total').textContent = `₹${subtotal}`;
    
    // Update quantity displays
    updateQuantityDisplays();
}

function increaseQuantity(index) {
    if (cart[index]) {
        cart[index].quantity += 1;
        updateCart();
    }
}

function decreaseQuantity(index) {
    if (cart[index] && cart[index].quantity > 1) {
        cart[index].quantity -= 1;
        updateCart();
    }
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCart();
    showNotification('Item removed from cart');
}

// ============================================
// CHECKOUT & BOOKING
// ============================================

function goToCheckout() {
    if (cart.length === 0) {
        showNotification('Please add services to your cart first', 'error');
        return;
    }

    const checkoutModal = document.getElementById('checkout-modal');
    const orderSummary = document.getElementById('order-summary');

    let summaryHTML = '';
    cart.forEach((item) => {
        summaryHTML += `
            <div class="summary-item">
                <span>${item.name} (${item.quantity} x ₹${item.price}/${item.unit})</span>
                <span>₹${item.price * item.quantity}</span>
            </div>
        `;
    });

    orderSummary.innerHTML = summaryHTML;
    checkoutModal.style.display = 'block';

    // Set minimum date to today
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('pickup-date').min = today;
}

function closeCheckout() {
    document.getElementById('checkout-modal').style.display = 'none';
}

function submitOrder(event) {
    event.preventDefault();

    const name = document.getElementById('full-name').value;
    const phone = document.getElementById('phone').value;
    const pickupDate = document.getElementById('pickup-date').value;
    const pickupTime = document.getElementById('pickup-time').value;
    const address = document.getElementById('address').value;

    if (!name || !phone || !pickupDate || !pickupTime || !address) {
        showNotification('Please fill in all fields', 'error');
        return;
    }

    // Calculate total
    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

    // Create order object
    const order = {
        id: generateOrderId(),
        name,
        phone,
        pickupDate,
        pickupTime,
        address,
        items: [...cart],
        total,
        status: 'confirmed',
        timestamp: new Date(),
    };

    // Save order to localStorage
    let orders = JSON.parse(localStorage.getItem('mr_washwala_orders')) || [];
    orders.push(order);
    localStorage.setItem('mr_washwala_orders', JSON.stringify(orders));

    // Show confirmation
    showOrderConfirmation(order);
    closeCheckout();

    // Clear cart
    cart = [];
    updateCart();

    // Reset form
    document.getElementById('checkout-form').reset();
}

function generateOrderId() {
    return 'MRW' + Date.now() + Math.random().toString(36).substr(2, 9).toUpperCase();
}

function showOrderConfirmation(order) {
    const message = `
Order Confirmed! 🎉
Order ID: ${order.id}
We'll pickup your clothes on ${order.pickupDate} at ${order.pickupTime}
Thank you for choosing Mr. WashWala!

WhatsApp: +91 80889 80347
    `.trim();

    showNotification(message, 'success');

    // Open WhatsApp if needed
    setTimeout(() => {
        const whatsappMessage = `Hi Mr. WashWala, I have placed an order ${order.id}. Please confirm my pickup on ${order.pickupDate} at ${order.pickupTime}.`;
        // Optional: Uncomment to auto-open WhatsApp
        // window.open(`https://wa.me/918088980347?text=${encodeURIComponent(whatsappMessage)}`, '_blank');
    }, 1000);
}

// ============================================
// SCROLL PROGRESS BAR
// ============================================

function updateScrollProgress() {
    const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPosition = window.scrollY;
    const progress = scrollHeight > 0 ? (scrollPosition / scrollHeight) * 100 : 0;
    document.getElementById('scroll-progress').style.width = progress + '%';
}

window.addEventListener('scroll', updateScrollProgress);

// ============================================
// NAVIGATION
// ============================================

function setupNavigation() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    navLinks.forEach((link) => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.nav-container')) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        }
    });
}

// ============================================
// NOTIFICATIONS
// ============================================

function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background: ${type === 'success' ? '#4CAF50' : '#f44336'};
        color: white;
        padding: 16px 24px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        z-index: 2000;
        animation: slideInNotification 0.3s ease-out;
        max-width: 400px;
        font-weight: 500;
    `;

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOutNotification 0.3s ease-out forwards';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Add notification animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInNotification {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }

    @keyframes slideOutNotification {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ============================================
// CTA BUTTONS
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    // Book Pickup Button
    const pickupBtn = document.getElementById('pickup-btn');
    if (pickupBtn) {
        pickupBtn.addEventListener('click', () => {
            document.getElementById('pricing').scrollIntoView({ behavior: 'smooth' });
            showNotification('Add services to your cart and proceed to checkout!');
        });
    }

    // View Services Button
    const servicesBtn = document.getElementById('services-btn');
    if (servicesBtn) {
        servicesBtn.addEventListener('click', () => {
            document.getElementById('pricing').scrollIntoView({ behavior: 'smooth' });
        });
    }

    // Checkout Button
    const checkoutBtn = document.getElementById('checkout-btn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', goToCheckout);
    }
});

// ============================================
// AOS (ANIMATE ON SCROLL) INITIALIZATION
// ============================================

AOS.init({
    duration: 800,
    easing: 'ease-in-out-cubic',
    once: false,
    mirror: true,
});

// ============================================
// HIDE LOADING SPINNER
// ============================================

window.addEventListener('load', () => {
    const spinner = document.getElementById('loading-spinner');
    if (spinner) {
        spinner.style.display = 'none';
    }
});

// ============================================
// CLOSE MODALS ON OUTSIDE CLICK
// ============================================

window.addEventListener('click', (event) => {
    const checkoutModal = document.getElementById('checkout-modal');
    const trackingModal = document.getElementById('tracking-modal');

    if (event.target === checkoutModal) {
        closeCheckout();
    }
    if (event.target === trackingModal) {
        closeTracking();
    }
});

// ============================================
// CLOSE TRACKING MODAL
// ============================================

function closeTracking() {
    document.getElementById('tracking-modal').style.display = 'none';
}

// ============================================
// SMOOTH SCROLL FOR ANCHOR LINKS
// ============================================

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start',
            });
        }
    });
});

// ============================================
// INITIALIZATION
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    // Initialize all features
    initHeroGradient();
    setupNavigation();
    initGSAPAnimations();
    updateCart(); // Initialize empty cart display

    // Add smooth scroll behavior
    document.documentElement.style.scrollBehavior = 'smooth';

    // Log initialization
    console.log('Mr. WashWala website initialized successfully!');
});

// ============================================
// PERFORMANCE OPTIMIZATION
// ============================================

// Lazy load images
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    observer.unobserve(img);
                }
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach((img) => {
        imageObserver.observe(img);
    });
}

// Debounce function for performance
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Debounced scroll listener
const debouncedScroll = debounce(updateScrollProgress, 100);
window.addEventListener('scroll', debouncedScroll);

// ============================================
// KEYBOARD SHORTCUTS
// ============================================

document.addEventListener('keydown', (event) => {
    // ESC to close modals
    if (event.key === 'Escape') {
        closeCheckout();
        closeTracking();
    }

    // Ctrl/Cmd + K for quick access (optional)
    if ((event.ctrlKey || event.metaKey) && event.key === 'k') {
        event.preventDefault();
        goToCheckout();
    }
});

// ============================================
// SERVICE WORKER FOR OFFLINE SUPPORT (Optional)
// ============================================

if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        // Uncomment to enable service worker
        // navigator.serviceWorker.register('sw.js').catch(err => console.log('SW registration failed:', err));
    });
}

// ============================================
// ANALYTICS & TRACKING (Optional)
// ============================================

// Track user interactions
document.addEventListener('click', (event) => {
    if (event.target.classList.contains('btn-service')) {
        const serviceName = event.target.parentElement.querySelector('h3').textContent;
        // Send analytics event
        if (window.gtag) {
            gtag('event', 'add_to_cart', {
                value: serviceName,
            });
        }
    }
});

// ============================================
// UTILITY FUNCTIONS
// ============================================

// Get cart total
function getCartTotal() {
    return cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
}

// Clear all cart
function clearCart() {
    cart = [];
    updateCart();
    showNotification('Cart cleared');
}

// Export cart for debugging
function exportCartData() {
    console.log('Cart Data:', JSON.stringify(cart, null, 2));
}

// ============================================
// WELCOME MESSAGE
// ============================================

console.log('%c🧺 Welcome to Mr. WashWala! 🧺', 'color: #27187E; font-size: 20px; font-weight: bold;');
console.log('%cPremium Laundry & Dry Cleaning Service', 'color: #27187E; font-size: 14px;');
console.log('%cPhone: +91 80889 80347 | WhatsApp: Available', 'color: #27187E; font-size: 12px;');
/* ============================================
   FOOTER WAVE ANIMATION
============================================ */

const waveContainer = document.getElementById('waveContainer');

if (waveContainer) {

    const barCount = 23;

    let waveBars = [];

    for (let i = 0; i < barCount; i++) {

        const bar = document.createElement('div');

        bar.classList.add('wave-bar');

        bar.style.height = `${i + 1}px`;

        waveContainer.appendChild(bar);

        waveBars.push(bar);
    }

    let t = 0;

    function animateWave() {

        let offset = 0;

        waveBars.forEach((bar, index) => {

            offset += Math.max(
                0,
                20 * Math.sin((t + index) * 0.3)
            );

            bar.style.transform =
                `translateY(${index + offset}px)`;
        });

        t += 0.1;

        requestAnimationFrame(animateWave);
    }

    animateWave();
}