// ============================================
// LOADING ANIMATION
// ============================================
window.addEventListener('load', () => {
    const loader = document.querySelector('.loader');
    // Simulate loading time for better UX
    setTimeout(() => {
        loader.classList.add('hidden');
        // Enable scrolling after loader
        document.body.style.overflow = 'auto';
    }, 1800);
});

// Disable scrolling during loading
document.body.style.overflow = 'hidden';

// ============================================
// NAVIGATION
// ============================================
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

// Sticky Navigation with smooth transition
let lastScroll = 0;
window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    // Add/remove scrolled class
    if (currentScroll > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    
    // Hide/show navbar on scroll direction (optional enhancement)
    if (currentScroll > lastScroll && currentScroll > 200) {
        navbar.style.transform = 'translateY(-100%)';
    } else {
        navbar.style.transform = 'translateY(0)';
    }
    
    lastScroll = currentScroll;
});

// Mobile Menu Toggle with animation
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
    
    // Prevent body scroll when menu is open
    if (navMenu.classList.contains('active')) {
        document.body.style.overflow = 'hidden';
    } else {
        document.body.style.overflow = 'auto';
    }
});

// Close Mobile Menu on Link Click
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
        document.body.style.overflow = 'auto';
    });
});

// Close mobile menu when clicking outside
document.addEventListener('click', (e) => {
    if (!navMenu.contains(e.target) && !hamburger.contains(e.target) && navMenu.classList.contains('active')) {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
});

// Active Navigation Link on Scroll with smooth highlighting
const sections = document.querySelectorAll('section[id]');

const highlightNavLink = () => {
    const scrollY = window.pageYOffset;
    
    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 150;
        const sectionId = section.getAttribute('id');
        const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
        
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            navLinks.forEach(link => link.classList.remove('active'));
            if (navLink) navLink.classList.add('active');
        }
    });
};

window.addEventListener('scroll', highlightNavLink);
// Run on load
highlightNavLink();

// ============================================
// MENU TABS
// ============================================
const menuTabs = document.querySelectorAll('.menu-tab');
const menuCategories = document.querySelectorAll('.menu-category');

menuTabs.forEach(tab => {
    tab.addEventListener('click', () => {
        // Remove active class from all tabs and categories
        menuTabs.forEach(t => t.classList.remove('active'));
        menuCategories.forEach(c => c.classList.remove('active'));
        
        // Add active class to clicked tab
        tab.classList.add('active');
        
        // Show corresponding category with animation
        const tabId = tab.getAttribute('data-tab');
        const targetCategory = document.getElementById(tabId);
        targetCategory.classList.add('active');
        
        // Re-trigger animation
        targetCategory.style.animation = 'none';
        targetCategory.offsetHeight; // Trigger reflow
        targetCategory.style.animation = 'fadeIn 0.5s ease';
    });
});

// ============================================
// RESERVATION FORM VALIDATION
// ============================================
const bookingForm = document.getElementById('booking-form');
const successMessage = document.getElementById('success-message');
const closeSuccessBtn = document.getElementById('close-success');

// Set minimum date to today
const dateInput = document.getElementById('date');
const today = new Date().toISOString().split('T')[0];
dateInput.setAttribute('min', today);

// Set time restrictions
const timeInput = document.getElementById('time');
timeInput.setAttribute('min', '11:00');
timeInput.setAttribute('max', '23:00');

// Real-time validation
document.querySelectorAll('.form-group input, .form-group select').forEach(input => {
    input.addEventListener('blur', () => {
        validateField(input);
    });
    
    input.addEventListener('input', () => {
        // Remove error when user starts typing
        input.parentElement.classList.remove('error');
    });
});

function validateField(input) {
    const formGroup = input.parentElement;
    const errorMessage = formGroup.querySelector('.error-message');
    let isValid = true;
    
    if (input.id === 'name') {
        if (input.value.trim() === '' || input.value.length < 2) {
            errorMessage.textContent = 'Please enter a valid name (at least 2 characters)';
            isValid = false;
        }
    }
    
    if (input.id === 'phone') {
        const phoneRegex = /^[\d\s\-\+\(\)]{10,}$/;
        if (!phoneRegex.test(input.value)) {
            errorMessage.textContent = 'Please enter a valid phone number (at least 10 digits)';
            isValid = false;
        }
    }
    
    if (input.id === 'date') {
        if (input.value === '') {
            errorMessage.textContent = 'Please select a date';
            isValid = false;
        }
    }
    
    if (input.id === 'time') {
        if (input.value === '') {
            errorMessage.textContent = 'Please select a time';
            isValid = false;
        }
    }
    
    if (input.id === 'guests') {
        if (input.value === '') {
            errorMessage.textContent = 'Please select number of guests';
            isValid = false;
        }
    }
    
    if (!isValid) {
        formGroup.classList.add('error');
    } else {
        formGroup.classList.remove('error');
    }
    
    return isValid;
}

bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    let isValid = true;
    
    // Validate all fields
    document.querySelectorAll('.form-group input, .form-group select').forEach(input => {
        if (!validateField(input)) {
            isValid = false;
        }
    });
    
    if (isValid) {
        // Show success message with animation
        bookingForm.style.opacity = '0';
        bookingForm.style.transform = 'translateY(-20px)';
        
        setTimeout(() => {
            bookingForm.classList.add('hidden');
            bookingForm.style.opacity = '1';
            bookingForm.style.transform = 'translateY(0)';
            successMessage.classList.add('show');
        }, 300);
        
        // Reset form
        bookingForm.reset();
    }
});

closeSuccessBtn.addEventListener('click', () => {
    successMessage.classList.remove('show');
    bookingForm.classList.remove('hidden');
});

// ============================================
// SCROLL ANIMATIONS
// ============================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            // Stop observing once visible (optional, for performance)
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Add fade-up animation to elements with staggered delay
const animateElements = document.querySelectorAll(
    '.section-header, .about-content, .menu-card, .special-card, .gallery-item, .testimonial-card, .reservation-wrapper, .contact-content'
);

animateElements.forEach((el, index) => {
    el.classList.add('fade-up');
    // Add staggered delay for better visual effect
    el.style.transitionDelay = `${index * 50}ms`;
    observer.observe(el);
});

// ============================================
// BACK TO TOP BUTTON
// ============================================
const backToTopBtn = document.getElementById('back-to-top');

window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
        backToTopBtn.classList.add('show');
    } else {
        backToTopBtn.classList.remove('show');
    }
});

backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Keyboard accessibility for back to top
backToTopBtn.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    }
});

// ============================================
// SMOOTH SCROLL FOR ANCHOR LINKS
// ============================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
            const navbarHeight = navbar.offsetHeight;
            const targetPosition = targetElement.offsetTop - navbarHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
            
            // Update URL hash without jumping
            history.pushState(null, null, targetId);
        }
    });
});

// ============================================
// HERO SCROLL ANIMATION
// ============================================
const heroScroll = document.querySelector('.hero-scroll');
heroScroll.addEventListener('click', () => {
    const aboutSection = document.getElementById('about');
    const navbarHeight = navbar.offsetHeight;
    const targetPosition = aboutSection.offsetTop - navbarHeight;
    
    window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
    });
});

// ============================================
// GALLERY LIGHTBOX (Simple Implementation)
// ============================================
const galleryItems = document.querySelectorAll('.gallery-item');

