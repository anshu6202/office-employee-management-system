// =====================================
// Interactive JavaScript for Employee Management System
// =====================================

// Wait for DOM to load
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all interactive features
    initAnimations();
    initFormEnhancements();
    initTableInteractions();
    initButtonEffects();
    initLoadingStates();
    initScrollEffects();
});

// =====================================
// Page Load Animations
// =====================================
function initAnimations() {
    // Animate elements on page load
    const animatedElements = document.querySelectorAll('.container, .btn, .form-control, .table');

    animatedElements.forEach((element, index) => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';

        setTimeout(() => {
            element.style.transition = 'all 0.6s ease-out';
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }, index * 100);
    });

    // Animate form labels
    const labels = document.querySelectorAll('label');
    labels.forEach((label, index) => {
        label.style.opacity = '0';
        label.style.transform = 'translateX(-20px)';

        setTimeout(() => {
            label.style.transition = 'all 0.5s ease-out';
            label.style.opacity = '1';
            label.style.transform = 'translateX(0)';
        }, 800 + index * 50);
    });
}

// =====================================
// Form Enhancements
// =====================================
function initFormEnhancements() {
    const inputs = document.querySelectorAll('input, select, textarea');

    inputs.forEach(input => {
        // Add focus effects
        input.addEventListener('focus', function() {
            this.parentElement.style.transform = 'scale(1.02)';
            this.style.boxShadow = '0 0 0 3px rgba(102, 126, 234, 0.1)';
        });

        input.addEventListener('blur', function() {
            this.parentElement.style.transform = 'scale(1)';
            this.style.boxShadow = '';
        });

        // Add input validation feedback
        input.addEventListener('input', function() {
            if (this.value.trim() !== '') {
                this.style.borderColor = '#28a745';
                this.style.backgroundColor = '#f8fff8';
            } else {
                this.style.borderColor = '#e0e0e0';
                this.style.backgroundColor = '';
            }
        });

        // Add placeholder animations
        input.addEventListener('focus', function() {
            if (this.placeholder) {
                this.setAttribute('data-placeholder', this.placeholder);
                this.placeholder = '';
            }
        });

        input.addEventListener('blur', function() {
            if (!this.value && this.getAttribute('data-placeholder')) {
                this.placeholder = this.getAttribute('data-placeholder');
            }
        });
    });

    // Form submission enhancement
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            const submitBtn = this.querySelector('button[type="submit"]');
            if (submitBtn) {
                submitBtn.innerHTML = '<span class="spinner"></span> Processing...';
                submitBtn.disabled = true;

                // Re-enable after 3 seconds (in case of error)
                setTimeout(() => {
                    submitBtn.innerHTML = 'Submit';
                    submitBtn.disabled = false;
                }, 3000);
            }
        });
    });
}

// =====================================
// Table Interactions
// =====================================
function initTableInteractions() {
    const tableRows = document.querySelectorAll('tbody tr');

    tableRows.forEach((row, index) => {
        // Add hover effects
        row.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.01)';
            this.style.boxShadow = '0 4px 20px rgba(0,0,0,0.1)';
            this.style.transition = 'all 0.3s ease';
        });

        row.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
            this.style.boxShadow = '';
        });

        // Add click effects
        row.addEventListener('click', function() {
            this.style.backgroundColor = 'rgba(102, 126, 234, 0.1)';
            setTimeout(() => {
                this.style.backgroundColor = '';
            }, 200);
        });

        // Stagger animation on load
        row.style.opacity = '0';
        row.style.transform = 'translateX(-20px)';

        setTimeout(() => {
            row.style.transition = 'all 0.5s ease-out';
            row.style.opacity = '1';
            row.style.transform = 'translateX(0)';
        }, index * 50);
    });

    // Add table sorting indicators
    const headers = document.querySelectorAll('th');
    headers.forEach(header => {
        header.style.cursor = 'pointer';
        header.addEventListener('click', function() {
            this.style.color = '#667eea';
            setTimeout(() => {
                this.style.color = '';
            }, 200);
        });
    });
}

