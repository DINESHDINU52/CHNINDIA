// ==================== CHENNAI PROPERTY CONSULTANT ====================
// Professional Animation Script

(function() {
    'use strict';

    // ==================== CONFIG ====================
    const CONFIG = {
        // Google Apps Script URL for form submission
        FORM_ENDPOINT: 'https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec',
        
        // Animation settings
        ANIMATION_THRESHOLD: 0.15,
        ANIMATION_DELAY_INCREMENT: 100,
        
        // Scroll settings
        SCROLL_OFFSET: 80,
        
        // Counter settings
        COUNTER_DURATION: 2000,
        COUNTER_STEP: 50
    };

    // ==================== UTILITY FUNCTIONS ====================
    const $ = (selector) => document.querySelector(selector);
    const $$ = (selector) => document.querySelectorAll(selector);
    
    const debounce = (func, wait) => {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    };

    const throttle = (func, limit) => {
        let inThrottle;
        return function(...args) {
            if (!inThrottle) {
                func.apply(this, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    };

    // ==================== PRELOADER ====================
    const initPreloader = () => {
        const preloader = $('#preloader');
        if (!preloader) return;

        window.addEventListener('load', () => {
            setTimeout(() => {
                preloader.classList.add('hidden');
                document.body.style.overflow = '';
                initAnimations();
            }, 2000);
        });

        // Fallback - hide preloader after 5 seconds max
        setTimeout(() => {
            preloader.classList.add('hidden');
            document.body.style.overflow = '';
        }, 5000);
    };

    // ==================== CUSTOM CURSOR ====================
    const initCustomCursor = () => {
        const cursor = $('.cursor');
        const follower = $('.cursor-follower');
        
        if (!cursor || !follower || window.innerWidth < 1024) return;

        let mouseX = 0, mouseY = 0;
        let cursorX = 0, cursorY = 0;
        let followerX = 0, followerY = 0;

        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
        });

        const animate = () => {
            // Cursor follows instantly
            cursorX += (mouseX - cursorX) * 0.2;
            cursorY += (mouseY - cursorY) * 0.2;
            cursor.style.transform = `translate(${cursorX - 5}px, ${cursorY - 5}px)`;

            // Follower follows with delay
            followerX += (mouseX - followerX) * 0.1;
            followerY += (mouseY - followerY) * 0.1;
            follower.style.transform = `translate(${followerX - 15}px, ${followerY - 15}px)`;

            requestAnimationFrame(animate);
        };
        animate();

        // Cursor effects on hover
        const hoverElements = $$('a, button, .prop-card, .service-card');
        hoverElements.forEach(el => {
            el.addEventListener('mouseenter', () => {
                cursor.style.transform += ' scale(1.5)';
                follower.style.transform += ' scale(1.5)';
                follower.style.borderColor = 'transparent';
                follower.style.background = 'rgba(197, 160, 89, 0.2)';
            });
            el.addEventListener('mouseleave', () => {
                follower.style.borderColor = '';
                follower.style.background = '';
            });
        });
    };

    // ==================== SCROLL PROGRESS ====================
    const initScrollProgress = () => {
        const progressBar = $('.scroll-progress');
        if (!progressBar) return;

        const updateProgress = () => {
            const scrollTop = window.scrollY;
            const docHeight = document.documentElement.scrollHeight - window.innerHeight;
            const progress = (scrollTop / docHeight) * 100;
            progressBar.style.width = `${progress}%`;
        };

        window.addEventListener('scroll', throttle(updateProgress, 10));
    };

    // ==================== HEADER ====================
    const initHeader = () => {
        const header = $('#header');
        const menuToggle = $('#menuToggle');
        const mobileMenu = $('#mobileMenu');
        const mobileLinks = $$('.mobile-nav-link');

        if (!header) return;

        // Header scroll effect
        const handleScroll = () => {
            if (window.scrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        };

        window.addEventListener('scroll', throttle(handleScroll, 10));

        // Mobile menu toggle
        if (menuToggle && mobileMenu) {
            menuToggle.addEventListener('click', () => {
                menuToggle.classList.toggle('active');
                mobileMenu.classList.toggle('open');
                document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
            });

            // Close menu on link click
            mobileLinks.forEach(link => {
                link.addEventListener('click', () => {
                    menuToggle.classList.remove('active');
                    mobileMenu.classList.remove('open');
                    document.body.style.overflow = '';
                });
            });

            // Close menu on outside click
            document.addEventListener('click', (e) => {
                if (!mobileMenu.contains(e.target) && !menuToggle.contains(e.target)) {
                    menuToggle.classList.remove('active');
                    mobileMenu.classList.remove('open');
                    document.body.style.overflow = '';
                }
            });
        }

        // Active nav link on scroll
        const sections = $$('section[id]');
        const navLinks = $$('.nav-link');

        const updateActiveLink = () => {
            const scrollPos = window.scrollY + CONFIG.SCROLL_OFFSET + 100;

            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.offsetHeight;
                const sectionId = section.getAttribute('id');

                if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                    navLinks.forEach(link => {
                        link.classList.remove('active');
                        if (link.getAttribute('data-section') === sectionId) {
                            link.classList.add('active');
                        }
                    });
                }
            });
        };

        window.addEventListener('scroll', throttle(updateActiveLink, 100));
    };

    // ==================== BACK TO TOP ====================
    const initBackToTop = () => {
        const btn = $('#backToTop');
        if (!btn) return;

        window.addEventListener('scroll', throttle(() => {
            if (window.scrollY > 500) {
                btn.classList.add('visible');
            } else {
                btn.classList.remove('visible');
            }
        }, 100));

        btn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    };

    // ==================== HERO PARTICLES ====================
    const initParticles = () => {
        const container = $('#particles');
        if (!container) return;

        const particleCount = 30;

        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            particle.style.left = `${Math.random() * 100}%`;
            particle.style.animationDelay = `${Math.random() * 15}s`;
            particle.style.animationDuration = `${15 + Math.random() * 10}s`;
            container.appendChild(particle);
        }
    };

    // ==================== HERO ANIMATIONS ====================
    const initHeroAnimations = () => {
        const heroItems = $$('.hero .animate-item');
        
        heroItems.forEach((item, index) => {
            item.style.opacity = '0';
            item.style.transform = 'translateY(30px)';
            
            setTimeout(() => {
                item.style.transition = 'all 0.8s ease-out';
                item.style.opacity = '1';
                item.style.transform = 'translateY(0)';
            }, 500 + (index * 200));
        });
    };

    // ==================== SCROLL ANIMATIONS ====================
    const initScrollAnimations = () => {
        const animatedElements = $$('.animate-on-scroll');

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const delay = entry.target.dataset.delay || 0;
                    setTimeout(() => {
                        entry.target.classList.add('visible');
                    }, parseInt(delay));
                }
            });
        }, {
            threshold: CONFIG.ANIMATION_THRESHOLD,
            rootMargin: '0px 0px -50px 0px'
        });

        animatedElements.forEach(el => observer.observe(el));
    };

    // ==================== COUNTER ANIMATION ====================
    const initCounters = () => {
        const counters = $$('.stat-count, .stat-number');
        let animated = false;

        const animateCounter = (counter) => {
            const target = parseInt(counter.dataset.count);
            const duration = CONFIG.COUNTER_DURATION;
            const step = target / (duration / CONFIG.COUNTER_STEP);
            let current = 0;

            const updateCounter = () => {
                current += step;
                if (current < target) {
                    counter.textContent = Math.floor(current);
                    requestAnimationFrame(updateCounter);
                } else {
                    counter.textContent = target;
                }
            };

            updateCounter();
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !animated) {
                    animated = true;
                    counters.forEach(counter => animateCounter(counter));
                }
            });
        }, { threshold: 0.5 });

        counters.forEach(counter => observer.observe(counter));
    };

    // ==================== PROPERTY FILTER ====================
    const initPropertyFilter = () => {
        const filterBtns = $$('.filter-btn');
        const properties = $$('.prop-card[data-category]');

        if (!filterBtns.length) return;

        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const filter = btn.dataset.filter;

                // Update active button
                filterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                // Filter properties
                properties.forEach((prop, index) => {
                    const category = prop.dataset.category;
                    
                    if (filter === 'all' || category === filter) {
                        prop.classList.remove('hidden');
                        prop.style.animation = `fadeInUp 0.5s ease ${index * 0.1}s forwards`;
                    } else {
                        prop.classList.add('hidden');
                    }
                });
            });
        });

        // Add CSS animation
        const style = document.createElement('style');
        style.textContent = `
            @keyframes fadeInUp {
                from {
                    opacity: 0;
                    transform: translateY(30px);
                }
                to {
                    opacity: 1;
                    transform: translateY(0);
                }
            }
        `;
        document.head.appendChild(style);
    };

    // ==================== TESTIMONIALS SLIDER ====================
    const initTestimonialsSlider = () => {
        const slider = $('#testimonialsSlider');
        const prevBtn = $('#prevTestimonial');
        const nextBtn = $('#nextTestimonial');
        const dotsContainer = $('#sliderDots');
        
        if (!slider) return;

        const cards = slider.querySelectorAll('.testimonial-card');
        let currentIndex = 0;
        let cardsPerView = getCardsPerView();

        function getCardsPerView() {
            if (window.innerWidth < 768) return 1;
            if (window.innerWidth < 992) return 2;
            return 3;
        }

        function updateSlider() {
            const cardWidth = cards[0].offsetWidth + 30; // Including gap
            slider.style.transform = `translateX(-${currentIndex * cardWidth}px)`;
            updateDots();
        }

        function createDots() {
            if (!dotsContainer) return;
            dotsContainer.innerHTML = '';
            const totalSlides = Math.ceil(cards.length / cardsPerView);
            
            for (let i = 0; i < totalSlides; i++) {
                const dot = document.createElement('div');
                dot.className = `slider-dot ${i === 0 ? 'active' : ''}`;
                dot.addEventListener('click', () => {
                    currentIndex = i;
                    updateSlider();
                });
                dotsContainer.appendChild(dot);
            }
        }

        function updateDots() {
            if (!dotsContainer) return;
            const dots = dotsContainer.querySelectorAll('.slider-dot');
            dots.forEach((dot, i) => {
                dot.classList.toggle('active', i === currentIndex);
            });
        }

        if (prevBtn) {
            prevBtn.addEventListener('click', () => {
                const maxIndex = Math.ceil(cards.length / cardsPerView) - 1;
                currentIndex = currentIndex > 0 ? currentIndex - 1 : maxIndex;
                updateSlider();
            });
        }

        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                const maxIndex = Math.ceil(cards.length / cardsPerView) - 1;
                currentIndex = currentIndex < maxIndex ? currentIndex + 1 : 0;
                updateSlider();
            });
        }

        // Auto slide
        setInterval(() => {
            const maxIndex = Math.ceil(cards.length / cardsPerView) - 1;
            currentIndex = currentIndex < maxIndex ? currentIndex + 1 : 0;
            updateSlider();
        }, 5000);

        // Handle resize
        window.addEventListener('resize', debounce(() => {
            cardsPerView = getCardsPerView();
            currentIndex = 0;
            createDots();
            updateSlider();
        }, 250));

        createDots();
        slider.style.transition = 'transform 0.5s ease';
    };

    // ==================== FORM HANDLING ====================
    const initFormHandling = () => {
        const form = $('#enquiryForm');
        const submitBtn = $('#submitBtn');
        
        if (!form) return;

        form.addEventListener('submit', async (e) => {
            e.preventDefault();

            // Get form data
            const formData = {
                name: $('#name').value.trim(),
                phone: $('#phone').value.trim(),
                email: $('#email').value.trim(),
                interest: $('#interest').value,
                message: $('#message').value.trim()
            };

            // Validation
            if (!formData.name || !formData.phone) {
                showToast('error', 'Error!', 'Please fill in required fields.');
                return;
            }

            // Phone validation
            const phoneRegex = /^[6-9]\d{9}$/;
            if (!phoneRegex.test(formData.phone)) {
                showToast('error', 'Invalid Phone', 'Please enter a valid 10-digit phone number.');
                return;
            }

            // Show loading
            submitBtn.classList.add('loading');
            submitBtn.disabled = true;

            try {
                // Send to Google Apps Script
                const response = await fetch(CONFIG.FORM_ENDPOINT, {
                    method: 'POST',
                    mode: 'no-cors',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify(formData)
                });

                // Success (no-cors doesn't give response)
                showToast('success', 'Success!', 'Your inquiry has been sent. We\'ll contact you soon!');
                form.reset();

            } catch (error) {
                console.error('Form Error:', error);
                showToast('error', 'Error!', 'Failed to send inquiry. Please try again.');
            } finally {
                submitBtn.classList.remove('loading');
                submitBtn.disabled = false;
            }
        });

        // Phone input formatting
        const phoneInput = $('#phone');
        if (phoneInput) {
            phoneInput.addEventListener('input', (e) => {
                e.target.value = e.target.value.replace(/\D/g, '').slice(0, 10);
            });
        }
    };

    // ==================== TOAST NOTIFICATION ====================
    const showToast = (type, title, message) => {
        const toast = $('#toast');
        const toastIcon = toast.querySelector('.toast-icon i');
        const toastTitle = $('#toastTitle');
        const toastMessage = $('#toastMessage');
        const toastClose = $('#toastClose');

        // Update content
        toast.className = `toast ${type}`;
        toastIcon.className = type === 'success' ? 'fas fa-check-circle' : 'fas fa-exclamation-circle';
        toastTitle.textContent = title;
        toastMessage.textContent = message;

        // Show toast
        toast.classList.add('show');

        // Auto hide
        const timeout = setTimeout(() => {
            toast.classList.remove('show');
        }, 5000);

        // Manual close
        toastClose.addEventListener('click', () => {
            clearTimeout(timeout);
            toast.classList.remove('show');
        });
    };

    // ==================== SMOOTH SCROLL ====================
    const initSmoothScroll = () => {
        const links = $$('a[href^="#"]');

        links.forEach(link => {
            link.addEventListener('click', (e) => {
                const href = link.getAttribute('href');
                if (href === '#') return;

                const target = $(href);
                if (target) {
                    e.preventDefault();
                    const offsetTop = target.offsetTop - CONFIG.SCROLL_OFFSET;
                    
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
            });
        });
    };

    // ==================== PARALLAX EFFECT ====================
    const initParallax = () => {
        const hero = $('.hero');
        if (!hero) return;

        window.addEventListener('scroll', throttle(() => {
            const scrolled = window.scrollY;
            if (scrolled < window.innerHeight) {
                hero.style.backgroundPositionY = `${scrolled * 0.5}px`;
            }
        }, 10));
    };

    // ==================== LAZY LOADING ====================
    const initLazyLoading = () => {
        const images = $$('img[loading="lazy"]');
        
        if ('IntersectionObserver' in window) {
            const imageObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        img.src = img.dataset.src || img.src;
                        img.classList.add('loaded');
                        imageObserver.unobserve(img);
                    }
                });
            });

            images.forEach(img => imageObserver.observe(img));
        }
    };

    // ==================== TILT EFFECT ====================
    const initTiltEffect = () => {
        const cards = $$('.prop-card, .service-card');
        
        if (window.innerWidth < 1024) return;

        cards.forEach(card => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                
                const rotateX = (y - centerY) / 20;
                const rotateY = (centerX - x) / 20;
                
                card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
            });

            card.addEventListener('mouseleave', () => {
                card.style.transform = '';
            });
        });
    };

    // ==================== INITIALIZE ALL ====================
    const initAnimations = () => {
        initHeroAnimations();
        initScrollAnimations();
        initCounters();
    };

    const init = () => {
        // Prevent scroll during load
        document.body.style.overflow = 'hidden';

        // Initialize components
        initPreloader();
        initCustomCursor();
        initScrollProgress();
        initHeader();
        initBackToTop();
        initParticles();
        initPropertyFilter();
        initTestimonialsSlider();
        initFormHandling();
        initSmoothScroll();
        initParallax();
        initLazyLoading();
        initTiltEffect();

        console.log('🏠 Chennai Property Consultant - Website Initialized');
    };

    // Run on DOM ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

})();

