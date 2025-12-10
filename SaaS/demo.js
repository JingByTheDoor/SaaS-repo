document.addEventListener('DOMContentLoaded', () => {
    const params = new URLSearchParams(window.location.search);

    const pricingData = {
        basic: { 1: 399, 3: 345, 6: 300, 12: 199 },
        pro: { 1: 499, 3: 445, 6: 400, 12: 299 }
    };

    const planNames = {
        basic: 'Basic',
        pro: 'Pro',
        custom: 'Custom',
        demo: 'Demo'
    };

    const planDescriptions = {
        basic: 'Start posting shorts everywhere without manual editing.',
        pro: 'Growth stack for daily short-form content.',
        custom: 'Tailored automations tuned to your throughput and team.',
        demo: 'Walk through ViralFlow with preset automation steps.'
    };

    const planPerks = {
        basic: [
            'Auto captions and safe areas',
            'Cross-posting to all platforms',
            'Standard insights'
        ],
        pro: [
            'Auto-cut, caption, schedule, and post',
            'Hook-level analytics',
            'Shared calendar with failsafes'
        ],
        custom: [
            'Custom daily volume for videos and posts',
            'Advanced analytics and success manager',
            'Custom channel mix and approval flows'
        ],
        demo: [
            'Auto-cut, caption, schedule, and publish',
            'Safe zones and branded captions',
            'Performance insights'
        ]
    };

    const selectedPlan = params.get('plan') || 'pro';
    const duration = params.get('duration') || '1';
    const priceParam = params.get('price');
    const durationLabel = params.get('durationLabel') || 'Monthly';
    const videos = params.get('videos') || '3';
    const posts = params.get('posts') || '3';
    const analytics = params.get('analytics') === 'true';
    const manager = params.get('manager') === 'true';

    const planKey = planNames[selectedPlan] ? selectedPlan : 'pro';
    
    // Get DOM elements with null checks
    const planNameEl = document.getElementById('plan-name');
    const planBillingEl = document.getElementById('plan-billing');
    const planDescriptionEl = document.getElementById('plan-description');
    const planMetaEl = document.getElementById('plan-meta');
    const planPerksEl = document.getElementById('plan-perks');
    const playgroundPlanLabel = document.getElementById('playground-plan-label');
    const visualPlanPill = document.getElementById('visual-plan-pill');
    const controlVideos = document.getElementById('control-videos');
    const controlPosts = document.getElementById('control-posts');
    const controlAnalytics = document.getElementById('control-analytics');
    const controlManager = document.getElementById('control-manager');
    const sidebarPlanLabel = document.getElementById('sidebar-plan-label');
    const sidebarPlanBilling = document.getElementById('sidebar-plan-billing');
    const sidebarVideos = document.getElementById('sidebar-videos');
    const sidebarPosts = document.getElementById('sidebar-posts');
    const sidebarAnalytics = document.getElementById('sidebar-analytics');
    const sidebarManager = document.getElementById('sidebar-manager');

    const resolvedPrice = priceParam || pricingData[planKey]?.[duration];
    const billingText = resolvedPrice ? `$${resolvedPrice}/mo` : durationLabel;

    // Update plan display elements
    if (planNameEl) planNameEl.textContent = `${planNames[planKey]} Plan`;
    if (planBillingEl) planBillingEl.textContent = billingText;
    if (planDescriptionEl) planDescriptionEl.textContent = planDescriptions[planKey];

    if (sidebarPlanLabel) sidebarPlanLabel.textContent = `${planNames[planKey]} Plan`;
    if (sidebarPlanBilling) sidebarPlanBilling.textContent = billingText;

    // Build meta pills
    const metaPills = [];
    if (planKey === 'custom') {
        metaPills.push(`${videos} videos/day`);
        metaPills.push(`${posts} posts/day`);
        metaPills.push(analytics ? 'Advanced analytics' : 'Standard analytics');
    } else if (planKey === 'pro') {
        metaPills.push('3 videos/day');
        metaPills.push('3 posts/day');
        metaPills.push('Priority support');
    } else if (planKey === 'basic') {
        metaPills.push('1 video/day');
        metaPills.push('Cross-posting');
        metaPills.push('Core analytics');
    } else {
        metaPills.push('Automation preview');
        metaPills.push('Cross-platform');
        metaPills.push('Insights');
    }

    if (planMetaEl) {
        planMetaEl.innerHTML = metaPills.map(text => `<span class="feature-tag">${text}</span>`).join('');
    }
    
    if (planPerksEl) {
        planPerksEl.innerHTML = (planPerks[planKey] || planPerks.pro)
            .map(item => `<li>${item}</li>`)
            .join('');
    }

    // Update playground elements
    if (playgroundPlanLabel) playgroundPlanLabel.textContent = planNames[planKey];
    if (visualPlanPill) visualPlanPill.textContent = `${planNames[planKey]} Plan`;
    if (controlVideos) controlVideos.textContent = `${videos}/day`;
    if (controlPosts) controlPosts.textContent = `${posts}/day`;
    if (controlAnalytics) {
        controlAnalytics.textContent = planKey === 'custom' 
            ? (analytics ? 'Advanced' : 'Standard') 
            : (planKey === 'pro' ? 'Priority' : 'Standard');
    }
    if (controlManager) {
        controlManager.textContent = planKey === 'custom' 
            ? (manager ? 'Included' : 'On request') 
            : 'Included';
    }

    // Update sidebar values
    if (sidebarVideos) sidebarVideos.textContent = `${videos}/day`;
    if (sidebarPosts) sidebarPosts.textContent = `${posts}/day`;
    if (sidebarAnalytics) sidebarAnalytics.textContent = controlAnalytics?.textContent || 'Priority';
    if (sidebarManager) sidebarManager.textContent = controlManager?.textContent || 'Included';

    // Button handlers
    const demoStartBtn = document.getElementById('demo-start-btn');
    const demoPrimaryCta = document.getElementById('demo-primary-cta');
    const jumpToTrial = document.getElementById('jump-to-trial');
    const calibrateBtn = document.getElementById('cta-calibrate');
    const switchPlanLink = document.getElementById('switch-plan-link');
    const resetDemo = document.getElementById('reset-demo');
    const topTrialBtn = document.getElementById('top-trial-btn');
    
    // Tab elements
    const tabButtons = document.querySelectorAll('.tab, .sidebar-link[data-tab]');
    const tabPanels = document.querySelectorAll('.tab-panel');
    
    // Guidance elements
    const guidanceComplete = document.getElementById('guidance-complete');
    const guidanceHint = document.getElementById('guidance-hint');
    const guidanceSteps = document.querySelectorAll('.step-card input[type="checkbox"]');
    
    // Plan cards
    const planCards = document.querySelectorAll('[data-plan-card]');
    const compareCtas = document.querySelectorAll('.compare-cta');

    const goToPricing = (e) => {
        e?.preventDefault();
        window.location.href = 'index.html#pricing';
    };

    // Attach click handlers for CTA buttons
    [demoStartBtn, demoPrimaryCta, jumpToTrial, calibrateBtn].forEach(btn => {
        if (btn) btn.addEventListener('click', goToPricing);
    });

    // Mark active plan card
    if (planCards.length) {
        planCards.forEach(card => {
            const cardPlan = card.getAttribute('data-plan-card');
            card.classList.toggle('featured', cardPlan === planKey);
        });
    }

    // Plan comparison CTAs
    if (compareCtas.length) {
        compareCtas.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const newPlan = e.currentTarget.getAttribute('data-plan');
                if (newPlan !== planKey) {
                    window.location.href = `demo.html?plan=${newPlan}`;
                }
            });
        });
    }

    // Update progress indicator when steps change
    const updateProgress = () => {
        const total = guidanceSteps.length;
        const done = Array.from(guidanceSteps).filter(step => step.checked).length;
        if (guidanceHint) {
            guidanceHint.textContent = `${done} of ${total} complete`;
        }
    };

    // Listen to step changes
    guidanceSteps.forEach(step => {
        step.addEventListener('change', updateProgress);
    });

    // Mark all done button
    if (guidanceComplete) {
        guidanceComplete.addEventListener('click', () => {
            guidanceSteps.forEach(step => {
                step.checked = true;
            });
            updateProgress();
        });
    }

    // Tab switching logic
    const setActiveTab = (tabName) => {
        tabButtons.forEach(btn => {
            const isActive = btn.getAttribute('data-tab') === tabName;
            btn.classList.toggle('active', isActive);
            if (btn.hasAttribute('aria-selected')) {
                btn.setAttribute('aria-selected', isActive ? 'true' : 'false');
            }
        });

        tabPanels.forEach(panel => {
            panel.classList.toggle('active', panel.getAttribute('data-tab-panel') === tabName);
        });
    };

    tabButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const tabName = btn.getAttribute('data-tab');
            if (tabName) setActiveTab(tabName);
        });
    });

    // Initialize with overview tab
    setActiveTab('overview');

    // Reset demo button
    if (resetDemo) {
        resetDemo.addEventListener('click', () => {
            window.location.href = 'demo.html';
        });
    }

    // Initialize progress indicator
    updateProgress();
});