// =====================================
// Button Effects
// =====================================
function initButtonEffects() {
    const buttons = document.querySelectorAll('.btn');

    buttons.forEach(button => {
        // Add ripple effect
        button.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            ripple.className = 'ripple-effect';
            this.appendChild(ripple);

            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;

            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';

            setTimeout(() => {
                ripple.remove();
            }, 600);
        });

        // Add loading state for links
        if (button.tagName === 'A') {
            button.addEventListener('click', function() {
                if (this.href && !this.href.includes('#')) {
                    this.innerHTML += ' <span class="loading-dots"></span>';
                }
            });
        }
    });
}

// =====================================
// Loading States
// =====================================
function initLoadingStates() {
    // Add loading spinner styles dynamically
    const style = document.createElement('style');
    style.textContent = `
        .spinner {
            display: inline-block;
            width: 16px;
            height: 16px;
            border: 2px solid rgba(255,255,255,0.3);
            border-radius: 50%;
            border-top-color: #fff;
            animation: spin 1s ease-in-out infinite;
            margin-right: 8px;
        }

        .loading-dots::after {
            content: '';
            animation: loading 1.5s infinite;
        }

        @keyframes spin {
            to { transform: rotate(360deg); }
        }

        @keyframes loading {
            0%, 20% { content: ''; }
            40% { content: '.'; }
            60% { content: '..'; }
            80%, 100% { content: '...'; }
        }

        .ripple-effect {
            position: absolute;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.4);
            transform: scale(0);
            animation: ripple 0.6s linear;
            pointer-events: none;
        }

        @keyframes ripple {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }

        .fade-in {
            animation: fadeIn 0.5s ease-in;
        }

        @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
        }

        .slide-up {
            animation: slideUp 0.5s ease-out;
        }

        @keyframes slideUp {
            from {
                opacity: 0;
                transform: translateY(20px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
    `;
    document.head.appendChild(style);
}

// =====================================
// Scroll Effects
// =====================================
function initScrollEffects() {
    // Add scroll-based animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
            }
        });
    }, observerOptions);

    // Observe elements for scroll animations
    const animateOnScroll = document.querySelectorAll('.container, .table, form');
    animateOnScroll.forEach(element => {
        observer.observe(element);
    });

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// =====================================
// Utility Functions
// =====================================

// Show success message
function showSuccess(message) {
    const alert = document.createElement('div');
    alert.className = 'alert alert-success slide-up';
    alert.innerHTML = `✓ ${message}`;
    alert.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        z-index: 1000;
        max-width: 300px;
        box-shadow: 0 4px 20px rgba(0,0,0,0.2);
    `;

    document.body.appendChild(alert);

    setTimeout(() => {
        alert.style.opacity = '0';
        setTimeout(() => alert.remove(), 300);
    }, 3000);
}

// Show error message
function showError(message) {
    const alert = document.createElement('div');
    alert.className = 'alert alert-danger slide-up';
    alert.innerHTML = `✕ ${message}`;
    alert.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        z-index: 1000;
        max-width: 300px;
        box-shadow: 0 4px 20px rgba(0,0,0,0.2);
    `;

    document.body.appendChild(alert);

    setTimeout(() => {
        alert.style.opacity = '0';
        setTimeout(() => alert.remove(), 300);
    }, 5000);
}

// Add loading overlay
function showLoading() {
    const overlay = document.createElement('div');
    overlay.id = 'loading-overlay';
    overlay.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(102, 126, 234, 0.8);
        display: flex;
        justify-content: center;
        align-items: center;
        z-index: 9999;
        color: white;
        font-size: 1.2rem;
    `;
    overlay.innerHTML = `
        <div style="text-align: center;">
            <div class="spinner" style="width: 40px; height: 40px; border-width: 4px; margin: 0 auto 20px;"></div>
            <div>Loading...</div>
        </div>
    `;

    document.body.appendChild(overlay);
}

// Hide loading overlay
function hideLoading() {
    const overlay = document.getElementById('loading-overlay');
    if (overlay) {
        overlay.style.opacity = '0';
        setTimeout(() => overlay.remove(), 300);
    }
}

// =====================================
// Export functions for global use
// =====================================
window.EmployeeApp = {
    showSuccess,
    showError,
    showLoading,
    hideLoading
};
