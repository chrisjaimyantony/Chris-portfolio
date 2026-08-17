// ═══ HAMBURGER ═══
document.getElementById('hamburger').addEventListener('click', function () {
  this.classList.toggle('open');
  document.getElementById('navLinks').classList.toggle('open');
});

// ═══ CLOSE MOBILE NAV ON LINK CLICK ═══
document.getElementById('navLinks').querySelectorAll('a').forEach(function (a) {
  a.addEventListener('click', function () {
    document.getElementById('hamburger').classList.remove('open');
    document.getElementById('navLinks').classList.remove('open');
  });
});

// ═══ ACTIVE NAV LINK ON SCROLL ═══
var navObserver = new IntersectionObserver(
  function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        document.querySelectorAll('.nav-links a').forEach(function (link) {
          link.classList.toggle(
            'active',
            link.getAttribute('href') === '#' + entry.target.id
          );
        });
      }
    });
  },
  { rootMargin: '-40% 0px -50% 0px' }
);

['about', 'research', 'projects', 'experience', 'writing', 'skills', 'contact'].forEach(function (id) {
  var el = document.getElementById(id);
  if (el) navObserver.observe(el);
});

// ═══ SCROLL REVEAL ═══
var revealObserver = new IntersectionObserver(
  function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('vis');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.06 }
);

document
  .querySelectorAll('.exp-card, .proj-card, .writing-item, .skills-col, .interest-item, .contact-left')
  .forEach(function (el) {
    el.classList.add('rv');
    revealObserver.observe(el);
  });