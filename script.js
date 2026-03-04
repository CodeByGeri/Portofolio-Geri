const menuBtn = document.getElementById('menuBtn');
// Ambil elemen-elemen utama dari DOM
const menu = document.getElementById('menu');
const navLinks = Array.from(document.querySelectorAll('.nav-link'));
const counters = Array.from(document.querySelectorAll('.counter'));
const typingEl = document.getElementById('typing');
const yearEl = document.getElementById('year');
const themeBtn = document.getElementById('themeBtn');
const themeText = document.getElementById('themeText');
const themeIcon = document.getElementById('themeIcon');
const projectGrid = document.getElementById('projectGrid');
const dragTag = document.getElementById('dragTag');
const profileWrap = document.querySelector('.profile-wrap');
const homeSection = document.getElementById('home');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const isMobile = window.matchMedia('(max-width: 1023px)').matches;
const lowCpu = typeof navigator.hardwareConcurrency === 'number' && navigator.hardwareConcurrency <= 4;
const liteMode = reducedMotion || isMobile || lowCpu;
const skillFills = Array.from(document.querySelectorAll('.skill-fill'));
const skillValues = Array.from(document.querySelectorAll('.skill-value'));
const skillsSection = document.getElementById('skills');
const parallaxItems = Array.from(document.querySelectorAll('.parallax-item'));
const preloader = document.getElementById('preloader');
const starfield = document.getElementById('starfield');
const meteors = document.getElementById('meteors');
const lightTrails = document.getElementById('lightTrails');

// Cegah browser mobile mengembalikan posisi scroll lama saat refresh
if ('scrollRestoration' in history) {
  history.scrollRestoration = 'manual';
}

const mobileViewport = window.matchMedia('(max-width: 1023px)').matches;

// Paksa halaman mulai dari atas untuk tampilan mobile
const resetToTop = () => {
  if (!mobileViewport) return;
  if (window.location.hash) {
    history.replaceState(null, '', window.location.pathname + window.location.search);
  }
  window.scrollTo(0, 0);
  document.documentElement.scrollTop = 0;
  document.body.scrollTop = 0;
};

if (mobileViewport) {
  // Jalankan beberapa kali agar menang melawan timing restore scroll bawaan browser
  resetToTop();
  requestAnimationFrame(() => {
    resetToTop();
    requestAnimationFrame(resetToTop);
  });
  setTimeout(resetToTop, 120);
  setTimeout(resetToTop, 320);
}

window.addEventListener('pageshow', (event) => {
  if (event.persisted || mobileViewport) {
    resetToTop();
  }
});

window.addEventListener('load', () => {
  if (!mobileViewport) return;
  resetToTop();
  setTimeout(resetToTop, 200);
});

// Lite mode: kurangi animasi berat untuk performa
if (liteMode) {
  document.body.classList.add('lite-mode');
}

// Progress bar scroll di bagian atas halaman
const scrollProgress = document.createElement('div');
scrollProgress.id = 'scrollProgress';
scrollProgress.style.position = 'fixed';
scrollProgress.style.top = '0';
scrollProgress.style.left = '0';
scrollProgress.style.height = '3px';
scrollProgress.style.width = '0%';
scrollProgress.style.zIndex = '80';
scrollProgress.style.background = 'linear-gradient(to right, #22d3ee, #22c55e)';
scrollProgress.style.boxShadow = '0 0 16px rgba(34, 211, 238, 0.65)';
document.body.appendChild(scrollProgress);

if (preloader) {
  window.addEventListener('load', () => {
    setTimeout(() => preloader.classList.add('hide'), 550);
  });
}

if (!liteMode) {
  if (starfield) {
    for (let i = 0; i < 18; i += 1) {
      const star = document.createElement('span');
      star.className = 'star';
      star.style.left = `${Math.random() * 100}%`;
      star.style.top = `${Math.random() * 100}%`;
      star.style.animationDelay = `${Math.random() * 3.2}s`;
      star.style.animationDuration = `${2.2 + (Math.random() * 2.6)}s`;
      starfield.appendChild(star);
    }
  }

  if (meteors) {
    for (let i = 0; i < 5; i += 1) {
      const meteor = document.createElement('span');
      meteor.className = 'meteor';
      meteor.style.left = `${45 + (Math.random() * 55)}%`;
      meteor.style.top = `${-15 + (Math.random() * 22)}%`;
      meteor.style.animationDelay = `${Math.random() * 16}s`;
      meteor.style.animationDuration = `${5.8 + (Math.random() * 4.6)}s`;
      meteors.appendChild(meteor);
    }
  }

  if (lightTrails) {
    for (let i = 0; i < 10; i += 1) {
      const trail = document.createElement('span');
      trail.className = 'trail';
      trail.style.left = `${20 + (Math.random() * 80)}%`;
      trail.style.top = `${-30 + (Math.random() * 25)}%`;
      trail.style.animationDelay = `${Math.random() * 8}s`;
      trail.style.animationDuration = `${5.2 + (Math.random() * 4.3)}s`;
      lightTrails.appendChild(trail);
    }
  }
}

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('show');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

