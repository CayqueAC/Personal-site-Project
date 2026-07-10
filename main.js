/* ════════════════════════════════════════════════
   PORTFOLIO — MAIN.JS
   Particles, typing effect, scroll animations, etc.
   ════════════════════════════════════════════════ */

'use strict';

// ─── CURSOR GLOW ────────────────────────────────
const cursorGlow = document.getElementById('cursorGlow');
document.addEventListener('mousemove', e => {
  cursorGlow.style.left = (e.clientX - 200) + 'px';
  cursorGlow.style.top  = (e.clientY - 200) + 'px';
});

// ─── NAVBAR SCROLL EFFECT ───────────────────────
const navbar = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
  highlightActiveNav();
});

function highlightActiveNav() {
  const scrollPos = window.scrollY + 100;
  sections.forEach(section => {
    const top    = section.offsetTop;
    const height = section.offsetHeight;
    const id     = section.getAttribute('id');
    if (scrollPos >= top && scrollPos < top + height) {
      navLinks.forEach(l => l.classList.remove('active'));
      const activeLink = document.querySelector(`.nav-link[href="#${id}"]`);
      if (activeLink) activeLink.classList.add('active');
    }
  });
}

// ─── HAMBURGER MENU ─────────────────────────────
const hamburger  = document.getElementById('hamburger');
const mobileMenu = document.getElementById('navLinks');
hamburger.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
  const bars = hamburger.querySelectorAll('span');
  if (mobileMenu.classList.contains('open')) {
    bars[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
    bars[1].style.opacity   = '0';
    bars[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
  } else {
    bars.forEach(b => { b.style.transform = ''; b.style.opacity = ''; });
  }
});
mobileMenu.querySelectorAll('a').forEach(a =>
  a.addEventListener('click', () => {
    mobileMenu.classList.remove('open');
    hamburger.querySelectorAll('span').forEach(b => { b.style.transform = ''; b.style.opacity = ''; });
  })
);

// ─── TYPING EFFECT ───────────────────────────────
const words   = ['Fullstack Dev', 'JS Engineer', 'TypeScript Dev', 'Python Dev', 'React Builder'];
const typedEl = document.getElementById('typedText');
let wIdx = 0, cIdx = 0, deleting = false;

function type() {
  const current = words[wIdx];
  if (!deleting) {
    typedEl.textContent = current.slice(0, ++cIdx);
    if (cIdx === current.length) { deleting = true; return setTimeout(type, 1800); }
  } else {
    typedEl.textContent = current.slice(0, --cIdx);
    if (cIdx === 0) { deleting = false; wIdx = (wIdx + 1) % words.length; }
  }
  setTimeout(type, deleting ? 60 : 100);
}
type();

// ─── CODE WINDOW ANIMATION ──────────────────────
const codeLines = [
  { html: '<span class="cmt">// portfolio.ts — Junior Fullstack Dev</span>' },
  { html: '' },
  { html: '<span class="kw">interface</span> <span class="type">Developer</span> {' },
  { html: '  name:   <span class="type">string</span>;' },
  { html: '  role:   <span class="type">string</span>;' },
  { html: '  skills: <span class="type">string[]</span>;' },
  { html: '  open:   <span class="type">boolean</span>;' },
  { html: '}' },
  { html: '' },
  { html: '<span class="kw">const</span> <span class="fn">me</span>: <span class="type">Developer</span> = {' },
  { html: '  name:   <span class="str">"Your Name"</span>,' },
  { html: '  role:   <span class="str">"Junior Fullstack"</span>,' },
  { html: '  skills: [<span class="str">"JS"</span>, <span class="str">"TS"</span>, <span class="str">"Python"</span>],' },
  { html: '  open:   <span class="kw">true</span>,' },
  { html: '};' },
  { html: '' },
  { html: '<span class="fn">console</span>.<span class="fn">log</span>(<span class="str">"Let\'s build something! 🚀"</span>);' },
];

const codeBlock = document.getElementById('codeBlock');
let lineIdx = 0;

function typeCode() {
  if (lineIdx >= codeLines.length) return;
  const line = document.createElement('div');
  line.innerHTML = codeLines[lineIdx].html || '&nbsp;';
  codeBlock.appendChild(line);
  lineIdx++;
  setTimeout(typeCode, 120);
}
setTimeout(typeCode, 800);

// ─── PARTICLE CANVAS ────────────────────────────
const canvas = document.getElementById('particleCanvas');
const ctx    = canvas.getContext('2d');
let W, H, particles = [];

