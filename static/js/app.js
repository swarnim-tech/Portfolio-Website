/**
 * Portfolio Client Script
 * Handles scrolling header states, mobile menu toggle, scroll-reveal animations,
 * active nav-link highlighting, and contact form dynamic submission with toast feedback.
 */

document.addEventListener('DOMContentLoaded', () => {
    initHeaderScroll();
    initMobileMenu();
    initScrollReveal();
    initActiveNavHighlight();
    initLightbox();
    initFlowModal();
    initGalleryHoverPlay();
});

/**
 * Adds a background and shadow to the header when the user scrolls down
 */
function initHeaderScroll() {
    const header = document.querySelector('.main-header');
    
    const handleScroll = () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    };
    
    // Trigger once on load in case page is already scrolled
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
}

/**
 * Toggles the mobile navigation drawer
 */
function initMobileMenu() {
    const menuToggle = document.querySelector('.menu-toggle');
    const openIcon = document.querySelector('.menu-icon-open');
    const closeIcon = document.querySelector('.menu-icon-close');
    const overlay = document.querySelector('.mobile-nav-overlay');
    const mobileLinks = document.querySelectorAll('.mobile-nav-link');
    
    if (!menuToggle || !overlay) return;
    
    const toggleMenu = () => {
        const isOpen = overlay.classList.toggle('open');
        
        if (isOpen) {
            openIcon.style.display = 'none';
            closeIcon.style.display = 'block';
            document.body.style.overflow = 'hidden'; // Stop background scroll
        } else {
            openIcon.style.display = 'block';
            closeIcon.style.display = 'none';
            document.body.style.overflow = ''; // Restore scroll
        }
    };
    
    menuToggle.addEventListener('click', toggleMenu);
    
    // Close mobile drawer when clicking any link
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (overlay.classList.contains('open')) {
                toggleMenu();
            }
        });
    });
}

/**
 * Initializes IntersectionObserver to reveal elements as they enter viewport
 */
function initScrollReveal() {
    const revealElements = document.querySelectorAll('.scroll-reveal');
    
    // Auto-reveal elements on touch or mobile/tablet devices to prevent iOS Safari IntersectionObserver bugs
    const isTouchOrMobile = 'ontouchstart' in window || navigator.maxTouchPoints > 0 || window.innerWidth <= 1024;
    if (isTouchOrMobile) {
        revealElements.forEach(element => element.classList.add('active'));
        return;
    }
    
    if ('IntersectionObserver' in window) {
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                    observer.unobserve(entry.target); // Reveal once
                }
            });
        }, {
            threshold: 0.15,
            rootMargin: '0px 0px -50px 0px'
        });
        
        revealElements.forEach(element => revealObserver.observe(element));
    } else {
        // Fallback for older browsers
        revealElements.forEach(element => element.classList.add('active'));
    }
}

/**
 * Tracks scroll position and updates active link in desktop header
 */
function initActiveNavHighlight() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.desktop-nav .nav-link');
    
    if (!sections.length || !navLinks.length) return;
    
    const observerOptions = {
        root: null,
        rootMargin: '-30% 0px -60% 0px', // Highlights when section occupies center screen
        threshold: 0
    };
    
    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const sectionId = entry.target.getAttribute('id');
                
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, observerOptions);
    
    sections.forEach(section => sectionObserver.observe(section));
}

/**
 * Manages AJAX form submission for contact endpoint
 */
