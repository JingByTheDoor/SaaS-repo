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

    // Only apply fade-in to pricing cards - feature cards have their own floating animation
    document.querySelectorAll('.pricing-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        fadeObserver.observe(card);
    });

    // Add visible class styles dynamically
    const style = document.createElement('style');
    style.textContent = `
        .pricing-card.visible {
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

    // ========== PRICING CARD SELECTION & VALUE CALCULATOR ==========
    const costPerVideoEl = document.getElementById('cost-per-video');
    const timeSavedEl = document.getElementById('time-saved-counter');
    const calculatorNotes = document.querySelectorAll('.calculator-note');
    const pricingCards = document.querySelectorAll('.pricing-card[data-plan]');
    let selectedPlan = null;
    
    // Video counts per plan
    const videosPerDay = {
        basic: 1,
        pro: 3
    };
    
    // Hours saved per video (editing, captioning, posting, etc.)
    const hoursPerVideo = 2;
    
    // Function to update calculator based on selected plan
    const updateCalculatorForPlan = (plan) => {
        if (!costPerVideoEl) return;
        
        let price, videos;
        
        if (plan === 'basic') {
            const selector = document.querySelector('.duration-selector[data-plan="basic"]');
            const duration = selector ? parseInt(selector.value) : 1;
            price = pricingData.basic[duration];
            videos = videosPerDay.basic;
        } else if (plan === 'pro') {
            const selector = document.querySelector('.duration-selector[data-plan="pro"]');
            const duration = selector ? parseInt(selector.value) : 1;
            price = pricingData.pro[duration];
            videos = videosPerDay.pro;
        } else if (plan === 'custom') {
            const customVideos = parseInt(document.getElementById('custom-videos').value) || 1;
            // Estimate custom price based on videos
            price = 399 + (customVideos - 1) * 100;
            videos = customVideos;
        }
        
        const videosPerMonth = videos * 30;
        const costPerVideo = (price / videosPerMonth).toFixed(2);
        
        costPerVideoEl.textContent = `$${costPerVideo}`;
        
        if (calculatorNotes[0]) {
            const planName = plan.charAt(0).toUpperCase() + plan.slice(1);
            calculatorNotes[0].textContent = `Based on ${planName} plan (${videos} video${videos > 1 ? 's' : ''}/day)`;
        }
        
        // Update time saved display
        if (timeSavedEl) {
            const today = new Date();
            const dayOfMonth = today.getDate();
            const totalVideosSoFar = videos * dayOfMonth;
            const totalHoursSaved = totalVideosSoFar * hoursPerVideo;
            timeSavedEl.textContent = totalHoursSaved;
        }
    };
    
    // Add event listener to custom video slider to update calculator
    if (videoRange) {
        videoRange.addEventListener('input', () => {
            if (selectedPlan === 'custom') {
                updateCalculatorForPlan('custom');
            }
        });
    }
    
    // Function to update cost per video
    const updateCostPerVideo = () => {
        // Get currently selected plan info
        const basicSelector = document.querySelector('.duration-selector[data-plan="basic"]');
        const proSelector = document.querySelector('.duration-selector[data-plan="pro"]');
        
        // Default to basic plan calculations
        let plan = 'basic';
        let duration = basicSelector ? parseInt(basicSelector.value) : 1;
        let price = pricingData.basic[duration];
        let videos = videosPerDay.basic;
        
        // Calculate videos per month (30 days)
        const videosPerMonth = videos * 30;
        const costPerVideo = (price / videosPerMonth).toFixed(2);
        
        if (costPerVideoEl) {
            costPerVideoEl.textContent = `$${costPerVideo}`;
        }
        
        // Update the note
        if (calculatorNotes[0]) {
            const planName = plan.charAt(0).toUpperCase() + plan.slice(1);
            calculatorNotes[0].textContent = `Based on ${planName} plan (${videos} video/day)`;
        }
        
        return { videos, price };
    };
    
    // Function to animate time saved counter
    const animateTimeSaved = () => {
        if (!timeSavedEl) return;
        
        // Calculate time saved based on current day of month
        const today = new Date();
        const dayOfMonth = today.getDate();
        const videosPerDay = 1; // Using basic plan default
        const totalVideosSoFar = videosPerDay * dayOfMonth;
        const totalHoursSaved = totalVideosSoFar * hoursPerVideo;
        
        // Animate the counter
        let current = 0;
        const increment = totalHoursSaved / 60;
        const timer = setInterval(() => {
            current += increment;
            if (current >= totalHoursSaved) {
                timeSavedEl.textContent = totalHoursSaved;
                clearInterval(timer);
            } else {
                timeSavedEl.textContent = Math.floor(current);
            }
        }, 20);
    };
    
    // Initialize calculator
    updateCostPerVideo();
    
    // Animate time saved when it comes into view
    const calculatorObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateTimeSaved();
                calculatorObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    const valueCalculator = document.querySelector('.value-calculator');
    if (valueCalculator) {
        calculatorObserver.observe(valueCalculator);
    }
    
    // Update cost per video when duration changes
    durationSelectors.forEach(selector => {
        selector.addEventListener('change', () => {
            // If a plan is selected, update the calculator for that plan
            if (selectedPlan) {
                updateCalculatorForPlan(selectedPlan);
            } else {
                updateCostPerVideo();
            }
        });
    });

    // ========== PRICING CARD CLICK HANDLERS ==========
    // Function to select a pricing card
    const selectPricingCard = (card, plan) => {
        // Remove selected class from all cards
        pricingCards.forEach(c => c.classList.remove('selected'));
        
        // Add clicking animation
        card.classList.add('clicking');
        setTimeout(() => card.classList.remove('clicking'), 200);
        
        // Add selected class to clicked card
        card.classList.add('selected');
        selectedPlan = plan;
        
        // Update the value calculator based on selected plan
        updateCalculatorForPlan(plan);
    };
    
    // Add click handlers to pricing cards
    pricingCards.forEach(card => {
        card.addEventListener('click', (e) => {
            // Don't trigger if clicking on interactive elements inside the card
            if (e.target.closest('select, input, button')) return;
            
            const plan = card.getAttribute('data-plan');
            selectPricingCard(card, plan);
        });
    });

    // ========== SUBSCRIBE BUTTONS ==========
    const subscribeBtns = document.querySelectorAll('.subscribe-btn');
    subscribeBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation(); // Prevent card click from triggering
            const plan = e.target.getAttribute('data-plan');
            const card = e.target.closest('.pricing-card');
            
            // Select the card with animation
            selectPricingCard(card, plan);
        });
    });

    // ========== PHONE MOCKUP ANIMATION ==========
    const phoneMockup = document.querySelector('.phone-mockup');
    if (phoneMockup) {
        let startTime = Date.now();
        const floatDuration = 4000;
        const floatAmplitude = 8;
        const tiltAmount = 2;
        
        function animatePhone() {
            const elapsed = Date.now() - startTime;
            const progress = (elapsed % floatDuration) / floatDuration;
            const y = Math.sin(progress * Math.PI * 2) * floatAmplitude;
            const tilt = Math.sin(progress * Math.PI * 2 + 0.5) * tiltAmount;
            phoneMockup.style.transform = `translateY(${y}px) rotate(${tilt}deg)`;
            requestAnimationFrame(animatePhone);
        }
        animatePhone();
    }

    // ========== FLOATING CARD ANIMATIONS ==========
    // JavaScript-powered animations for reliability
    const floatingCards = document.querySelectorAll('.stat-card');
    floatingCards.forEach((card, index) => {
        let startTime = Date.now() - (index * 500); // Offset each card
        const duration = 3000 + (index * 500); // Different speed for each
        const amplitude = 20;
        
        function animateCard() {
            const elapsed = Date.now() - startTime;
            const progress = (elapsed % duration) / duration;
            const y = Math.sin(progress * Math.PI * 2) * amplitude;
            const rotate = Math.sin(progress * Math.PI * 2) * 2;
            card.style.transform = `translateY(${y}px) rotate(${rotate}deg)`;
            requestAnimationFrame(animateCard);
        }
        animateCard();
    });

    // ========== FEATURE CARD FLOATING ==========
    const featureCards = document.querySelectorAll('.feature-card');
    featureCards.forEach((card, index) => {
        let startTime = Date.now() - (index * 800);
        const duration = 4000;
        const amplitude = 10;
        let isHovered = false;
        
        card.addEventListener('mouseenter', () => { isHovered = true; });
        card.addEventListener('mouseleave', () => { isHovered = false; });
        
        function animateFeature() {
            if (!isHovered) {
                const elapsed = Date.now() - startTime;
                const progress = (elapsed % duration) / duration;
                const y = Math.sin(progress * Math.PI * 2) * amplitude;
                card.style.transform = `translateY(${y}px)`;
            }
            requestAnimationFrame(animateFeature);
        }
        animateFeature();
    });

    // ========== TESTIMONIAL CAROUSEL ==========
    const testimonialTrack = document.querySelector('.testimonial-track');
    if (testimonialTrack) {
        let position = 0;
        const speed = 0.5; // pixels per frame
        let isPaused = false;
        
        testimonialTrack.addEventListener('mouseenter', () => { isPaused = true; });
        testimonialTrack.addEventListener('mouseleave', () => { isPaused = false; });
        
        function animateCarousel() {
            if (!isPaused) {
                position -= speed;
                // Reset when we've scrolled half (since content is duplicated)
                const trackWidth = testimonialTrack.scrollWidth / 2;
                if (Math.abs(position) >= trackWidth) {
                    position = 0;
                }
                testimonialTrack.style.transform = `translateX(${position}px)`;
            }
            requestAnimationFrame(animateCarousel);
        }
        animateCarousel();
    }
});