function registerRevealElements() {
  const revealEls = Array.from(document.querySelectorAll('.reveal:not([data-reveal-bound])'));
  revealEls.forEach((el, idx) => {
    el.setAttribute('data-reveal-bound', 'true');
    el.style.transitionDelay = `${Math.min(idx * 60, 420)}ms`;
    revealObserver.observe(el);
  });
}

if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

if (menuBtn && menu) {
  menuBtn.addEventListener('click', () => {
    menu.classList.toggle('show');
    menu.classList.toggle('hidden');
  });
}

navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    if (window.innerWidth < 1024 && menu && menu.classList.contains('show')) {
      menu.classList.remove('show');
      menu.classList.add('hidden');
    }
  });
});

const sections = Array.from(document.querySelectorAll('main section[id]'));
const setActiveNav = () => {
  const scrollY = window.scrollY + 120;
  sections.forEach((section) => {
    const top = section.offsetTop;
    const bottom = top + section.offsetHeight;
    const id = section.getAttribute('id');
    const match = navLinks.find((link) => link.getAttribute('href') === `#${id}`);
    if (!match) return;

    if (scrollY >= top && scrollY < bottom) {
      navLinks.forEach((n) => n.classList.remove('active'));
      match.classList.add('active');
    }
  });
};
window.addEventListener('scroll', setActiveNav);
setActiveNav();

const updateProgressBar = () => {
  const scrollTop = window.scrollY;
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  const percent = maxScroll <= 0 ? 0 : (scrollTop / maxScroll) * 100;
  scrollProgress.style.width = `${Math.min(100, Math.max(0, percent))}%`;
};
window.addEventListener('scroll', updateProgressBar);
updateProgressBar();

let countersStarted = false;
const animateCounter = () => {
  if (countersStarted) return;
  if (!homeSection) return;

  const rect = homeSection.getBoundingClientRect();
  if (rect.top < window.innerHeight * 0.6) {
    countersStarted = true;
    counters.forEach((counter) => {
      const target = Number(counter.dataset.target || 0);
      let current = 0;
      const step = Math.max(1, Math.ceil(target / 40));

      const tick = () => {
        current += step;
        if (current > target) current = target;
        counter.textContent = String(current);
        if (current < target) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
  }
};
window.addEventListener('scroll', animateCounter);
animateCounter();

const typingWords = ['Programer', 'Web Developer', 'UI Interactive Builder'];
let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typingLoop() {
  if (!typingEl) return;
  const currentWord = typingWords[wordIndex];

  if (!deleting) {
    charIndex += 1;
    typingEl.textContent = currentWord.slice(0, charIndex);

    if (charIndex === currentWord.length) {
      deleting = true;
      setTimeout(typingLoop, 1200);
      return;
    }
  } else {
    charIndex -= 1;
    typingEl.textContent = currentWord.slice(0, Math.max(charIndex, 0));

    if (charIndex === 0) {
      deleting = false;
      wordIndex = (wordIndex + 1) % typingWords.length;
    }
  }

  const speed = deleting ? 45 : 85;
  setTimeout(typingLoop, speed);
}
typingLoop();

function setTheme(theme) {
  const isLight = theme === 'light';
  document.body.classList.toggle('light', isLight);
  if (themeText) themeText.textContent = isLight ? 'Light' : 'Dark';
  if (themeIcon) themeIcon.textContent = isLight ? '☀️' : '🌙';
  localStorage.setItem('portfolio_theme', theme);
}

const savedTheme = localStorage.getItem('portfolio_theme');
if (savedTheme === 'light' || savedTheme === 'dark') {
  setTheme(savedTheme);
}

if (themeBtn) {
  themeBtn.addEventListener('click', () => {
    const nextTheme = document.body.classList.contains('light') ? 'dark' : 'light';
    setTheme(nextTheme);
  });
}

function buildProjectCard(project) {
  return `
    <article class="project-card reveal" data-category="${project.category}">
      <h3 class="project-title">${project.title}</h3>
      <p>${project.description}</p>
      <span class="project-tag">${project.tag}</span>
    </article>
  `;
}

function attachProjectFilter() {
  const filterButtons = Array.from(document.querySelectorAll('.filter-btn'));
  const projects = Array.from(document.querySelectorAll('.project-card'));

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;

      projects.forEach((card) => {
        const category = card.dataset.category;
        const shouldShow = filter === 'all' || filter === category;
        card.style.display = shouldShow ? 'block' : 'none';

        if (shouldShow) {
          card.animate(
            [
              { opacity: 0, transform: 'translateY(10px)' },
              { opacity: 1, transform: 'translateY(0)' }
            ],
            { duration: 350, easing: 'ease-out' }
          );
        }
      });
    });
  });
}

