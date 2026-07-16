/* ============================================
   AFTERMAIL — JavaScript
   Particles, animations, interactions
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
    initParticles();
    initNavbar();
    initStatsCounter();
    initStoriesCarousel();
    initScrollReveal();
    initSmoothScroll();
    initFormInteraction();
});

/* ============================================
   PARTICLE SYSTEM
   Subtle floating dots that drift like dust motes
   in an old library — very atmospheric
   ============================================ */
function initParticles() {
    const canvas = document.getElementById('particles-canvas');
    const ctx = canvas.getContext('2d');
    let particles = [];
    let animationId;

    function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }

    resize();
    window.addEventListener('resize', resize);

    class Particle {
        constructor() {
            this.reset();
        }

        reset() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 2 + 0.5;
            this.speedX = (Math.random() - 0.5) * 0.3;
            this.speedY = (Math.random() - 0.5) * 0.2 - 0.1;
            this.opacity = Math.random() * 0.4 + 0.1;
            this.fadeSpeed = Math.random() * 0.002 + 0.001;
            this.growing = Math.random() > 0.5;
            // Warm amber/gold tones
            const hue = 38 + Math.random() * 15;
            const sat = 40 + Math.random() * 30;
            const light = 55 + Math.random() * 20;
            this.color = `hsla(${hue}, ${sat}%, ${light}%, `;
        }

        update() {
            this.x += this.speedX;
            this.y += this.speedY;

            if (this.growing) {
                this.opacity += this.fadeSpeed;
                if (this.opacity >= 0.5) this.growing = false;
            } else {
                this.opacity -= this.fadeSpeed;
                if (this.opacity <= 0.05) this.growing = true;
            }

            // Wrap around
            if (this.x < -10) this.x = canvas.width + 10;
            if (this.x > canvas.width + 10) this.x = -10;
            if (this.y < -10) this.y = canvas.height + 10;
            if (this.y > canvas.height + 10) this.y = -10;
        }

        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fillStyle = this.color + this.opacity + ')';
            ctx.fill();
        }
    }

    // Create particles — fewer for performance, more for atmosphere
    const count = Math.min(80, Math.floor((canvas.width * canvas.height) / 15000));
    for (let i = 0; i < count; i++) {
        particles.push(new Particle());
    }

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(p => {
            p.update();
            p.draw();
        });
        animationId = requestAnimationFrame(animate);
    }

    animate();
}

/* ============================================
   NAVBAR
   ============================================ */
function initNavbar() {
    const navbar = document.getElementById('main-nav');
    const toggle = document.getElementById('nav-toggle');
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;

        if (currentScroll > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        lastScroll = currentScroll;
    });

    // Mobile toggle
    if (toggle) {
        toggle.addEventListener('click', () => {
            const links = document.querySelector('.nav-links');
            const cta = document.querySelector('.nav-cta');
            if (links) links.style.display = links.style.display === 'flex' ? 'none' : 'flex';
        });
    }
}

/* ============================================
   STATS COUNTER
   Animated number counting in hero section
   ============================================ */
function initStatsCounter() {
    const stats = document.querySelectorAll('.stat-number');

    const formatNumber = (num) => {
        if (num >= 1000000) {
            return (num / 1000000).toFixed(1) + 'M';
        } else if (num >= 1000) {
            return (num / 1000).toFixed(0) + 'K';
        }
        return num.toLocaleString();
    };

    const animateCounter = (element) => {
        const target = parseInt(element.dataset.target);
        const duration = 2000;
        const startTime = performance.now();

        function update(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            // Ease out cubic
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = Math.floor(eased * target);

            element.textContent = formatNumber(current);

            if (progress < 1) {
                requestAnimationFrame(update);
            } else {
                element.textContent = formatNumber(target);
            }
        }

        requestAnimationFrame(update);
    };

    // Use IntersectionObserver to trigger when visible
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    stats.forEach(stat => observer.observe(stat));
}

/* ============================================
   STORIES CAROUSEL
   Auto-rotating testimonials
   ============================================ */
function initStoriesCarousel() {
    const cards = document.querySelectorAll('.story-card');
    const navBtns = document.querySelectorAll('.story-nav-btn');
    let currentIndex = 0;
    let intervalId;

    function showStory(index) {
        cards.forEach(card => card.classList.remove('active'));
        navBtns.forEach(btn => btn.classList.remove('active'));

        cards[index].classList.add('active');
        navBtns[index].classList.add('active');
        currentIndex = index;
    }

    function nextStory() {
        const next = (currentIndex + 1) % cards.length;
        showStory(next);
    }

    function startAutoplay() {
        intervalId = setInterval(nextStory, 5000);
    }

    function stopAutoplay() {
        clearInterval(intervalId);
    }

    navBtns.forEach((btn, index) => {
        btn.addEventListener('click', () => {
            stopAutoplay();
            showStory(index);
            startAutoplay();
        });
    });

    startAutoplay();
}

/* ============================================
   SCROLL REVEAL
   Elements fade in as they enter the viewport
   ============================================ */
function initScrollReveal() {
    // Add reveal class to elements we want to animate
    const revealSelectors = [
        '.step-card',
        '.feature-card',
        '.pricing-card',
        '.section-header',
        '.cta-content'
    ];

    revealSelectors.forEach(selector => {
        document.querySelectorAll(selector).forEach((el, index) => {
            el.classList.add('reveal');
            el.style.transitionDelay = `${index * 100}ms`;
        });
    });

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

/* ============================================
   SMOOTH SCROLL
   ============================================ */
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const offset = 80; // Account for fixed nav
                const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
                window.scrollTo({ top, behavior: 'smooth' });
            }
        });
    });
}

/* ============================================
   FORM INTERACTION
   ============================================ */
function initFormInteraction() {
    const form = document.getElementById('cta-form');
    const submitBtn = document.getElementById('cta-submit');

    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = document.getElementById('cta-email').value;

            if (email) {
                // Animate button
                submitBtn.innerHTML = '<span class="btn-text">Letter incoming...</span><span class="btn-icon">✨</span>';
                submitBtn.style.pointerEvents = 'none';

                setTimeout(() => {
                    submitBtn.innerHTML = '<span class="btn-text">Check your inbox</span><span class="btn-icon">✓</span>';
                    submitBtn.style.background = 'linear-gradient(135deg, #4a9d6e, #2d7a4a)';
                }, 1500);

                setTimeout(() => {
                    submitBtn.innerHTML = '<span class="btn-text">Start Writing</span><span class="btn-icon">✉</span>';
                    submitBtn.style.background = '';
                    submitBtn.style.pointerEvents = '';
                    form.reset();
                }, 4000);
            }
        });
    }
}

/* ============================================
   YEAR ROTATION in envelope stamp
   Cycles through future years
   ============================================ */
(function initStampYear() {
    const stamp = document.querySelector('.stamp-year');
    if (!stamp) return;

    const years = [2036, 2042, 2051, 2067, 2089, 2030, 2055, 2044];
    let index = 0;

    setInterval(() => {
        stamp.style.opacity = 0;
        setTimeout(() => {
            index = (index + 1) % years.length;
            stamp.textContent = years[index];
            stamp.style.opacity = 1;
        }, 300);
    }, 3000);

    stamp.style.transition = 'opacity 0.3s ease';
})();
