// BREM Store JavaScript File
// Made by: [Your Name]
// Interactive functionality for the website

// Welcome message for visitors
window.addEventListener('load', function() {
    if (window.location.pathname.includes('index.html') || window.location.pathname.endsWith('/')) {
        setTimeout(() => {
            alert('Welcome to BREM Store! Fashion that\'s Bold, Radiant, Elegant, and Modern!');
        }, 1000);
    }
});

// Form validation and submission
document.addEventListener('DOMContentLoaded', function() {
    const signupForm = document.getElementById('signupForm');
    
    if (signupForm) {
        signupForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get all form values
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const phone = document.getElementById('phone').value;
            const dob = document.getElementById('dob').value;
            
            // Basic validation checks
            if (!name.trim()) {
                alert('Please enter your full name!');
                return;
            }
            
            if (!email.includes('@')) {
                alert('Please enter a valid email address!');
                return;
            }
            
            // Phone number validation
            if (phone.length !== 10) {
                const correctedPhone = prompt('Please enter a 10-digit phone number:', phone);
                if (!correctedPhone || correctedPhone.length !== 10) {
                    alert('Registration cancelled. Valid phone number required.');
                    return;
                }
                document.getElementById('phone').value = correctedPhone;
            }
            
            // Check age
            const birthDate = new Date(dob);
            const today = new Date();
            const age = today.getFullYear() - birthDate.getFullYear();
            
            if (age < 13) {
                alert('Sorry, you must be at least 13 years old to register.');
                return;
            }
            
            // Confirmation dialog
            const confirmRegistration = confirm(`Are you sure you want to register with email: ${email}?`);
            
            if (confirmRegistration) {
                // Show success message
                document.body.innerHTML += `
                    <div id="successMessage" style="
                        position: fixed; top: 50%; left: 50%; 
                        transform: translate(-50%, -50%);
                        background: linear-gradient(135deg, #ff6b6b, #ff8e8e);
                        color: white; padding: 2rem; 
                        border-radius: 12px; box-shadow: 0 8px 32px rgba(0,0,0,0.2);
                        text-align: center; z-index: 1000;
                        font-size: 1.2rem; font-weight: 500;
                    ">
                        🎉 Welcome to BREM Store, ${name}!<br>
                        Registration successful!<br>
                        <button onclick="document.getElementById('successMessage').remove(); window.location.href='index.html';" 
                                style="margin-top: 1rem; padding: 0.5rem 1rem; background: white; color: #ff6b6b; border: none; border-radius: 6px; cursor: pointer;">
                            Continue Shopping
                        </button>
                    </div>
                `;
            }
        });
    }
    
    // Contact form functionality
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const message = document.getElementById('message').value;
            
            if (message.length < 10) {
                alert('Please write a more detailed message (at least 10 characters).');
                return;
            }
            
            const confirmSend = confirm('Send your message to BREM Store?');
            if (confirmSend) {
                alert('Thank you! Your message has been sent. We\'ll get back to you within 24 hours.');
                contactForm.reset();
            }
        });
    }

    // Product filtering functionality
    const filterBtns = document.querySelectorAll('.filter-btn');
    const viewToggles = document.querySelectorAll('.view-toggle');
    const gallery = document.getElementById('productsGallery');
    
    // Category filtering
    if (filterBtns.length > 0) {
        filterBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                // Remove active class from all buttons
                filterBtns.forEach(b => b.classList.remove('active'));
                // Add active class to clicked button
                this.classList.add('active');
                
                const category = this.dataset.category;
                filterProducts(category);
            });
        });
    }
    
    // View toggle functionality
    if (viewToggles.length > 0) {
        viewToggles.forEach(toggle => {
            toggle.addEventListener('click', function() {
                viewToggles.forEach(t => t.classList.remove('active'));
                this.classList.add('active');
                
                const view = this.dataset.view;
                if (view === 'list') {
                    gallery.classList.add('list-view');
                } else {
                    gallery.classList.remove('list-view');
                }
            });
        });
    }
});

// Interactive product showcase
function showProductDetails(productName) {
    const details = {
        'Elegant Evening Dress': 'A stunning evening dress perfect for special occasions. Features premium fabric with elegant design and comfortable fit.',
        'Casual Summer Dress': 'A light and breezy summer dress ideal for casual outings. Made from breathable fabric with a flattering silhouette.',
        'Elegant Silk Top': 'A sophisticated silk top that combines comfort with style. Perfect for both professional and casual settings.',
        'Designer Blouse': 'A trendy blouse with modern design elements. Features premium materials and attention to detail.',
        'Premium Winter Jacket': 'A warm and stylish winter jacket made from high-quality materials. Perfect for cold weather while maintaining style.',
        'Casual Denim Jacket': 'A classic denim jacket that never goes out of style. Made from durable denim with a comfortable fit.',
        'Executive Formal Suit': 'A premium business suit crafted from fine materials. Perfect fit and professional appearance for corporate wear.',
        'Classic Business Suit': 'A timeless business suit with classic styling. Made from quality fabric with excellent tailoring.',
        'Premium Cotton Hoodie': 'A comfortable and stylish hoodie made from premium cotton blend. Features adjustable hood and kangaroo pocket.',
        'Oversized Streetwear Hoodie': 'A trendy oversized hoodie perfect for street style. Made from soft fabric with modern design elements.',
        'Casual Sport Sneakers': 'Comfortable athletic footwear designed for daily wear. Features cushioned sole and breathable materials.',
        'Premium Running Shoes': 'High-performance running shoes with advanced cushioning technology. Perfect for sports and fitness activities.',
        'Luxury Fashion Watch': 'An elegant timepiece with sophisticated design. Features premium materials and precise movement.',
        'Smart Fitness Watch': 'A modern smartwatch with fitness tracking capabilities. Combines style with advanced technology features.'
    };
    
    alert(`${productName}\n\n${details[productName] || 'Premium fashion item from BREM Store.'}`);
}

// Product filtering functionality
function filterProducts(category) {
    const products = document.querySelectorAll('.product-card');
    
    products.forEach(product => {
        const productCategory = product.dataset.category;
        const productSubcategory = product.dataset.subcategory;
        
        // Check if it matches category, subcategory, or show all
        if (category === 'all' || 
            productCategory === category || 
            productSubcategory === category) {
            product.style.display = 'block';
        } else {
            product.style.display = 'none';
        }
    });
    
    // Update filter button states if it's a main category
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
        if (btn.dataset.category === category) {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        }
    });
}

// Enhanced price display functionality (real-time updates as user drags)
function updatePriceDisplay(value) {
    const formattedPrice = `₹${parseInt(value).toLocaleString()}`;
    document.getElementById('priceValue').textContent = formattedPrice;
}

// Price filter functionality with improved filtering
function updatePriceFilter(maxPrice) {
    // Update display
    updatePriceDisplay(maxPrice);
    
    // Filter products
    const products = document.querySelectorAll('.product-card');
    let visibleCount = 0;
    
    products.forEach(product => {
        const productPrice = parseInt(product.dataset.price);
        if (productPrice <= maxPrice) {
            product.style.display = 'block';
            visibleCount++;
        } else {
            product.style.display = 'none';
        }
    });
    
    // Show feedback about filtered results
    console.log(`Showing ${visibleCount} products under ₹${parseInt(maxPrice).toLocaleString()}`);
}

console.log('BREM Store - JavaScript loaded successfully!');
