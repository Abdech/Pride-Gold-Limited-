// ===== Board clock =====
function updateClock(){
  const el = document.getElementById('boardClock');
  if(!el) return;
  const now = new Date();
  const h = String(now.getHours()).padStart(2,'0');
  const m = String(now.getMinutes()).padStart(2,'0');
  el.textContent = `${h}:${m} WAT`;
}
updateClock();
setInterval(updateClock, 1000 * 30);

// ===== Board row flash-in on load (split-flap feel) =====
window.addEventListener('DOMContentLoaded', () => {
  const rows = document.querySelectorAll('.board-row[data-flap]');
  rows.forEach((row, i) => {
    setTimeout(() => row.classList.add('flash'), 900 + i * 220);
  });
});

// ===== Hero pop-in sequence (plays once, on load, not scroll-based) =====
window.addEventListener('DOMContentLoaded', () => {
  const items = document.querySelectorAll('.hero-pop .pop-item');
  items.forEach((el, i) => {
    setTimeout(() => el.classList.add('in'), 120 + i * 140);
  });
});

// ===== Nav hamburger =====
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
if(hamburger && navLinks){
  hamburger.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');
    hamburger.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  navLinks.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      navLinks.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
    });
  });
}

// ===== Staggered "pop" reveal for grids (values, services, team, gates, badges) =====
function popInStagger(container, stepMs = 90){
  const kids = container.querySelectorAll('.reveal');
  kids.forEach((el, i) => {
    el.style.transitionDelay = `${i * stepMs}ms`;
    el.classList.add('in');
  });
}

const staggerContainers = document.querySelectorAll('[data-stagger]');
if('IntersectionObserver' in window){
  const staggerIO = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        popInStagger(entry.target);
        staggerIO.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  staggerContainers.forEach(el => staggerIO.observe(el));
} else {
  staggerContainers.forEach(el => popInStagger(el, 0));
}

// ===== Scroll reveal for standalone (non-grid) elements =====
const soloReveal = document.querySelectorAll('.reveal');
const soloEls = Array.from(soloReveal).filter(el => !el.closest('[data-stagger]'));
if('IntersectionObserver' in window){
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        entry.target.classList.add('in');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  soloEls.forEach(el => io.observe(el));
} else {
  soloEls.forEach(el => el.classList.add('in'));
}

// ===== Gate (division) switching — re-pops the panel's content each time =====
const gates = document.querySelectorAll('.gate');
const panels = document.querySelectorAll('.gate-panel');
gates.forEach(gate => {
  gate.addEventListener('click', () => {
    const target = gate.dataset.gate;
    gates.forEach(g => { g.classList.remove('active'); g.setAttribute('aria-selected','false'); });
    panels.forEach(p => p.classList.remove('active'));
    gate.classList.add('active');
    gate.setAttribute('aria-selected','true');
    const panel = document.getElementById(`panel-${target}`);
    if(panel){
      panel.classList.add('active');
      panel.querySelectorAll('[data-stagger]').forEach(grid => {
        grid.querySelectorAll('.reveal').forEach(el => el.classList.remove('in'));
        void grid.offsetWidth;
        popInStagger(grid, 70);
      });
    }
  });
});

// ===== Nav background on scroll =====
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.style.boxShadow = window.scrollY > 40 ? '0 10px 30px -16px rgba(14,26,58,.35)' : 'none';
});

// ===== Contact form (front-end only) =====
const contactForm = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');
if(contactForm){
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    formSuccess.classList.add('show');
    contactForm.reset();
    setTimeout(() => formSuccess.classList.remove('show'), 5000);
  });
}
