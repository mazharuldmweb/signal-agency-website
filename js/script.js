/* ==========================================================================
   GLOBAL SCRIPT — Signal Agency
   Sections:
   1. Sticky Navbar on Scroll
   2. Mobile Navigation Toggle
   3. Mobile Dropdown (Platforms) Toggle
   4. Scroll Reveal (IntersectionObserver)
   5. FAQ Accordion
   6. Pricing Monthly/Annual Toggle
   7. Animated Metric Counters
   8. Testimonials / Case Study Slider
   9. Back to Top Button
   10. Blog Category Filter
   11. Contact Form Validation
   12. Page Loader
   ========================================================================== */

document.addEventListener('DOMContentLoaded', function () {

    /* ========================================================================
       1. STICKY NAVBAR ON SCROLL
       ======================================================================== */
    const siteHeader = document.querySelector('.site-header');

    function handleHeaderScroll() {
        if (!siteHeader) return;
        if (window.scrollY > 40) {
            siteHeader.classList.add('scrolled');
        } else {
            siteHeader.classList.remove('scrolled');
        }
    }

    handleHeaderScroll();
    window.addEventListener('scroll', handleHeaderScroll, { passive: true });


    /* ========================================================================
       2. MOBILE NAVIGATION TOGGLE
       ======================================================================== */
    const navToggle = document.querySelector('.nav-toggle');
    const navLinks = document.querySelector('.nav-links');
    const body = document.body;

    if (navToggle && navLinks) {
        navToggle.addEventListener('click', function () {
            navToggle.classList.toggle('active');
            navLinks.classList.toggle('active');
            body.classList.toggle('nav-open');
        });

        // Close mobile nav when a link is clicked
        navLinks.querySelectorAll('a').forEach(function (link) {
            link.addEventListener('click', function () {
                if (navLinks.classList.contains('active')) {
                    navToggle.classList.remove('active');
                    navLinks.classList.remove('active');
                    body.classList.remove('nav-open');
                }
            });
        });
    }


    /* ========================================================================
       3. MOBILE DROPDOWN (PLATFORMS) TOGGLE
       ======================================================================== */
    const dropdownParents = document.querySelectorAll('.has-dropdown');

    dropdownParents.forEach(function (parent) {
        const toggle = parent.querySelector('.dropdown-toggle');
        if (!toggle) return;

        toggle.addEventListener('click', function (e) {
            // Only intercept click for mobile-width dropdown behavior
            if (window.innerWidth <= 991) {
                e.preventDefault();
                parent.classList.toggle('open');
            }
        });
    });


    /* ========================================================================
       4. SCROLL REVEAL (INTERSECTION OBSERVER)
       ======================================================================== */
    const revealElements = document.querySelectorAll(
        '.reveal, .reveal-left, .reveal-right, .reveal-scale, .reveal-fade, .reveal-stagger'
    );

    if ('IntersectionObserver' in window && revealElements.length > 0) {
        const revealObserver = new IntersectionObserver(function (entries, observer) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('in-view');
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.15,
            rootMargin: '0px 0px -60px 0px'
        });

        revealElements.forEach(function (el) {
            revealObserver.observe(el);
        });
    } else {
        // Fallback: reveal everything immediately
        revealElements.forEach(function (el) {
            el.classList.add('in-view');
        });
    }


    /* ========================================================================
       5. FAQ ACCORDION
       ======================================================================== */
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(function (item) {
        const question = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');

        if (!question || !answer) return;

        question.addEventListener('click', function () {
            const isActive = item.classList.contains('active');

            // Close all other items in the same faq-list (single-open accordion)
            const parentList = item.closest('.faq-list');
            if (parentList) {
                parentList.querySelectorAll('.faq-item').forEach(function (sibling) {
                    if (sibling !== item) {
                        sibling.classList.remove('active');
                        const siblingAnswer = sibling.querySelector('.faq-answer');
                        if (siblingAnswer) siblingAnswer.style.maxHeight = null;
                    }
                });
            }

            if (isActive) {
                item.classList.remove('active');
                answer.style.maxHeight = null;
            } else {
                item.classList.add('active');
                answer.style.maxHeight = answer.scrollHeight + 'px';
            }
        });
    });


    /* ========================================================================
       6. PRICING MONTHLY / ANNUAL TOGGLE
       ======================================================================== */
    const pricingToggle = document.querySelector('.toggle-switch');

    if (pricingToggle) {
        const monthlyLabel = document.querySelector('[data-pricing-label="monthly"]');
        const annualLabel = document.querySelector('[data-pricing-label="annual"]');
        const priceAmounts = document.querySelectorAll('[data-price-monthly]');

        pricingToggle.addEventListener('click', function () {
            pricingToggle.classList.toggle('active');
            const isAnnual = pricingToggle.classList.contains('active');

            if (monthlyLabel) monthlyLabel.classList.toggle('active', !isAnnual);
            if (annualLabel) annualLabel.classList.toggle('active', isAnnual);

            priceAmounts.forEach(function (el) {
                const monthly = el.getAttribute('data-price-monthly');
                const annual = el.getAttribute('data-price-annual');
                el.textContent = isAnnual ? annual : monthly;
            });
        });
    }


    /* ========================================================================
       7. ANIMATED METRIC COUNTERS
       ======================================================================== */
    const counters = document.querySelectorAll('[data-counter]');

    if ('IntersectionObserver' in window && counters.length > 0) {
        const counterObserver = new IntersectionObserver(function (entries, observer) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    animateCounter(entry.target);
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.4 });

        counters.forEach(function (counter) {
            counterObserver.observe(counter);
        });
    }

    function animateCounter(el) {
        const target = parseFloat(el.getAttribute('data-counter'));
        const decimals = (el.getAttribute('data-counter').split('.')[1] || '').length;
        const duration = 1600;
        const startTime = performance.now();

        function update(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            // Ease out cubic
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = target * eased;

            el.textContent = decimals > 0 ? current.toFixed(decimals) : Math.floor(current).toLocaleString();

            if (progress < 1) {
                requestAnimationFrame(update);
            } else {
                el.textContent = decimals > 0 ? target.toFixed(decimals) : target.toLocaleString();
            }
        }

        requestAnimationFrame(update);
    }


    /* ========================================================================
       8. TESTIMONIALS / CASE STUDY SLIDER
       ======================================================================== */
    const sliderTrack = document.querySelector('[data-slider-track]');

    if (sliderTrack) {
        const slides = sliderTrack.querySelectorAll('[data-slide]');
        const prevBtn = document.querySelector('[data-slider-prev]');
        const nextBtn = document.querySelector('[data-slider-next]');
        const dotsWrap = document.querySelector('[data-slider-dots]');
        let currentSlide = 0;

        // Build dots dynamically
        if (dotsWrap) {
            slides.forEach(function (_, index) {
                const dot = document.createElement('button');
                dot.classList.add('slider-dot');
                if (index === 0) dot.classList.add('active');
                dot.setAttribute('aria-label', 'Go to slide ' + (index + 1));
                dot.addEventListener('click', function () {
                    goToSlide(index);
                });
                dotsWrap.appendChild(dot);
            });
        }

        function goToSlide(index) {
            if (index < 0) index = slides.length - 1;
            if (index >= slides.length) index = 0;
            currentSlide = index;
            sliderTrack.style.transform = 'translateX(-' + (currentSlide * 100) + '%)';

            if (dotsWrap) {
                dotsWrap.querySelectorAll('.slider-dot').forEach(function (dot, i) {
                    dot.classList.toggle('active', i === currentSlide);
                });
            }
        }

        if (prevBtn) prevBtn.addEventListener('click', function () { goToSlide(currentSlide - 1); });
        if (nextBtn) nextBtn.addEventListener('click', function () { goToSlide(currentSlide + 1); });

        // Auto-advance every 6 seconds
        let sliderInterval = setInterval(function () {
            goToSlide(currentSlide + 1);
        }, 6000);

        // Pause on hover
        const sliderWrap = sliderTrack.closest('[data-slider]');
        if (sliderWrap) {
            sliderWrap.addEventListener('mouseenter', function () {
                clearInterval(sliderInterval);
            });
            sliderWrap.addEventListener('mouseleave', function () {
                sliderInterval = setInterval(function () {
                    goToSlide(currentSlide + 1);
                }, 6000);
            });
        }
    }


    /* ========================================================================
       9. BACK TO TOP BUTTON
       ======================================================================== */
    const backToTopBtn = document.querySelector('.back-to-top');

    if (backToTopBtn) {
        window.addEventListener('scroll', function () {
            if (window.scrollY > 600) {
                backToTopBtn.classList.add('visible');
            } else {
                backToTopBtn.classList.remove('visible');
            }
        }, { passive: true });

        backToTopBtn.addEventListener('click', function () {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }


    /* ========================================================================
       10. BLOG CATEGORY FILTER
       ======================================================================== */
    const filterButtons = document.querySelectorAll('.category-filter button');
    const blogCards = document.querySelectorAll('[data-category]');

    if (filterButtons.length > 0) {
        filterButtons.forEach(function (btn) {
            btn.addEventListener('click', function () {
                const category = btn.getAttribute('data-filter');

                filterButtons.forEach(function (b) { b.classList.remove('active'); });
                btn.classList.add('active');

                blogCards.forEach(function (card) {
                    if (category === 'all' || card.getAttribute('data-category') === category) {
                        card.style.display = '';
                    } else {
                        card.style.display = 'none';
                    }
                });
            });
        });
    }


    /* ========================================================================
       11. CONTACT FORM VALIDATION
       ======================================================================== */
    const contactForm = document.querySelector('#inquiry-form');

    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();
            let isValid = true;

            const requiredFields = contactForm.querySelectorAll('[required]');

            requiredFields.forEach(function (field) {
                field.classList.remove('field-error');

                if (!field.value.trim()) {
                    isValid = false;
                    field.classList.add('field-error');
                }

                if (field.type === 'email' && field.value.trim()) {
                    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                    if (!emailPattern.test(field.value.trim())) {
                        isValid = false;
                        field.classList.add('field-error');
                    }
                }
            });

            const formMessage = document.querySelector('.form-message');

            if (isValid) {
                if (formMessage) {
                    formMessage.textContent = 'Thank you — your inquiry has been received. Our team will respond within one business day.';
                    formMessage.classList.add('success');
                    formMessage.classList.remove('error');
                }
                contactForm.reset();
            } else {
                if (formMessage) {
                    formMessage.textContent = 'Please complete all required fields with valid information before submitting.';
                    formMessage.classList.add('error');
                    formMessage.classList.remove('success');
                }
            }
        });

        // Remove error styling on input
        contactForm.querySelectorAll('input, textarea, select').forEach(function (field) {
            field.addEventListener('input', function () {
                field.classList.remove('field-error');
            });
        });
    }


    /* ========================================================================
       12. PAGE LOADER
       ======================================================================== */
    const pageLoader = document.querySelector('.page-loader');

    if (pageLoader) {
        window.addEventListener('load', function () {
            setTimeout(function () {
                pageLoader.classList.add('loaded');
            }, 250);
        });
    }

}); 