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
        pro: 'Your growth stack for daily short-form dominance.',
        custom: 'Tailored automations tuned to your throughput and team.',
        demo: 'Walk through ViralFlow with preset automation steps.'
    };

    const planPerks = {
        basic: [
            '1 video/day with auto captions and safe areas',
            'Cross-posting to Shorts, Reels, and TikTok',
            'Engagement snapshots and simple next steps'
        ],
        pro: [
            '3 videos/day plus 3 social posts/day',
            'Priority support and platform-specific hashtags',
            'Hook-level analytics with AI recommendations'
        ],
        custom: [
            'Tune daily volume for videos and posts',
            'Add advanced analytics and success manager',
            'Configure channel mix and approval flows'
        ],
        demo: [
            'Auto-cut, caption, schedule, and publish',
            'Safe zones, B-roll, and branded captions',
            'Performance insights with next-batch generation'
        ]
    };

    const selectedPlan = params.get('plan') || 'demo';
    const duration = params.get('duration') || '1';
    const priceParam = params.get('price');
    const durationLabel = params.get('durationLabel') || 'Monthly';
    const videos = params.get('videos') || '3';
    const posts = params.get('posts') || '3';
    const analytics = params.get('analytics') === 'true';
    const manager = params.get('manager') === 'true';

    const planKey = planNames[selectedPlan] ? selectedPlan : 'demo';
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
    const billingText = resolvedPrice ? `${durationLabel} • $${resolvedPrice}/mo` : `${durationLabel}`;

    planNameEl.textContent = `${planNames[planKey]} Plan`;
    planBillingEl.textContent = billingText;
    planDescriptionEl.textContent = planDescriptions[planKey];

    if (sidebarPlanLabel) {
        sidebarPlanLabel.textContent = `${planNames[planKey]} Plan`;
    }

    if (sidebarPlanBilling) {
        sidebarPlanBilling.textContent = billingText;
    }

    const metaPills = [];
    if (planKey === 'custom') {
        metaPills.push(`${videos} videos/day`);
        metaPills.push(`${posts} posts/day`);
        metaPills.push(analytics ? 'Advanced analytics' : 'Standard analytics');
        metaPills.push(manager ? 'Dedicated manager' : 'Guided onboarding');
    } else if (planKey === 'pro') {
        metaPills.push('3 videos/day');
        metaPills.push('3 social posts/day');
        metaPills.push('Priority support');
    } else if (planKey === 'basic') {
        metaPills.push('1 video/day');
        metaPills.push('Cross-posting included');
        metaPills.push('Core analytics');
    } else {
        metaPills.push('Automation preview');
        metaPills.push('Cross-platform scheduling');
        metaPills.push('Performance insights');
    }

    planMetaEl.innerHTML = metaPills.map(text => `<span class="pill">${text}</span>`).join('');
    planPerksEl.innerHTML = (planPerks[planKey] || planPerks.demo)
        .map(item => `<li>${item}</li>`)
        .join('');

    playgroundPlanLabel.textContent = planNames[planKey];
    visualPlanPill.textContent = `${planNames[planKey]} Plan`;
    controlVideos.textContent = `${videos}/day`;
    controlPosts.textContent = `${posts}/day`;
    controlAnalytics.textContent = planKey === 'custom' ? (analytics ? 'Advanced' : 'Standard') : (planKey === 'pro' ? 'Priority' : 'Standard');
    controlManager.textContent = planKey === 'custom' ? (manager ? 'Included' : 'On request') : 'Included';

    if (sidebarVideos) sidebarVideos.textContent = videos;
    if (sidebarPosts) sidebarPosts.textContent = posts;
    if (sidebarAnalytics) sidebarAnalytics.textContent = controlAnalytics.textContent;
    if (sidebarManager) sidebarManager.textContent = controlManager.textContent;

    const demoStartBtn = document.getElementById('demo-start-btn');
    const demoPrimaryCta = document.getElementById('demo-primary-cta');
    const jumpToTrial = document.getElementById('jump-to-trial');
    const calibrateBtn = document.getElementById('cta-calibrate');
    const switchPlanLink = document.getElementById('switch-plan-link');
    const resetDemo = document.getElementById('reset-demo');
    const topTrialBtn = document.getElementById('top-trial-btn');
    const tabButtons = document.querySelectorAll('.tab, .sidebar-link[data-tab]');
    const tabPanels = document.querySelectorAll('.tab-panel');
    const guidanceComplete = document.getElementById('guidance-complete');
    const guidanceHint = document.getElementById('guidance-hint');
    const guidanceSteps = document.querySelectorAll('.step-check input');
    const planCards = document.querySelectorAll('[data-plan-card]');
    const compareCtas = document.querySelectorAll('.compare-cta');

    const goToPricing = () => {
        window.location.href = 'index.html#pricing';
    };

    [demoStartBtn, demoPrimaryCta, jumpToTrial, calibrateBtn, switchPlanLink, topTrialBtn].forEach(btn => {
        if (btn) {
            btn.addEventListener('click', goToPricing);
        }
    });

    if (planCards.length) {
        planCards.forEach(card => {
            const isActive = card.getAttribute('data-plan-card') === planKey;
            card.setAttribute('data-active', isActive ? 'true' : 'false');
        });
    }

    if (compareCtas.length) {
        compareCtas.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const newPlan = e.currentTarget.getAttribute('data-plan');
                window.location.href = `demo.html?plan=${newPlan}`;
            });
        });
    }

    if (guidanceComplete && guidanceSteps.length) {
        guidanceComplete.addEventListener('click', () => {
            const total = guidanceSteps.length;
            const done = Array.from(guidanceSteps).filter(step => step.checked).length;
            const remaining = total - done;
            if (guidanceHint) {
                guidanceHint.textContent = remaining === 0
                    ? 'Nice - walkthrough done. Jump into the playground to tweak limits.'
                    : `You have ${remaining} step${remaining === 1 ? '' : 's'} left. We will flag caps if you hit them.`;
            }
        });
    }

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
            setActiveTab(tabName);
        });
    });

    setActiveTab('overview');

    if (resetDemo) {
        resetDemo.addEventListener('click', () => {
            window.location.href = 'demo.html';
        });
    }
});
