// ===================================================================
// B&J Automaten GmbH – Premium JavaScript v2
// ===================================================================

document.addEventListener('DOMContentLoaded', () => {
    
    // ========== PRELOADER ==========
    const preloader = document.getElementById('preloader');
    const barFill = document.querySelector('.preloader-bar-fill');
    
    let progress = 0;
    const interval = setInterval(() => {
        progress += Math.random() * 15;
        if (progress > 100) progress = 100;
        if (barFill) barFill.style.width = `${progress}%`;
        
        if (progress === 100) {
            clearInterval(interval);
            setTimeout(() => {
                preloader.classList.add('hidden');
                setTimeout(() => { preloader.style.display = 'none'; }, 500);
                initAnimations(); // Start animations after preloader
            }, 400);
        }
    }, 100);

    // ========== CUSTOM CURSOR ==========
    const cursorDot = document.getElementById('cursorDot');
    const cursorRing = document.getElementById('cursorRing');
    
    if (window.innerWidth > 768 && cursorDot && cursorRing) {
        document.addEventListener('mousemove', (e) => {
            requestAnimationFrame(() => {
                cursorDot.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
                cursorRing.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
            });
        });

        const interactiveElements = document.querySelectorAll('a, button, input, select, textarea, .product-card');
        interactiveElements.forEach(el => {
            el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
            el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
        });
    }

    // ========== HEADER & MOBILE MENU ==========
    const header = document.getElementById('header');
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) header.classList.add('scrolled');
        else header.classList.remove('scrolled');
    }, { passive: true });

    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('open');
        });

        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                if (window.innerWidth <= 768) {
                    hamburger.classList.remove('active');
                    navMenu.classList.remove('open');
                }
            });
        });
    }

    // ========== REVEAL ANIMATIONS ==========
    function initAnimations() {
        const reveals = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const delay = entry.target.getAttribute('data-delay') || 0;
                    setTimeout(() => {
                        entry.target.classList.add('active');
                    }, delay);
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

        reveals.forEach(el => observer.observe(el));
    }

    // ========== COUNTERS ==========
    const counters = document.querySelectorAll('[data-count]');
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = parseInt(entry.target.getAttribute('data-count'));
                let current = 0;
                const increment = target / 40; // 40 frames
                
                const updateCounter = () => {
                    current += increment;
                    if (current < target) {
                        entry.target.innerText = Math.ceil(current);
                        requestAnimationFrame(updateCounter);
                    } else {
                        entry.target.innerText = target;
                    }
                };
                updateCounter();
                counterObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    counters.forEach(counter => counterObserver.observe(counter));

    // ========== BACK TO TOP & SCROLL PROGRESS ==========
    const btt = document.getElementById('btt');
    const bttCircle = document.querySelector('.btt-circle');
    
    if (btt && bttCircle) {
        window.addEventListener('scroll', () => {
            // Show/hide BTT
            if (window.scrollY > 300) btt.classList.add('visible');
            else btt.classList.remove('visible');
            
            // Update circle progress
            const scrollPercent = window.scrollY / (document.documentElement.scrollHeight - window.innerHeight);
            const drawLength = 100 * scrollPercent;
            bttCircle.style.strokeDashoffset = 100 - drawLength;
        }, { passive: true });

        btt.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // ========== ACTIVE NAV LINK UPDATER ==========
    const sections = document.querySelectorAll('section[id]');
    
    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY + 200;
        sections.forEach(section => {
            const top = section.offsetTop;
            const height = section.offsetHeight;
            const id = section.getAttribute('id');
            
            if (scrollY >= top && scrollY < top + height) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === '#' + id) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, { passive: true });

    // ========== FORM SUBMISSION SIMULATION ==========
    const form = document.getElementById('contactForm');
    const submitBtn = document.getElementById('submitBtn');
    
    if (form && submitBtn) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const originalHtml = submitBtn.innerHTML;
            
            submitBtn.innerHTML = '<span>Wird gesendet...</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="spin" style="animation: spin 1s linear infinite;"><circle cx="12" cy="12" r="10" stroke-dasharray="30" stroke-dashoffset="10"/></svg>';
            submitBtn.style.pointerEvents = 'none';
            submitBtn.style.opacity = '0.8';
            
            setTimeout(() => {
                submitBtn.innerHTML = '<span>Nachricht gesendet! ✓</span>';
                submitBtn.style.background = '#4ADE80';
                submitBtn.style.color = '#111827';
                
                setTimeout(() => {
                    submitBtn.innerHTML = originalHtml;
                    submitBtn.style = '';
                    form.reset();
                }, 3000);
            }, 1500);
        });
    }
});