galleryItems.forEach(item => {
    item.addEventListener('click', () => {
        const img = item.querySelector('img');
        const imgSrc = img.src;
        
        // Create lightbox overlay
        const lightbox = document.createElement('div');
        lightbox.className = 'lightbox';
        lightbox.innerHTML = `
            <div class="lightbox-content">
                <span class="lightbox-close">&times;</span>
                <img src="${imgSrc}" alt="Gallery Image">
            </div>
        `;
        
        // Add styles dynamically
        lightbox.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.9);
            z-index: 10000;
            display: flex;
            justify-content: center;
            align-items: center;
            opacity: 0;
            transition: opacity 0.3s ease;
        `;
        
        const lightboxContent = lightbox.querySelector('.lightbox-content');
        lightboxContent.style.cssText = `
            position: relative;
            max-width: 90%;
            max-height: 90%;
        `;
        
        const lightboxImg = lightbox.querySelector('img');
        lightboxImg.style.cssText = `
            max-width: 100%;
            max-height: 90vh;
            border-radius: 10px;
        `;
        
        const closeBtn = lightbox.querySelector('.lightbox-close');
        closeBtn.style.cssText = `
            position: absolute;
            top: -40px;
            right: 0;
            font-size: 3rem;
            color: white;
            cursor: pointer;
            transition: color 0.3s ease;
        `;
        
        closeBtn.addEventListener('mouseover', () => {
            closeBtn.style.color = '#FF6B35';
        });
        
        closeBtn.addEventListener('mouseout', () => {
            closeBtn.style.color = 'white';
        });
        
        document.body.appendChild(lightbox);
        
        // Animate in
        setTimeout(() => {
            lightbox.style.opacity = '1';
        }, 10);
        
        // Close lightbox
        const closeLightbox = () => {
            lightbox.style.opacity = '0';
            setTimeout(() => {
                document.body.removeChild(lightbox);
            }, 300);
        };
        
        closeBtn.addEventListener('click', closeLightbox);
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) {
                closeLightbox();
            }
        });
        
        // Close on escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                closeLightbox();
            }
        });
    });
});

// ============================================
// NEWSLETTER FORM
// ============================================
const newsletterForm = document.querySelector('.newsletter-form');
if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = newsletterForm.querySelector('input').value;
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        
        if (email && emailRegex.test(email)) {
            // Create success message
            const successMsg = document.createElement('div');
            successMsg.style.cssText = `
                position: fixed;
                top: 100px;
                right: 20px;
                background: #4CAF50;
                color: white;
                padding: 1rem 1.5rem;
                border-radius: 8px;
                box-shadow: 0 4px 12px rgba(0,0,0,0.2);
                z-index: 10000;
                animation: slideIn 0.3s ease;
            `;
            successMsg.innerHTML = '<i class="fas fa-check-circle"></i> Successfully subscribed!';
            document.body.appendChild(successMsg);
            
            setTimeout(() => {
                successMsg.style.opacity = '0';
                setTimeout(() => successMsg.remove(), 300);
            }, 3000);
            
            newsletterForm.reset();
        } else {
            // Create error message
            const errorMsg = document.createElement('div');
            errorMsg.style.cssText = `
                position: fixed;
                top: 100px;
                right: 20px;
                background: #e74c3c;
                color: white;
                padding: 1rem 1.5rem;
                border-radius: 8px;
                box-shadow: 0 4px 12px rgba(0,0,0,0.2);
                z-index: 10000;
                animation: slideIn 0.3s ease;
            `;
            errorMsg.innerHTML = '<i class="fas fa-exclamation-circle"></i> Please enter a valid email';
            document.body.appendChild(errorMsg);
            
            setTimeout(() => {
                errorMsg.style.opacity = '0';
                setTimeout(() => errorMsg.remove(), 300);
            }, 3000);
        }
    });
}

// ============================================
// SPECIAL ORDER BUTTONS
// ============================================
const orderButtons = document.querySelectorAll('.special-card .btn-primary');
orderButtons.forEach(button => {
    button.addEventListener('click', () => {
        const dishName = button.closest('.special-card').querySelector('h3').textContent;
        
        // Create modal instead of alert
        const modal = document.createElement('div');
        modal.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.7);
            display: flex;
            justify-content: center;
            align-items: center;
            z-index: 10000;
            opacity: 0;
            transition: opacity 0.3s ease;
        `;
        
        modal.innerHTML = `
            <div style="
                background: white;
                padding: 2rem;
                border-radius: 16px;
                max-width: 400px;
                text-align: center;
                transform: scale(0.9);
                transition: transform 0.3s ease;
            ">
                <i class="fas fa-phone" style="font-size: 3rem; color: #FF6B35; margin-bottom: 1rem;"></i>
                <h3 style="font-family: 'Playfair Display', serif; color: var(--primary-color); margin-bottom: 0.5rem;">Order ${dishName}</h3>
                <p style="color: var(--text-light); margin-bottom: 1.5rem;">To place your order, please call us at:</p>
                <p style="font-size: 1.25rem; font-weight: 700; color: var(--secondary-color); margin-bottom: 1.5rem;">+1 (555) 123-4567</p>
                <button style="
                    background: var(--secondary-color);
                    color: white;
                    border: none;
                    padding: 0.75rem 2rem;
                    border-radius: 50px;
                    cursor: pointer;
                    font-size: 1rem;
                    font-weight: 600;
                ">Close</button>
            </div>
        `;
        
        document.body.appendChild(modal);
        
        setTimeout(() => {
            modal.style.opacity = '1';
            modal.querySelector('div').style.transform = 'scale(1)';
        }, 10);
        
        const closeModal = () => {
            modal.style.opacity = '0';
            modal.querySelector('div').style.transform = 'scale(0.9)';
            setTimeout(() => modal.remove(), 300);
        };
        
        modal.querySelector('button').addEventListener('click', closeModal);
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeModal();
        });
        
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') closeModal();
        });
    });
});

// ============================================
// COUNTER ANIMATION (Optional Enhancement)
// ============================================
const animateCounter = (element, target, duration = 2000) => {
    let start = 0;
    const increment = target / (duration / 16);
    
    const updateCounter = () => {
        start += increment;
        if (start < target) {
            element.textContent = Math.floor(start);
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = target;
        }
    };
    
    updateCounter();
};

// ============================================
// PARALLAX EFFECT FOR HERO
// ============================================
let ticking = false;
window.addEventListener('scroll', () => {
    if (!ticking) {
        window.requestAnimationFrame(() => {
            const hero = document.querySelector('.hero');
            const scrolled = window.scrollY;
            
            if (hero && scrolled < window.innerHeight) {
                hero.style.backgroundPositionY = `${scrolled * 0.3}px`;
            }
            ticking = false;
        });
        ticking = true;
    }
});

// ============================================
// PRELOAD CRITICAL IMAGES
// ============================================
const criticalImages = [
    'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1920&h=1080&fit=crop'
];

criticalImages.forEach(src => {
    const img = new Image();
    img.src = src;
});

// ============================================
// CONSOLE MESSAGE
// ============================================
console.log('%c🍽️ Royal Spice Restaurant', 'background: #8B4513; color: #FFF; font-size: 20px; padding: 10px; border-radius: 5px;');
console.log('%c✨ Premium Fine Dining Experience', 'color: #FF6B35; font-size: 14px; font-weight: bold;');
console.log('%cBuilt with ❤️ using HTML, CSS, and JavaScript', 'color: #6B4423; font-size: 12px;');

// Add slideIn animation for notifications
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
`;
document.head.appendChild(style);
