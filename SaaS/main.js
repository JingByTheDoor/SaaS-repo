document.addEventListener('DOMContentLoaded', () => {
    // Pricing configuration constants
    const PRICING_CONFIG = {
        basic: {
            1: 399,
            3: 345,
            6: 300,
            12: 199
        },
        pro: {
            1: 499,
            3: 445,
            6: 400,
            12: 299
        }
    };

    // Helper function for smooth scroll with null check
    const smoothScrollTo = (elementId) => {
        const element = document.getElementById(elementId);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    // Scroll to pricing
    const ctaBtn = document.getElementById('cta-btn');
    if (ctaBtn) {
        ctaBtn.addEventListener('click', () => {
            smoothScrollTo('pricing');
        });
    }

    // Final CTA button
    const finalCtaBtn = document.getElementById('final-cta-btn');
    if (finalCtaBtn) {
        finalCtaBtn.addEventListener('click', () => {
            smoothScrollTo('pricing');
        });
    }

    // Nav CTA button
    const navCta = document.querySelector('.nav-cta');
    if (navCta) {
        navCta.addEventListener('click', () => {
            smoothScrollTo('pricing');
        });
    }

    // Mobile Menu Toggle
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navUl = document.querySelector('nav ul');
    if (mobileMenuBtn && navUl) {
        mobileMenuBtn.addEventListener('click', () => {
            const isExpanded = mobileMenuBtn.getAttribute('aria-expanded') === 'true';
            mobileMenuBtn.setAttribute('aria-expanded', !isExpanded);
            navUl.classList.toggle('mobile-active');
        });

        // Close menu when clicking a nav link
        navUl.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                mobileMenuBtn.setAttribute('aria-expanded', 'false');
                navUl.classList.remove('mobile-active');
            });
        });
    }

    // Animate Stats Counter
    const animateCounter = (element, target) => {
        let current = 0;
        const increment = target / 50;
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                element.textContent = target;
                clearInterval(timer);
            } else {
                element.textContent = Math.floor(current);
            }
        }, 30);
    };

    // Observe stats bar
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const statValues = entry.target.querySelectorAll('.stat-value');
                statValues.forEach(stat => {
                    const target = parseInt(stat.getAttribute('data-target'));
                    animateCounter(stat, target);
                });
                statsObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    const statsBar = document.querySelector('.stats-bar');
    if (statsBar) {
        statsObserver.observe(statsBar);
    }

    // Animate Charts on Scroll
    const observerOptions = {
        threshold: 0.5
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const bars = entry.target.querySelectorAll('.bar');
                bars.forEach((bar, index) => {
                    setTimeout(() => {
                        const height = bar.getAttribute('data-height');
                        bar.style.height = height;
                    }, index * 200);
                });
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const chartContainer = document.querySelector('.data-viz-container');
    if (chartContainer) {
        observer.observe(chartContainer);
    }

    // Animate elements on scroll
    const fadeObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.feature-card, .pricing-card, .testimonial-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        fadeObserver.observe(card);
    });

    // Handle Duration Change
    const durationSelectors = document.querySelectorAll('.duration-selector');
    durationSelectors.forEach(selector => {
        selector.addEventListener('change', (e) => {
            const plan = e.target.getAttribute('data-plan');
            const duration = e.target.value;
            const priceElement = document.getElementById(`${plan}-price`);
            
            if (PRICING_CONFIG[plan] && PRICING_CONFIG[plan][duration]) {
                const price = PRICING_CONFIG[plan][duration];
                priceElement.innerHTML = `$${price}<span>/mo</span>`;
            }
        });
    });

    // Handle Custom Plan Range Inputs
    const videoRange = document.getElementById('custom-videos');
    const videoDisplay = document.getElementById('video-count-display');
    if (videoRange && videoDisplay) {
        videoRange.addEventListener('input', (e) => {
            videoDisplay.textContent = e.target.value;
        });
    }

    const postRange = document.getElementById('custom-posts');
    const postDisplay = document.getElementById('post-count-display');
    if (postRange && postDisplay) {
        postRange.addEventListener('input', (e) => {
            postDisplay.textContent = e.target.value;
        });
    }

    // Subscribe Buttons
    const subscribeBtns = document.querySelectorAll('.subscribe-btn');
    subscribeBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const plan = e.target.getAttribute('data-plan');
            let message = `You selected the ${plan} plan.`;
            
            if (plan === 'basic' || plan === 'pro') {
                const selector = document.querySelector(`.duration-selector[data-plan="${plan}"]`);
                const duration = selector.value;
                const price = PRICING_CONFIG[plan][duration];
                const durationText = selector.options[selector.selectedIndex].text;
                message += `\nBilling: ${durationText}\nPrice: $${price}/mo`;
            } else if (plan === 'custom') {
                const videos = document.getElementById('custom-videos').value;
                const posts = document.getElementById('custom-posts').value;
                message += `\nVideos/day: ${videos}\nPosts/day: ${posts}`;
            }
            
            alert(message + "\n\n(This is a demo)");
        });
    });
});
