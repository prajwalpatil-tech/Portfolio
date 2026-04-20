/* ============================================================
   PRAJWAL PATIL — PORTFOLIO SCRIPTS
   Features: Typing, Scroll Reveal, Dark/Light Mode, Nav,
             Skill Bars, Back-to-Top, Contact Form
   ============================================================ */

/* ===================================================
   1. TYPED TEXT ANIMATION
   =================================================== */
const typedEl = document.getElementById('typedText');
const phrases = [
  'Full-Stack Developer',
  'UI/UX Designer',
  'Software Engineer',
  'Computer Engineer',
  'Problem Solver'
];
let phraseIdx = 0;
let charIdx = 0;
let isDeleting = false;
let typingPaused = false;

function typeLoop() {
  if (!typedEl) return;

  const current = phrases[phraseIdx];

  if (isDeleting) {
    typedEl.textContent = current.slice(0, charIdx - 1);
    charIdx--;
  } else {
    typedEl.textContent = current.slice(0, charIdx + 1);
    charIdx++;
  }

  // Finished typing word — pause then delete
  if (!isDeleting && charIdx === current.length) {
    if (typingPaused) return;
    typingPaused = true;
    setTimeout(() => {
      isDeleting = true;
      typingPaused = false;
      typeLoop();
    }, 1800);
    return;
  }

  // Finished deleting — move to next word
  if (isDeleting && charIdx === 0) {
    isDeleting = false;
    phraseIdx = (phraseIdx + 1) % phrases.length;
  }

  const speed = isDeleting ? 55 : 100;
  setTimeout(typeLoop, speed);
}

typeLoop();


/* ===================================================
   2. SCROLL REVEAL ANIMATION (IntersectionObserver)
   =================================================== */
const revealEls = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target); // once
      }
    });
  },
  { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
);

revealEls.forEach(el => revealObserver.observe(el));


/* ===================================================
   3. SKILL BAR ANIMATION
   =================================================== */
const barFills = document.querySelectorAll('.bar-fill');
let barsAnimated = false;

const barObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !barsAnimated) {
        barsAnimated = true;
        barFills.forEach(bar => {
          const target = parseInt(bar.getAttribute('data-width'), 10);
          // Small timeout so CSS transition plays after reveal
          setTimeout(() => {
            bar.style.width = target + '%';
          }, 300);
        });
      }
    });
  },
  { threshold: 0.3 }
);

const skillsSection = document.getElementById('skills');
if (skillsSection) barObserver.observe(skillsSection);


/* ===================================================
   4. STICKY NAVBAR — add .scrolled class on scroll
   =================================================== */
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
}, { passive: true });


/* ===================================================
   5. ACTIVE NAV LINK — highlight current section
   =================================================== */
const sections  = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-links a');

function updateActiveLink() {
  const scrollMid = window.scrollY + window.innerHeight / 2;

  sections.forEach(section => {
    const { top, bottom } = section.getBoundingClientRect();
    const absTop    = top + window.scrollY;
    const absBottom = bottom + window.scrollY;

    if (scrollMid >= absTop && scrollMid < absBottom) {
      navAnchors.forEach(a => a.classList.remove('active'));
      const match = document.querySelector(`.nav-links a[href="#${section.id}"]`);
      if (match) match.classList.add('active');
    }
  });
}
window.addEventListener('scroll', updateActiveLink, { passive: true });


/* ===================================================
   6. HAMBURGER MENU (mobile)
   =================================================== */
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinks.classList.toggle('open');
  document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
});

// Close menu when a link is clicked
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
    document.body.style.overflow = '';
  });
});


/* ===================================================
   7. DARK / LIGHT MODE TOGGLE
   =================================================== */
const themeToggle = document.getElementById('themeToggle');
const themeIcon   = document.getElementById('themeIcon');
const htmlEl      = document.documentElement;

// Persist preference
const savedTheme = localStorage.getItem('pp-theme') || 'dark';
htmlEl.setAttribute('data-theme', savedTheme);
updateThemeIcon(savedTheme);

themeToggle.addEventListener('click', () => {
  const current = htmlEl.getAttribute('data-theme');
  const next    = current === 'dark' ? 'light' : 'dark';
  htmlEl.setAttribute('data-theme', next);
  localStorage.setItem('pp-theme', next);
  updateThemeIcon(next);
});

function updateThemeIcon(theme) {
  themeIcon.className = theme === 'dark' ? 'fas fa-moon' : 'fas fa-sun';
}


/* ===================================================
   8. BACK TO TOP BUTTON
   =================================================== */
const backToTop = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
  if (window.scrollY > 400) {
    backToTop.classList.add('visible');
  } else {
    backToTop.classList.remove('visible');
  }
}, { passive: true });

backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});


/* ===================================================
   9. CONTACT FORM (demo — shows success toast)
   =================================================== */
const contactForm = document.getElementById('contactForm');
const btnText     = document.getElementById('btnText');

if (contactForm) {
  contactForm.addEventListener('submit', function (e) {
    e.preventDefault();

    // Basic validation
    const name    = this.querySelector('#name').value.trim();
    const email   = this.querySelector('#email').value.trim();
    const message = this.querySelector('#message').value.trim();

    if (!name || !email || !message) {
      showToast('Please fill in all fields.', 'error');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showToast('Please enter a valid email address.', 'error');
      return;
    }

    // Simulate sending
    btnText.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';

    setTimeout(() => {
      btnText.innerHTML = 'Send Message <i class="fas fa-paper-plane"></i>';
      contactForm.reset();
      showToast('Message sent! I\'ll get back to you soon 🚀', 'success');
    }, 1600);
  });
}

/* ---- Toast helper ---- */
function showToast(msg, type = 'success') {
  // Remove existing toast
  const existing = document.querySelector('.toast');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.innerHTML = `
    <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
    <span>${msg}</span>
  `;

  // Inline styles for the toast (no extra CSS needed)
  Object.assign(toast.style, {
    position:       'fixed',
    bottom:         '90px',
    right:          '28px',
    display:        'flex',
    alignItems:     'center',
    gap:            '10px',
    padding:        '14px 20px',
    borderRadius:   '12px',
    background:     type === 'success' ? '#001a1d' : '#3a1a1a',
    color:          type === 'success' ? '#00e5ff'  : '#ff6b6b',
    border:         `1px solid ${type === 'success' ? 'rgba(0,229,255,0.3)' : 'rgba(255,107,107,0.3)'}`,
    boxShadow:      '0 8px 30px rgba(0,0,0,0.4)',
    fontSize:       '0.88rem',
    fontWeight:     '500',
    zIndex:         '9999',
    transform:      'translateY(20px)',
    opacity:        '0',
    transition:     'all 0.4s cubic-bezier(.22,1,.36,1)',
    maxWidth:       '320px',
    fontFamily:     "'DM Sans', sans-serif",
  });

  document.body.appendChild(toast);

  // Animate in
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      toast.style.transform = 'translateY(0)';
      toast.style.opacity   = '1';
    });
  });

  // Auto remove
  setTimeout(() => {
    toast.style.transform = 'translateY(20px)';
    toast.style.opacity   = '0';
    setTimeout(() => toast.remove(), 400);
  }, 4000);
}


/* ===================================================
   10. SMOOTH SCROLL for all hash links
   =================================================== */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const offset = parseInt(getComputedStyle(document.documentElement)
      .getPropertyValue('--nav-h'), 10) || 72;
    const top = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});


/* ===================================================
   11. CURSOR glow effect (desktop only)
   =================================================== */
if (window.matchMedia('(pointer: fine)').matches) {
  const glow = document.createElement('div');
  Object.assign(glow.style, {
    position:     'fixed',
    width:        '300px',
    height:       '300px',
    borderRadius: '50%',
    background:   'radial-gradient(circle, rgba(0,229,255,0.06) 0%, transparent 70%)',
    pointerEvents:'none',
    zIndex:       '0',
    transition:   'transform 0.1s ease',
    transform:    'translate(-50%,-50%)',
    top:          '0',
    left:         '0',
  });
  document.body.appendChild(glow);

  let mx = 0, my = 0;
  document.addEventListener('mousemove', e => {
    mx = e.clientX;
    my = e.clientY + window.scrollY;
  });
  function animGlow() {
    glow.style.left = mx + 'px';
    glow.style.top  = my + 'px';
    requestAnimationFrame(animGlow);
  }
  animGlow();
}


/* ===================================================
   12. STAT COUNTER ANIMATION
   =================================================== */
const statNums = document.querySelectorAll('.stat-num');

const statObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el   = entry.target;
        const raw  = el.textContent.trim();
        const num  = parseFloat(raw);
        const isFloat = raw.includes('.');
        const suffix  = raw.replace(/[\d.]/g, '');
        let start = 0;
        const dur = 1600;
        const step = 16;
        const inc  = num / (dur / step);

        const counter = setInterval(() => {
          start = Math.min(start + inc, num);
          el.textContent = (isFloat ? start.toFixed(2) : Math.round(start)) + suffix;
          if (start >= num) clearInterval(counter);
        }, step);

        statObserver.unobserve(el);
      }
    });
  },
  { threshold: 0.5 }
);

statNums.forEach(el => statObserver.observe(el));