// ==================== ENHANCED PRELOADER ====================

const initPreloader = () => {
    const preloader = document.getElementById('preloader');
    const percentEl = document.getElementById('loadPercent');
    
    if (!preloader) return;

    let progress = 0;
    const duration = 3500; // 3.5 seconds
    const interval = 50;
    const increment = 100 / (duration / interval);

    // Animate percentage counter
    const counterInterval = setInterval(() => {
        progress += increment;
        if (progress >= 100) {
            progress = 100;
            clearInterval(counterInterval);
        }
        if (percentEl) {
            percentEl.textContent = Math.floor(progress);
        }
    }, interval);

    // Create particles (for Option 2)
    const particlesContainer = document.getElementById('loaderParticles');
    if (particlesContainer) {
        for (let i = 0; i < 50; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            particle.style.left = `${Math.random() * 100}%`;
            particle.style.animationDelay = `${Math.random() * 4}s`;
            particle.style.animationDuration = `${3 + Math.random() * 2}s`;
            particle.style.width = `${3 + Math.random() * 5}px`;
            particle.style.height = particle.style.width;
            particlesContainer.appendChild(particle);
        }
    }

    // Hide preloader when page loads
    window.addEventListener('load', () => {
        setTimeout(() => {
            preloader.classList.add('fade-out');
            document.body.style.overflow = '';
            
            // Remove from DOM after animation
            setTimeout(() => {
                preloader.remove();
            }, 1000);
        }, duration);
    });

    // Fallback - hide after max time
    setTimeout(() => {
        if (!preloader.classList.contains('fade-out')) {
            preloader.classList.add('fade-out');
            document.body.style.overflow = '';
        }
    }, 6000);
};

// Call on page load
document.addEventListener('DOMContentLoaded', initPreloader);