function greetUser(name) {
    console.log(`Hello, ${name}!`);
}

// Toggle navigation menu visibility
function toggleMenu() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger && navMenu) {
        // Toggle active classes
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
        
        // Update aria-expanded for accessibility
        const expanded = hamburger.getAttribute('aria-expanded') === 'true' || false;
        hamburger.setAttribute('aria-expanded', !expanded);
        
        // Return current state for debugging/testing
        return {
            isOpen: navMenu.classList.contains('active'),
            hamburgerActive: hamburger.classList.contains('active'),
            ariaExpanded: hamburger.getAttribute('aria-expanded')
        };
    }
    
    return null;
}

// Close navigation menu
function closeMenu() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger && navMenu) {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
        hamburger.setAttribute('aria-expanded', 'false');
    }
}

// Project filtering functionality
function filterProjects(category) {
    const projects = document.querySelectorAll('#projects article');
    const filterButtons = document.querySelectorAll('.filter-btn');
    
    // Update active button
    filterButtons.forEach(btn => {
        btn.classList.remove('active');
        if (btn.getAttribute('data-category') === category) {
            btn.classList.add('active');
        }
    });
    
    // Filter projects with animation
    projects.forEach(project => {
        const projectCategory = project.getAttribute('data-category');
        
        if (category === 'all' || projectCategory === category) {
            // Show project
            project.classList.remove('hidden');
            setTimeout(() => {
                project.style.display = 'flex';
            }, 10);
        } else {
            // Hide project
            project.classList.add('hidden');
            setTimeout(() => {
                if (project.classList.contains('hidden')) {
                    project.style.display = 'none';
                }
            }, 300);
        }
    });
    
    // Return filtered count for debugging
    const visibleProjects = Array.from(projects).filter(project => 
        category === 'all' || project.getAttribute('data-category') === category
    );
    
    return {
        category: category,
        totalProjects: projects.length,
        visibleProjects: visibleProjects.length,
        hiddenProjects: projects.length - visibleProjects.length
    };
}

// Initialize project filters
function initProjectFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            const category = this.getAttribute('data-category');
            filterProjects(category);
        });
    });
    
    // Set initial state - show all projects
    filterProjects('all');
}

// Smooth scrolling for navigation links
function smoothScrollToSection(targetId) {
    const targetElement = document.getElementById(targetId);
    
    if (targetElement) {
        const offsetTop = targetElement.offsetTop - 80; // Account for fixed header if any
        
        window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
        });
        
        return true;
    }
    
    return false;
}

// Initialize smooth scrolling for navigation links
function initSmoothScrolling() {
    const navLinks = document.querySelectorAll('.nav-menu a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Check if it's an internal anchor link
            if (href && href.startsWith('#') && href.length > 1) {
                e.preventDefault();
                
                // Extract target ID (remove the # symbol)
                const targetId = href.substring(1);
                
                // Smooth scroll to target
                const scrolled = smoothScrollToSection(targetId);
                
                if (scrolled) {
                    // Close mobile menu after scrolling
                    closeMenu();
                    
                    // Update URL without triggering page reload
                    if (history.pushState) {
                        history.pushState(null, null, href);
                    }
                }
            }
        });
    });
}

// Hamburger menu functionality
document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger && navMenu) {
        // Use the toggleMenu function for click events
        hamburger.addEventListener('click', toggleMenu);
        
        // Close menu when clicking on navigation links
        const navLinks = document.querySelectorAll('.nav-menu a');
        navLinks.forEach(link => {
            link.addEventListener('click', closeMenu);
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', function(e) {
            if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
                closeMenu();
            }
        });
    }
    
    // Initialize smooth scrolling
    initSmoothScrolling();
    
    // Initialize project filters
    initProjectFilters();
    
    // Initialize lightbox
    initLightbox();
    
    // Initialize form validation
    initFormValidation();
    
    // Initialize skills touch interactions for mobile
    initSkillsTouchInteractions();
});

// Skills Touch Interactions for Mobile
function initSkillsTouchInteractions() {
    const skillItems = document.querySelectorAll('#skills + ul li');
    let userHasInteracted = false;
    
    // Track user interaction for vibration permission
    document.addEventListener('touchstart', function() {
        userHasInteracted = true;
    }, { once: true });
    
    skillItems.forEach(skill => {
        // Add touch event listeners for mobile devices
        skill.addEventListener('touchstart', function(e) {
            // Prevent default to avoid conflicts
            e.preventDefault();
            
            // Add active class for touch state
            this.classList.add('touch-active');
            
            // Add haptic feedback only if user has interacted and vibration is supported
            if (userHasInteracted && navigator.vibrate) {
                try {
                    navigator.vibrate(50);
                } catch (error) {
                    // Silently handle any vibration errors
                    console.debug('Vibration not available');
                }
            }
        });
        
        skill.addEventListener('touchend', function(e) {
            // Remove active class after a short delay
            setTimeout(() => {
                this.classList.remove('touch-active');
            }, 200);
        });
        
        skill.addEventListener('touchcancel', function(e) {
            // Remove active class if touch is cancelled
            this.classList.remove('touch-active');
        });
        
        // Also handle click events for better compatibility
        skill.addEventListener('click', function(e) {
            // Only for touch devices
            if ('ontouchstart' in window) {
                this.classList.add('touch-active');
                setTimeout(() => {
                    this.classList.remove('touch-active');
                }, 300);
            }
        });
    });
}

