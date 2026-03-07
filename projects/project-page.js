/**
 * Project Case Study Page — Shared JS
 * Scroll reveals, nav behavior, glow effects
 * Mirrors the main script.js patterns for project pages
 */

(function () {
    'use strict';

    // =====================
    // Cursor Glow (follows mouse)
    // =====================
    const cursorGlow = document.getElementById('cursorGlow');
    let mouseX = 0, mouseY = 0;
    let glowX = 0, glowY = 0;

    if (window.matchMedia('(pointer: fine)').matches && cursorGlow) {
        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
        });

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
    let navTicking = false;

    function updateNav() {
        if (window.scrollY > 60) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
        navTicking = false;
    }

    window.addEventListener('scroll', () => {
        if (!navTicking) {
            requestAnimationFrame(updateNav);
            navTicking = true;
        }
    });

    // Initialize nav state on load
    updateNav();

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
    // Reveal on Scroll
    // =====================
    const revealElements = document.querySelectorAll('[data-reveal]');

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, i) => {
            if (entry.isIntersecting) {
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
    if (window.matchMedia('(pointer: fine)').matches) {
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
    }

    // =====================
    // Magnetic Elements
    // =====================
    if (window.matchMedia('(pointer: fine)').matches) {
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
    // Smooth Scroll for anchor links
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
    // Console Easter Egg
    // =====================
    console.log(
        '%c\u2726 Sriharsha Kondapalli',
        'font-size: 16px; font-weight: bold; color: #c8a44e; font-family: monospace;'
    );
    console.log(
        '%cProject case study page. github.com/harsha203',
        'font-size: 12px; color: #71717a; font-family: monospace;'
    );

})();
