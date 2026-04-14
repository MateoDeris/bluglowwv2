(function() {
    'use strict';

    const config = {
        headerId: '#main-nav',
        revealClass: '.reveal-on-scroll',
        activeClass: 'is-visible',
        headerShrink: 'header-scrolled'
    };

    const init = () => {
        setupNavigation();
        setupScrollAnimations();
        setupProductFilters();
    };

    const setupNavigation = () => {
        const header = document.querySelector(config.headerId);
        if (!header) return;

        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                header.classList.add(config.headerShrink);
            } else {
                header.classList.remove(config.headerShrink);
            }
        }, { passive: true });
    };

    const setupScrollAnimations = () => {
        const elements = document.querySelectorAll(config.revealClass);
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add(config.activeClass);
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.15,
            rootMargin: '0px 0px -50px 0px'
        });

        elements.forEach(el => observer.observe(el));
    };

    const setupProductFilters = () => {
        const filters = document.querySelectorAll('.filter-btn');
        const products = document.querySelectorAll('.product-item');

        filters.forEach(btn => {
            btn.addEventListener('click', () => {
                const category = btn.dataset.category;
                
                products.forEach(product => {
                    product.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
                    if (category === 'all' || product.dataset.category === category) {
                        product.style.display = 'block';
                        setTimeout(() => {
                            product.style.opacity = '1';
                            product.style.transform = 'scale(1)';
                        }, 10);
                    } else {
                        product.style.opacity = '0';
                        product.style.transform = 'scale(0.95)';
                        setTimeout(() => {
                            product.style.display = 'none';
                        }, 300);
                    }
                });
            });
        });
    };

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();