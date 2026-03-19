// ====== Sample Products Data ======
const products = {
    men: [
        {
            id: 1,
            name: "Classic Cotton T-Shirt",
            price: 29.99,
            oldPrice: 39.99,
            image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
            category: "men",
            badge: "SALE"
        },
        {
            id: 2,
            name: "Slim Fit Jeans",
            price: 59.99,
            image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
            category: "men"
        },
        {
            id: 3,
            name: "Leather Jacket",
            price: 129.99,
            oldPrice: 159.99,
            image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
            category: "men",
            badge: "SALE"
        },
        {
            id: 4,
            name: "Running Shoes",
            price: 89.99,
            image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
            category: "men"
        }
    ],
    women: [
        {
            id: 5,
            name: "Floral Summer Dress",
            price: 49.99,
            oldPrice: 69.99,
            image: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
            category: "women",
            badge: "SALE"
        },
        {
            id: 6,
            name: "Designer Handbag",
            price: 79.99,
            image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
            category: "women"
        },
        {
            id: 7,
            name: "High Heel Sandals",
            price: 69.99,
            image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
            category: "women"
        },
        {
            id: 8,
            name: "Winter Coat",
            price: 149.99,
            oldPrice: 199.99,
            image: "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
            category: "women",
            badge: "SALE"
        }
    ],
    electronics: [
        {
            id: 9,
            name: "Wireless Headphones",
            price: 89.99,
            image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
            category: "electronics"
        },
        {
            id: 10,
            name: "Smart Watch",
            price: 199.99,
            oldPrice: 249.99,
            image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
            category: "electronics",
            badge: "SALE"
        },
        {
            id: 11,
            name: "Laptop Backpack",
            price: 49.99,
            image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
            category: "electronics"
        },
        {
            id: 12,
            name: "Tablet Stand",
            price: 29.99,
            image: "https://images.unsplash.com/photo-1589739900243-4b52cd9dd8df?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
            category: "electronics"
        }
    ]
};

// ====== Categories Data ======
const categories = [
    {
        name: "Men's Fashion",
        image: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        link: "men",
        count: "25 Products"
    },
    {
        name: "Women's Fashion",
        image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        link: "women",
        count: "32 Products"
    },
    {
        name: "Electronics",
        image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        link: "electronics",
        count: "42 Products"
    },
    {
        name: "Home & Living",
        image: "https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        link: "home",
        count: "28 Products"
    }
];

// ====== State ======
let cart = [];
let currentUser = null;
let slides = [];
let currentSlide = 0;
let slideInterval;

// ====== Initialize ======
document.addEventListener('DOMContentLoaded', function() {
    // Preloader
    setTimeout(() => {
        document.getElementById('preloader').classList.add('loaded');
    }, 1000);

    // Initialize slides
    slides = document.querySelectorAll('.slide');
    
    // Show home page
    showPage('home');
    
    // Update cart display
    updateCartDisplay();
    
    // Start countdown
    updateCountdown();
    setInterval(updateCountdown, 1000);
    
    // Back to top button
    window.addEventListener('scroll', function() {
        const backToTop = document.querySelector('.back-to-top');
        if (window.pageYOffset > 300) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    });

    // Auto slide
    startSlideInterval();
});

// ====== Page Navigation ======
function showPage(page) {
    // Remove active class from all nav links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
    });
    
    // Add active class to the correct nav link based on page
    document.querySelectorAll('.nav-link').forEach(link => {
        if (link.textContent.trim().toLowerCase() === page || 
            (page === 'home' && link.textContent.trim().toLowerCase() === 'home')) {
            link.classList.add('active');
        }
    });

    // Show appropriate page
    const content = document.getElementById('mainContent');
    
    if (page === 'home') {
        content.innerHTML = getHomePageHTML();
        // Reinitialize slides after home page loads
        setTimeout(() => {
            slides = document.querySelectorAll('.slide');
            startSlideInterval();
        }, 100);
    } else if (page === 'men' || page === 'women' || page === 'electronics') {
        content.innerHTML = getCategoryPageHTML(page);
    } else {
        showToast('Category coming soon!', 'info');
        showPage('home');
    }
}

