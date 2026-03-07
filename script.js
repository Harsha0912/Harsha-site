/**
 * Sriharsha Kondapalli — Portfolio
 * Reactive, sleek interactivity
 */

(function () {
    'use strict';

    const hasFinePointer = window.matchMedia('(pointer: fine)').matches;

    // =====================
    // Cursor Glow (follows mouse)
    // =====================
    const cursorGlow = document.getElementById('cursorGlow');
    let mouseX = 0, mouseY = 0;
    let glowX = 0, glowY = 0;

    if (hasFinePointer && cursorGlow) {
        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
        });

        // Smooth follow with lerp
        function animateGlow() {
            glowX += (mouseX - glowX) * 0.08;
            glowY += (mouseY - glowY) * 0.08;
            cursorGlow.style.left = glowX + 'px';
            cursorGlow.style.top = glowY + 'px';
            requestAnimationFrame(animateGlow);
        }
        animateGlow();
    }

    // =====================
    // Navbar Scroll Effect
    // =====================
    const nav = document.getElementById('nav');

    function updateNav() {
        if (window.scrollY > 60) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
    }

    // =====================
    // Mobile Hamburger Menu
    // =====================
    const hamburger = document.getElementById('hamburger');
    const mobileOverlay = document.getElementById('mobileOverlay');

    if (hamburger && mobileOverlay) {
        hamburger.addEventListener('click', () => {
            const isOpen = mobileOverlay.classList.toggle('open');
            hamburger.classList.toggle('active');
            hamburger.setAttribute('aria-expanded', isOpen);
            document.body.style.overflow = isOpen ? 'hidden' : '';
        });

        mobileOverlay.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                mobileOverlay.classList.remove('open');
                hamburger.classList.remove('active');
                hamburger.setAttribute('aria-expanded', 'false');
                document.body.style.overflow = '';
            });
        });
    }

    // =====================
    // Smooth Scroll
    // =====================
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const target = document.querySelector(link.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

    // =====================
    // Reveal on Scroll
    // =====================
    const revealElements = document.querySelectorAll('[data-reveal]');

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, i) => {
            if (entry.isIntersecting) {
                // Add staggered delay based on element's position in viewport batch
                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, i * 80);
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.12,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // =====================
    // Glow Card Effect (mouse-tracking gradient border)
    // =====================
    if (hasFinePointer) {
        const glowCards = document.querySelectorAll('.glow-card');

        glowCards.forEach(card => {
            const glowBorder = card.querySelector('.glow-border');
            if (!glowBorder) return;

            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;

                glowBorder.style.background = `radial-gradient(300px circle at ${x}px ${y}px, rgba(200, 164, 78, 0.12), transparent 60%)`;
            });

            card.addEventListener('mouseleave', () => {
                glowBorder.style.background = 'transparent';
            });
        });

        // =====================
        // Bento Card 3D Tilt
        // =====================
        const bentoCards = document.querySelectorAll('.bento-card');

        bentoCards.forEach(card => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                const cx = rect.width / 2;
                const cy = rect.height / 2;
                const rx = ((y - cy) / cy) * -2.5;
                const ry = ((x - cx) / cx) * 2.5;

                card.style.transform = `perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg) scale(1.01)`;
            });

            card.addEventListener('mouseleave', () => {
                card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)';
                card.style.transition = 'transform 0.5s cubic-bezier(0.4, 0, 0.2, 1)';
            });

            card.addEventListener('mouseenter', () => {
                card.style.transition = 'transform 0.1s ease-out';
            });
        });
    }

    // =====================
    // Magnetic Elements
    // =====================
    if (hasFinePointer) {
        const magneticElements = document.querySelectorAll('[data-magnetic]');

        magneticElements.forEach(el => {
            el.addEventListener('mousemove', (e) => {
                const rect = el.getBoundingClientRect();
                const x = e.clientX - rect.left - rect.width / 2;
                const y = e.clientY - rect.top - rect.height / 2;
                const strength = el.tagName === 'SPAN' ? 0.3 : 0.2;

                el.style.transform = `translate(${x * strength}px, ${y * strength}px)`;
            });

            el.addEventListener('mouseleave', () => {
                el.style.transform = 'translate(0, 0)';
                el.style.transition = 'transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)';
            });

            el.addEventListener('mouseenter', () => {
                el.style.transition = 'transform 0.15s ease-out';
            });
        });
    }

    // =====================
    // Marquee Pause on Hover
    // =====================
    const statsBar = document.querySelector('.stats-bar');
    const statsTrack = document.querySelector('.stats-track');

    if (statsBar && statsTrack) {
        statsBar.addEventListener('mouseenter', () => {
            statsTrack.style.animationPlayState = 'paused';
        });
        statsBar.addEventListener('mouseleave', () => {
            statsTrack.style.animationPlayState = 'running';
        });
    }

    // =====================
    // Counter Animation (for stats)
    // =====================
    const counterElements = document.querySelectorAll('[data-count]');
    let countersDone = false;

    function animateCounters() {
        if (countersDone) return;
        countersDone = true;

        counterElements.forEach(el => {
            const target = parseFloat(el.dataset.count);
            const isFloat = target % 1 !== 0;
            const duration = 1200;
            const start = performance.now();

            function update(now) {
                const elapsed = now - start;
                const progress = Math.min(elapsed / duration, 1);
                // Ease out cubic
                const eased = 1 - Math.pow(1 - progress, 3);
                const current = eased * target;

                if (isFloat) {
                    el.textContent = current.toFixed(2);
                } else {
                    el.textContent = Math.floor(current) + '+';
                }

                if (progress < 1) {
                    requestAnimationFrame(update);
                } else {
                    if (isFloat) {
                        el.textContent = target.toFixed(2);
                    } else {
                        el.textContent = Math.floor(target) + '+';
                    }
                }
            }

            requestAnimationFrame(update);
        });
    }

    // Trigger counters when stats bar enters viewport
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounters();
                statsObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    if (statsBar) {
        statsObserver.observe(statsBar);
    }

    // =====================
    // Parallax on Sections (subtle)
    // =====================
    const parallaxSections = document.querySelectorAll('.section');

    function updateParallax() {
        const vh = window.innerHeight;

        parallaxSections.forEach(section => {
            const rect = section.getBoundingClientRect();
            const center = rect.top + rect.height / 2;
            const distFromCenter = (center - vh / 2) / vh;
            const label = section.querySelector('.section-label');

            if (label && Math.abs(distFromCenter) < 1) {
                label.style.transform = `translateX(${distFromCenter * -8}px)`;
            }
        });
    }

    // =====================
    // Active Nav Highlight
    // =====================
    const sections = document.querySelectorAll('.section, .hero');
    const navLinks = document.querySelectorAll('.nav-links a');
    let currentActiveId = null;

    function updateActiveNav() {
        const sy = window.scrollY + 200;
        let newActiveId = null;

        for (let i = sections.length - 1; i >= 0; i--) {
            const section = sections[i];
            if (sy >= section.offsetTop) {
                newActiveId = section.getAttribute('id');
                break;
            }
        }

        if (newActiveId !== currentActiveId) {
            navLinks.forEach(link => {
                link.classList.toggle('active', link.getAttribute('href') === `#${newActiveId}`);
            });
            currentActiveId = newActiveId;
        }
    }

    // =====================
    // Unified Scroll Handler
    // =====================
    let scrollTicking = false;

    window.addEventListener('scroll', () => {
        if (!scrollTicking) {
            requestAnimationFrame(() => {
                updateNav();
                updateParallax();
                updateActiveNav();
                scrollTicking = false;
            });
            scrollTicking = true;
        }
    });

    // =====================
    // Console Easter Egg
    // =====================
    console.log(
        '%c✦ Sriharsha Kondapalli',
        'font-size: 16px; font-weight: bold; color: #c8a44e; font-family: monospace;'
    );
    console.log(
        '%cLooking at the source? Nice. github.com/harsha203',
        'font-size: 12px; color: #71717a; font-family: monospace;'
    );

})();