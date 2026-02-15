// ===================================
// متجر إلكتروني عام
// الوظائف الرئيسية للمتجر
// ===================================

// ===================================
// بيانات المنتجات النموذجية
// ===================================
let products = [
    {
        id: 1,
        name: "سماعات لاسلكية",
        category: "إلكترونيات",
        price: 115000,
        description: "سماعات لاسلكية رائعة بميزة عزل الضوضاء وبطارية 30 ساعة",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop"
    },
    {
        id: 2,
        name: "ساعة ذكية",
        category: "إلكترونيات",
        price: 360000,
        description: "ساعة ذكية بمراقب لنبضات القلب وتحديد المواقع GPS",
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop"
    },
    {
        id: 3,
        name: "مكينة قهوة",
        category: "مطبخ وبيت",
        price: 130000,
        description: "مكينة قهوة ذكية بحرارة ثابتة",
        image: "https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=400&h=400&fit=crop"
    },
    {
        id: 4,
        name: "سجادة يوغا",
        category: "رياضة",
        price: 45000,
        description: "سجادة يوغا بنوعية ممتازة ومضادة للانزلاق",
        image: "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=400&h=400&fit=crop"
    },
    {
        id: 5,
        name: "حقيبة ظهر",
        category: "إكسسوارات",
        price: 85000,
        description: "حقيبة لابتوب ضد الماء مع منفذ USB",
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop"
    },
    {
        id: 6,
        name: "مصباح مكتب LED",
        category: "البيت والمكتب",
        price: 58000,
        description: "مصباح مكتب قابل لضبط الإضاءة مع شحن USB",
        image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400&h=400&fit=crop"
    },
    {
        id: 7,
        name: "سماعة بلوتوث",
        category: "إلكترونيات",
        price: 72000,
        description: "سماعة محمولة مقاومة للماء مع وقت تشغيل 12 ساعة",
        image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&h=400&fit=crop"
    },
    {
        id: 8,
        name: "أحذية جري",
        category: "رياضة",
        price: 175000,
        description: "أحذية جري خفيفة الوزن ومريحة لجميع التضاريس",
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop"
    },
    {
        id: 9,
        name: "زجاجة ماء من الفولاذ المقاوم",
        category: "رياضة",
        price: 36000,
        description: "زجاجة ماء معزولة تحافظ على المشروبات باردة لمدة 24 ساعة",
        image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400&h=400&fit=crop"
    },
    {
        id: 10,
        name: "مجموعة منظم المكتب",
        category: "البيت والمكتب",
        price: 50000,
        description: "منظم مكتب خيزران مع حامل هاتف وحامل أقلام",
        image: "https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?w=400&h=400&fit=crop"
    },
    {
        id: 11,
        name: "ماوس لاسلكي",
        category: "إلكترونيات",
        price: 29.99,
        description: "ماوس لاسلكي مريح مع نقرات صامتة",
        image: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=400&h=400&fit=crop"
    },
    {
        id: 12,
        name: "ناشر الزيوت العطرية",
        category: "البيت والعافية",
        price: 44.99,
        description: "ناشر زيوت عطرية بموجات فوق صوتية مع أضواء LED",
        image: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=400&h=400&fit=crop"
    },
    {
        id: 13,
        name: "ساعة جيب",
        category: "الكترونيات",
        price: 25000,
        description: "",
        image: "IMG_2719.JPG"
    },
];

// Load products from localStorage or use default
function loadProducts() {
    const savedProducts = localStorage.getItem('products');
    if (savedProducts) {
        products = JSON.parse(savedProducts);
    }
    return products;
}

// Save products to localStorage
function saveProducts() {
    localStorage.setItem('products', JSON.stringify(products));
}

// ===================================
// إدارة سلة التسوق
// ===================================
let cart = [];

// Load cart from localStorage
function loadCart() {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
    }
    updateCartCount();
}

// Save cart to localStorage
function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
}

// Add item to cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1
        });
    }

    saveCart();
    showNotification('✓ تمت الإضافة للسلة!', 'success');
}

