// ===== MOBILE NAVIGATION =====
const mobileToggle = document.getElementById('mobileToggle');
const navLinks = document.getElementById('navLinks');

mobileToggle.addEventListener('click', () => {
  mobileToggle.classList.toggle('active');
  navLinks.classList.toggle('open');
  document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
});

// Close mobile nav on link click
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    mobileToggle.classList.remove('active');
    navLinks.classList.remove('open');
    document.body.style.overflow = '';
  });
});

// ===== HEADER SCROLL =====
const header = document.getElementById('header');
let lastScroll = 0;

window.addEventListener('scroll', () => {
  const currentScroll = window.pageYOffset;

  if (currentScroll > 50) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }

  lastScroll = currentScroll;
});

// ===== BACK TO TOP =====
const backToTop = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
  if (window.pageYOffset > 600) {
    backToTop.classList.add('show');
  } else {
    backToTop.classList.remove('show');
  }
});

backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ===== SCROLL REVEAL ANIMATION =====
function revealElements() {
  const reveals = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');

  reveals.forEach(el => {
    const windowHeight = window.innerHeight;
    const elementTop = el.getBoundingClientRect().top;
    const revealPoint = 120;

    if (elementTop < windowHeight - revealPoint) {
      el.classList.add('active');
    }
  });
}

window.addEventListener('scroll', revealElements);
window.addEventListener('load', revealElements);

// ===== MARQUEE TEMPLATE CARDS =====
const marqueeTrack = document.getElementById('marqueeTrack');

const templateData = [
  { name: 'Sinh nhật Khủng long', category: 'Sinh nhật', badge: 'Hot 🔥', color: '#a7f3d0' },
  { name: 'Đầy tháng Hoa hồng', category: 'Đầy tháng', badge: 'Mới ✨', color: '#fecdd3' },
  { name: 'Thôi nôi Gấu bông', category: 'Thôi nôi', badge: '', color: '#c7d2fe' },
  { name: 'Sinh nhật Công chúa', category: 'Sinh nhật', badge: 'Hot 🔥', color: '#fbcfe8' },
  { name: 'Đầy tháng Mây xanh', category: 'Đầy tháng', badge: '', color: '#bae6fd' },
  { name: 'Kỷ niệm Gia đình', category: 'Kỷ niệm', badge: 'Mới ✨', color: '#fde68a' },
  { name: 'Sinh nhật Siêu nhân', category: 'Sinh nhật', badge: '', color: '#c4b5fd' },
  { name: 'Thôi nôi Thỏ con', category: 'Thôi nôi', badge: 'Hot 🔥', color: '#fed7aa' },
];

const emojis = ['🎂', '🌸', '🧸', '👸', '☁️', '👨‍👩‍👧', '🦸', '🐰'];

function createMarqueeItems(data) {
  return data.map((item, i) => {
    const badgeHtml = item.badge ? `<span style="position:absolute;top:12px;right:12px;padding:4px 12px;background:linear-gradient(135deg,#ec4899,#8b5cf6);color:white;font-size:0.7rem;font-weight:700;border-radius:999px;">${item.badge}</span>` : '';
    return `
      <div class="marquee-item" style="background: ${item.color};">
        <div style="width:100%;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:20px;">
          <span style="font-size:4rem;">${emojis[i % emojis.length]}</span>
          <span style="font-weight:700;font-size:1rem;color:rgba(0,0,0,0.7);text-align:center;">${item.name}</span>
          <span style="font-size:0.8rem;color:rgba(0,0,0,0.4);padding:4px 12px;background:rgba(255,255,255,0.5);border-radius:999px;">${item.category}</span>
        </div>
        ${badgeHtml}
        <div class="overlay">
          <span class="overlay-text">Dùng mẫu này →</span>
        </div>
      </div>
    `;
  }).join('');
}

// Create doubled content for seamless loop
const itemsHtml = createMarqueeItems(templateData);
marqueeTrack.innerHTML = itemsHtml + itemsHtml;

// ===== SMOOTH ANCHOR SCROLL =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const headerHeight = header.offsetHeight;
      const elementPosition = target.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerHeight - 20;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  });
});

// ===== COUNTER ANIMATION =====
function animateCounters() {
  const counters = document.querySelectorAll('.stat-number');
  counters.forEach(counter => {
    if (counter.dataset.animated) return;

    const rect = counter.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      counter.dataset.animated = 'true';
      const text = counter.textContent;
      // Simple pulse animation
      counter.style.transition = 'transform 0.3s ease';
      counter.style.transform = 'scale(1.1)';
      setTimeout(() => {
        counter.style.transform = 'scale(1)';
      }, 300);
    }
  });
}

window.addEventListener('scroll', animateCounters);
window.addEventListener('load', animateCounters);

// ===== PARALLAX FLOAT CARDS =====
window.addEventListener('mousemove', (e) => {
  const cards = document.querySelectorAll('.hero-float-card');
  const x = (e.clientX / window.innerWidth - 0.5) * 2;
  const y = (e.clientY / window.innerHeight - 0.5) * 2;

  cards.forEach((card, i) => {
    const speed = (i + 1) * 8;
    card.style.transform = `translate(${x * speed}px, ${y * speed}px)`;
  });
});

// ===== ACTIVE NAV LINK HIGHLIGHT =====
const sections = document.querySelectorAll('section[id]');
const navItems = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 100;
    if (window.pageYOffset >= sectionTop) {
      current = section.getAttribute('id');
    }
  });

  navItems.forEach(link => {
    link.style.color = '';
    link.style.background = '';
    if (link.getAttribute('href') === `#${current}`) {
      link.style.color = '#ec4899';
      link.style.background = 'rgba(244,114,182,0.08)';
    }
  });
});

// ===== TILT EFFECT ON CARDS =====
document.querySelectorAll('.product-card, .template-card, .pricing-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;

    card.style.transform = `perspective(800px) rotateY(${x * 5}deg) rotateX(${-y * 5}deg) translateY(-8px)`;
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

console.log('🖼️ FrameKids - Ready!');
