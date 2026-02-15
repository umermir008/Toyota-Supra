// Toyota Supra Website JavaScript
// Sporty animations and interactions

document.addEventListener('DOMContentLoaded', function() {
    
    // Smooth scrolling for navigation links
    const navLinks = document.querySelectorAll('nav a[href^="#"]');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Navbar scroll effect
    const navbar = document.getElementById('navbar');
    let lastScrollY = window.scrollY;

    window.addEventListener('scroll', () => {
        const currentScrollY = window.scrollY;
        
        if (currentScrollY > 100) {
            navbar.classList.add('bg-supra-dark');
            navbar.classList.remove('bg-supra-dark/90');
        } else {
            navbar.classList.remove('bg-supra-dark');
            navbar.classList.add('bg-supra-dark/90');
        }
        
        // Hide/show navbar on scroll
        if (currentScrollY > lastScrollY && currentScrollY > 100) {
            navbar.style.transform = 'translateY(-100%)';
        } else {
            navbar.style.transform = 'translateY(0)';
        }
        
        lastScrollY = currentScrollY;
    });

    // Hero section animations
    function initHeroAnimations() {
        const logo = document.getElementById('logo');
        const heroTitle = document.getElementById('hero-title');
        const heroSubtitle = document.getElementById('hero-subtitle');
        const ctaButton = document.getElementById('cta-button');

        // Logo fade in
        setTimeout(() => {
            logo.style.transition = 'opacity 1s ease';
            logo.style.opacity = '1';
        }, 500);

        // Title slide in with delay
        setTimeout(() => {
            heroTitle.classList.add('active');
        }, 800);

        // Subtitle slide in
        setTimeout(() => {
            heroSubtitle.classList.add('active');
        }, 1200);

        // CTA button slide in
        setTimeout(() => {
            ctaButton.style.transition = 'all 0.6s ease';
            ctaButton.style.opacity = '1';
            ctaButton.style.transform = 'translateY(0)';
        }, 1600);

        // Set initial states
        ctaButton.style.opacity = '0';
        ctaButton.style.transform = 'translateY(30px)';
    }

    // Parallax effect for hero background
    function initParallaxEffect() {
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const hero = document.getElementById('hero');
            if (hero) {
                hero.style.transform = `translateY(${scrolled * 0.5}px)`;
            }
        });
    }

    // Scroll reveal animation
    function initScrollReveal() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                    
                    // Add staggered animation for multiple elements
                    const children = entry.target.querySelectorAll('.scroll-reveal');
                    children.forEach((child, index) => {
                        setTimeout(() => {
                            child.classList.add('active');
                        }, index * 200);
                    });
                }
            });
        }, observerOptions);

        const scrollElements = document.querySelectorAll('.scroll-reveal, .slide-in-left');
        scrollElements.forEach(el => observer.observe(el));
    }

    // CTA Button click animation
    function initCTAButton() {
        const ctaButton = document.getElementById('cta-button');
        ctaButton.addEventListener('click', function() {
            // Scroll to about section with smooth animation
            document.getElementById('about').scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
            
            // Add click feedback
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 150);
        });
    }

    // Performance section icons animation
    function initPerformanceAnimations() {
        const performanceSection = document.getElementById('performance');
        const performanceObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const icons = entry.target.querySelectorAll('.fas');
                    icons.forEach((icon, index) => {
                        setTimeout(() => {
                            icon.style.animation = 'bounce 0.6s ease';
                        }, index * 200);
                    });
                }
            });
        }, { threshold: 0.3 });

        if (performanceSection) {
            performanceObserver.observe(performanceSection);
        }
    }

    // Model cards hover animation
    function initModelCards() {
        const modelCards = document.querySelectorAll('#models .group');
        modelCards.forEach(card => {
            card.addEventListener('mouseenter', function() {
                this.style.boxShadow = '0 0 30px rgba(220, 38, 38, 0.3)';
                this.style.borderColor = '#DC2626';
            });
            
            card.addEventListener('mouseleave', function() {
                this.style.boxShadow = 'none';
                this.style.borderColor = 'transparent';
            });
        });
    }

    // Video section with smooth controls
    function initVideoSection() {
        const video = document.getElementById('supra-video');
        const playButton = document.getElementById('video-play-btn');
        const overlay = document.getElementById('video-overlay');
        const controls = document.getElementById('video-controls');
        const videoInfo = document.getElementById('video-info');
        const playIcon = document.getElementById('play-icon');
        const playPauseBtn = document.getElementById('play-pause-btn');
        const progressBar = document.getElementById('progress-bar');
        const progressContainer = document.getElementById('progress-container');
        const videoTime = document.getElementById('video-time');
        const volumeBtn = document.getElementById('volume-btn');
        const fullscreenBtn = document.getElementById('fullscreen-btn');
        
        if (!video || !playButton) return;
        
        let isPlaying = false;
        let isMuted = true;
        
        // Play button click - smooth animation
        playButton.addEventListener('click', function() {
            playVideo();
        });
        
        // Video click to play/pause
        video.addEventListener('click', function() {
            if (isPlaying) {
                pauseVideo();
            } else {
                playVideo();
            }
        });
        
        // Play video function with smooth transitions
        function playVideo() {
            video.play().then(() => {
                isPlaying = true;
                
                // Smooth overlay fade out
                overlay.style.transition = 'opacity 0.5s ease';
                overlay.style.opacity = '0';
                setTimeout(() => overlay.style.display = 'none', 500);
                
                // Show controls with fade in
                controls.style.display = 'flex';
                controls.style.transition = 'opacity 0.3s ease';
                controls.style.opacity = '1';
                
                // Show progress bar
                progressContainer.classList.remove('hidden');
                
                // Show video info
                videoInfo.style.transition = 'opacity 0.3s ease';
                videoInfo.style.opacity = '1';
                
                // Update play icon
                playIcon.className = 'fas fa-pause text-2xl md:text-3xl lg:text-4xl text-white';
                playPauseBtn.querySelector('i').className = 'fas fa-pause text-sm md:text-base';
                
            }).catch(error => {
                console.log('Video play failed:', error);
                // Fallback: show message
                showVideoMessage('Video playback not available. Click to simulate Supra performance showcase.');
            });
        }
        
        // Pause video function
        function pauseVideo() {
            video.pause();
            isPlaying = false;
            
            // Show overlay again
            overlay.style.display = 'flex';
            overlay.style.transition = 'opacity 0.3s ease';
            overlay.style.opacity = '1';
            
            // Hide controls
            controls.style.opacity = '0';
            videoInfo.style.opacity = '0';
            
            // Update icons
            playIcon.className = 'fas fa-play text-2xl md:text-3xl lg:text-4xl ml-1 text-white';
            playPauseBtn.querySelector('i').className = 'fas fa-play text-sm md:text-base';
        }
        
        // Play/Pause button in controls
        if (playPauseBtn) {
            playPauseBtn.addEventListener('click', function(e) {
                e.stopPropagation();
                if (isPlaying) {
                    pauseVideo();
                } else {
                    playVideo();
                }
            });
        }
        
        // Volume control
        if (volumeBtn) {
            volumeBtn.addEventListener('click', function(e) {
                e.stopPropagation();
                isMuted = !isMuted;
                video.muted = isMuted;
                
                const icon = this.querySelector('i');
                icon.className = isMuted ? 
                    'fas fa-volume-mute text-sm md:text-base' : 
                    'fas fa-volume-up text-sm md:text-base';
                
                // Smooth color transition
                this.style.color = isMuted ? '#DC2626' : 'white';
            });
        }
        
        // Fullscreen control
        if (fullscreenBtn) {
            fullscreenBtn.addEventListener('click', function(e) {
                e.stopPropagation();
                if (video.requestFullscreen) {
                    video.requestFullscreen();
                } else if (video.webkitRequestFullscreen) {
                    video.webkitRequestFullscreen();
                } else if (video.msRequestFullscreen) {
                    video.msRequestFullscreen();
                }
            });
        }
        
        // Progress bar update
        video.addEventListener('timeupdate', function() {
            if (video.duration) {
                const progress = (video.currentTime / video.duration) * 100;
                progressBar.style.width = progress + '%';
                
                // Update time display
                const current = formatTime(video.currentTime);
                const total = formatTime(video.duration);
                if (videoTime) {
                    videoTime.textContent = `${current} / ${total}`;
                }
            }
        });
        
        // Progress bar click to seek
        if (progressContainer) {
            progressContainer.addEventListener('click', function(e) {
                const rect = this.getBoundingClientRect();
                const clickX = e.clientX - rect.left;
                const width = rect.width;
                const seekTime = (clickX / width) * video.duration;
                video.currentTime = seekTime;
            });
        }
        
        // Video ended
        video.addEventListener('ended', function() {
            pauseVideo();
            progressBar.style.width = '0%';
        });
        
        // Show video controls on hover (desktop)
        const videoContainer = video.closest('.relative');
        if (videoContainer) {
            videoContainer.addEventListener('mouseenter', function() {
                if (isPlaying) {
                    controls.style.opacity = '1';
                    videoInfo.style.opacity = '1';
                }
            });
            
            videoContainer.addEventListener('mouseleave', function() {
                if (isPlaying) {
                    // Hide controls after delay
                    setTimeout(() => {
                        controls.style.opacity = '0.3';
                        videoInfo.style.opacity = '0.3';
                    }, 2000);
                }
            });
        }
        
        // Keyboard controls
        document.addEventListener('keydown', function(e) {
            if (document.activeElement === video || isPlaying) {
                switch(e.code) {
                    case 'Space':
                        e.preventDefault();
                        if (isPlaying) pauseVideo(); else playVideo();
                        break;
                    case 'KeyM':
                        e.preventDefault();
                        volumeBtn.click();
                        break;
                    case 'KeyF':
                        e.preventDefault();
                        fullscreenBtn.click();
                        break;
                }
            }
        });
        
        // Format time helper
        function formatTime(seconds) {
            const mins = Math.floor(seconds / 60);
            const secs = Math.floor(seconds % 60);
            return `${mins}:${secs.toString().padStart(2, '0')}`;
        }
        
        // Fallback message function
        function showVideoMessage(message) {
            const messageDiv = document.createElement('div');
            messageDiv.className = 'absolute inset-0 bg-supra-dark/90 flex items-center justify-center p-4';
            messageDiv.innerHTML = `
                <div class="text-center text-white">
                    <i class="fas fa-video text-4xl text-supra-red mb-4"></i>
                    <p class="text-lg">${message}</p>
                    <button class="mt-4 bg-supra-red hover:bg-red-700 text-white font-bold py-2 px-4 rounded transition-colors" onclick="this.parentElement.parentElement.remove()">
                        Continue
                    </button>
                </div>
            `;
            video.parentElement.appendChild(messageDiv);
        }
        
        // Touch controls for mobile
        let touchStartX = 0;
        let touchStartY = 0;
        
        video.addEventListener('touchstart', function(e) {
            touchStartX = e.touches[0].clientX;
            touchStartY = e.touches[0].clientY;
        });
        
        video.addEventListener('touchend', function(e) {
            const touchEndX = e.changedTouches[0].clientX;
            const touchEndY = e.changedTouches[0].clientY;
            const deltaX = touchEndX - touchStartX;
            const deltaY = touchEndY - touchStartY;
            
            // Simple tap detection
            if (Math.abs(deltaX) < 10 && Math.abs(deltaY) < 10) {
                if (isPlaying) pauseVideo(); else playVideo();
            }
        });
        
        console.log('Video section initialized with smooth controls! 🎬');
    }

    // Gallery scroll animation
    function initGallery() {
        const gallery = document.querySelector('#gallery .flex');
        if (gallery) {
            let isScrolling = false;
            
            gallery.addEventListener('scroll', () => {
                if (!isScrolling) {
                    isScrolling = true;
                    requestAnimationFrame(() => {
                        const images = gallery.querySelectorAll('img');
                        images.forEach(img => {
                            const rect = img.getBoundingClientRect();
                            const isVisible = rect.left < window.innerWidth && rect.right > 0;
                            
                            if (isVisible) {
                                img.style.transform = 'scale(1.05)';
                            } else {
                                img.style.transform = 'scale(1)';
                            }
                        });
                        isScrolling = false;
                    });
                }
            });
        }
    }

    // Form interactions
    function initBookingForm() {
        const form = document.getElementById('booking-form');
        const inputs = form.querySelectorAll('input, select');

        inputs.forEach(input => {
            // Focus glow effect
            input.addEventListener('focus', function() {
                this.style.borderColor = '#DC2626';
                this.style.boxShadow = '0 0 0 3px rgba(220, 38, 38, 0.1)';
            });

            input.addEventListener('blur', function() {
                this.style.borderColor = '#4B5563';
                this.style.boxShadow = 'none';
            });

            // Floating label effect
            input.addEventListener('input', function() {
                if (this.value) {
                    this.style.borderColor = '#DC2626';
                } else {
                    this.style.borderColor = '#4B5563';
                }
            });
        });

        // Form submission
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const submitButton = this.querySelector('button[type="submit"]');
            const originalText = submitButton.textContent;
            
            // Loading animation
            submitButton.textContent = 'BOOKING...';
            submitButton.disabled = true;
            submitButton.style.opacity = '0.7';
            
            // Simulate form submission
            setTimeout(() => {
                submitButton.textContent = 'BOOKED!';
                submitButton.style.backgroundColor = '#10B981';
                
                setTimeout(() => {
                    submitButton.textContent = originalText;
                    submitButton.disabled = false;
                    submitButton.style.opacity = '1';
                    submitButton.style.backgroundColor = '#DC2626';
                    form.reset();
                    alert('Thank you! Your test drive has been scheduled. We will contact you soon.');
                }, 2000);
            }, 1500);
        });
    }

    // Footer social icons bounce
    function initFooterAnimations() {
        const socialIcons = document.querySelectorAll('footer .fab');
        socialIcons.forEach((icon, index) => {
            setTimeout(() => {
                icon.style.animation = 'bounce 0.6s ease';
            }, index * 100);
        });
    }

    // Speed streak animation
    function initSpeedStreaks() {
        const speedStreaks = document.querySelectorAll('.speed-streak');
        speedStreaks.forEach(streak => {
            setInterval(() => {
                streak.style.animation = 'none';
                setTimeout(() => {
                    streak.style.animation = 'speedStreak 2s ease-in-out';
                }, 100);
            }, 3000);
        });
    }

    // Custom cursor for interactive elements
    function initCustomCursor() {
        const interactiveElements = document.querySelectorAll('button, a, .car-rotate');
        
        interactiveElements.forEach(element => {
            element.addEventListener('mouseenter', function() {
                document.body.style.cursor = 'pointer';
            });
            
            element.addEventListener('mouseleave', function() {
                document.body.style.cursor = 'default';
            });
        });
    }

    // Performance metrics counter animation
    function initPerformanceCounters() {
        const counters = document.querySelectorAll('#about .text-3xl');
        
        const animateCounter = (counter, target, suffix = '') => {
            let current = 0;
            const increment = target / 50;
            const timer = setInterval(() => {
                current += increment;
                if (current >= target) {
                    current = target;
                    clearInterval(timer);
                }
                counter.textContent = Math.floor(current) + suffix;
            }, 30);
        };

        const counterObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const counter = entry.target;
                    const text = counter.textContent;
                    
                    if (text.includes('45')) {
                        animateCounter(counter, 45, '+');
                    } else if (text.includes('382')) {
                        animateCounter(counter, 382);
                    } else if (text.includes('4.1')) {
                        animateCounter(counter, 4.1, 's');
                    }
                }
            });
        }, { threshold: 0.5 });

        counters.forEach(counter => {
            counterObserver.observe(counter);
        });
    }

    // Add CSS animations dynamically
    function addDynamicStyles() {
        const style = document.createElement('style');
        style.textContent = `
            @keyframes speedStreak {
                0% { transform: translateX(-100%); opacity: 0; }
                50% { opacity: 1; }
                100% { transform: translateX(100%); opacity: 0; }
            }
            
            @keyframes bounce {
                0%, 20%, 53%, 80%, 100% { transform: translate3d(0,0,0); }
                40%, 43% { transform: translate3d(0,-15px,0); }
                70% { transform: translate3d(0,-7px,0); }
                90% { transform: translate3d(0,-2px,0); }
            }
            
            .car-rotate {
                transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
            }
            
            .car-rotate:hover {
                transform: perspective(1000px) rotateY(15deg) scale(1.05);
                filter: brightness(1.1);
            }
            
            .glow-text {
                text-shadow: 0 0 20px rgba(220, 38, 38, 0.6);
            }
            
            .speed-line {
                background: linear-gradient(90deg, transparent, #DC2626, transparent);
                height: 2px;
                animation: speedLine 2s ease-in-out infinite;
            }
            
            .video-container {
                transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
            }
            
            .video-container:hover {
                transform: scale(1.02);
                box-shadow: 0 25px 50px -12px rgba(220, 38, 38, 0.25);
            }
            
            @keyframes speedLine {
                0% { transform: translateX(-100%); }
                100% { transform: translateX(100%); }
            }
        `;
        document.head.appendChild(style);
    }

    // Initialize all animations and interactions
    function init() {
        addDynamicStyles();
        initHeroAnimations();
        initParallaxEffect();
        initScrollReveal();
        initCTAButton();
        initPerformanceAnimations();
        initModelCards();
        initVideoSection();
        initGallery();
        initBookingForm();
        initFooterAnimations();
        initSpeedStreaks();
        initCustomCursor();
        initPerformanceCounters();
        
        // Add loading animation
        document.body.style.opacity = '0';
        setTimeout(() => {
            document.body.style.transition = 'opacity 0.5s ease';
            document.body.style.opacity = '1';
        }, 100);
        
        console.log('Toyota Supra website loaded with sporty animations! 🏎️');
    }

    // Start the show
    init();

    // Add resize handler for responsive adjustments
    window.addEventListener('resize', () => {
        // Recalculate parallax on resize
        initParallaxEffect();
    });

    // Add keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowDown') {
            window.scrollBy(0, 100);
        } else if (e.key === 'ArrowUp') {
            window.scrollBy(0, -100);
        }
    });

    // Performance optimization: Throttle scroll events
    function throttle(func, limit) {
        let inThrottle;
        return function() {
            const args = arguments;
            const context = this;
            if (!inThrottle) {
                func.apply(context, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        }
    }

    // Apply throttling to scroll events
    window.addEventListener('scroll', throttle(() => {
        // Optimized scroll handling
    }, 16)); // 60fps
});