// Remove item from cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    renderCart();
}

// Update quantity
function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (!item) return;

    item.quantity += change;

    if (item.quantity <= 0) {
        removeFromCart(productId);
    } else {
        saveCart();
        renderCart();
    }
}

// Update cart count badge
function updateCartCount() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const cartCountElement = document.getElementById('cartCount');
    if (cartCountElement) {
        cartCountElement.textContent = totalItems;
    }
}

// Calculate cart total
function calculateCartTotal() {
    return cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
}

// ===================================
// RENDER FUNCTIONS
// ===================================

// Render products grid
function renderProducts() {
    const productsGrid = document.getElementById('productsGrid');
    if (!productsGrid) return;

    loadProducts();

    if (products.length === 0) {
        productsGrid.innerHTML = '<p style="text-align: center; color: var(--color-slate); grid-column: 1 / -1;">مافي منتجات حالياً</p>';
        return;
    }

    productsGrid.innerHTML = products.map(product => `
        <div class="product-card scroll-reveal" onclick="openProductModal(${product.id})" style="cursor: pointer;">
            <img src="${product.image}" alt="${product.name}" class="product-image" onerror="this.src='https://via.placeholder.com/400x250?text=Product+Image'">
            <div class="product-info">
                <div class="product-category">${product.category}</div>
                <h3 class="product-name">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-footer">
                    <div class="product-price">${product.price.toLocaleString('ar-IQ')} د.ع</div>
                    <button class="add-to-cart-btn" onclick="event.stopPropagation(); addToCart(${product.id});">
                        ضيف للسلة
                    </button>
                </div>
            </div>
        </div>
    `).join('');

    // Trigger scroll reveal animation
    setTimeout(() => {
        document.querySelectorAll('.scroll-reveal').forEach((el, index) => {
            setTimeout(() => {
                el.classList.add('revealed');
            }, index * 100);
        });
    }, 100);
}

// Render cart items
function renderCart() {
    const cartItemsContainer = document.getElementById('cartItemsContainer');
    const cartEmpty = document.getElementById('cartEmpty');
    const cartSummary = document.getElementById('cartSummary');
    const cartTotalAmount = document.getElementById('cartTotalAmount');

    if (!cartItemsContainer) return;

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '';
        cartEmpty.classList.remove('hidden');
        cartSummary.classList.add('hidden');
    } else {
        cartEmpty.classList.add('hidden');
        cartSummary.classList.remove('hidden');

        cartItemsContainer.innerHTML = cart.map(item => `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}" class="cart-item-image" onerror="this.src='https://via.placeholder.com/80?text=Product'">
                <div class="cart-item-details">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-price">${item.price.toLocaleString('ar-IQ')} د.ع للواحد</div>
                    <div class="cart-item-quantity">
                        <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">−</button>
                        <span class="quantity-value">${item.quantity}</span>
                        <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                        <span style="margin-left: auto; font-weight: 600; color: var(--color-dark-blue);">
                            ${(item.price * item.quantity).toLocaleString('ar-IQ')} د.ع
                        </span>
                    </div>
                </div>
                <button class="remove-item-btn" onclick="removeFromCart(${item.id})">🗑️</button>
            </div>
        `).join('');

        const total = calculateCartTotal();
        cartTotalAmount.textContent = `${total.toLocaleString('ar-IQ')} د.ع`;
    }
}

// ===================================
// MODAL CONTROLS
// ===================================

// Open cart modal
function openCartModal() {
    const cartModal = document.getElementById('cartModal');
    if (cartModal) {
        renderCart();
        cartModal.classList.add('active');
    }
}

// Close cart modal
function closeCartModal() {
    const cartModal = document.getElementById('cartModal');
    if (cartModal) {
        cartModal.classList.remove('active');
    }
}