function resizeCanvas() {
  W = canvas.width  = window.innerWidth;
  H = canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

class Particle {
  constructor() { this.reset(); }
  reset() {
    this.x  = Math.random() * W;
    this.y  = Math.random() * H;
    this.vx = (Math.random() - 0.5) * 0.4;
    this.vy = (Math.random() - 0.5) * 0.4;
    this.r  = Math.random() * 1.5 + 0.5;
    const palettes = ['rgba(129,140,248,', 'rgba(6,182,212,', 'rgba(244,114,182,'];
    this.color = palettes[Math.floor(Math.random() * palettes.length)];
    this.alpha = Math.random() * 0.5 + 0.1;
  }
  update() {
    this.x += this.vx;
    this.y += this.vy;
    if (this.x < 0 || this.x > W || this.y < 0 || this.y > H) this.reset();
  }
  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
    ctx.fillStyle = this.color + this.alpha + ')';
    ctx.fill();
  }
}

for (let i = 0; i < 120; i++) particles.push(new Particle());

function drawConnections() {
  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const dx = particles[i].x - particles[j].x;
      const dy = particles[i].y - particles[j].y;
      const d  = Math.sqrt(dx * dx + dy * dy);
      if (d < 100) {
        ctx.beginPath();
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(particles[j].x, particles[j].y);
        ctx.strokeStyle = `rgba(129,140,248,${0.06 * (1 - d / 100)})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    }
  }
}

function animateParticles() {
  ctx.clearRect(0, 0, W, H);
  particles.forEach(p => { p.update(); p.draw(); });
  drawConnections();
  requestAnimationFrame(animateParticles);
}
animateParticles();

// ─── SCROLL REVEAL ───────────────────────────────
const revealEls = document.querySelectorAll(
  '.section-header, .about-grid, .skill-card, .project-card, .contact-grid, .highlight-item'
);

revealEls.forEach((el, i) => {
  el.classList.add('reveal');
  el.style.transitionDelay = `${(i % 4) * 0.1}s`;
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.12 });

revealEls.forEach(el => revealObserver.observe(el));

// ─── SKILL BAR ANIMATION ────────────────────────
const skillFills = document.querySelectorAll('.skill-fill');
const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const fill = entry.target;
      setTimeout(() => {
        fill.style.width = fill.dataset.width + '%';
      }, 200);
      skillObserver.unobserve(fill);
    }
  });
}, { threshold: 0.5 });
skillFills.forEach(f => skillObserver.observe(f));

// ─── SKILL CATEGORY FILTER ──────────────────────
const catBtns   = document.querySelectorAll('.skill-cat-btn');
const skillCards = document.querySelectorAll('.skill-card');

catBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    catBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const cat = btn.dataset.cat;
    skillCards.forEach(card => {
      const cats = card.dataset.cat || '';
      if (cat === 'all' || cats.includes(cat)) {
        card.style.display = 'flex';
        card.classList.remove('hidden');
      } else {
        card.style.display = 'none';
      }
    });
    // Re-trigger bar animations for visible cards
    document.querySelectorAll('.skill-card:not([style*="none"]) .skill-fill').forEach(f => {
      f.style.width = f.dataset.width + '%';
    });
  });
});

// ─── CONTACT FORM ───────────────────────────────
const contactForm = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');
const btnSend     = document.getElementById('btnSendMessage');

contactForm.addEventListener('submit', e => {
  e.preventDefault();
  const name    = document.getElementById('inputName').value.trim();
  const email   = document.getElementById('inputEmail').value.trim();
  const message = document.getElementById('inputMessage').value.trim();
  if (!name || !email || !message) {
    [
      document.getElementById('inputName'),
      document.getElementById('inputEmail'),
      document.getElementById('inputMessage')
    ].forEach(el => {
      if (!el.value.trim()) {
        el.style.borderColor = '#f87171';
        setTimeout(() => el.style.borderColor = '', 2000);
      }
    });
    return;
  }
  // Simulate sending
  const btnText = btnSend.querySelector('.btn-text');
  btnText.textContent = 'Sending…';
  btnSend.disabled = true;
  setTimeout(() => {
    btnText.textContent = 'Send Message';
    btnSend.disabled = false;
    contactForm.reset();
    formSuccess.classList.add('show');
    setTimeout(() => formSuccess.classList.remove('show'), 5000);
  }, 1500);
});

// Remove red outline on input
document.querySelectorAll('.form-group input, .form-group textarea').forEach(el => {
  el.addEventListener('input', () => { el.style.borderColor = ''; });
});

// ─── SMOOTH ACTIVE NAV ON LOAD ───────────────────
highlightActiveNav();
