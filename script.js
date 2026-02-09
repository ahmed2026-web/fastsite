// Mobile Menu Toggle
document.addEventListener('DOMContentLoaded', function() {
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navList = document.querySelector('.nav-list');
    
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', function() {
            navList.classList.toggle('active');
            this.classList.toggle('active');
        });
    }
    
    // Search functionality
    const searchInput = document.getElementById('searchInput');
    const searchBtn = document.querySelector('.search-btn');
    
    if (searchBtn && searchInput) {
        searchBtn.addEventListener('click', function() {
            const query = searchInput.value.trim();
            if (query) {
                window.location.href = `comparison.html?search=${encodeURIComponent(query)}`;
            }
        });
        
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                const query = this.value.trim();
                if (query) {
                    window.location.href = `comparison.html?search=${encodeURIComponent(query)}`;
                }
            }
        });
    }
    
    // Filter buttons functionality
    const filterBtns = document.querySelectorAll('.filter-btn');
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            filterBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            const category = this.dataset.category;
            filterProducts(category);
        });
    });
    
    // Product selection for comparison
    const selectBtns = document.querySelectorAll('.select-btn');
    
    selectBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const productCard = this.closest('.product-card');
            
            if (productCard.classList.contains('selected')) {
                productCard.classList.remove('selected');
                this.textContent = 'اختيار للمقارنة';
                this.style.background = 'var(--primary-color)';
            } else {
                const selectedCount = document.querySelectorAll('.product-card.selected').length;
                if (selectedCount >= 3) {
                    alert(' يمكنك اختيار أقصى 3 منتجات للمقارنة');
                    return;
                }
                
                productCard.classList.add('selected');
                this.textContent = 'تم الاختيار ✓';
                this.style.background = 'var(--success-color)';
            }
        });
    });
    
    // Share modal functionality
    const shareModal = document.getElementById('shareModal');
    const shareBtns = document.querySelectorAll('.share-btn, .share-product-btn');
    const modalClose = document.querySelector('.modal-close');
    const copyLinkBtn = document.querySelector('.copy-link button');
    const linkInput = document.querySelector('.copy-link input');
    
    if (shareModal) {
        shareBtns.forEach(btn => {
            btn.addEventListener('click', function(e) {
                e.preventDefault();
                shareModal.classList.add('active');
                
                if (linkInput) {
                    linkInput.value = window.location.href;
                }
            });
        });
        
        if (modalClose) {
            modalClose.addEventListener('click', function() {
                shareModal.classList.remove('active');
            });
        }
        
        shareModal.addEventListener('click', function(e) {
            if (e.target === shareModal) {
                shareModal.classList.remove('active');
            }
        });
        
        if (copyLinkBtn && linkInput) {
            copyLinkBtn.addEventListener('click', function() {
                linkInput.select();
                document.execCommand('copy');
                this.textContent = 'تم النسخ ✓';
                this.style.background = 'var(--success-color)';
                
                setTimeout(() => {
                    this.textContent = 'نسخ';
                    this.style.background = 'var(--primary-color)';
                }, 2000);
            });
        }
    }
    
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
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
    
    // Add scroll effect to header
    const header = document.querySelector('.header');
    let lastScroll = 0;
    
    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 100) {
            header.style.boxShadow = 'var(--shadow-lg)';
        } else {
            header.style.boxShadow = 'var(--shadow-md)';
        }
        
        lastScroll = currentScroll;
    });
    
    // Animate elements on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    document.querySelectorAll('.category-card, .feature-card, .product-card, .spec-card, .mv-card').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'all 0.5s ease';
        observer.observe(el);
    });
    
    // URL parameters handling
    const urlParams = new URLSearchParams(window.location.search);
    const searchQuery = urlParams.get('search');
    const categoryParam = urlParams.get('category');
    
    if (searchQuery && searchInput) {
        searchInput.value = searchQuery;
    }
    
    if (categoryParam) {
        const categoryBtn = document.querySelector(`.filter-btn[data-category="${categoryParam}"]`);
        if (categoryBtn) {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            categoryBtn.classList.add('active');
            filterProducts(categoryParam);
        }
    }
});

// Filter products function
function filterProducts(category) {
    const productCards = document.querySelectorAll('.product-card');
    
    productCards.forEach(card => {
        const cardCategory = card.dataset.category;
        
        if (!category || category === 'all' || cardCategory === category) {
            card.style.display = 'block';
            setTimeout(() => {
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, 10);
        } else {
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
            setTimeout(() => {
                card.style.display = 'none';
            }, 300);
        }
    });
}

// Compare selected products
function compareProducts() {
    const selectedProducts = document.querySelectorAll('.product-card.selected');
    
    if (selectedProducts.length < 2) {
        alert('يرجى اختيار منتجين على الأقل للمقارنة');
        return;
    }
    
    // Store selected products in localStorage
    const productIds = Array.from(selectedProducts).map(card => card.dataset.id);
    localStorage.setItem('selectedProducts', JSON.stringify(productIds));
    
    // Redirect to comparison page
    window.location.href = 'comparison.html?compare=true';
}

// Initialize comparison table if on comparison page
document.addEventListener('DOMContentLoaded', function() {
    const urlParams = new URLSearchParams(window.location.search);
    const compareParam = urlParams.get('compare');
    
    if (compareParam === 'true') {
        loadComparisonTable();
    }
});

function loadComparisonTable() {
    const selectedIds = JSON.parse(localStorage.getItem('selectedProducts') || '[]');
    
    if (selectedIds.length < 2) {
        return;
    }
    
    // Show comparison section
    const comparisonSection = document.querySelector('.comparison-table-section');
    if (comparisonSection) {
        comparisonSection.style.display = 'block';
        comparisonSection.scrollIntoView({ behavior: 'smooth' });
    }
}