/* ── CUSTOM CURSOR — ARCADE CROSSHAIR ── */
const cur = document.getElementById('cur');

document.addEventListener('mousemove', e => {
  cur.style.left = e.clientX + 'px';
  cur.style.top  = e.clientY + 'px';
  spawnTrail(e.clientX, e.clientY);
  updateSpotlight(e.clientX, e.clientY);
});

document.querySelectorAll('a, button, .proj-card, .exp-item, .hb-cell, .article-card').forEach(el => {
  el.addEventListener('mouseenter', () => cur.classList.add('big'));
  el.addEventListener('mouseleave', () => cur.classList.remove('big'));
});

/* ── COMET TRAIL ── */
let lastTrailTime = 0;
function spawnTrail(x, y) {
  const now = Date.now();
  if (now - lastTrailTime < 35) return;
  lastTrailTime = now;

  const dot = document.createElement('div');
  dot.className = 'trail-dot';
  dot.style.left = x + 'px';
  dot.style.top  = y + 'px';
  const size = Math.random() * 3 + 2;
  dot.style.width  = size + 'px';
  dot.style.height = size + 'px';
  document.body.appendChild(dot);

  requestAnimationFrame(() => {
    dot.style.opacity = '0';
    dot.style.transform = 'translate(-50%, -50%) scale(0)';
  });

  setTimeout(() => dot.remove(), 500);
}

/* ── SPOTLIGHT ── */
const spotlight = document.createElement('div');
spotlight.id = 'spotlight';
document.body.appendChild(spotlight);

function updateSpotlight(x, y) {
  spotlight.style.left = x + 'px';
  spotlight.style.top  = y + 'px';
}

/* ── SCROLL REVEAL ── */
const obs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('vis');
      obs.unobserve(e.target);
    }
  });
}, { threshold: 0.06 });

document.querySelectorAll('.reveal').forEach(el => obs.observe(el));

document.querySelectorAll('.body').forEach(body => {
  body.querySelectorAll('.proj-card, .exp-item, .info-block, .skill-group, .clink').forEach((el, i) => {
    el.classList.add('reveal');
    el.style.transitionDelay = `${i * 80}ms`;
    obs.observe(el);
  });
});

/* ── ARTICLES FILTER ── */
document.querySelectorAll('.af-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.af-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    document.querySelectorAll('.article-card').forEach(card => {
      if (filter === 'all' || card.dataset.cat === filter) {
        card.classList.remove('hidden');
      } else {
        card.classList.add('hidden');
      }
    });
    const visible = document.querySelectorAll('.article-card:not(.hidden)');
    visible.forEach(card => { card.style.gridColumn = ''; });
    if (filter !== 'all') {
      const first = document.querySelector('.article-card:not(.hidden)');
      if (first) first.style.gridColumn = 'span 1';
    } else {
      const feat = document.querySelector('.feat-article');
      if (feat) feat.style.gridColumn = 'span 2';
    }
  });
});

/* ── SKILL BAR ANIMATION ── */
const skillObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.querySelectorAll('.sk-fill').forEach(bar => {
        const targetWidth = bar.style.width;
        bar.style.width = '0%';
        setTimeout(() => { bar.style.width = targetWidth; }, 100);
      });
      skillObs.unobserve(e.target);
    }
  });
}, { threshold: 0.2 });

const skillsSection = document.getElementById('skills');
if (skillsSection) skillObs.observe(skillsSection);

/* ── READING PROGRESS BAR ── */
const progressBar = document.getElementById('progress-bar');
window.addEventListener('scroll', () => {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  progressBar.style.width = progress + '%';
});

/* ── COPY EMAIL TO CLIPBOARD ── */
const emailLink = document.getElementById('email-copy');
const toast = document.getElementById('toast');

if (emailLink) {
  emailLink.addEventListener('click', e => {
    e.preventDefault();
    const email = emailLink.dataset.email;
    navigator.clipboard.writeText(email).then(() => {
      toast.classList.add('show');
      setTimeout(() => toast.classList.remove('show'), 2500);
    });
  });
}

/* ── ACTIVE NAV ON SCROLL ── */
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

const navObs = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => {
        link.classList.remove('active-nav');
        if (link.getAttribute('href') === '#' + entry.target.id) {
          link.classList.add('active-nav');
        }
      });
    }
  });
}, { rootMargin: '-40% 0px -50% 0px' });

sections.forEach(s => navObs.observe(s));

/* ── HAMBURGER MENU ── */
const hamburger = document.getElementById('hamburger');
const navLinksList = document.getElementById('nav-links');

if (hamburger) {
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navLinksList.classList.toggle('open');
  });
  // Close menu on link click
  navLinksList.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      hamburger.classList.remove('open');
      navLinksList.classList.remove('open');
    });
  });
}