// Mobile menu toggle (for responsive navigation)
document.addEventListener('DOMContentLoaded', function() {
    const mobileMenuButton = document.getElementById('mobile-menu-button');
    const mobileMenu = document.getElementById('mobile-menu');
    
    if (mobileMenuButton && mobileMenu) {
        mobileMenuButton.addEventListener('click', function() {
            const isHidden = mobileMenu.classList.contains('hidden');
            
            if (isHidden) {
                // Show mobile menu
                mobileMenu.classList.remove('hidden');
                mobileMenu.classList.add('flex', 'flex-col', 'absolute', 'top-full', 'left-0', 'w-full', 'bg-supra-dark', 'p-4', 'space-y-4', 'border-t', 'border-supra-red');
                mobileMenu.classList.remove('md:flex', 'space-x-8');
                
                // Change icon to X
                this.querySelector('i').classList.remove('fa-bars');
                this.querySelector('i').classList.add('fa-times');
            } else {
                // Hide mobile menu
                mobileMenu.classList.add('hidden');
                mobileMenu.classList.remove('flex', 'flex-col', 'absolute', 'top-full', 'left-0', 'w-full', 'bg-supra-dark', 'p-4', 'space-y-4', 'border-t', 'border-supra-red');
                mobileMenu.classList.add('md:flex', 'space-x-8');
                
                // Change icon back to bars
                this.querySelector('i').classList.remove('fa-times');
                this.querySelector('i').classList.add('fa-bars');
            }
        });
        
        // Close mobile menu when clicking on a link
        const mobileMenuLinks = mobileMenu.querySelectorAll('a');
        mobileMenuLinks.forEach(link => {
            link.addEventListener('click', function() {
                mobileMenu.classList.add('hidden');
                mobileMenu.classList.remove('flex', 'flex-col', 'absolute', 'top-full', 'left-0', 'w-full', 'bg-supra-dark', 'p-4', 'space-y-4', 'border-t', 'border-supra-red');
                mobileMenu.classList.add('md:flex', 'space-x-8');
                
                // Change icon back to bars
                mobileMenuButton.querySelector('i').classList.remove('fa-times');
                mobileMenuButton.querySelector('i').classList.add('fa-bars');
            });
        });
        
        // Close mobile menu when clicking outside
        document.addEventListener('click', function(event) {
            if (!mobileMenuButton.contains(event.target) && !mobileMenu.contains(event.target)) {
                if (!mobileMenu.classList.contains('hidden')) {
                    mobileMenu.classList.add('hidden');
                    mobileMenu.classList.remove('flex', 'flex-col', 'absolute', 'top-full', 'left-0', 'w-full', 'bg-supra-dark', 'p-4', 'space-y-4', 'border-t', 'border-supra-red');
                    mobileMenu.classList.add('md:flex', 'space-x-8');
                    
                    // Change icon back to bars
                    mobileMenuButton.querySelector('i').classList.remove('fa-times');
                    mobileMenuButton.querySelector('i').classList.add('fa-bars');
                }
            }
        });
    }
});