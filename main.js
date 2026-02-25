// ══════════════════════════════════════
//  LOADING SCREEN
// ══════════════════════════════════════
window.addEventListener('DOMContentLoaded', function () {
    const loaders = ['loader-2', 'loader-4'];
    const selectedLoader = loaders[Math.floor(Math.random() * loaders.length)];
    document.getElementById(selectedLoader).classList.add('active');

    setTimeout(function () {
        const loadingScreen = document.getElementById('loading-screen');
        const mainContent   = document.getElementById('main-content');

        loadingScreen.classList.add('fade-out');
        mainContent.classList.add('show');

        setTimeout(() => { loadingScreen.style.display = 'none'; }, 500);

        initScrollAnimations();
        initCounters();
    }, 2800);
});

// ══════════════════════════════════════
//  MOUSE PARALLAX
// ══════════════════════════════════════
const bg = document.querySelector('.hero-bg');
if (bg) {
    document.addEventListener('mousemove', (e) => {
        const cx = window.innerWidth  / 2;
        const cy = window.innerHeight / 2;
        const dx = (e.clientX - cx) / cx;
        const dy = (e.clientY - cy) / cy;
        bg.style.transform = `scale(1.12) translate(${dx * 14}px, ${dy * 9}px)`;
    });
}

// ══════════════════════════════════════
//  MENU POPUP
// ══════════════════════════════════════
function openmenuPopup() {
    document.getElementById('menuPopup').classList.add('show');
    document.querySelector('.menu-btn').classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeMenu() {
    document.getElementById('menuPopup').classList.remove('show');
    document.querySelector('.menu-btn').classList.remove('active');
    document.body.style.overflow = '';
}

document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('menuPopup').addEventListener('click', function (e) {
        if (e.target === this) closeMenu();
    });
});

document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeMenu(); });

// ══════════════════════════════════════
//  FIX: Renamed from scrollTo() to goTo()
//  because scrollTo is a reserved browser
//  built-in — calling it caused a TypeError
// ══════════════════════════════════════
function goTo(id) {
    closeMenu();
    const el = document.getElementById(id);
    if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

// ══════════════════════════════════════
//  SUBJECT TABS
// ══════════════════════════════════════
function switchTab(btn, id) {
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    document.querySelectorAll('.subjects-grid').forEach(g => g.classList.add('hidden'));
    const target = document.getElementById(id + '-subjects');
    if (target) {
        target.classList.remove('hidden');
        target.querySelectorAll('.subject-card').forEach((c, i) => {
            c.style.opacity = '0';
            c.style.transform = 'translateY(20px)';
            setTimeout(() => {
                c.style.transition = 'all 0.4s ease';
                c.style.opacity = '1';
                c.style.transform = 'translateY(0)';
            }, i * 60);
        });
    }
}

// ══════════════════════════════════════
//  FAQ ACCORDION
// ══════════════════════════════════════
function toggleFaq(btn) {
    const item   = btn.parentElement;
    const answer = item.querySelector('.faq-a');
    const isOpen = item.classList.contains('open');

    document.querySelectorAll('.faq-item').forEach(f => {
        f.classList.remove('open');
        f.querySelector('.faq-a').style.maxHeight = '0';
    });

    if (!isOpen) {
        item.classList.add('open');
        answer.style.maxHeight = answer.scrollHeight + 'px';
    }
}

// ══════════════════════════════════════
//  SCROLL-TRIGGERED ANIMATIONS
// ══════════════════════════════════════
function initScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                const delay = entry.target.dataset.delay || 0;
                setTimeout(() => {
                    entry.target.classList.add('aos-visible');
                }, delay);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });

    document.querySelectorAll('[data-aos]').forEach((el) => {
        const siblings = Array.from(el.parentElement.querySelectorAll('[data-aos]'));
        const idx = siblings.indexOf(el);
        el.dataset.delay = idx * 120;
        observer.observe(el);
    });
}

// ══════════════════════════════════════
//  ANIMATED COUNTERS
// ══════════════════════════════════════
function initCounters() {
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                counterObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    document.querySelectorAll('.stat-num').forEach(el => counterObserver.observe(el));
}

function animateCounter(el) {
    const target   = parseInt(el.dataset.target, 10);
    const duration = 1800;
    const start    = performance.now();

    function step(now) {
        const elapsed  = now - start;
        const progress = Math.min(elapsed / duration, 1);
        const eased    = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.floor(eased * target).toLocaleString();
        if (progress < 1) {
            requestAnimationFrame(step);
        } else {
            el.textContent = target === 99 ? '99%' : target.toLocaleString() + '+';
        }
    }
    requestAnimationFrame(step);
}