// Open checkout modal
function openCheckoutModal() {
    if (cart.length === 0) {
        showNotification('سلتك فاضية!', 'error');
        return;
    }

    closeCartModal();

    const checkoutModal = document.getElementById('checkoutModal');
    const checkoutSummary = document.getElementById('checkoutSummary');
    const checkoutTotal = document.getElementById('checkoutTotal');

    if (checkoutModal && checkoutSummary && checkoutTotal) {
        // Render checkout summary
        checkoutSummary.innerHTML = cart.map(item => `
            <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem;">
                <span>${item.name} × ${item.quantity}</span>
                <span>${(item.price * item.quantity).toLocaleString('ar-IQ')} د.ع</span>
            </div>
        `).join('');

        const total = calculateCartTotal();
        checkoutTotal.textContent = `${total.toLocaleString('ar-IQ')} د.ع`;

        checkoutModal.classList.add('active');
    }
}

// Close checkout modal
function closeCheckoutModal() {
    const checkoutModal = document.getElementById('checkoutModal');
    if (checkoutModal) {
        checkoutModal.classList.remove('active');
    }
}

// ===================================
// FORM HANDLERS
// ===================================

// Handle special request form submission
function handleSpecialRequest(event) {
    event.preventDefault();

    const formData = {
        name: document.getElementById('requestName').value,
        email: document.getElementById('requestEmail').value,
        phone: document.getElementById('requestPhone').value,
        category: document.getElementById('requestCategory').value,
        product: document.getElementById('requestProduct').value,
        budget: document.getElementById('requestBudget').value,
        timestamp: new Date().toISOString()
    };

    // Save to localStorage
    const requests = JSON.parse(localStorage.getItem('specialRequests') || '[]');
    requests.push(formData);
    localStorage.setItem('specialRequests', JSON.stringify(requests));

    // Show success message
    const messageEl = document.getElementById('requestMessage');
    messageEl.innerHTML = '<div class="message message-success">✓ تم إرسال طلبك بنجاح! راح نتصل بيك قريباً.</div>';
    messageEl.classList.remove('hidden');

    // Reset form
    document.getElementById('specialRequestForm').reset();

    // Hide message after 5 seconds
    setTimeout(() => {
        messageEl.classList.add('hidden');
    }, 5000);
}

// Handle checkout form submission
function handleCheckout(event) {
    event.preventDefault();

    const orderData = {
        customer: {
            name: document.getElementById('checkoutName').value,
            phone: document.getElementById('checkoutPhone').value,
            email: document.getElementById('checkoutEmail').value,
            governorate: document.getElementById('checkoutGovernorate').value,
            address: document.getElementById('checkoutAddress').value,
            notes: document.getElementById('checkoutNotes').value
        },
        items: cart,
        total: calculateCartTotal(),
        orderNumber: '#' + Math.random().toString(36).substr(2, 9).toUpperCase(),
        timestamp: new Date().toISOString()
    };

    // Save order to localStorage
    const orders = JSON.parse(localStorage.getItem('orders') || '[]');
    orders.push(orderData);
    localStorage.setItem('orders', JSON.stringify(orders));

    // Send to WhatsApp
    sendOrderToWhatsApp(orderData);

    // Send to Email
    sendOrderToEmail(orderData);

    // Show success message
    const messageEl = document.getElementById('checkoutMessage');
    const formEl = document.getElementById('checkoutForm');

    formEl.classList.add('hidden');
    messageEl.innerHTML = `
        <div class="message message-success">
            <h3 style="color: #065f46; margin-bottom: 1rem;">✓ تم تقديم طلبك بنجاح!</h3>
            <p>رقم الطلب: <strong>${orderData.orderNumber}</strong></p>
            <p>المجموع: <strong>${orderData.total.toLocaleString('ar-IQ')} د.ع</strong></p>
            <p style="margin-top: 1rem;">تم إرسال الطلب عبر الواتساب والجيميل ✓</p>
            <p>راح نتصل بيك قريباً ع رقم ${orderData.customer.phone} لتأكيد طلبك.</p>
            <button class="btn btn-primary" onclick="closeCheckoutModal(); location.reload();" style="margin-top: 1.5rem;">
                كمل التسوق
            </button>
        </div>
    `;
    messageEl.classList.remove('hidden');

    // Clear cart
    cart = [];
    saveCart();
}