function initContactForm() {
    const contactForm = document.getElementById('contact-form');
    const submitBtn = document.getElementById('submit-btn');
    
    if (!contactForm || !submitBtn) return;
    
    const originalBtnHTML = submitBtn.innerHTML;
    
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        // 1. Gather form input values
        const formData = {
            name: document.getElementById('name').value.trim(),
            email: document.getElementById('email').value.trim(),
            message: document.getElementById('message').value.trim()
        };
        
        // 2. Simple UX validation
        if (!formData.name || !formData.email || !formData.message) {
            showToast('Please fill out all fields.', 'error');
            return;
        }
        
        // 3. UI Sending State
        submitBtn.disabled = true;
        submitBtn.innerHTML = `
            <span>Sending...</span>
            <svg class="spinner-icon" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="animation: spin 1s linear infinite;"><line x1="12" y1="2" x2="12" y2="6"></line><line x1="12" y1="18" x2="12" y2="22"></line><line x1="4.93" y1="4.93" x2="7.76" y2="7.76"></line><line x1="16.24" y1="16.24" x2="19.07" y2="19.07"></line><line x1="2" y1="12" x2="6" y2="12"></line><line x1="18" y1="12" x2="22" y2="12"></line><line x1="4.93" y1="19.07" x2="7.76" y2="16.24"></line><line x1="16.24" y1="7.76" x2="19.07" y2="4.93"></line></svg>
        `;
        
        // Add spinner CSS dynamically if not already present
        if (!document.getElementById('spin-style')) {
            const style = document.createElement('style');
            style.id = 'spin-style';
            style.innerHTML = '@keyframes spin { 100% { transform: rotate(360deg); } }';
            document.head.appendChild(style);
        }
        
        try {
            // 4. API Request to FastAPI backend
            const response = await fetch('/api/contact', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(formData)
            });
            
            const result = await response.json();
            
            if (response.ok && result.success) {
                // Success path
                showToast(result.message || 'Message sent successfully!', 'success');
                contactForm.reset();
            } else {
                // Server responded with error status
                throw new Error(result.message || 'Server error. Please try again.');
            }
        } catch (error) {
            console.error('Contact submission error:', error);
            showToast(error.message || 'Failed to send message. Please check your connection.', 'error');
        } finally {
            // 5. Restore original button UI state
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalBtnHTML;
        }
    });
}

/**
 * Injects a floating Toast Alert notification into the DOM
 * @param {string} message - Text inside toast
 * @param {string} type - 'success' or 'error'
 */
function showToast(message, type = 'success') {
    const container = document.getElementById('toast-container');
    if (!container) return;
    
    // Create toast div
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    
    // Create SVGs based on type
    const successIcon = `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#10b981" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>`;
    const errorIcon = `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#ef4444" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>`;
    
    toast.innerHTML = `
        <span class="toast-icon">${type === 'success' ? successIcon : errorIcon}</span>
        <span class="toast-message">${message}</span>
    `;
    
    // Append to container
    container.appendChild(toast);
    
    // Animate out and remove after 4 seconds
    setTimeout(() => {
        toast.style.transition = 'opacity 0.4s cubic-bezier(0.16, 1, 0.3, 1), transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)';
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(-10px) scale(0.9)';
        
        toast.addEventListener('transitionend', () => {
            toast.remove();
        });
    }, 4000);
}

/**
 * Manages the Lightbox Modal open, populate, close, and keyboard trap actions
 */
function initLightbox() {
    const galleryItems = document.querySelectorAll('.gallery-item');
    const modal = document.getElementById('lightbox-modal');
    const closeBtn = document.querySelector('.lightbox-close');
    const content = document.querySelector('.lightbox-content');
    const captionTitle = document.querySelector('.lightbox-caption-text h3');
    const captionDesc = document.querySelector('.lightbox-caption-text p');
    
    if (!modal || !closeBtn || !content) return;
    
    // Open Lightbox
    galleryItems.forEach(item => {
        item.addEventListener('click', () => {
            const mediaType = item.getAttribute('data-media-type');
            const mediaSrc = item.getAttribute('data-src');
            const title = item.querySelector('.gallery-item-title').innerText;
            const desc = item.querySelector('.gallery-item-desc').innerText;
            
            // Populate Caption
            captionTitle.innerText = title;
            captionDesc.innerText = desc;
            
            // Inject Content
            if (mediaType === 'video') {
                const type = mediaSrc.endsWith('.mov') ? 'video/quicktime' : 'video/mp4';
                content.innerHTML = `
                    <video controls autoplay playsinline loop>
                        <source src="${mediaSrc}" type="${type}">
                        <source src="${mediaSrc}" type="video/mp4">
                        Your browser does not support the video tag.
                    </video>
                `;
            } else {
                content.innerHTML = `<img src="${mediaSrc}" alt="${title}">`;
            }
            
            // Show modal and prevent body scrolling
            modal.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    });
    
    // Close Lightbox function
    const closeModal = () => {
        modal.classList.remove('active');
        document.body.style.overflow = '';
        
        // Clear content to stop video playing in the background
        setTimeout(() => {
            content.innerHTML = '';
        }, 300); // Wait for transition animation to finish
    };
    
    closeBtn.addEventListener('click', closeModal);
    
    // Close by clicking backdrop
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });
    
    // Close by pressing Escape key
    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeModal();
        }
    });
}

