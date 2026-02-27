/* ══════════════════════════════════════════
   ALEX MERCER PORTFOLIO — script.js
══════════════════════════════════════════ */

/* ─── LOADER ─────────────────────────────── */
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('loader').classList.add('hidden');
    // trigger hero reveals after load
    document.querySelectorAll('.hero .reveal').forEach((el, i) => {
      setTimeout(() => el.classList.add('visible'), i * 120);
    });
  }, 1600);
});

/* ─── CUSTOM CURSOR ─────────────────────── */
const cursor   = document.getElementById('cursor');
const follower = document.getElementById('cursorFollower');
let mouseX = 0, mouseY = 0;
let fX = 0, fY = 0;

document.addEventListener('mousemove', e => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  cursor.style.left = mouseX + 'px';
  cursor.style.top  = mouseY + 'px';
});

(function animFollower() {
  fX += (mouseX - fX) * 0.12;
  fY += (mouseY - fY) * 0.12;
  follower.style.left = fX + 'px';
  follower.style.top  = fY + 'px';
  requestAnimationFrame(animFollower);
})();

// hide cursor when leaving window
document.addEventListener('mouseleave', () => {
  cursor.style.opacity   = '0';
  follower.style.opacity = '0';
});
document.addEventListener('mouseenter', () => {
  cursor.style.opacity   = '1';
  follower.style.opacity = '0.6';
});

/* ─── NAV SCROLL ─────────────────────────── */
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 60);
});

/* ─── MOBILE MENU ────────────────────────── */
const burger     = document.getElementById('navBurger');
const mobileMenu = document.getElementById('mobileMenu');
let menuOpen = false;

burger.addEventListener('click', () => {
  menuOpen = !menuOpen;
  mobileMenu.classList.toggle('open', menuOpen);
  const spans = burger.querySelectorAll('span');
  if (menuOpen) {
    spans[0].style.transform = 'translateY(7.5px) rotate(45deg)';
    spans[1].style.transform = 'translateY(-7.5px) rotate(-45deg)';
  } else {
    spans[0].style.transform = '';
    spans[1].style.transform = '';
  }
});

document.querySelectorAll('.mob-link').forEach(link => {
  link.addEventListener('click', () => {
    menuOpen = false;
    mobileMenu.classList.remove('open');
    const spans = burger.querySelectorAll('span');
    spans[0].style.transform = '';
    spans[1].style.transform = '';
  });
});

/* ─── INTERSECTION OBSERVER — REVEALS ───── */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.reveal').forEach(el => {
  // skip hero (handled after loader)
  if (!el.closest('.hero')) revealObserver.observe(el);
});

/* ─── SKILL BARS ─────────────────────────── */
const barObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.bar-fill').forEach(fill => {
        const w = fill.getAttribute('data-w');
        setTimeout(() => { fill.style.width = w + '%'; }, 200);
      });
      barObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });

document.querySelectorAll('.skill-group').forEach(g => barObserver.observe(g));

/* ─── COUNTER ANIMATION ──────────────────── */
function animateCounter(el, target, duration = 1800) {
  const start = performance.now();
  const update = (now) => {
    const t = Math.min((now - start) / duration, 1);
    const ease = t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
    el.textContent = Math.round(ease * target);
    if (t < 1) requestAnimationFrame(update);
    else el.textContent = target;
  };
  requestAnimationFrame(update);
}

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.stat-num').forEach(num => {
        animateCounter(num, +num.getAttribute('data-target'));
      });
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

const heroAside = document.querySelector('.hero-aside');
if (heroAside) counterObserver.observe(heroAside);

/* ─── TESTIMONIAL SLIDER ─────────────────── */
const slides    = document.querySelectorAll('.testimonial');
const dots      = document.querySelectorAll('.t-dot');
let current     = 0;
let autoplay;

function goToSlide(idx) {
  slides[current].classList.remove('active');
  dots[current].classList.remove('active');
  current = idx;
  slides[current].classList.add('active');
  dots[current].classList.add('active');
}

function nextSlide() {
  goToSlide((current + 1) % slides.length);
}

function startAutoplay() {
  autoplay = setInterval(nextSlide, 5000);
}

dots.forEach(dot => {
  dot.addEventListener('click', () => {
    clearInterval(autoplay);
    goToSlide(+dot.getAttribute('data-idx'));
    startAutoplay();
  });
});

startAutoplay();

/* ─── CONTACT FORM ───────────────────────── */
document.getElementById('contactForm').addEventListener('submit', function(e) {
  e.preventDefault();
  const fields = ['name', 'email', 'message'];
  let valid = true;

  fields.forEach(id => {
    const input = document.getElementById(id);
    if (!input.value.trim()) {
      input.classList.add('error');
      valid = false;
    } else {
      input.classList.remove('error');
    }
  });

  const emailInput = document.getElementById('email');
  if (emailInput.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.value)) {
    emailInput.classList.add('error');
    valid = false;
  }

  if (!valid) return;

  // Simulate send
  const btn = this.querySelector('.btn-submit');
  const span = btn.querySelector('.btn-text');
  span.textContent = 'Sending…';
  btn.disabled = true;
  btn.style.opacity = '0.6';

  setTimeout(() => {
    btn.style.display = 'none';
    document.getElementById('formSuccess').classList.add('show');
    this.reset();
  }, 1600);
});

// remove error state on typing
document.querySelectorAll('.form-field input, .form-field textarea').forEach(el => {
  el.addEventListener('input', () => el.classList.remove('error'));
});

/* ─── SMOOTH SCROLL FOR NAV LINKS ────────── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

/* ─── ACTIVE NAV LINK ON SCROLL ──────────── */
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
  const scrollPos = window.scrollY + 100;
  sections.forEach(section => {
    const top    = section.offsetTop;
    const height = section.offsetHeight;
    const id     = section.getAttribute('id');
    const link   = document.querySelector(`.nav-link[href="#${id}"]`);
    if (link) {
      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach(l => l.style.opacity = '0.55');
        link.style.opacity = '1';
      }
    }
  });
}, { passive: true });

/* ─── PARALLAX HERO BG TEXT ──────────────── */
const heroBgText = document.querySelector('.hero-bg-text');
window.addEventListener('scroll', () => {
  if (heroBgText) {
    const y = window.scrollY;
    heroBgText.style.transform = `translateY(${y * 0.3}px)`;
  }
}, { passive: true });

/* ─── PROJECT CARD TILT ──────────────────── */
document.querySelectorAll('.project-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width  - 0.5;
    const y = (e.clientY - rect.top)  / rect.height - 0.5;
    card.style.transform = `translateY(-8px) rotateX(${-y * 4}deg) rotateY(${x * 4}deg)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
    card.style.transition = 'transform 0.5s cubic-bezier(0.16,1,0.3,1), box-shadow 0.4s';
  });
  card.addEventListener('mouseenter', () => {
    card.style.transition = 'transform 0.1s, box-shadow 0.4s';
  });
});

/* ─── CONSOLE EASTER EGG ─────────────────── */
console.log('%c👋 Hey there!', 'font-size:24px; font-family: serif; font-weight: bold; color: #c8694a;');
console.log('%cIf you can read this, you might be a developer too. Let\'s connect! → alex@mercer.dev', 'font-size:13px; color: #8a8070;');