// ===================================
// واتساب و جيميل - إرسال الطلبات
// ===================================

// Send order to WhatsApp
function sendOrderToWhatsApp(orderData) {
    const whatsappNumber = '9647835345474'; // رقم الواتساب مع رمز الدولة

    // Create order message
    let message = `🛒 *طلب جديد من متجر طلبك*\n\n`;
    message += `📋 *رقم الطلب:* ${orderData.orderNumber}\n`;
    message += `📅 *التاريخ:* ${new Date(orderData.timestamp).toLocaleString('ar-IQ')}\n\n`;

    message += `👤 *معلومات الزبون:*\n`;
    message += `الاسم: ${orderData.customer.name}\n`;
    message += `الموبايل: ${orderData.customer.phone}\n`;
    message += `البريد: ${orderData.customer.email}\n`;
    message += `المحافظة: ${orderData.customer.governorate}\n`;
    message += `العنوان: ${orderData.customer.address}\n\n`;

    message += `🛍️ *المنتجات:*\n`;
    orderData.items.forEach(item => {
        message += `• ${item.name} × ${item.quantity} = ${(item.price * item.quantity).toLocaleString('ar-IQ')} د.ع\n`;
    });

    message += `\n💰 *المجموع الكلي:* ${orderData.total.toLocaleString('ar-IQ')} د.ع\n`;

    if (orderData.customer.notes) {
        message += `\n📝 *ملاحظات:* ${orderData.customer.notes}\n`;
    }

    // Encode message for URL
    const encodedMessage = encodeURIComponent(message);

    // Open WhatsApp
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
    window.open(whatsappUrl, '_blank');
}

// Send order to Email  
function sendOrderToEmail(orderData) {
    const email = 'aeprelaaa00734@gmail.com';
    const subject = `طلب جديد ${orderData.orderNumber} - متجر طلبك`;

    let body = `طلب جديد من متجر طلبك\n\n`;
    body += `رقم الطلب: ${orderData.orderNumber}\n`;
    body += `التاريخ: ${new Date(orderData.timestamp).toLocaleString('ar-IQ')}\n\n`;

    body += `معلومات الزبون:\n`;
    body += `الاسم: ${orderData.customer.name}\n`;
    body += `الموبايل: ${orderData.customer.phone}\n`;
    body += `البريد: ${orderData.customer.email}\n`;
    body += `المحافظة: ${orderData.customer.governorate}\n`;
    body += `العنوان: ${orderData.customer.address}\n\n`;

    body += `المنتجات:\n`;
    orderData.items.forEach(item => {
        body += `${item.name} × ${item.quantity} = ${(item.price * item.quantity).toLocaleString('ar-IQ')} د.ع\n`;
    });

    body += `\nالمجموع الكلي: ${orderData.total.toLocaleString('ar-IQ')} د.ع\n`;

    if (orderData.customer.notes) {
        body += `\nملاحظات: ${orderData.customer.notes}\n`;
    }

    // Create mailto link
    const mailtoLink = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.open(mailtoLink, '_blank');
}

// ===================================
// NOTIFICATION SYSTEM
// ===================================
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `message message-${type}`;
    notification.textContent = message;
    notification.style.position = 'fixed';
    notification.style.top = '100px';
    notification.style.right = '20px';
    notification.style.zIndex = '9999';
    notification.style.minWidth = '250px';
    notification.style.animation = 'fadeIn 0.3s ease-in';

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'fadeOut 0.3s ease-out';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// Add fadeOut animation
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeOut {
        from { opacity: 1; transform: translateY(0); }
        to { opacity: 0; transform: translateY(-10px); }
    }
