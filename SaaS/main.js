document.addEventListener('DOMContentLoaded', () => {
    // ========== SCROLL TO PRICING ==========
    const ctaBtn = document.getElementById('cta-btn');
    if (ctaBtn) {
        ctaBtn.addEventListener('click', () => {
            document.getElementById('pricing').scrollIntoView({ behavior: 'smooth' });
        });
    }

    const finalCtaBtn = document.getElementById('final-cta-btn');
    if (finalCtaBtn) {
        finalCtaBtn.addEventListener('click', () => {
            document.getElementById('pricing').scrollIntoView({ behavior: 'smooth' });
        });
    }

    const navCta = document.querySelector('.nav-cta');
    if (navCta) {
        navCta.addEventListener('click', () => {
            document.getElementById('pricing').scrollIntoView({ behavior: 'smooth' });
        });
    }

    // ========== ANIMATE STATS COUNTER ==========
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

    // ========== ANIMATE BAR CHART ==========
    const chartObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const bars = entry.target.querySelectorAll('.bar');
                bars.forEach((bar, index) => {
                    setTimeout(() => {
                        const height = bar.getAttribute('data-height');
                        bar.style.height = height;
                    }, index * 200);
                });
                chartObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    const chartContainer = document.querySelector('.data-viz-container');
    if (chartContainer) {
        chartObserver.observe(chartContainer);
    }

    // ========== FADE IN CARDS ON SCROLL ==========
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

    // Add visible class styles dynamically
    const style = document.createElement('style');
    style.textContent = `
        .feature-card.visible, .pricing-card.visible, .testimonial-card.visible {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
        .pricing-card.featured.visible {
            transform: scale(1.05) !important;
        }
    `;
    document.head.appendChild(style);

    // ========== PRICING DATA ==========
    const pricingData = {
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

    // ========== HANDLE DURATION CHANGE ==========
    const durationSelectors = document.querySelectorAll('.duration-selector');
    durationSelectors.forEach(selector => {
        selector.addEventListener('change', (e) => {
            const plan = e.target.getAttribute('data-plan');
            const duration = e.target.value;
            const priceElement = document.getElementById(`${plan}-price`);
            
            if (pricingData[plan] && pricingData[plan][duration]) {
                const price = pricingData[plan][duration];
                priceElement.innerHTML = `$${price}<span>/mo</span>`;
            }
        });
    });

    // ========== CUSTOM PLAN SLIDERS ==========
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

    // ========== SUBSCRIBE BUTTONS ==========
    const buildDemoUrl = (plan, data) => {
        const url = new URL('demo.html', window.location.href);
        url.searchParams.set('plan', plan);
        Object.entries(data).forEach(([key, value]) => {
            if (value !== undefined && value !== null) {
                url.searchParams.set(key, value);
            }
        });
        return url.toString();
    };

    const subscribeBtns = document.querySelectorAll('.subscribe-btn');
    subscribeBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const plan = e.target.getAttribute('data-plan');

            if (plan === 'basic' || plan === 'pro') {
                const selector = document.querySelector(`.duration-selector[data-plan="${plan}"]`);
                const duration = selector.value;
                const price = pricingData[plan][duration];
                const durationText = selector.options[selector.selectedIndex].text;
                const demoUrl = buildDemoUrl(plan, { duration, price, durationLabel: durationText });
                window.location.href = demoUrl;
            } else if (plan === 'custom') {
                const videos = document.getElementById('custom-videos').value;
                const posts = document.getElementById('custom-posts').value;
                const analytics = document.getElementById('custom-analytics').checked;
                const manager = document.getElementById('custom-manager').checked;
                const demoUrl = buildDemoUrl('custom', { videos, posts, analytics, manager, durationLabel: 'Custom' });
                window.location.href = demoUrl;
            }
        });
    });
});
