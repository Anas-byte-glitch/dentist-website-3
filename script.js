/* =============================================
   DENTAL WEBSITE - Main JavaScript
   Animations, interactions, scroll effects
   ============================================= */

// === Navbar scroll effect ===
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 20) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// === Mobile hamburger menu ===
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
if (hamburger && navLinks) {
  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    // Animate hamburger
    const spans = hamburger.querySelectorAll('span');
    if (navLinks.classList.contains('open')) {
      spans[0].style.transform = 'translateY(7px) rotate(45deg)';
      spans[1].style.opacity = '0';
      spans[2].style.transform = 'translateY(-7px) rotate(-45deg)';
    } else {
      spans[0].style.transform = '';
      spans[1].style.opacity = '';
      spans[2].style.transform = '';
    }
  });

  // Close on nav link click
  navLinks.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      hamburger.querySelectorAll('span').forEach(s => {
        s.style.transform = '';
        s.style.opacity = '';
      });
    });
  });
}

// === Scroll Reveal Animation ===
function initScrollReveal() {
  const revealElements = document.querySelectorAll('.reveal');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        // Don't unobserve - keep visible once shown
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  });

  revealElements.forEach(el => observer.observe(el));
}

// === Before/After Comparison Slider ===
function initComparisonSlider() {
  const container = document.getElementById('comparison');
  const handle = document.getElementById('compHandle');
  const beforeOverlay = container ? container.querySelector('.before-overlay') : null;

  if (!container || !handle || !beforeOverlay) return;

  let isDragging = false;

  function setPosition(x) {
    const rect = container.getBoundingClientRect();
    let pos = (x - rect.left) / rect.width;
    pos = Math.max(0.05, Math.min(0.95, pos));
    const pct = pos * 100;
    beforeOverlay.style.width = pct + '%';
    handle.style.left = pct + '%';
  }

  // Mouse events
  handle.addEventListener('mousedown', (e) => {
    isDragging = true;
    e.preventDefault();
  });
  document.addEventListener('mousemove', (e) => {
    if (isDragging) setPosition(e.clientX);
  });
  document.addEventListener('mouseup', () => { isDragging = false; });

  // Touch events
  handle.addEventListener('touchstart', (e) => {
    isDragging = true;
    e.preventDefault();
  }, { passive: false });
  document.addEventListener('touchmove', (e) => {
    if (isDragging) setPosition(e.touches[0].clientX);
  }, { passive: true });
  document.addEventListener('touchend', () => { isDragging = false; });

  // Click on container to jump
  container.addEventListener('click', (e) => {
    setPosition(e.clientX);
  });
}

// === Appointment Form ===
function initAppointmentForm() {
  const form = document.getElementById('appointmentForm');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = form.querySelector('.btn-submit');
    btn.textContent = '✓';
    btn.style.background = '#22C55E';

    // Show success message
    const msg = document.createElement('p');
    msg.textContent = 'Thank you! We\'ll be in touch shortly.';
    msg.style.cssText = 'color:rgba(255,255,255,0.9);font-size:14px;margin-top:12px;text-align:center;';
    form.parentNode.insertBefore(msg, form.nextSibling);

    setTimeout(() => {
      btn.textContent = '→';
      btn.style.background = '';
      form.reset();
      if (msg.parentNode) msg.parentNode.removeChild(msg);
    }, 3000);
  });
}

// === Active nav link based on scroll ===
function initActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navLinks.forEach(link => {
          link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });
      }
    });
  }, { threshold: 0.4 });

  sections.forEach(s => observer.observe(s));
}

// === Card hover tilt effect ===
function initCardTilt() {
  const cards = document.querySelectorAll('.service-card, .team-card, .testimonial-card');
  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `translateY(-4px) rotateX(${-y * 4}deg) rotateY(${x * 4}deg)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
}

// === Smooth counter animation (stats) ===
function animateCounter(el, target, duration = 1500) {
  let start = 0;
  const step = target / (duration / 16);
  const timer = setInterval(() => {
    start += step;
    if (start >= target) {
      el.textContent = target;
      clearInterval(timer);
    } else {
      el.textContent = Math.floor(start);
    }
  }, 16);
}

// === Parallax on hero ===
function initParallax() {
  const hero = document.querySelector('.hero');
  if (!hero) return;

  window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    const heroImg = hero.querySelector('.hero-img');
    if (heroImg && scrolled < window.innerHeight) {
      heroImg.style.transform = `translateY(${scrolled * 0.15}px)`;
    }
  }, { passive: true });
}

// === Init all ===
document.addEventListener('DOMContentLoaded', () => {
  initScrollReveal();
  initComparisonSlider();
  initAppointmentForm();
  initActiveNav();
  initCardTilt();
  initParallax();
});