`;
document.head.appendChild(style);

// ===================================
// SMOOTH SCROLLING & NAVIGATION
// ===================================
function initSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href === '#' || href === '') return;

            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });

                // Update active nav link
                document.querySelectorAll('.nav-link').forEach(link => {
                    link.classList.remove('active');
                });
                this.classList.add('active');
            }
        });
    });
}

// Mobile menu toggle
function initMobileMenu() {
    const mobileMenuToggle = document.getElementById('mobileMenuToggle');
    const navLinks = document.getElementById('navLinks');

    if (mobileMenuToggle && navLinks) {
        mobileMenuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('mobile-active');
        });

        // Close mobile menu when clicking a link
        navLinks.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('mobile-active');
            });
        });
    }
}

// ===================================
// INITIALIZATION
// ===================================
document.addEventListener('DOMContentLoaded', () => {
    // Load and display products
    renderProducts();

    // Load cart
    loadCart();

    // Initialize smooth scrolling
    initSmoothScrolling();

    // Initialize mobile menu
    initMobileMenu();

    // Cart button
    const cartButton = document.getElementById('cartButton');
    if (cartButton) {
        cartButton.addEventListener('click', openCartModal);
    }

    // Close cart modal
    const closeCartBtn = document.getElementById('closeCartModal');
    if (closeCartBtn) {
        closeCartBtn.addEventListener('click', closeCartModal);
    }

    // Checkout button
    const checkoutBtn = document.getElementById('checkoutBtn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', openCheckoutModal);
    }

    // Close checkout modal
    const closeCheckoutBtn = document.getElementById('closeCheckoutModal');
    if (closeCheckoutBtn) {
        closeCheckoutBtn.addEventListener('click', closeCheckoutModal);
    }

    // Close modals when clicking outside
    document.getElementById('cartModal')?.addEventListener('click', (e) => {
        if (e.target.id === 'cartModal') closeCartModal();
    });

    document.getElementById('checkoutModal')?.addEventListener('click', (e) => {
        if (e.target.id === 'checkoutModal') closeCheckoutModal();
    });

    // Form submissions
    const specialRequestForm = document.getElementById('specialRequestForm');
    if (specialRequestForm) {
        specialRequestForm.addEventListener('submit', handleSpecialRequest);
    }

    const checkoutForm = document.getElementById('checkoutForm');
    if (checkoutForm) {
        checkoutForm.addEventListener('submit', handleCheckout);
    }

    // Product detail modal close button
    const closeProductBtn = document.getElementById('closeProductModal');
    if (closeProductBtn) {
        closeProductBtn.addEventListener('click', closeProductModal);
    }

    // Product detail add to cart button
    const productDetailAddBtn = document.getElementById('productDetailAddToCart');
    if (productDetailAddBtn) {
        productDetailAddBtn.addEventListener('click', addToCartFromDetail);
    }

    // Close product modal when clicking outside
    document.getElementById('productModal')?.addEventListener('click', (e) => {
        if (e.target.id === 'productModal') closeProductModal();
    });
});
// ===================================
// PRODUCT DETAIL MODAL
// ===================================

let currentProductId = null;

// Open product detail modal
function openProductModal(productId) {
    currentProductId = productId;
    const product = products.find(p => p.id === productId);
    if (!product) return;

    // Populate modal content
    const detailImage = document.getElementById('productDetailImage');
    detailImage.src = product.image;
    detailImage.alt = product.name;
    detailImage.onerror = function() { this.src = 'https://via.placeholder.com/400x300?text=Product+Image'; };
    document.getElementById('productDetailCategory').textContent = product.category;
    document.getElementById('productDetailName').textContent = product.name;
    document.getElementById('productDetailDescription').textContent = product.description || 'لا يوجد وصف متاح';
    document.getElementById('productDetailPrice').textContent = `${product.price.toLocaleString('ar-IQ')} د.ع`;
    // Show modal
    const productModal = document.getElementById('productModal');
    if (productModal) {
        productModal.classList.add('active');
    }
}

// Close product detail modal
function closeProductModal() {
    const productModal = document.getElementById('productModal');
    if (productModal) {
        productModal.classList.remove('active');
    }
    currentProductId = null;
}

// Add to cart from product detail
function addToCartFromDetail() {
    if (currentProductId) {
        addToCart(currentProductId);
        closeProductModal();
    }
}
