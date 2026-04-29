/* ============================================================
   ALOG — Main JavaScript
   ============================================================ */

// ── Navbar scroll effect ──
const navbar = document.getElementById('navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
  const currentScroll = window.scrollY;
  if (currentScroll > 20) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
  lastScroll = currentScroll;
});

// ── Mobile nav toggle ──
const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');

navToggle?.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
});

// Close mobile nav on link click
navLinks?.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    document.body.style.overflow = '';
  });
});

// ── Active nav link on scroll ──
const sections = document.querySelectorAll('section[id]');
const navAnchorLinks = document.querySelectorAll('.nav-links a');

function setActiveNav() {
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 100;
    if (window.scrollY >= sectionTop) {
      current = section.getAttribute('id');
    }
  });

  navAnchorLinks.forEach(a => {
    a.style.color = '';
    if (a.getAttribute('href') === `#${current}`) {
      a.style.color = 'var(--cyan)';
    }
  });
}
window.addEventListener('scroll', setActiveNav);

// ── Scroll Reveal ──
const revealElements = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, {
  threshold: 0.1,
  rootMargin: '0px 0px -60px 0px'
});

revealElements.forEach(el => revealObserver.observe(el));

// ── Feature Tabs ──
const featTabs = document.querySelectorAll('.feat-tab');
const featurePanels = document.querySelectorAll('.feature-panel');

featTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    const target = tab.dataset.tab;

    featTabs.forEach(t => t.classList.remove('active'));
    featurePanels.forEach(p => p.classList.remove('active'));

    tab.classList.add('active');
    const panel = document.getElementById(`panel-${target}`);
    if (panel) {
      panel.classList.add('active');
      // Animate screenshot
      const screenshot = panel.querySelector('.feature-screenshot');
      if (screenshot) {
        screenshot.style.opacity = '0';
        screenshot.style.transform = 'translateX(20px)';
        setTimeout(() => {
          screenshot.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
          screenshot.style.opacity = '1';
          screenshot.style.transform = 'translateX(0)';
        }, 50);
      }
    }
  });
});

// ── Animated bar heights in hero mockup ──
function animateBars() {
  const bars = document.querySelectorAll('.mockup-bar');
  const heights = [55, 80, 65, 90, 72, 60, 85, 75];
  bars.forEach((bar, i) => {
    const h = heights[i % heights.length];
    bar.style.height = h + '%';
  });
}

// Animate bars with slight variation over time
function randomizeBars() {
  const bars = document.querySelectorAll('.mockup-bar');
  bars.forEach(bar => {
    const currentH = parseInt(bar.style.height) || 70;
    const delta = (Math.random() - 0.5) * 20;
    const newH = Math.max(25, Math.min(95, currentH + delta));
    bar.style.transition = 'height 1.5s cubic-bezier(0.4, 0, 0.2, 1)';
    bar.style.height = newH + '%';
  });
}

window.addEventListener('load', () => {
  setTimeout(animateBars, 300);
  setInterval(randomizeBars, 3000);
});

// ── Language toggle ──
const langBtn = document.querySelector('.lang-toggle');

if (langBtn) {
  const currentLang = document.documentElement.lang || 'en';
  
  // Set initial button text based on current language
  if (currentLang === 'en') {
    langBtn.textContent = 'EN';
  } else if (currentLang === 'tr') {
    langBtn.textContent = 'TR';
  } else if (currentLang === 'ar') {
    langBtn.textContent = 'AR';
  }
  
  langBtn.addEventListener('click', () => {
    // Cycle: EN -> TR -> AR -> EN
    if (currentLang === 'en') {
      window.location.href = 'index_tr.html';
    } else if (currentLang === 'tr') {
      window.location.href = 'index_ar.html';
    } else if (currentLang === 'ar') {
      window.location.href = 'index.html';
    }
  });
}

// ── Form handling ──
const contactForm = document.getElementById('contactForm');

contactForm?.addEventListener('submit', async (e) => {
  e.preventDefault();
  const btn = contactForm.querySelector('.form-submit');
  const originalText = btn.innerHTML;

  // Show loading
  btn.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="spin">
      <path d="M21 12a9 9 0 11-6.219-8.56"/>
    </svg>
    Sending...
  `;
  btn.disabled = true;

  try {
    const formData = new FormData(contactForm);
    const response = await fetch(contactForm.action, {
      method: 'POST',
      body: formData,
      headers: { 'Accept': 'application/json' }
    });

    if (response.ok) {
      btn.innerHTML = `
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <polyline points="20 6 9 17 4 12"/>
        </svg>
        Message Sent!
      `;
      btn.style.background = 'linear-gradient(135deg, #00d4aa, #10b981)';
      contactForm.reset();

      setTimeout(() => {
        btn.innerHTML = originalText;
        btn.disabled = false;
        btn.style.background = '';
      }, 4000);
    } else {
      throw new Error('Server error');
    }
  } catch (err) {
    // Fallback: open mailto
    const name = contactForm.querySelector('[name="name"]').value;
    const company = contactForm.querySelector('[name="company"]').value;
    const email = contactForm.querySelector('[name="email"]').value;
    const message = contactForm.querySelector('[name="message"]').value;

    const subject = encodeURIComponent(`ALOG Demo Request — ${company}`);
    const body = encodeURIComponent(`Name: ${name}\nCompany: ${company}\nEmail: ${email}\n\n${message}`);
    window.location.href = `mailto:alog.software@gmail.com?subject=${subject}&body=${body}`;

    btn.innerHTML = originalText;
    btn.disabled = false;
  }
});

// ── Add spin animation to CSS dynamically ──
const spinStyle = document.createElement('style');
spinStyle.textContent = `
  @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
  .spin { animation: spin 0.8s linear infinite; }
`;
document.head.appendChild(spinStyle);

// ── Smooth parallax on hero background ──
const heroBg = document.querySelector('.hero-bg');
window.addEventListener('scroll', () => {
  if (heroBg && window.scrollY < window.innerHeight) {
    heroBg.style.transform = `translateY(${window.scrollY * 0.3}px)`;
  }
}, { passive: true });

// ── Number counter animation for stats ──
function animateCounter(el, target, duration = 2000, suffix = '') {
  const start = performance.now();
  const isFloat = target % 1 !== 0;

  function update(time) {
    const elapsed = time - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3); // ease out cubic
    const current = eased * target;
    el.textContent = isFloat ? current.toFixed(1) + suffix : Math.floor(current) + suffix;
    if (progress < 1) requestAnimationFrame(update);
  }
  requestAnimationFrame(update);
}

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const target = parseFloat(el.dataset.target);
      const suffix = el.dataset.suffix || '';
      animateCounter(el, target, 1800, suffix);
      counterObserver.unobserve(el);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('[data-target]').forEach(el => counterObserver.observe(el));