async function loadProjects() {
  if (!projectGrid) return;

  try {
    const response = await fetch('projects.json', { cache: 'no-store' });
    if (!response.ok) throw new Error('Gagal memuat data project');
    const projects = await response.json();

    projectGrid.innerHTML = projects.map(buildProjectCard).join('');
    registerRevealElements();
    attachProjectFilter();
    attachProjectTilt();
  } catch (_error) {
    projectGrid.innerHTML = `
      <article class="project-card reveal" data-category="web">
        <h3 class="project-title">Data project belum tersedia</h3>
        <p>Silakan cek kembali file projects.json.</p>
        <span class="project-tag">Error</span>
      </article>
    `;
    registerRevealElements();
  }
}

function attachProjectTilt() {
  if (liteMode) return;
  const cards = Array.from(document.querySelectorAll('.project-card'));
  cards.forEach((card) => {
    card.addEventListener('mousemove', (event) => {
      if (window.innerWidth < 992) return;
      const rect = card.getBoundingClientRect();
      const px = ((event.clientX - rect.left) / rect.width) - 0.5;
      const py = ((event.clientY - rect.top) / rect.height) - 0.5;
      const rx = py * -5;
      const ry = px * 5;
      card.style.transform = `perspective(850px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-7px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
}

const contactForm = document.getElementById('contactForm');
const nameInput = document.getElementById('nameInput');
const emailInput = document.getElementById('emailInput');
const subjectInput = document.getElementById('subjectInput');
const messageInput = document.getElementById('messageInput');
const sendEmailBtn = document.getElementById('sendEmailBtn');
const formStatus = document.getElementById('formStatus');

function getFormValues() {
  return {
    name: nameInput?.value.trim() || '',
    email: emailInput?.value.trim() || '',
    subject: subjectInput?.value.trim() || '',
    message: messageInput?.value.trim() || ''
  };
}

function validateForm() {
  const data = getFormValues();
  if (!data.name || !data.email || !data.subject || !data.message) {
    if (formStatus) formStatus.textContent = 'Lengkapi semua field terlebih dahulu.';
    return null;
  }
  if (formStatus) formStatus.textContent = '';
  return data;
}

if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = validateForm();
    if (!data) return;

    const text = `Halo, saya ${data.name}.%0AEmail: ${data.email}%0ASubjek: ${data.subject}%0A%0A${data.message}`;
    const whatsappNumber = '0895356847447';
    window.open(`https://wa.me/${whatsappNumber}?text=${text}`, '_blank');
    if (formStatus) formStatus.textContent = 'Membuka WhatsApp...';
  });
}

if (sendEmailBtn) {
  sendEmailBtn.addEventListener('click', () => {
    const data = validateForm();
    if (!data) return;

    const subject = encodeURIComponent(`[Portofolio] ${data.subject}`);
    const body = encodeURIComponent(`Nama: ${data.name}\nEmail: ${data.email}\n\n${data.message}`);
    const emailTo = 'codebygeri@gmail.com';
    window.location.href = `mailto:${emailTo}?subject=${subject}&body=${body}`;
    if (formStatus) formStatus.textContent = 'Membuka aplikasi email...';
  });
}

if (dragTag && profileWrap) {
  let pointerId = null;
  let offsetX = 0;
  let offsetY = 0;
  let currentX = 0;
  let currentY = 0;

  const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

  dragTag.addEventListener('pointerdown', (event) => {
    pointerId = event.pointerId;
    dragTag.classList.add('dragging');
    dragTag.setPointerCapture(pointerId);

    const tagRect = dragTag.getBoundingClientRect();
    offsetX = event.clientX - tagRect.left;
    offsetY = event.clientY - tagRect.top;
  });

  dragTag.addEventListener('pointermove', (event) => {
    if (pointerId !== event.pointerId) return;

    const wrapRect = profileWrap.getBoundingClientRect();
    const tagRect = dragTag.getBoundingClientRect();
    const maxX = wrapRect.width - tagRect.width;
    const maxY = wrapRect.height - tagRect.height;

    const nextX = event.clientX - wrapRect.left - offsetX;
    const nextY = event.clientY - wrapRect.top - offsetY;

    currentX = clamp(nextX, 0, maxX);
    currentY = clamp(nextY, 0, maxY);

    dragTag.style.left = `${currentX}px`;
    dragTag.style.top = `${currentY}px`;
    dragTag.style.right = 'auto';
    dragTag.style.bottom = 'auto';
  });

  const endDrag = (event) => {
    if (pointerId !== event.pointerId) return;
    dragTag.classList.remove('dragging');
    dragTag.releasePointerCapture(pointerId);
    pointerId = null;
  };

  dragTag.addEventListener('pointerup', endDrag);
  dragTag.addEventListener('pointercancel', endDrag);
}

if (homeSection && profileWrap && !liteMode) {
  homeSection.addEventListener('pointermove', (event) => {
    if (window.innerWidth < 1024) return;
    const rect = homeSection.getBoundingClientRect();
    const px = ((event.clientX - rect.left) / rect.width) - 0.5;
    const py = ((event.clientY - rect.top) / rect.height) - 0.5;
    const rx = py * -6;
    const ry = px * 7;
    profileWrap.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
  });

  homeSection.addEventListener('pointerleave', () => {
    profileWrap.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0)';
  });
}

if (!liteMode && parallaxItems.length > 0) {
  const updateParallax = () => {
    const scrollY = window.scrollY;
    parallaxItems.forEach((item) => {
      const speed = Number(item.dataset.parallaxSpeed || 0.03);
      item.style.transform = `translateY(${scrollY * speed}px)`;
    });
  };

  window.addEventListener('scroll', updateParallax);
  updateParallax();
}

if (skillFills.length > 0 && skillsSection) {
  const animateSkillFill = (fill, target, delay = 0) => {
    const duration = 1500;
    fill.classList.remove('done');
    fill.classList.add('running');
    fill.style.width = '0%';

    const startAnim = () => {
      const start = performance.now();
      const step = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const value = target * eased;
        fill.style.width = `${value}%`;

        if (progress < 1) {
          requestAnimationFrame(step);
        } else {
          fill.style.width = `${target}%`;
          fill.classList.remove('running');
          fill.classList.add('done');
        }
      };
      requestAnimationFrame(step);
    };

    setTimeout(startAnim, delay);
  };

  const animateSkillValue = (el, target, delay = 0) => {
    el.textContent = '0%';
    const duration = 1500;
    const startAnim = () => {
      const start = performance.now();
      const step = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const value = Math.round(target * eased);
        el.textContent = `${value}%`;
        if (progress < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };
    setTimeout(startAnim, delay);
  };

  const runSkillAnimations = () => {
    skillFills.forEach((fill, idx) => {
      const target = Math.min(100, Math.max(0, Number(fill.dataset.fill || 0)));
      animateSkillFill(fill, target, idx * 130);
    });

    skillValues.forEach((val, idx) => {
      const target = Math.min(100, Math.max(0, Number(val.dataset.target || 0)));
      animateSkillValue(val, target, idx * 130);
    });
  };

  let allowReplay = true;
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting || !allowReplay) return;
        allowReplay = false;
        runSkillAnimations();
        setTimeout(() => {
          allowReplay = true;
        }, 2200);
      });
    },
    { threshold: 0.35 }
  );
  sectionObserver.observe(skillsSection);
}

