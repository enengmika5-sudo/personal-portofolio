// ============================
// NAVBAR SCROLL EFFECT
// ============================
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  if (window.scrollY > 30) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// ============================
// HAMBURGER MENU (MOBILE NAV)
// ============================
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  navMenu.classList.toggle('active');
});

navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
  });
});

// ============================
// ACTIVE LINK ON SCROLL (ScrollSpy)
// ============================
const sections = document.querySelectorAll('section[id]');

function updateActiveLink() {
  let currentSection = '';
  const scrollY = window.pageYOffset;

  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 100;
    const sectionHeight = section.offsetHeight;
    if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
      currentSection = section.getAttribute('id');
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove('active-link');
    if (link.getAttribute('href') === `#${currentSection}`) {
      link.classList.add('active-link');
    }
  });
}

window.addEventListener('scroll', updateActiveLink);

// ============================
// TYPING EFFECT (HERO ROLE)
// ============================
const typedTextEl = document.getElementById('typed-text');
const roles = [
  'Mahasiswa Sistem Informasi',
  'Calon System Analyst',
  'UML & Database Enthusiast',
  'Web Developer Pemula'
];

let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
  const currentRole = roles[roleIndex];

  if (!isDeleting) {
    typedTextEl.textContent = currentRole.substring(0, charIndex + 1);
    charIndex++;

    if (charIndex === currentRole.length) {
      isDeleting = true;
      setTimeout(typeEffect, 1500);
      return;
    }
  } else {
    typedTextEl.textContent = currentRole.substring(0, charIndex - 1);
    charIndex--;

    if (charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
    }
  }

  const speed = isDeleting ? 50 : 100;
  setTimeout(typeEffect, speed);
}

typeEffect();

// ============================
// PORTFOLIO FILTER
// ============================
const filterButtons = document.querySelectorAll('.filter-btn');
const portfolioCards = document.querySelectorAll('.portfolio-card');

filterButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    filterButtons.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.getAttribute('data-filter');

    portfolioCards.forEach((card) => {
      const category = card.getAttribute('data-category');
      if (filter === 'all' || filter === category) {
        card.classList.remove('hidden');
      } else {
        card.classList.add('hidden');
      }
    });
  });
});

// ============================
// SCROLL REVEAL ANIMATION
// ============================
const revealTargets = document.querySelectorAll(
  '.about-content, .skill-card, .portfolio-card, .contact-content, .section-title'
);

revealTargets.forEach((el) => el.classList.add('reveal'));

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

revealTargets.forEach((el) => revealObserver.observe(el));

// ============================
// SKILL BAR ANIMATION ON VIEW
// ============================
const skillFills = document.querySelectorAll('.skill-fill');

const skillObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate');
        skillObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.4 }
);

skillFills.forEach((fill) => skillObserver.observe(fill));

// ============================
// CONTACT FORM (DEMO - NO BACKEND)
// ============================
const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const name = document.getElementById('name').value.trim();

  if (name === '') {
    formStatus.textContent = 'Mohon isi nama kamu terlebih dahulu.';
    formStatus.style.color = '#dc2626';
    return;
  }

  // NOTE: Form ini belum terhubung ke backend / email service.
  // Untuk membuatnya benar-benar mengirim email, kamu bisa pakai
  // layanan seperti Formspree, EmailJS, atau backend sendiri.
  formStatus.textContent = `Terima kasih, ${name}! Pesan kamu (demo) telah "terkirim".`;
  formStatus.style.color = '#16a34a';
  contactForm.reset();
});

// ============================
// FOOTER YEAR (AUTO)
// ============================
document.getElementById('year').textContent = new Date().getFullYear();
