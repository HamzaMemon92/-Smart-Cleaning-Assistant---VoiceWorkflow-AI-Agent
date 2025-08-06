$(document).ready(function() {
    // Smooth scrolling for navigation links
    $('a[href^="#"]').on('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        const target = $(targetId);
        
        if (target.length) {
            const offsetTop = target.offset().top - 70;
            $('html, body').animate({
                scrollTop: offsetTop
            }, 800, 'swing');
        }
    });

    // Mobile hamburger menu toggle
    $('#hamburger').on('click', function() {
        $(this).toggleClass('active');
        $('#nav-menu').toggleClass('active');
    });

    // Close mobile menu when clicking on a link
    $('.nav-link').on('click', function() {
        $('#hamburger').removeClass('active');
        $('#nav-menu').removeClass('active');
    });

    // Navbar scroll effect
    $(window).on('scroll', function() {
        const navbar = $('#navbar');
        const scrollPos = $(window).scrollTop();
        
        if (scrollPos > 50) {
            navbar.addClass('scrolled');
        } else {
            navbar.removeClass('scrolled');
        }
    });

    // Back to top button
    const backToTopBtn = $('#back-to-top');
    
    $(window).on('scroll', function() {
        if ($(window).scrollTop() > 300) {
            backToTopBtn.addClass('show');
        } else {
            backToTopBtn.removeClass('show');
        }
    });

    backToTopBtn.on('click', function() {
        $('html, body').animate({
            scrollTop: 0
        }, 800, 'swing');
    });

    // Animated counters
    let countersAnimated = false;
    
    function animateCounters() {
        if (countersAnimated) return;
        countersAnimated = true;
        
        $('.stat-number[data-target]').each(function() {
            const $this = $(this);
            const target = parseInt($this.data('target'));
            
            if (target) {
                let current = 0;
                const increment = target / 60;
                const timer = setInterval(function() {
                    current += increment;
                    if (current >= target) {
                        current = target;
                        clearInterval(timer);
                        $this.text(target + '+');
                    } else {
                        $this.text(Math.floor(current) + '+');
                    }
                }, 30);
            }
        });
    }

    // Scroll animations
    function checkScrollAnimations() {
        const windowTop = $(window).scrollTop();
        const windowBottom = windowTop + $(window).height();
        
        $('.animate-on-scroll').each(function() {
            const $this = $(this);
            const elementTop = $this.offset().top;
            
            if (elementTop < windowBottom - 100 && !$this.hasClass('animated')) {
                $this.addClass('animated');
            }
        });

        // Trigger counter animation when stats section is visible
        const statsSection = $('.stats-section');
        if (statsSection.length && !countersAnimated) {
            const statsTop = statsSection.offset().top;
            const statsBottom = statsTop + statsSection.outerHeight();
            
            if (windowTop < statsBottom && windowBottom > statsTop) {
                animateCounters();
            }
        }
    }

    // Add animate-on-scroll class to elements
    $('.service-card, .testimonial-card, .service-detailed-card, .about-text, .about-image').addClass('animate-on-scroll');

    // Check animations on scroll and on load
    $(window).on('scroll', checkScrollAnimations);
    setTimeout(checkScrollAnimations, 100); // Check after page loads

    // Hero CTA button click - fixed to work properly  
    $('.hero-cta').on('click', function(e) {
        e.preventDefault();
        const contactSection = $('#contact');
        if (contactSection.length) {
            $('html, body').animate({
                scrollTop: contactSection.offset().top - 70
            }, 800, 'swing');
        }
    });

    // Form validation and submission
    $('#contact-form').on('submit', function(e) {
        e.preventDefault();
        
        const form = $(this);
        const submitBtn = form.find('button[type="submit"]');
        const btnText = submitBtn.find('.btn-text');
        const btnLoader = submitBtn.find('.btn-loader');
        
        // Clear previous errors
        form.find('.error-message').removeClass('show').text('');
        form.find('.form-control').removeClass('error');
        
        let hasErrors = false;
        
        // Validate fields
        const fields = [
            { name: 'name', message: 'Please enter your full name' },
            { name: 'email', message: 'Please enter a valid email address' },
            { name: 'phone', message: 'Please enter your phone number' },
            { name: 'service', message: 'Please select a service type' },
            { name: 'message', message: 'Please enter your message' }
        ];
        
        fields.forEach(function(field) {
            const input = form.find(`[name="${field.name}"]`);
            const value = input.val().trim();
            const errorMsg = input.siblings('.error-message');
            
            if (!value) {
                errorMsg.text(field.message).addClass('show');
                input.addClass('error');
                hasErrors = true;
            } else if (field.name === 'email' && !isValidEmail(value)) {
                errorMsg.text('Please enter a valid email address').addClass('show');
                input.addClass('error');
                hasErrors = true;
            }
        });
        
        if (!hasErrors) {
            // Show loading state
            btnText.addClass('hidden');
            btnLoader.removeClass('hidden');
            submitBtn.prop('disabled', true);
            
            // Simulate form submission
            setTimeout(function() {
                // Hide loading state
                btnText.removeClass('hidden');
                btnLoader.addClass('hidden');
                submitBtn.prop('disabled', false);
                
                // Show success message
                showNotification('Thank you! Your message has been sent successfully.', 'success');
                
                // Reset form
                form[0].reset();
                
            }, 2000);
        }
    });

    // Email validation helper
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    // Notification system
    function showNotification(message, type = 'info') {
        // Remove existing notifications
        $('.notification').remove();
        
        const notification = $(`
            <div class="notification notification--${type}">
                <div class="notification-content">
                    <i class="fas fa-${type === 'success' ? 'check-circle' : 'info-circle'}"></i>
                    <span>${message}</span>
                </div>
            </div>
        `);
        
        $('body').append(notification);
        
        // Add styles if not already added
        if (!$('#notification-styles').length) {
            const styles = $(`
                <style id="notification-styles">
                    .notification {
                        position: fixed;
                        top: 100px;
                        right: 20px;
                        background: white;
                        border-radius: 8px;
                        box-shadow: 0 10px 25px rgba(0,0,0,0.1);
                        padding: 16px 20px;
                        z-index: 10000;
                        transform: translateX(100%);
                        transition: transform 0.3s ease;
                        max-width: 400px;
                    }
                    .notification--success {
                        border-left: 4px solid #2ecc71;
                    }
                    .notification--error {
                        border-left: 4px solid #e74c3c;
                    }
                    .notification-content {
                        display: flex;
                        align-items: center;
                        gap: 12px;
                    }
                    .notification-content i {
                        color: #2ecc71;
                        font-size: 18px;
                    }
                    .notification--error .notification-content i {
                        color: #e74c3c;
                    }
                </style>
            `);
            $('head').append(styles);
        }
        
        // Animate in
        setTimeout(function() {
            notification.css('transform', 'translateX(0)');
        }, 100);
        
        // Animate out after 5 seconds
        setTimeout(function() {
            notification.css('transform', 'translateX(100%)');
            setTimeout(function() {
                notification.remove();
            }, 300);
        }, 5000);
    }

    // Form field focus effects
    $('.form-control').on('focus', function() {
        $(this).parent().addClass('focused');
        $(this).removeClass('error');
        $(this).siblings('.error-message').removeClass('show');
    }).on('blur', function() {
        $(this).parent().removeClass('focused');
    });

    // Service card hover effects
    $('.service-card').hover(
        function() {
            $(this).addClass('animate__animated animate__pulse');
        },
        function() {
            $(this).removeClass('animate__animated animate__pulse');
        }
    );

    // Testimonials rotation
    let currentTestimonial = 0;
    const testimonials = $('.testimonial-card');
    const totalTestimonials = testimonials.length;
    
    function rotateTestimonials() {
        if (testimonials.length > 0) {
            testimonials.removeClass('active');
            testimonials.eq(currentTestimonial).addClass('active');
            currentTestimonial = (currentTestimonial + 1) % totalTestimonials;
        }
    }
    
    // Add testimonial rotation styles
    if (!$('#testimonial-styles').length && testimonials.length > 0) {
        const testimonialStyles = $(`
            <style id="testimonial-styles">
                .testimonial-card {
                    opacity: 0.8;
                    transform: scale(0.98);
                    transition: all 0.5s ease;
                }
                .testimonial-card.active {
                    opacity: 1;
                    transform: scale(1);
                    box-shadow: 0 10px 30px rgba(0,0,0,0.1);
                }
            </style>
        `);
        $('head').append(testimonialStyles);
        
        // Start testimonial rotation
        rotateTestimonials();
        setInterval(rotateTestimonials, 4000);
    }

    // Button hover effects
    $('.btn').hover(
        function() {
            $(this).css('transform', 'translateY(-2px)');
        },
        function() {
            $(this).css('transform', 'translateY(0)');
        }
    );

    // Progress bars for stats
    function createProgressBars() {
        $('.stat-card').each(function() {
            const $this = $(this);
            if (!$this.find('.progress-bar').length) {
                const progressBar = $('<div class="progress-bar"><div class="progress-fill"></div></div>');
                $this.append(progressBar);
                
                // Animate progress bar
                setTimeout(function() {
                    progressBar.find('.progress-fill').css('width', '100%');
                }, 1000);
            }
        });
    }

    // Add progress bar styles
    if (!$('#progress-styles').length) {
        const progressStyles = $(`
            <style id="progress-styles">
                .progress-bar {
                    width: 100%;
                    height: 4px;
                    background: rgba(46, 204, 113, 0.2);
                    border-radius: 2px;
                    margin-top: 16px;
                    overflow: hidden;
                }
                .progress-fill {
                    height: 100%;
                    width: 0%;
                    background: linear-gradient(135deg, #3498db, #2ecc71);
                    border-radius: 2px;
                    transition: width 2s ease;
                }
            </style>
        `);
        $('head').append(progressStyles);
    }

    // Parallax effect for hero section (subtle)
    $(window).on('scroll', function() {
        const scrolled = $(window).scrollTop();
        const parallax = $('.hero-section');
        const speed = scrolled * 0.1;
        
        parallax.css('background-position', `center ${-speed}px`);
    });

    // Initialize page
    setTimeout(function() {
        checkScrollAnimations();
        createProgressBars();
    }, 500);

    // Loading screen effect
    $(window).on('load', function() {
        $('body').addClass('page-loaded');
        setTimeout(checkScrollAnimations, 100);
    });

    // Add page transition styles
    if (!$('#transition-styles').length) {
        const transitionStyles = $(`
            <style id="transition-styles">
                body {
                    opacity: 0;
                    transition: opacity 0.5s ease;
                }
                body.page-loaded {
                    opacity: 1;
                }
                .form-control.error {
                    border-color: #e74c3c;
                    background-color: rgba(231, 76, 60, 0.05);
                }
            </style>
        `);
        $('head').append(transitionStyles);
    }

    console.log('🧽 Conor\'s Cleaning - Website loaded successfully!');
});