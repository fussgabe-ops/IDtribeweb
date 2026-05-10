/* ═══════════════════════════════════════════
   NAV — scroll state
═══════════════════════════════════════════ */
const nav = document.getElementById('nav');

const onScroll = () => {
  nav.classList.toggle('scrolled', window.scrollY > 20);
};
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

/* ═══════════════════════════════════════════
   NAV — mobile toggle
═══════════════════════════════════════════ */
const toggle  = document.querySelector('.nav__toggle');
const mobileMenu = document.querySelector('.nav__mobile');

toggle?.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
});

document.querySelectorAll('.nav__mobile-link, .nav__mobile .btn').forEach(link => {
  link.addEventListener('click', () => mobileMenu.classList.remove('open'));
});

/* ═══════════════════════════════════════════
   SCROLL ANIMATIONS — IntersectionObserver
═══════════════════════════════════════════ */
const fadeEls = document.querySelectorAll('.fade-up');

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // stagger siblings by index within their parent
        const siblings = [...entry.target.parentElement.querySelectorAll('.fade-up')];
        const idx = siblings.indexOf(entry.target);
        entry.target.style.transitionDelay = `${Math.min(idx * 80, 320)}ms`;
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
);

fadeEls.forEach(el => observer.observe(el));

/* ═══════════════════════════════════════════
   SMOOTH ANCHOR SCROLL
═══════════════════════════════════════════ */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const navH = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h'));
    const top  = target.getBoundingClientRect().top + window.scrollY - navH;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});

/* ═══════════════════════════════════════════
   CONTACT FORM — basic client-side handling
═══════════════════════════════════════════ */
const form = document.getElementById('contactForm');

form?.addEventListener('submit', (e) => {
  e.preventDefault();
  const btn = form.querySelector('button[type="submit"]');
  btn.textContent = 'Sending…';
  btn.disabled = true;

  // Simulate async submission (replace with actual endpoint)
  setTimeout(() => {
    btn.textContent = 'Request Sent! We\'ll be in touch within 1 business day.';
    btn.style.background = '#22c55e';
    form.reset();
    setTimeout(() => {
      btn.textContent = 'Book My Discovery Call';
      btn.style.background = '';
      btn.disabled = false;
    }, 5000);
  }, 1200);
});

/* ═══════════════════════════════════════════
   ACTIVE NAV LINK — highlight on scroll
═══════════════════════════════════════════ */
const sections = document.querySelectorAll('section[id]');
const navLinks  = document.querySelectorAll('.nav__links a');

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          link.style.color = link.getAttribute('href') === `#${id}` ? 'var(--white)' : '';
        });
      }
    });
  },
  { threshold: 0.4 }
);

sections.forEach(s => sectionObserver.observe(s));