// Lightbox functionality
function openLightbox(imageSrc, caption) {
    const lightbox = document.getElementById('lightbox');
    const lightboxImage = document.getElementById('lightbox-image');
    const lightboxCaption = document.querySelector('.lightbox-caption');
    
    lightboxImage.src = imageSrc;
    lightboxCaption.textContent = caption;
    lightbox.style.display = 'block';
    
    // Prevent body scrolling when lightbox is open
    document.body.style.overflow = 'hidden';
}

function closeLightbox() {
    const lightbox = document.getElementById('lightbox');
    lightbox.style.display = 'none';
    
    // Restore body scrolling
    document.body.style.overflow = 'auto';
}

function initLightbox() {
    const lightbox = document.getElementById('lightbox');
    const lightboxClose = document.querySelector('.lightbox-close');
    
    // Close lightbox when clicking the close button
    lightboxClose.addEventListener('click', closeLightbox);
    
    // Close lightbox when clicking outside the image
    lightbox.addEventListener('click', function(e) {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });
    
    // Close lightbox with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && lightbox.style.display === 'block') {
            closeLightbox();
        }
    });
    
    // Prevent image click from closing lightbox
    const lightboxImage = document.getElementById('lightbox-image');
    lightboxImage.addEventListener('click', function(e) {
        e.stopPropagation();
    });
}

// Form Validation Functionality
function initFormValidation() {
    const form = document.getElementById('contact-form');
    const nameField = document.getElementById('name');
    const emailField = document.getElementById('email');
    const messageField = document.getElementById('message');
    
    // Add real-time validation listeners
    nameField.addEventListener('blur', () => validateName());
    nameField.addEventListener('input', () => clearErrorOnInput(nameField, 'name-error'));
    
    emailField.addEventListener('blur', () => validateEmail());
    emailField.addEventListener('input', () => clearErrorOnInput(emailField, 'email-error'));
    
    messageField.addEventListener('blur', () => validateMessage());
    messageField.addEventListener('input', () => clearErrorOnInput(messageField, 'message-error'));
    
    // Form submission handler
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const isNameValid = validateName();
        const isEmailValid = validateEmail();
        const isMessageValid = validateMessage();
        
        if (isNameValid && isEmailValid && isMessageValid) {
            // All fields are valid, show success popup
            showSuccessPopup();
            form.reset();
            clearAllValidationStates();
        }
    });
}

function validateName() {
    const nameField = document.getElementById('name');
    const nameError = document.getElementById('name-error');
    const nameValue = nameField.value.trim();
    
    if (nameValue === '') {
        showError(nameField, nameError, 'Name is required');
        return false;
    } else if (nameValue.length < 2) {
        showError(nameField, nameError, 'Name must be at least 2 characters long');
        return false;
    } else if (!/^[a-zA-Z\s]+$/.test(nameValue)) {
        showError(nameField, nameError, 'Name can only contain letters and spaces');
        return false;
    } else {
        showSuccess(nameField, nameError);
        return true;
    }
}

function validateEmail() {
    const emailField = document.getElementById('email');
    const emailError = document.getElementById('email-error');
    const emailValue = emailField.value.trim();
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if (emailValue === '') {
        showError(emailField, emailError, 'Email is required');
        return false;
    } else if (!emailRegex.test(emailValue)) {
        showError(emailField, emailError, 'Please enter a valid email address');
        return false;
    } else {
        showSuccess(emailField, emailError);
        return true;
    }
}

function validateMessage() {
    const messageField = document.getElementById('message');
    const messageError = document.getElementById('message-error');
    const messageValue = messageField.value.trim();
    
    if (messageValue === '') {
        showError(messageField, messageError, 'Message is required');
        return false;
    } else if (messageValue.length < 10) {
        showError(messageField, messageError, 'Message must be at least 10 characters long');
        return false;
    } else if (messageValue.length > 1000) {
        showError(messageField, messageError, 'Message must be less than 1000 characters');
        return false;
    } else {
        showSuccess(messageField, messageError);
        return true;
    }
}

function showError(field, errorElement, message) {
    field.classList.remove('valid');
    field.classList.add('invalid');
    errorElement.textContent = message;
}

function showSuccess(field, errorElement) {
    field.classList.remove('invalid');
    field.classList.add('valid');
    errorElement.textContent = '';
}

function clearErrorOnInput(field, errorId) {
    const errorElement = document.getElementById(errorId);
    if (field.value.trim() !== '') {
        field.classList.remove('invalid');
        errorElement.textContent = '';
    }
}

function clearAllValidationStates() {
    const fields = ['name', 'email', 'message'];
    fields.forEach(fieldId => {
        const field = document.getElementById(fieldId);
        const errorElement = document.getElementById(fieldId + '-error');
        field.classList.remove('valid', 'invalid');
        errorElement.textContent = '';
    });
}

function showSuccessPopup() {
    const popup = document.getElementById('popup-overlay');
    popup.style.display = 'block';
    
    // Prevent body scrolling when popup is open
    document.body.style.overflow = 'hidden';
    
    // Auto-close popup after 3 seconds
    setTimeout(() => {
        closePopup();
    }, 3000);
}

function closePopup() {
    const popup = document.getElementById('popup-overlay');
    popup.style.display = 'none';
    
    // Restore body scrolling
    document.body.style.overflow = 'auto';
}