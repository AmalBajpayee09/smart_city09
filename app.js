// Smart Waste Management Presentation JavaScript - Fixed Version

class PresentationController {
    constructor() {
        this.currentSlide = 0;
        this.totalSlides = 9;
        this.isTransitioning = false;
        
        this.initializeElements();
        this.setupEventListeners();
        this.createSlideIndicators();
        this.updatePresentation();
        this.setupKeyboardNavigation();
        this.setupTouchNavigation();
        
        // Auto-hide navigation after inactivity
        this.setupAutoHideNavigation();
    }
    
    initializeElements() {
        this.slidesContainer = document.getElementById('slidesContainer');
        this.prevBtn = document.getElementById('prevBtn');
        this.nextBtn = document.getElementById('nextBtn');
        this.slideIndicators = document.getElementById('slideIndicators');
        this.progressFill = document.getElementById('progressFill');
        
        // Check if elements exist
        if (!this.slidesContainer || !this.prevBtn || !this.nextBtn) {
            console.error('Required presentation elements not found');
            return;
        }
        
        console.log('Presentation elements initialized successfully');
    }
    
    setupEventListeners() {
        // Navigation buttons - Fixed event listeners
        this.prevBtn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            console.log('Previous button clicked');
            this.previousSlide();
        });
        
        this.nextBtn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            console.log('Next button clicked');
            this.nextSlide();
        });
        
        // CTA buttons functionality
        document.addEventListener('click', (e) => {
            if (e.target.matches('.btn--primary') && e.target.textContent === 'Get Started') {
                this.showAlert('Ready to implement Smart Waste Management? Contact your municipal corporation!');
            }
            if (e.target.matches('.btn--outline') && e.target.textContent === 'Learn More') {
                this.showAlert('Visit our website for detailed technical specifications and implementation guides.');
            }
        });
        
        console.log('Event listeners setup completed');
    }
    
    createSlideIndicators() {
        if (!this.slideIndicators) return;
        
        this.slideIndicators.innerHTML = '';
        
        for (let i = 0; i < this.totalSlides; i++) {
            const indicator = document.createElement('div');
            indicator.className = 'indicator';
            if (i === 0) indicator.classList.add('active');
            
            // Fixed indicator click handler
            indicator.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                console.log(`Indicator ${i} clicked`);
                this.goToSlide(i);
            });
            
            // Add data attribute for easier debugging
            indicator.setAttribute('data-slide', i);
            this.slideIndicators.appendChild(indicator);
        }
        
        console.log(`Created ${this.totalSlides} slide indicators`);
    }
    
    setupKeyboardNavigation() {
        document.addEventListener('keydown', (e) => {
            if (this.isTransitioning) return;
            
            switch(e.key) {
                case 'ArrowLeft':
                case 'ArrowUp':
                    e.preventDefault();
                    console.log('Keyboard: Previous slide');
                    this.previousSlide();
                    break;
                case 'ArrowRight':
                case 'ArrowDown':
                case ' ': // Spacebar
                    e.preventDefault();
                    console.log('Keyboard: Next slide');
                    this.nextSlide();
                    break;
                case 'Home':
                    e.preventDefault();
                    this.goToSlide(0);
                    break;
                case 'End':
                    e.preventDefault();
                    this.goToSlide(this.totalSlides - 1);
                    break;
                case 'Escape':
                    this.showSlideOverview();
                    break;
            }
        });
        
        console.log('Keyboard navigation setup completed');
    }
    
    setupTouchNavigation() {
        let startX = 0;
        let startY = 0;
        let endX = 0;
        let endY = 0;
        
        this.slidesContainer.addEventListener('touchstart', (e) => {
            startX = e.touches[0].clientX;
            startY = e.touches[0].clientY;
        }, { passive: true });
        
        this.slidesContainer.addEventListener('touchend', (e) => {
            if (this.isTransitioning) return;
            
            endX = e.changedTouches[0].clientX;
            endY = e.changedTouches[0].clientY;
            
            const diffX = startX - endX;
            const diffY = startY - endY;
            
            // Minimum swipe distance
            const minSwipeDistance = 50;
            
            // Check if horizontal swipe is more significant than vertical
            if (Math.abs(diffX) > Math.abs(diffY) && Math.abs(diffX) > minSwipeDistance) {
                if (diffX > 0) {
                    // Swipe left - next slide
                    console.log('Touch: Next slide');
                    this.nextSlide();
                } else {
                    // Swipe right - previous slide
                    console.log('Touch: Previous slide');
                    this.previousSlide();
                }
            }
        }, { passive: true });
        
        console.log('Touch navigation setup completed');
    }
    
    setupAutoHideNavigation() {
        let inactivityTimer;
        const nav = document.querySelector('.presentation-nav');
        const progressBar = document.querySelector('.progress-bar');
        
        if (!nav || !progressBar) return;
        
        const showNavigation = () => {
            nav.style.opacity = '1';
            progressBar.style.opacity = '1';
        };
        
        const hideNavigation = () => {
            nav.style.opacity = '0.3';
            progressBar.style.opacity = '0.5';
        };
        
        const resetInactivityTimer = () => {
            clearTimeout(inactivityTimer);
            showNavigation();
            inactivityTimer = setTimeout(hideNavigation, 3000); // Hide after 3 seconds
        };
        
        // Show navigation on mouse move or touch
        document.addEventListener('mousemove', resetInactivityTimer);
        document.addEventListener('touchstart', resetInactivityTimer);
        document.addEventListener('keydown', resetInactivityTimer);
        
        // Initial timer
        resetInactivityTimer();
    }
    
    nextSlide() {
        if (this.isTransitioning) {
            console.log('Navigation blocked - transition in progress');
            return;
        }
        
        if (this.currentSlide < this.totalSlides - 1) {
            console.log(`Moving to slide ${this.currentSlide + 1}`);
            this.currentSlide++;
            this.updatePresentation();
            this.triggerSlideAnimation();
        } else {
            console.log('Already at last slide');
        }
    }
    
    previousSlide() {
        if (this.isTransitioning) {
            console.log('Navigation blocked - transition in progress');
            return;
        }
        
        if (this.currentSlide > 0) {
            console.log(`Moving to slide ${this.currentSlide - 1}`);
            this.currentSlide--;
            this.updatePresentation();
            this.triggerSlideAnimation();
        } else {
            console.log('Already at first slide');
        }
    }
    
    goToSlide(slideIndex) {
        if (this.isTransitioning || slideIndex < 0 || slideIndex >= this.totalSlides) {
            console.log('Invalid slide navigation attempt');
            return;
        }
        
        if (slideIndex === this.currentSlide) {
            console.log('Already on target slide');
            return;
        }
        
        console.log(`Jumping to slide ${slideIndex}`);
        this.currentSlide = slideIndex;
        this.updatePresentation();
        this.triggerSlideAnimation();
    }
    
    updatePresentation() {
        // Update slide position
        const translateX = -this.currentSlide * (100 / this.totalSlides);
        if (this.slidesContainer) {
            this.slidesContainer.style.transform = `translateX(${translateX}%)`;
        }
        
        // Update navigation buttons
        if (this.prevBtn) {
            this.prevBtn.disabled = this.currentSlide === 0;
            this.prevBtn.style.opacity = this.currentSlide === 0 ? '0.3' : '1';
        }
        
        if (this.nextBtn) {
            this.nextBtn.disabled = this.currentSlide === this.totalSlides - 1;
            this.nextBtn.style.opacity = this.currentSlide === this.totalSlides - 1 ? '0.3' : '1';
        }
        
        // Update slide indicators
        const indicators = this.slideIndicators.querySelectorAll('.indicator');
        indicators.forEach((indicator, index) => {
            indicator.classList.toggle('active', index === this.currentSlide);
        });
        
        // Update progress bar
        if (this.progressFill) {
            const progress = ((this.currentSlide + 1) / this.totalSlides) * 100;
            this.progressFill.style.width = `${progress}%`;
        }
        
        // Update active slide
        const slides = document.querySelectorAll('.slide');
        slides.forEach((slide, index) => {
            slide.classList.toggle('active', index === this.currentSlide);
        });
        
        // Trigger entrance animations for current slide content
        this.animateSlideContent();
        
        console.log(`Updated presentation - Current slide: ${this.currentSlide + 1}/${this.totalSlides}`);
    }
    
    triggerSlideAnimation() {
        this.isTransitioning = true;
        
        // Allow transition to complete
        setTimeout(() => {
            this.isTransitioning = false;
            console.log('Transition completed');
        }, 600); // Match CSS transition duration
    }
    
    animateSlideContent() {
        const currentSlideElement = document.querySelector(`.slide[data-slide="${this.currentSlide + 1}"]`);
        if (!currentSlideElement) return;
        
        // Remove and re-add animation classes to trigger animations
        const animatedElements = currentSlideElement.querySelectorAll(
            '.title-slide, .content-slide, .problem-item, .solution-item, .workflow-step, .benefit-item, .future-item, .impact-item, .phase-item'
        );
        
        animatedElements.forEach((element, index) => {
            element.style.animation = 'none';
            element.offsetHeight; // Trigger reflow
            element.style.animation = `fadeInUp 0.8s ${index * 0.1}s both`;
        });
        
        // Animate icons with stagger effect
        const icons = currentSlideElement.querySelectorAll('.title-icons .icon, .problem-icon, .solution-icon, .benefit-icon, .future-icon, .impact-icon');
        icons.forEach((icon, index) => {
            icon.style.animation = 'none';
            icon.offsetHeight;
            icon.style.animation = `bounce 0.8s ${index * 0.1}s both`;
        });
        
        // Animate workflow arrows
        const arrows = currentSlideElement.querySelectorAll('.workflow-arrow');
        arrows.forEach((arrow, index) => {
            arrow.style.animation = 'none';
            arrow.offsetHeight;
            arrow.style.animation = `pulse 2s ${index * 0.2}s infinite`;
        });
    }
    
    showSlideOverview() {
        // Create overview modal
        const modal = document.createElement('div');
        modal.className = 'slide-overview-modal';
        modal.innerHTML = `
            <div class="overview-content">
                <h2>Presentation Overview</h2>
                <div class="overview-grid">
                    ${Array.from({length: this.totalSlides}, (_, i) => `
                        <div class="overview-slide ${i === this.currentSlide ? 'current' : ''}" data-slide="${i}">
                            <div class="overview-number">${i + 1}</div>
                            <div class="overview-title">${this.getSlideTitle(i)}</div>
                        </div>
                    `).join('')}
                </div>
                <button class="close-overview">Close</button>
            </div>
        `;
        
        // Add modal styles
        modal.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(0, 0, 0, 0.9);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 1000;
            animation: fadeIn 0.3s ease;
        `;
        
        document.body.appendChild(modal);
        
        // Setup modal interactions
        modal.addEventListener('click', (e) => {
            if (e.target === modal || e.target.classList.contains('close-overview')) {
                modal.remove();
            }
            
            if (e.target.closest('.overview-slide')) {
                const slideIndex = parseInt(e.target.closest('.overview-slide').dataset.slide);
                this.goToSlide(slideIndex);
                modal.remove();
            }
        });
    }
    
    getSlideTitle(index) {
        const titles = [
            'AI-Driven Waste Management',
            'Problem Statement',
            'Proposed Solution',
            'How It Works',
            'Technology Stack',
            'Benefits',
            'Pilot Plan',
            'Future Expansion',
            'Impact & Closing'
        ];
        return titles[index] || `Slide ${index + 1}`;
    }
    
    showAlert(message) {
        // Create custom alert modal
        const alertModal = document.createElement('div');
        alertModal.className = 'custom-alert';
        alertModal.innerHTML = `
            <div class="alert-content">
                <div class="alert-icon">🚀</div>
                <h3>Smart Waste Management</h3>
                <p>${message}</p>
                <button class="alert-close btn btn--primary">Got it!</button>
            </div>
        `;
        
        alertModal.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(0, 0, 0, 0.8);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 1001;
            animation: fadeIn 0.3s ease;
        `;
        
        const alertContent = alertModal.querySelector('.alert-content');
        alertContent.style.cssText = `
            background: linear-gradient(135deg, #27AE60 0%, #3498DB 100%);
            padding: 2rem;
            border-radius: 1rem;
            text-align: center;
            max-width: 400px;
            margin: 1rem;
            color: white;
            box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
        `;
        
        document.body.appendChild(alertModal);
        
        // Close alert
        alertModal.addEventListener('click', (e) => {
            if (e.target === alertModal || e.target.classList.contains('alert-close')) {
                alertModal.style.animation = 'fadeOut 0.3s ease';
                setTimeout(() => alertModal.remove(), 300);
            }
        });
        
        // Auto-close after 5 seconds
        setTimeout(() => {
            if (document.body.contains(alertModal)) {
                alertModal.style.animation = 'fadeOut 0.3s ease';
                setTimeout(() => alertModal.remove(), 300);
            }
        }, 5000);
    }
    
    // Auto-advance functionality (optional)
    startAutoAdvance(intervalMs = 10000) {
        this.autoAdvanceInterval = setInterval(() => {
            if (this.currentSlide < this.totalSlides - 1) {
                this.nextSlide();
            } else {
                this.stopAutoAdvance();
            }
        }, intervalMs);
    }
    
    stopAutoAdvance() {
        if (this.autoAdvanceInterval) {
            clearInterval(this.autoAdvanceInterval);
            this.autoAdvanceInterval = null;
        }
    }
    
    // Presentation controls
    toggleFullscreen() {
        if (!document.fullscreenElement) {
            document.documentElement.requestFullscreen().catch(err => {
                console.log(`Error attempting to enable fullscreen: ${err.message}`);
            });
        } else {
            document.exitFullscreen();
        }
    }
}