/**
 * High-fidelity, animated SVG database representing the architectural workflows
 * of Swarnim Bhadale's key engineering projects.
 */
const projectFlows = {
    'satellite-change': {
        title: 'Satellite Change Detection Pipeline',
        subtitle: 'Multi-temporal Earth observation imagery analysis and co-registration engine',
        svg: `<svg viewBox="0 0 950 310" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
        <!-- Markers -->
        <marker id="arrow-cyan" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#00f3ff" />
        </marker>
        <marker id="arrow-purple" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#bc13fe" />
        </marker>
    </defs>

    <!-- Paths/Flow Lines -->
    <path d="M 170 155 L 220 155" stroke="#00f3ff" stroke-width="2" class="flow-line" marker-end="url(#arrow-cyan)" />
    <path d="M 360 155 L 385 155 L 385 85 L 410 85" stroke="#bc13fe" stroke-width="2" class="flow-line" marker-end="url(#arrow-purple)" />
    <path d="M 360 155 L 385 155 L 385 225 L 410 225" stroke="#00f3ff" stroke-width="2" class="flow-line" marker-end="url(#arrow-cyan)" />
    <path d="M 560 85 L 585 85 L 585 155 L 610 155" stroke="#bc13fe" stroke-width="2" class="flow-line" marker-end="url(#arrow-purple)" />
    <path d="M 560 225 L 585 225 L 585 155 L 610 155" stroke="#bc13fe" stroke-width="2" class="flow-line" marker-end="url(#arrow-purple)" />
    <path d="M 750 155 L 800 155" stroke="#00f3ff" stroke-width="2" class="flow-line" marker-end="url(#arrow-cyan)" />

    <!-- Node 1 -->
    <g class="flow-node">
        <rect x="40" y="110" width="130" height="90" rx="12" fill="#0c0c14" stroke="#00f3ff" stroke-width="1.5" />
        <text x="105" y="142" fill="#00f3ff" font-family="JetBrains Mono" font-size="10" letter-spacing="1" text-anchor="middle">01 / INPUTS</text>
        <text x="105" y="165" fill="#f3f4f6" font-family="Space Grotesk" font-size="13" font-weight="600" text-anchor="middle">T1 &amp; T2 Images</text>
    </g>

    <!-- Node 2 -->
    <g class="flow-node">
        <rect x="220" y="110" width="140" height="90" rx="12" fill="#0c0c14" stroke="#00f3ff" stroke-width="1.5" />
        <text x="290" y="142" fill="#00f3ff" font-family="JetBrains Mono" font-size="10" letter-spacing="1" text-anchor="middle">02 / MATCHING</text>
        <text x="290" y="160" fill="#f3f4f6" font-family="Space Grotesk" font-size="13" font-weight="600" text-anchor="middle">SuperPoint +</text>
        <text x="290" y="176" fill="#f3f4f6" font-family="Space Grotesk" font-size="13" font-weight="600" text-anchor="middle">LightGlue Align</text>
    </g>

    <!-- Node 3 -->
    <g class="flow-node flow-node-purple">
        <rect x="410" y="40" width="150" height="90" rx="12" fill="#0c0c14" stroke="#bc13fe" stroke-width="1.5" />
        <text x="485" y="72" fill="#bc13fe" font-family="JetBrains Mono" font-size="10" letter-spacing="1" text-anchor="middle">03 / DETECTOR</text>
        <text x="485" y="90" fill="#f3f4f6" font-family="Space Grotesk" font-size="13" font-weight="600" text-anchor="middle">Siamese ViT</text>
        <text x="485" y="106" fill="#f3f4f6" font-family="Space Grotesk" font-size="13" font-weight="600" text-anchor="middle">&amp; Adv GAN</text>
    </g>

    <!-- Node 4 -->
    <g class="flow-node">
        <rect x="410" y="180" width="150" height="90" rx="12" fill="#0c0c14" stroke="#00f3ff" stroke-width="1.5" />
        <text x="485" y="212" fill="#00f3ff" font-family="JetBrains Mono" font-size="10" letter-spacing="1" text-anchor="middle">04 / METADATA</text>
        <text x="485" y="230" fill="#f3f4f6" font-family="Space Grotesk" font-size="13" font-weight="600" text-anchor="middle">Rasterio /</text>
        <text x="485" y="246" fill="#f3f4f6" font-family="Space Grotesk" font-size="13" font-weight="600" text-anchor="middle">TorchGeo CRS</text>
    </g>

    <!-- Node 5 -->
    <g class="flow-node flow-node-purple">
        <rect x="610" y="110" width="140" height="90" rx="12" fill="#0c0c14" stroke="#bc13fe" stroke-width="1.5" />
        <text x="680" y="142" fill="#bc13fe" font-family="JetBrains Mono" font-size="10" letter-spacing="1" text-anchor="middle">05 / EDGE ENGINE</text>
        <text x="680" y="160" fill="#f3f4f6" font-family="Space Grotesk" font-size="13" font-weight="600" text-anchor="middle">ONNX Runtime</text>
        <text x="680" y="176" fill="#f3f4f6" font-family="Space Grotesk" font-size="13" font-weight="600" text-anchor="middle">Sliding Window</text>
    </g>

    <!-- Node 6 -->
    <g class="flow-node">
        <rect x="800" y="110" width="110" height="90" rx="12" fill="#0c0c14" stroke="#00f3ff" stroke-width="1.5" />
        <text x="855" y="142" fill="#00f3ff" font-family="JetBrains Mono" font-size="10" letter-spacing="1" text-anchor="middle">06 / OUTPUT</text>
        <text x="855" y="165" fill="#f3f4f6" font-family="Space Grotesk" font-size="13" font-weight="600" text-anchor="middle">Change Map</text>
    </g>
</svg>`
    },
    'rocket-rocketry': {
        title: 'Fin-Controlled GPS Rocket Control Loop',
        subtitle: 'Closed-loop guidance, navigation & control system featuring IMU + GPS telemetry fusion',
        svg: `<svg viewBox="0 0 950 310" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
        <!-- Markers -->
        <marker id="arrow-cyan" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#00f3ff" />
        </marker>
        <marker id="arrow-purple" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#bc13fe" />
        </marker>
        <marker id="arrow-up-cyan" viewBox="0 0 10 10" refX="5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 1.5 8 L 5 0 L 8.5 8 z" fill="#00f3ff" />
        </marker>
    </defs>

    <!-- Forward Paths -->
    <path d="M 170 155 L 220 155" stroke="#00f3ff" stroke-width="2" class="flow-line" marker-end="url(#arrow-cyan)" />
    <path d="M 360 155 L 410 155" stroke="#bc13fe" stroke-width="2" class="flow-line" marker-end="url(#arrow-purple)" />
    <path d="M 550 155 L 600 155" stroke="#00f3ff" stroke-width="2" class="flow-line" marker-end="url(#arrow-cyan)" />
    <path d="M 740 155 L 790 155" stroke="#bc13fe" stroke-width="2" class="flow-line" marker-end="url(#arrow-purple)" />

    <!-- Feedback Path (Aerodynamic reaction back to sensors) -->
    <path d="M 845 200 L 845 255 L 105 255 L 105 205" stroke="#00f3ff" stroke-width="2" class="flow-line" stroke-dasharray="6 4" marker-end="url(#arrow-up-cyan)" />
    <text x="475" y="245" fill="#9ca3af" font-family="JetBrains Mono" font-size="10" text-anchor="middle">AERODYNAMIC STATE FEEDBACK (LOOP CLOSE)</text>

    <!-- Node 1 -->
    <g class="flow-node">
        <rect x="40" y="110" width="130" height="90" rx="12" fill="#0c0c14" stroke="#00f3ff" stroke-width="1.5" />
        <text x="105" y="142" fill="#00f3ff" font-family="JetBrains Mono" font-size="10" letter-spacing="1" text-anchor="middle">01 / TELEMETRY</text>
        <text x="105" y="165" fill="#f3f4f6" font-family="Space Grotesk" font-size="13" font-weight="600" text-anchor="middle">IMU &amp; GPS Sensors</text>
    </g>

    <!-- Node 2 -->
    <g class="flow-node flow-node-purple">
        <rect x="220" y="110" width="140" height="90" rx="12" fill="#0c0c14" stroke="#bc13fe" stroke-width="1.5" />
        <text x="290" y="142" fill="#bc13fe" font-family="JetBrains Mono" font-size="10" letter-spacing="1" text-anchor="middle">02 / ESTIMATION</text>
        <text x="290" y="160" fill="#f3f4f6" font-family="Space Grotesk" font-size="13" font-weight="600" text-anchor="middle">Extended Kalman</text>
        <text x="290" y="176" fill="#f3f4f6" font-family="Space Grotesk" font-size="13" font-weight="600" text-anchor="middle">Sensor Fusion</text>
    </g>

    <!-- Node 3 -->
    <g class="flow-node">
        <rect x="410" y="110" width="140" height="90" rx="12" fill="#0c0c14" stroke="#00f3ff" stroke-width="1.5" />
        <text x="480" y="142" fill="#00f3ff" font-family="JetBrains Mono" font-size="10" letter-spacing="1" text-anchor="middle">03 / NAVIGATOR</text>
        <text x="480" y="160" fill="#f3f4f6" font-family="Space Grotesk" font-size="13" font-weight="600" text-anchor="middle">Dead Reckoning</text>
        <text x="480" y="176" fill="#f3f4f6" font-family="Space Grotesk" font-size="13" font-weight="600" text-anchor="middle">Flight Path GNC</text>
    </g>

    <!-- Node 4 -->
    <g class="flow-node flow-node-purple">
        <rect x="600" y="110" width="140" height="90" rx="12" fill="#0c0c14" stroke="#bc13fe" stroke-width="1.5" />
        <text x="670" y="142" fill="#bc13fe" font-family="JetBrains Mono" font-size="10" letter-spacing="1" text-anchor="middle">04 / CONTROL</text>
        <text x="670" y="160" fill="#f3f4f6" font-family="Space Grotesk" font-size="13" font-weight="600" text-anchor="middle">PID Heading Hold</text>
        <text x="670" y="176" fill="#f3f4f6" font-family="Space Grotesk" font-size="13" font-weight="600" text-anchor="middle">Error Correction</text>
    </g>

    <!-- Node 5 -->
    <g class="flow-node">
        <rect x="790" y="110" width="120" height="90" rx="12" fill="#0c0c14" stroke="#00f3ff" stroke-width="1.5" />
        <text x="850" y="142" fill="#00f3ff" font-family="JetBrains Mono" font-size="10" letter-spacing="1" text-anchor="middle">05 / OUTPUT</text>
        <text x="850" y="160" fill="#f3f4f6" font-family="Space Grotesk" font-size="13" font-weight="600" text-anchor="middle">Fin Actuators</text>
        <text x="850" y="176" fill="#f3f4f6" font-family="Space Grotesk" font-size="13" font-weight="600" text-anchor="middle">(Servo Hold)</text>
    </g>
</svg>`
    },
    'drone-avoidance': {
        title: 'Drone Avoidance & Target Detection Stack',
        subtitle: 'Edge target detection and dynamic spatial navigation control loops',
        svg: `<svg viewBox="0 0 950 310" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
        <!-- Markers -->
        <marker id="arrow-cyan" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#00f3ff" />
        </marker>
        <marker id="arrow-purple" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#bc13fe" />
        </marker>
        <marker id="arrow-up-purple" viewBox="0 0 10 10" refX="5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 1.5 8 L 5 0 L 8.5 8 z" fill="#bc13fe" />
        </marker>
    </defs>

    <!-- Forward Paths -->
    <path d="M 170 155 L 220 155" stroke="#00f3ff" stroke-width="2" class="flow-line" marker-end="url(#arrow-cyan)" />
    <path d="M 360 155 L 410 155" stroke="#bc13fe" stroke-width="2" class="flow-line" marker-end="url(#arrow-purple)" />
    <path d="M 550 155 L 600 155" stroke="#00f3ff" stroke-width="2" class="flow-line" marker-end="url(#arrow-cyan)" />
    <path d="M 740 155 L 790 155" stroke="#bc13fe" stroke-width="2" class="flow-line" marker-end="url(#arrow-purple)" />

    <!-- Feedback Path -->
    <path d="M 845 200 L 845 255 L 105 255 L 105 205" stroke="#bc13fe" stroke-width="2" class="flow-line" stroke-dasharray="6 4" marker-end="url(#arrow-up-purple)" />
    <text x="475" y="245" fill="#9ca3af" font-family="JetBrains Mono" font-size="10" text-anchor="middle">REAL-TIME PERCEPTION LOOP UPDATES (ENVIRONMENT SYNC)</text>

    <!-- Node 1 -->
    <g class="flow-node">
        <rect x="40" y="110" width="130" height="90" rx="12" fill="#0c0c14" stroke="#00f3ff" stroke-width="1.5" />
        <text x="105" y="142" fill="#00f3ff" font-family="JetBrains Mono" font-size="10" letter-spacing="1" text-anchor="middle">01 / SENSORS</text>
        <text x="105" y="160" fill="#f3f4f6" font-family="Space Grotesk" font-size="13" font-weight="600" text-anchor="middle">Stereo Cameras</text>
        <text x="105" y="176" fill="#f3f4f6" font-family="Space Grotesk" font-size="13" font-weight="600" text-anchor="middle">&amp; LiDAR Array</text>
    </g>

    <!-- Node 2 -->
    <g class="flow-node flow-node-purple">
        <rect x="220" y="110" width="140" height="90" rx="12" fill="#0c0c14" stroke="#bc13fe" stroke-width="1.5" />
        <text x="290" y="142" fill="#bc13fe" font-family="JetBrains Mono" font-size="10" letter-spacing="1" text-anchor="middle">02 / PERCEPTION</text>
        <text x="290" y="160" fill="#f3f4f6" font-family="Space Grotesk" font-size="13" font-weight="600" text-anchor="middle">YOLO Target detection</text>
        <text x="290" y="176" fill="#f3f4f6" font-family="Space Grotesk" font-size="13" font-weight="600" text-anchor="middle">&amp; SLAM (Jetson)</text>
    </g>

    <!-- Node 3 -->
    <g class="flow-node">
        <rect x="410" y="110" width="140" height="90" rx="12" fill="#0c0c14" stroke="#00f3ff" stroke-width="1.5" />
        <text x="480" y="142" fill="#00f3ff" font-family="JetBrains Mono" font-size="10" letter-spacing="1" text-anchor="middle">03 / PLANNING</text>
        <text x="480" y="160" fill="#f3f4f6" font-family="Space Grotesk" font-size="13" font-weight="600" text-anchor="middle">Vector Field Hist</text>
        <text x="480" y="176" fill="#f3f4f6" font-family="Space Grotesk" font-size="13" font-weight="600" text-anchor="middle">&amp; Obstacle Avoidance</text>
    </g>

    <!-- Node 4 -->
    <g class="flow-node flow-node-purple">
        <rect x="600" y="110" width="140" height="90" rx="12" fill="#0c0c14" stroke="#bc13fe" stroke-width="1.5" />
        <text x="670" y="142" fill="#bc13fe" font-family="JetBrains Mono" font-size="10" letter-spacing="1" text-anchor="middle">04 / AUTOPILOT</text>
        <text x="670" y="160" fill="#f3f4f6" font-family="Space Grotesk" font-size="13" font-weight="600" text-anchor="middle">Pixhawk PX4 Autopilot</text>
        <text x="670" y="176" fill="#f3f4f6" font-family="Space Grotesk" font-size="13" font-weight="600" text-anchor="middle">&amp; Velocity Commands</text>
    </g>

    <!-- Node 5 -->
    <g class="flow-node">
        <rect x="790" y="110" width="120" height="90" rx="12" fill="#0c0c14" stroke="#00f3ff" stroke-width="1.5" />
        <text x="850" y="142" fill="#00f3ff" font-family="JetBrains Mono" font-size="10" letter-spacing="1" text-anchor="middle">05 / ACTUATION</text>
        <text x="850" y="160" fill="#f3f4f6" font-family="Space Grotesk" font-size="13" font-weight="600" text-anchor="middle">Brushless Motors</text>
        <text x="850" y="176" fill="#f3f4f6" font-family="Space Grotesk" font-size="13" font-weight="600" text-anchor="middle">&amp; UAV Response</text>
    </g>
</svg>`
    },
    'flight-software': {
        title: 'State-Driven Flight Software & State Estimators',
        subtitle: 'Embedded state machine avionics and Simulink 6-DoF trajectory estimators',
        svg: `<svg viewBox="0 0 950 310" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
        <!-- Markers -->
        <marker id="arrow-cyan" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#00f3ff" />
        </marker>
        <marker id="arrow-purple" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#bc13fe" />
        </marker>
    </defs>

    <!-- Forward Paths -->
    <path d="M 170 155 L 220 155" stroke="#00f3ff" stroke-width="2" class="flow-line" marker-end="url(#arrow-cyan)" />
    <path d="M 360 155 L 410 155" stroke="#bc13fe" stroke-width="2" class="flow-line" marker-end="url(#arrow-purple)" />
    <path d="M 550 155 L 600 155" stroke="#00f3ff" stroke-width="2" class="flow-line" marker-end="url(#arrow-cyan)" />
    <path d="M 740 155 L 790 155" stroke="#bc13fe" stroke-width="2" class="flow-line" marker-end="url(#arrow-purple)" />

    <!-- Node 1 -->
    <g class="flow-node">
        <rect x="40" y="110" width="130" height="90" rx="12" fill="#0c0c14" stroke="#00f3ff" stroke-width="1.5" />
        <text x="105" y="142" fill="#00f3ff" font-family="JetBrains Mono" font-size="10" letter-spacing="1" text-anchor="middle">01 / SENSOR DATA</text>
        <text x="105" y="160" fill="#f3f4f6" font-family="Space Grotesk" font-size="13" font-weight="600" text-anchor="middle">Baro, Accel,</text>
        <text x="105" y="176" fill="#f3f4f6" font-family="Space Grotesk" font-size="13" font-weight="600" text-anchor="middle">&amp; Gyro telemetry</text>
    </g>

    <!-- Node 2 -->
    <g class="flow-node flow-node-purple">
        <rect x="220" y="110" width="140" height="90" rx="12" fill="#0c0c14" stroke="#bc13fe" stroke-width="1.5" />
        <text x="290" y="142" fill="#bc13fe" font-family="JetBrains Mono" font-size="10" letter-spacing="1" text-anchor="middle">02 / ESTIMATION</text>
        <text x="290" y="160" fill="#f3f4f6" font-family="Space Grotesk" font-size="13" font-weight="600" text-anchor="middle">6-DoF MATLAB /</text>
        <text x="290" y="176" fill="#f3f4f6" font-family="Space Grotesk" font-size="13" font-weight="600" text-anchor="middle">Simulink Models</text>
    </g>

    <!-- Node 3 -->
    <g class="flow-node">
        <rect x="410" y="110" width="140" height="90" rx="12" fill="#0c0c14" stroke="#00f3ff" stroke-width="1.5" />
        <text x="480" y="142" fill="#00f3ff" font-family="JetBrains Mono" font-size="10" letter-spacing="1" text-anchor="middle">03 / FLIGHT FSM</text>
        <text x="480" y="160" fill="#f3f4f6" font-family="Space Grotesk" font-size="13" font-weight="600" text-anchor="middle">State Controller</text>
        <text x="480" y="176" fill="#f3f4f6" font-family="Space Grotesk" font-size="13" font-weight="600" text-anchor="middle">(Launch &amp; Landed)</text>
    </g>

    <!-- Node 4 -->
    <g class="flow-node flow-node-purple">
        <rect x="600" y="110" width="140" height="90" rx="12" fill="#0c0c14" stroke="#bc13fe" stroke-width="1.5" />
        <text x="670" y="142" fill="#bc13fe" font-family="JetBrains Mono" font-size="10" letter-spacing="1" text-anchor="middle">04 / TRANSMISSION</text>
        <text x="670" y="160" fill="#f3f4f6" font-family="Space Grotesk" font-size="13" font-weight="600" text-anchor="middle">Telemetry Parser</text>
        <text x="670" y="176" fill="#f3f4f6" font-family="Space Grotesk" font-size="13" font-weight="600" text-anchor="middle">&amp; Packetizer Hub</text>
    </g>

    <!-- Node 5 -->
    <g class="flow-node">
        <rect x="790" y="110" width="120" height="90" rx="12" fill="#0c0c14" stroke="#00f3ff" stroke-width="1.5" />
        <text x="850" y="142" fill="#00f3ff" font-family="JetBrains Mono" font-size="10" letter-spacing="1" text-anchor="middle">05 / GROUND HUB</text>
        <text x="850" y="160" fill="#f3f4f6" font-family="Space Grotesk" font-size="13" font-weight="600" text-anchor="middle">GCS Telemetry</text>
        <text x="850" y="176" fill="#f3f4f6" font-family="Space Grotesk" font-size="13" font-weight="600" text-anchor="middle">&amp; Live Downlink</text>
    </g>
</svg>`
    }
};