const magneticNodes = Array.from(document.querySelectorAll('.btn-main, .btn-alt, .social-link'));
if (!liteMode) {
  magneticNodes.forEach((node) => {
    node.addEventListener('pointermove', (event) => {
      const rect = node.getBoundingClientRect();
      const x = (event.clientX - rect.left - rect.width / 2) / rect.width;
      const y = (event.clientY - rect.top - rect.height / 2) / rect.height;
      node.style.transform = `translate(${x * 8}px, ${y * 8}px)`;
    });

    node.addEventListener('pointerleave', () => {
      node.style.transform = '';
    });
  });
}

const popNodes = Array.from(document.querySelectorAll('.btn-main, .btn-alt, .social-link, .filter-btn'));
popNodes.forEach((node) => {
  node.addEventListener('click', () => {
    if (liteMode) return;
    node.animate(
      [
        { transform: 'scale(1)' },
        { transform: 'scale(0.96)' },
        { transform: 'scale(1)' }
      ],
      { duration: 240, easing: 'ease-out' }
    );
  });
});

const tiltCards = Array.from(document.querySelectorAll('.tilt-card'));
tiltCards.forEach((card) => {
  card.addEventListener('mousemove', (e) => {
    if (window.innerWidth < 1024) return;

    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const rotateY = ((x / rect.width) - 0.5) * 10;
    const rotateX = ((y / rect.height) - 0.5) * -10;

    card.style.transform = `perspective(700px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = 'perspective(700px) rotateX(0deg) rotateY(0deg)';
  });
});

registerRevealElements();
loadProjects();