// Additional CSS for modals and alerts
const additionalStyles = `
    @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
    }
    
    @keyframes fadeOut {
        from { opacity: 1; }
        to { opacity: 0; }
    }
    
    .overview-content {
        background: rgba(255, 255, 255, 0.95);
        backdrop-filter: blur(20px);
        padding: 2rem;
        border-radius: 1rem;
        max-width: 80vw;
        max-height: 80vh;
        overflow: auto;
        color: #333;
    }
    
    .overview-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
        gap: 1rem;
        margin: 1.5rem 0;
    }
    
    .overview-slide {
        background: linear-gradient(135deg, #27AE60 0%, #3498DB 100%);
        color: white;
        padding: 1rem;
        border-radius: 0.5rem;
        cursor: pointer;
        transition: transform 0.2s ease;
        text-align: center;
    }
    
    .overview-slide:hover {
        transform: translateY(-3px);
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
    }
    
    .overview-slide.current {
        background: linear-gradient(135deg, #E74C3C 0%, #F39C12 100%);
        transform: scale(1.05);
    }
    
    .overview-number {
        font-size: 1.5rem;
        font-weight: bold;
        margin-bottom: 0.5rem;
    }
    
    .overview-title {
        font-size: 0.9rem;
        opacity: 0.9;
    }
    
    .close-overview {
        background: #E74C3C;
        color: white;
        border: none;
        padding: 0.75rem 1.5rem;
        border-radius: 0.5rem;
        cursor: pointer;
        font-size: 1rem;
        margin-top: 1rem;
    }
    
    .close-overview:hover {
        background: #C0392B;
    }
    
    .alert-icon {
        font-size: 3rem;
        margin-bottom: 1rem;
    }
    
    .alert-content h3 {
        margin-bottom: 1rem;
        font-size: 1.5rem;
    }
    
    .alert-content p {
        margin-bottom: 1.5rem;
        line-height: 1.6;
    }
    
    .alert-close {
        background: rgba(255, 255, 255, 0.2);
        border: 2px solid white;
        color: white;
        padding: 0.75rem 1.5rem;
        border-radius: 0.5rem;
        cursor: pointer;
        font-size: 1rem;
        transition: all 0.3s ease;
    }
    
    .alert-close:hover {
        background: white;
        color: #27AE60;
    }
    
    .presentation-nav {
        transition: opacity 0.3s ease;
    }
    
    .progress-bar {
        transition: opacity 0.3s ease;
    }
    
    /* Enhanced button styles for better visibility */
    .nav-btn {
        z-index: 101;
        position: relative;
    }
    
    .nav-btn:hover {
        background: rgba(255, 255, 255, 0.3) !important;
        transform: scale(1.1);
        box-shadow: 0 8px 25px rgba(0, 0, 0, 0.3);
    }
    
    .nav-btn:active {
        transform: scale(1.05);
    }
    
    .indicator {
        cursor: pointer;
        z-index: 101;
        position: relative;
    }
    
    .indicator:hover {
        background: rgba(255, 255, 255, 0.7) !important;
        transform: scale(1.2);
    }
`;