function getHomePageHTML() {
    return `
        <!-- Hero Slider -->
        <section class="hero-slider">
            <div class="slider-container">
                <div class="slider-wrapper">
                    <!-- Slide 1 -->
                    <div class="slide active" style="background-image: linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url('https://images.unsplash.com/photo-1445205170230-053b83016050?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80');">
                        <div class="container">
                            <div class="slide-content">
                                <span class="slide-tag">Limited Offer</span>
                                <h1 class="slide-title">Summer Collection 2024</h1>
                                <p class="slide-desc">Discover the latest fashion trends at unbeatable prices</p>
                                <div class="slide-price">
                                    <span class="old-price">$499</span>
                                    <span class="new-price">$299</span>
                                </div>
                                <button class="btn btn-primary btn-lg" onclick="showToast('Shop Now - Summer Collection', 'info')">
                                    Shop Now
                                    <i class="fas fa-arrow-right"></i>
                                </button>
                            </div>
                        </div>
                    </div>
                    
                    <!-- Slide 2 -->
                    <div class="slide" style="background-image: linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url('https://images.unsplash.com/photo-1523381210434-271e8be1f52b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80');">
                        <div class="container">
                            <div class="slide-content text-right">
                                <span class="slide-tag">50% OFF</span>
                                <h1 class="slide-title">Season End Sale</h1>
                                <p class="slide-desc">Don't miss out on the best deals</p>
                                <button class="btn btn-outline-light btn-lg" onclick="showToast('View Season End Sale', 'info')">
                                    View Details
                                    <i class="fas fa-arrow-right"></i>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
                
                <!-- Slider Controls -->
                <button class="slider-prev" onclick="prevSlide()">
                    <i class="fas fa-chevron-left"></i>
                </button>
                <button class="slider-next" onclick="nextSlide()">
                    <i class="fas fa-chevron-right"></i>
                </button>
                
                <!-- Slider Dots -->
                <div class="slider-dots" id="sliderDots">
                    <span class="dot active" onclick="goToSlide(0)"></span>
                    <span class="dot" onclick="goToSlide(1)"></span>
                </div>
            </div>
        </section>

        <!-- Features -->
        <section class="features-section">
            <div class="container">
                <div class="features-grid">
                    <div class="feature-card">
                        <div class="feature-icon">
                            <i class="fas fa-shipping-fast"></i>
                        </div>
                        <div class="feature-content">
                            <h4>Fast Shipping</h4>
                            <p>Delivery in 24-48 hours</p>
                        </div>
                    </div>
                    
                    <div class="feature-card">
                        <div class="feature-icon">
                            <i class="fas fa-shield-alt"></i>
                        </div>
                        <div class="feature-content">
                            <h4>Secure Payment</h4>
                            <p>Encrypted & secure payments</p>
                        </div>
                    </div>
                    
                    <div class="feature-card">
                        <div class="feature-icon">
                            <i class="fas fa-headset"></i>
                        </div>
                        <div class="feature-content">
                            <h4>24/7 Support</h4>
                            <p>Round-the-clock customer service</p>
                        </div>
                    </div>
                    
                    <div class="feature-card">
                        <div class="feature-icon">
                            <i class="fas fa-undo"></i>
                        </div>
                        <div class="feature-content">
                            <h4>Easy Returns</h4>
                            <p>Free returns within 14 days</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Featured Categories -->
        <section class="categories-section">
            <div class="container">
                <div class="section-header">
                    <h2 class="section-title">Featured Categories</h2>
                    <p class="section-subtitle">Browse top products by category</p>
                </div>
                
                <div class="categories-grid">
                    ${categories.map(cat => `
                        <div class="category-card" onclick="showCategoryPage('${cat.link}')">
                            <div class="category-image">
                                <img src="${cat.image}" alt="${cat.name}">
                            </div>
                            <div class="category-content">
                                <h3>${cat.name}</h3>
                                <span>${cat.count}</span>
                                <p>Shop Now →</p>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        </section>

        <!-- Featured Products -->
        <section class="products-section bg-light">
            <div class="container">
                <div class="section-header">
                    <h2 class="section-title">Featured Products</h2>
                    <p class="section-subtitle">Best handpicked products for you</p>
                </div>
                
                <div class="products-grid">
                    ${getProductsHTML('men', 2)}
                    ${getProductsHTML('women', 2)}
                    ${getProductsHTML('electronics', 2)}
                </div>
                
                <div class="text-center mt-5">
                    <button class="btn btn-primary btn-lg" onclick="showToast('View All Products', 'info')">
                        View All Products
                        <i class="fas fa-arrow-right"></i>
                    </button>
                </div>
            </div>
        </section>

        <!-- Promo Banner -->
        <section class="promo-banner">
            <div class="container">
                <div class="banner-grid">
                    <div class="banner-item large">
                        <div class="banner-content">
                            <h3>Big Discount on Electronics</h3>
                            <p>Get up to 40% OFF on all gadgets</p>
                            <button class="btn btn-light" onclick="showPage('electronics')">Shop Now</button>
                        </div>
                    </div>
                    
                    <div class="banner-item">
                        <div class="banner-content">
                            <h4>New Collection</h4>
                            <p>Latest fashion trends</p>
                            <button class="btn btn-outline-light" onclick="showPage('women')">Discover</button>
                        </div>
                    </div>
                    
                    <div class="banner-item">
                        <div class="banner-content">
                            <h4>Free Shipping</h4>
                            <p>On orders over $99</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Special Offer -->
        <section class="offer-section">
            <div class="container">
                <div class="offer-card">
                    <div class="offer-content">
                        <h2>Limited Time Offer</h2>
                        <p>New Apple Smart Watch with 25% Discount</p>
                        <div class="offer-timer">
                            <div class="timer-item">
                                <span class="timer-number" id="days">00</span>
                                <span class="timer-label">Days</span>
                            </div>
                            <div class="timer-item">
                                <span class="timer-number" id="hours">00</span>
                                <span class="timer-label">Hours</span>
                            </div>
                            <div class="timer-item">
                                <span class="timer-number" id="minutes">00</span>
                                <span class="timer-label">Minutes</span>
                            </div>
                            <div class="timer-item">
                                <span class="timer-number" id="seconds">00</span>
                                <span class="timer-label">Seconds</span>
                            </div>
                        </div>
                        <button class="btn btn-primary btn-lg" onclick="addToCart(10)">Buy Now</button>
                    </div>
                    <div class="offer-image">
                        <img src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="Apple Watch">
                    </div>
                </div>
            </div>
        </section>

        <!-- Testimonials -->
        <section class="testimonials-section">
            <div class="container">
                <div class="section-header">
                    <h2 class="section-title">Customer Reviews</h2>
                    <p class="section-subtitle">What our customers say about us</p>
                </div>
                
                <div class="testimonials-slider">
                    <div class="testimonial-card">
                        <div class="testimonial-content">
                            <p>"Excellent shopping experience, high-quality products and very fast delivery. Will definitely shop again!"</p>
                        </div>
                        <div class="testimonial-author">
                            <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80" alt="John Smith">
                            <div class="author-info">
                                <h4>John Smith</h4>
                                <span>Customer since 2023</span>
                            </div>
                        </div>
                    </div>
                    
                    <div class="testimonial-card">
                        <div class="testimonial-content">
                            <p>"Great selection of products at reasonable prices. Customer service is responsive and helpful."</p>
                        </div>
                        <div class="testimonial-author">
                            <img src="https://images.unsplash.com/photo-1494790108755-2616b786d4d9?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80" alt="Sarah Johnson">
                            <div class="author-info">
                                <h4>Sarah Johnson</h4>
                                <span>Customer since 2022</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Brands -->
        <section class="brands-section">
            <div class="container">
                <div class="brands-slider">
                    <div class="brand-item">
                        <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/a/a6/Logo_NIKE.svg/1200px-Logo_NIKE.svg.png" alt="Nike">
                    </div>
                    <div class="brand-item">
                        <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/2/20/Adidas_Logo.svg/2560px-Adidas_Logo.svg.png" alt="Adidas">
                    </div>
                    <div class="brand-item">
                        <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/f/fa/Apple_logo_black.svg/1667px-Apple_logo_black.svg.png" alt="Apple">
                    </div>
                </div>
            </div>
        </section>

        <!-- Newsletter -->
        <section class="newsletter-section">
            <div class="container">
                <div class="newsletter-card">
                    <div class="newsletter-content">
                        <h3>Subscribe to Our Newsletter</h3>
                        <p>Be the first to know about offers and new products</p>
                        <form class="newsletter-form" onsubmit="handleNewsletter(event)">
                            <input type="email" id="newsletterEmail" placeholder="Your email address" required>
                            <button type="submit" class="btn btn-primary">
                                Subscribe
                                <i class="fas fa-paper-plane"></i>
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    `;
}

function showCategoryPage(category) {
    if (category === 'home') {
        showPage('home');
        return;
    }
    
    const content = document.getElementById('mainContent');
    content.innerHTML = getCategoryPageHTML(category);
    
    // Update active nav link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.textContent.toLowerCase().includes(category)) {
            link.classList.add('active');
        }
    });
}

function getCategoryPageHTML(category) {
    const categoryNames = {
        men: "Men's Fashion",
        women: "Women's Fashion",
        electronics: "Electronics",
        home: "Home & Living"
    };

    return `
        <div class="page-header" style="background: linear-gradient(135deg, var(--primary-color), var(--secondary-color)); color: white; padding: 60px 0; text-align: center;">
            <div class="container">
                <h1 style="font-size: 2.5rem; margin-bottom: 10px;">${categoryNames[category] || category}</h1>
                <p style="font-size: 1.1rem; opacity: 0.9;">Discover the latest trends and best deals</p>
            </div>
        </div>

        <section class="products-section">
            <div class="container">
                <div class="products-grid">
                    ${getProductsHTML(category)}
                </div>
            </div>
        </section>
    `;
}

function getProductsHTML(category, limit = null) {
    let categoryProducts = products[category] || [];
    if (limit) {
        categoryProducts = categoryProducts.slice(0, limit);
    }
    
    if (categoryProducts.length === 0) {
        return '<p class="text-center" style="padding: 40px; color: var(--text-light);">No products found in this category.</p>';
    }
    
    return categoryProducts.map(product => `
        <div class="product-card">
            ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}">
                <div class="product-overlay">
                    <button class="add-to-cart-btn" onclick="addToCart(${product.id})">
                        <i class="fas fa-shopping-cart"></i> Add to Cart
                    </button>
                </div>
            </div>
            <div class="product-content">
                <h3 class="product-title">${product.name}</h3>
                <div class="product-price">
                    <span class="current-price">$${product.price}</span>
                    ${product.oldPrice ? `<span class="old-price">$${product.oldPrice}</span>` : ''}
                </div>
            </div>
        </div>
    `).join('');
}

// ====== Cart Functions ======
function addToCart(productId) {
    // Find product in all categories
    let product = null;
    for (let category in products) {
        product = products[category].find(p => p.id === productId);
        if (product) break;
    }

    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    updateCartDisplay();
    showToast(`${product.name} added to cart!`, 'success');
}

function updateCartDisplay() {
    // Update cart count
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById('cartCount').textContent = totalItems;

    // Update cart items
    const cartItems = document.getElementById('cartItems');
    if (cart.length === 0) {
        cartItems.innerHTML = '<p style="text-align: center; color: var(--text-light); padding: 20px;">Your cart is empty</p>';
    } else {
        cartItems.innerHTML = cart.map(item => `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}">
                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <div class="cart-item-price">$${item.price}</div>
                    <div class="cart-item-quantity">
                        <button class="quantity-btn" onclick="updateQuantity(${item.id}, ${item.quantity - 1})">-</button>
                        <span>${item.quantity}</span>
                        <button class="quantity-btn" onclick="updateQuantity(${item.id}, ${item.quantity + 1})">+</button>
                    </div>
                    <button class="remove-item" onclick="removeFromCart(${item.id})">
                        <i class="fas fa-trash"></i> Remove
                    </button>
                </div>
            </div>
        `).join('');
    }

    // Update total
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    document.getElementById('cartTotal').textContent = `$${total.toFixed(2)}`;
}

function updateQuantity(productId, newQuantity) {
    if (newQuantity < 1) {
        removeFromCart(productId);
        return;
    }

    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity = newQuantity;
        updateCartDisplay();
    }
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartDisplay();
    showToast('Item removed from cart', 'success');
}

function openCart() {
    document.getElementById('cartSidebar').classList.add('open');
    document.getElementById('cartOverlay').classList.add('open');
}

function closeCart() {
    document.getElementById('cartSidebar').classList.remove('open');
    document.getElementById('cartOverlay').classList.remove('open');
}

function checkout() {
    if (cart.length === 0) {
        showToast('Your cart is empty!', 'error');
        return;
    }
    showToast('Order placed successfully!', 'success');
    cart = [];
    updateCartDisplay();
    closeCart();
}

// ====== Auth Functions ======
function openModal(type) {
    document.getElementById('authModal').classList.add('active');
    switchAuthTab(type);
}

function closeModal() {
    document.getElementById('authModal').classList.remove('active');
}

function switchAuthTab(tab) {
    document.querySelectorAll('.modal-tab').forEach(btn => {
        btn.classList.toggle('active', btn.textContent.toLowerCase().includes(tab));
    });
    document.getElementById('loginPane').classList.toggle('active', tab === 'login');
    document.getElementById('signupPane').classList.toggle('active', tab === 'signup');
}

function handleLogin(event) {
    event.preventDefault();
    const email = document.getElementById('loginEmail').value;
    const name = email.split('@')[0];
    
    currentUser = {
        name: name,
        email: email
    };
    
    updateUserDisplay();
    closeModal();
    showToast(`Welcome back, ${name}!`, 'success');
}

function handleSignup(event) {
    event.preventDefault();
    const name = document.getElementById('signupName').value;
    
    currentUser = {
        name: name,
        email: document.getElementById('signupEmail').value
    };
    
    updateUserDisplay();
    closeModal();
    showToast(`Account created for ${name}!`, 'success');
}

function updateUserDisplay() {
    if (currentUser) {
        document.getElementById('loginText').textContent = currentUser.name;
        document.getElementById('userName').textContent = currentUser.name;
        document.querySelector('.user-btn i').className = 'fas fa-user-check';
    }
}

// ====== Search Function ======
function handleSearch(event) {
    event.preventDefault();
    const query = document.getElementById('searchInput').value;
    const category = document.getElementById('searchCategory').value;
    
    if (!query) return;
    
    // Simple search across all products
    const results = [];
    for (let cat in products) {
        if (category === 'all' || cat === category) {
            const matches = products[cat].filter(p => 
                p.name.toLowerCase().includes(query.toLowerCase())
            );
            results.push(...matches);
        }
    }
    
    if (results.length > 0) {
        showToast(`Found ${results.length} products for "${query}"`, 'success');
    } else {
        showToast(`No products found for "${query}"`, 'error');
    }
}

// ====== Newsletter Function ======
function handleNewsletter(event) {
    event.preventDefault();
    const email = document.getElementById('newsletterEmail').value;
    showToast(`Subscribed with ${email}!`, 'success');
    event.target.reset();
}

// ====== Slider Functions ======
function showSlide(index) {
    if (!slides || slides.length === 0) return;
    
    slides.forEach(slide => slide.classList.remove('active'));
    document.querySelectorAll('.dot').forEach(dot => dot.classList.remove('active'));
    
    slides[index].classList.add('active');
    document.querySelectorAll('.dot')[index].classList.add('active');
    currentSlide = index;
}

function nextSlide() {
    if (!slides || slides.length === 0) return;
    currentSlide = (currentSlide + 1) % slides.length;
    showSlide(currentSlide);
    resetSlideInterval();
}

function prevSlide() {
    if (!slides || slides.length === 0) return;
    currentSlide = (currentSlide - 1 + slides.length) % slides.length;
    showSlide(currentSlide);
    resetSlideInterval();
}

function goToSlide(index) {
    currentSlide = index;
    showSlide(currentSlide);
    resetSlideInterval();
}

function startSlideInterval() {
    if (slideInterval) clearInterval(slideInterval);
    slideInterval = setInterval(nextSlide, 5000);
}

function resetSlideInterval() {
    clearInterval(slideInterval);
    startSlideInterval();
}

// ====== Countdown Timer ======
function updateCountdown() {
    const countdownDate = new Date();
    countdownDate.setDate(countdownDate.getDate() + 3);
    
    const now = new Date().getTime();
    const distance = countdownDate - now;
    
    if (distance < 0) return;
    
    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);
    
    const daysEl = document.getElementById('days');
    const hoursEl = document.getElementById('hours');
    const minutesEl = document.getElementById('minutes');
    const secondsEl = document.getElementById('seconds');
    
    if (daysEl) daysEl.textContent = days.toString().padStart(2, '0');
    if (hoursEl) hoursEl.textContent = hours.toString().padStart(2, '0');
    if (minutesEl) minutesEl.textContent = minutes.toString().padStart(2, '0');
    if (secondsEl) secondsEl.textContent = seconds.toString().padStart(2, '0');
}

// ====== Mobile Menu ======
function toggleMobileMenu() {
    showToast('Mobile menu - Coming soon!', 'info');
}

// ====== Back to Top ======
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// ====== Toast Function ======
function showToast(message, type = 'info') {
    const toast = document.getElementById('toast');
    const messageEl = document.getElementById('toastMessage');
    
    messageEl.textContent = message;
    toast.className = `toast ${type}`;
    toast.classList.add('show');
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}