/**
 * Manages the Architectural Flow Modal open, inject, close, and keyboard actions
 */
function initFlowModal() {
    const projectCards = document.querySelectorAll('.project-card-interactive');
    const modal = document.getElementById('flow-modal');
    const closeBtn = document.getElementById('flow-modal-close-btn');
    const flowTitle = document.getElementById('flow-title');
    const flowSubtitle = document.getElementById('flow-subtitle');
    const flowBody = document.getElementById('flow-body');

    if (!modal || !closeBtn || !flowBody) return;

    // Open Flow Diagram Modal
    projectCards.forEach(card => {
        card.addEventListener('click', () => {
            const projectKey = card.getAttribute('data-project');
            const data = projectFlows[projectKey];

            if (!data) return;

            // Inject Content
            flowTitle.innerText = data.title;
            flowSubtitle.innerText = data.subtitle;
            flowBody.innerHTML = data.svg;

            // Show modal and lock body scrolling
            modal.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    });

    // Close Flow Diagram Modal function
    const closeModal = () => {
        modal.classList.remove('active');
        document.body.style.overflow = '';
        
        // Clear SVG after transition to prevent stale rendering
        setTimeout(() => {
            flowBody.innerHTML = '';
        }, 300);
    };

    closeBtn.addEventListener('click', closeModal);

    // Close by clicking backdrop
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });

    // Close by pressing Escape key
    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeModal();
        }
    });
}