// Inject additional styles
const styleSheet = document.createElement('style');
styleSheet.textContent = additionalStyles;
document.head.appendChild(styleSheet);

// Initialize presentation when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM loaded, initializing presentation...');
    
    // Add loading animation
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
        
        // Initialize presentation controller
        window.presentationController = new PresentationController();
        
        // Add presentation info to console
        console.log('🚀 Smart Waste Management Presentation Loaded');
        console.log('Navigation: Arrow keys, Space, or swipe');
        console.log('Overview: Press Escape key');
        console.log('Fullscreen: F11 key');
        
        // Add helpful keyboard shortcuts info
        const helpInfo = document.createElement('div');
        helpInfo.innerHTML = `
            <div style="position: fixed; bottom: 10px; right: 10px; background: rgba(0,0,0,0.7); color: white; padding: 8px 12px; border-radius: 6px; font-size: 12px; z-index: 999; opacity: 0.7;">
                Press <kbd>?</kbd> for help
            </div>
        `;
        document.body.appendChild(helpInfo);
        
        // Show help on ? key
        document.addEventListener('keydown', (e) => {
            if (e.key === '?' || e.key === '/') {
                window.presentationController.showAlert(`
                    Navigation Tips:<br><br>
                    • Arrow keys or Space: Navigate slides<br>
                    • Escape: Slide overview<br>
                    • F11: Toggle fullscreen<br>
                    • Swipe on mobile devices<br>
                    • Click slide indicators to jump
                `);
            }
        });
        
    }, 100);
});

// Handle page visibility changes
document.addEventListener('visibilitychange', () => {
    if (document.hidden && window.presentationController) {
        window.presentationController.stopAutoAdvance();
    }
});

// Handle window resize
window.addEventListener('resize', () => {
    // Ensure presentation stays properly positioned on resize
    if (window.presentationController) {
        window.presentationController.updatePresentation();
    }
});

// Prevent context menu on long press (mobile)
document.addEventListener('contextmenu', (e) => {
    e.preventDefault();
});

// Disable text selection during presentation
document.addEventListener('selectstart', (e) => {
    e.preventDefault();
});

// Export for potential external use
window.SmartWastePresentation = {
    controller: null,
    init: () => {
        if (!window.presentationController) {
            window.presentationController = new PresentationController();
        }
        return window.presentationController;
    },
    goToSlide: (index) => {
        if (window.presentationController) {
            window.presentationController.goToSlide(index);
        }
    },
    startAutoAdvance: (interval) => {
        if (window.presentationController) {
            window.presentationController.startAutoAdvance(interval);
        }
    },
    stopAutoAdvance: () => {
        if (window.presentationController) {
            window.presentationController.stopAutoAdvance();
        }
    }
};