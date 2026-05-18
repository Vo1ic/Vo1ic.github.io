/* ===== CURSOR ===== */
const cursor = document.getElementById('cursor');
const trail = document.getElementById('cursor-trail');
let mx = 0, my = 0, tx = 0, ty = 0;
document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY;
  cursor.style.left = mx + 'px'; cursor.style.top = my + 'px'; });
(function animTrail() {
  tx += (mx - tx) * .15; ty += (my - ty) * .15;
  trail.style.left = tx + 'px'; trail.style.top = ty + 'px';
  requestAnimationFrame(animTrail);
})();
document.querySelectorAll('a,button,.skill-card,.service-item').forEach(el => {
  el.addEventListener('mouseenter', () => { cursor.style.transform = 'translate(-50%,-50%) scale(2.5)';
    cursor.style.borderColor = '#7b00ff'; trail.style.transform = 'translate(-50%,-50%) scale(1.5)'; });
  el.addEventListener('mouseleave', () => { cursor.style.transform = 'translate(-50%,-50%) scale(1)';
    cursor.style.borderColor = '#00ff41'; trail.style.transform = 'translate(-50%,-50%) scale(1)'; });
});

/* ===== NAVBAR SCROLL ===== */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
});

/* ===== PARTICLES ===== */
const pCont = document.getElementById('particles');
for (let i = 0; i < 40; i++) {
  const p = document.createElement('div');
  p.className = 'particle';
  const x = Math.random() * 100;
  const dur = 8 + Math.random() * 12;
  const delay = Math.random() * 10;
  const dx = (Math.random() - .5) * 80;
  p.style.cssText = `left:${x}%;bottom:-10px;animation-duration:${dur}s;animation-delay:${delay}s;--dx:${dx}px;`;
  pCont.appendChild(p);
}

/* ===== TYPEWRITER ===== */
const roles = ['Frontend Developer', 'AI Automation Specialist', 'CyberSec Enthusiast', 'CTF Player'];
let ri = 0, ci = 0, deleting = false;
const tw = document.getElementById('typewriter');
function typeWrite() {
  const word = roles[ri];
  if (!deleting) {
    tw.textContent = word.slice(0, ++ci);
    if (ci === word.length) { deleting = true; setTimeout(typeWrite, 1800); return; }
    setTimeout(typeWrite, 70 + Math.random() * 40);
  } else {
    tw.textContent = word.slice(0, --ci);
    if (ci === 0) { deleting = false; ri = (ri + 1) % roles.length; setTimeout(typeWrite, 400); return; }
    setTimeout(typeWrite, 40);
  }
}
setTimeout(typeWrite, 1200);

/* ===== HERO PRE-TEXT ===== */
const preLines = ['LOADING PROFILE...', 'DECRYPTING DATA...', 'ACCESS GRANTED.'];
const preEl = document.getElementById('pre-text');
let pli = 0;
function cyclePre() {
  preEl.textContent = preLines[pli % preLines.length];
  pli++;
  if (pli < preLines.length) setTimeout(cyclePre, 700);
}
setTimeout(cyclePre, 300);

/* ===== COUNTER ANIMATION ===== */
function animateCount(el) {
  const target = +el.dataset.target;
  let cur = 0;
  const step = Math.ceil(target / 50);
  const interval = setInterval(() => {
    cur = Math.min(cur + step, target);
    el.textContent = cur;
    if (cur >= target) clearInterval(interval);
  }, 30);
}
const statNums = document.querySelectorAll('.stat-num');
const statsObs = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { animateCount(e.target); statsObs.unobserve(e.target); } });
}, { threshold: .5 });
statNums.forEach(el => statsObs.observe(el));

/* ===== SKILL BARS ===== */
const bars = document.querySelectorAll('.bar-fill');
const barObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.style.width = e.target.dataset.width + '%';
      barObs.unobserve(e.target);
    }
  });
}, { threshold: .3 });
bars.forEach(b => barObs.observe(b));

/* ===== CARD ENTRANCE ===== */
const cards = document.querySelectorAll('.skill-card, .service-item');
cards.forEach((c, i) => {
  c.style.opacity = '0';
  c.style.transform = 'translateY(30px)';
  c.style.transition = `opacity .6s ease ${i * .1}s, transform .6s ease ${i * .1}s`;
});
const cardObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.style.opacity = '1';
      e.target.style.transform = 'translateY(0)';
      cardObs.unobserve(e.target);
    }
  });
}, { threshold: .15 });
cards.forEach(c => cardObs.observe(c));

/* ===== PARALLAX HERO ===== */
window.addEventListener('scroll', () => {
  const hero = document.querySelector('.hero-content');
  const grid = document.querySelector('.hero-grid-bg');
  if (!hero) return;
  const y = window.scrollY;
  hero.style.transform = `translateY(${y * .25}px)`;
  hero.style.opacity = Math.max(0, 1 - y / 600);
  if (grid) grid.style.transform = `translateY(${y * .1}px)`;
});

/* ===== ORDER FORM ===== */
const form = document.getElementById('order-form');
const successEl = document.getElementById('form-success');
const submitBtn = document.getElementById('btn-submit');
const submitText = submitBtn ? submitBtn.querySelector('.submit-text') : null;

if (form) {
  form.addEventListener('submit', function(e) {
    e.preventDefault();
    const name = document.getElementById('client-name').value.trim();
    const contact = document.getElementById('client-contact').value.trim();
    const task = document.getElementById('task-desc').value.trim();
    if (!name || !contact || !task) {
      [document.getElementById('client-name'), document.getElementById('client-contact'), document.getElementById('task-desc')]
        .forEach(f => { if (!f.value.trim()) { f.style.borderColor = '#ff0040'; f.style.boxShadow = '0 0 10px rgba(255,0,64,.3)'; } });
      return;
    }
    if (submitText) submitText.textContent = 'ENCRYPTING...';
    submitBtn.disabled = true;
    setTimeout(() => {
      form.style.display = 'none';
      successEl.classList.add('active');
    }, 1200);
  });

  ['client-name','client-contact','task-desc'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('input', () => {
      el.style.borderColor = '';
      el.style.boxShadow = '';
    });
  });
}

/* ===== NAV SMOOTH + ACTIVE ===== */
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section, footer');
const secObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      navLinks.forEach(l => l.style.color = '');
      const active = document.querySelector(`.nav-link[href="#${e.target.id}"]`);
      if (active) { active.style.color = '#00ff41'; active.style.textShadow = '0 0 10px #00ff41'; }
    }
  });
}, { threshold: .4 });
sections.forEach(s => secObs.observe(s));

navLinks.forEach(l => l.addEventListener('click', function(e) {
  e.preventDefault();
  const target = document.querySelector(this.getAttribute('href'));
  if (target) target.scrollIntoView({ behavior: 'smooth' });
}));
document.querySelector('.btn-primary')?.addEventListener('click', e => {
  e.preventDefault();
  document.querySelector('#skills').scrollIntoView({ behavior: 'smooth' });
});
document.querySelector('.btn-secondary')?.addEventListener('click', e => {
  e.preventDefault();
  document.querySelector('#contact').scrollIntoView({ behavior: 'smooth' });
});