/**
 * Implements hover-to-play silent video previews in the gallery timeline,
 * resetting back to a precise static thumbnail timestamp when mouse leaves.
 */
function initGalleryHoverPlay() {
    // Disable hover-to-play on touch devices to avoid double-loading videos and iOS performance issues
    if ('ontouchstart' in window || navigator.maxTouchPoints > 0) return;

    const galleryItems = document.querySelectorAll('.gallery-item[data-media-type="video"]');
    
    galleryItems.forEach(item => {
        const video = item.querySelector('.gallery-thumbnail-video');
        if (!video) return;

        // Hover entry: Play preview silently from start
        item.addEventListener('mouseenter', () => {
            const baseSrc = video.src.split('#t=')[0];
            video.src = baseSrc;
            video.load();
            
            // Play video silently
            const playPromise = video.play();
            if (playPromise !== undefined) {
                playPromise.catch(err => {
                    // Ignore auto-play abort errors if hover ends quickly
                    console.log("Hover video play aborted:", err);
                });
            }
        });

        // Hover leave: Pause and restore thumbnail timestamp
        item.addEventListener('mouseleave', () => {
            video.pause();
            const baseSrc = video.src.split('#t=')[0];
            const timestamp = item.getAttribute('data-thumb-time') || '1.0';
            video.src = `${baseSrc}#t=${timestamp}`;
            video.load();
        });
    });
}
