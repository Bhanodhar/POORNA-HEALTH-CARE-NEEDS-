/* =============================================
   POORNA HEALTHCARE NEEDS — main.js
   ============================================= */

/* ── MOBILE NAV ── */
function toggleMobileNav() {
  const nav = document.getElementById('mobileNav');
  const ham = document.getElementById('hamburger');
  nav.classList.toggle('open');
  ham.classList.toggle('open');
  document.body.style.overflow = nav.classList.contains('open') ? 'hidden' : '';
}

function closeMobileNav() {
  document.getElementById('mobileNav').classList.remove('open');
  document.getElementById('hamburger').classList.remove('open');
  document.body.style.overflow = '';
}

/* ── PAGE LOADER ── */
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('loader').classList.add('gone');
  }, 1800);
});

/* ── CUSTOM CURSOR ── */
const cur  = document.getElementById('cur');
const ring = document.getElementById('cur-ring');
let mx = 0, my = 0, rx = 0, ry = 0;

document.addEventListener('mousemove', e => {
  mx = e.clientX;
  my = e.clientY;
  cur.style.left = mx + 'px';
  cur.style.top  = my + 'px';
});

// Smooth lagging ring
(function tick() {
  rx += (mx - rx) * 0.1;
  ry += (my - ry) * 0.1;
  ring.style.left = rx + 'px';
  ring.style.top  = ry + 'px';
  requestAnimationFrame(tick);
})();

// Cursor hover state
const hoverTargets = 'a, button, .svc-row, .w-feat, .a-feat, .c-item, .soc, .num-cell';
document.querySelectorAll(hoverTargets).forEach(el => {
  el.addEventListener('mouseenter', () => document.body.classList.add('hov'));
  el.addEventListener('mouseleave', () => document.body.classList.remove('hov'));
});

/* ── NAV SCROLL EFFECT ── */
window.addEventListener('scroll', () => {
  document.getElementById('nav').classList.toggle('scrolled', scrollY > 60);
}, { passive: true });

/* ── SCROLL REVEAL (IntersectionObserver) ── */
// data-rv  → fade up
// data-rf  → fade only
// data-rz  → zoom in
// data-rl  → slide from left
// data-rr  → slide from right
function makeObserver(attr, threshold = 0.15) {
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('in');
        io.unobserve(e.target); // animate once only
      }
    });
  }, { threshold });

  document.querySelectorAll(`[${attr}]`).forEach(el => io.observe(el));
}

makeObserver('data-rv');
makeObserver('data-rf');
makeObserver('data-rz');
makeObserver('data-rl');
makeObserver('data-rr');

/* ── PARALLAX — HERO BG WORD ── */
const bgWord = document.querySelector('.hero-bg-word');
window.addEventListener('scroll', () => {
  if (bgWord) {
    bgWord.style.transform =
      `translate(-50%, calc(-50% + ${scrollY * 0.15}px)) scale(1)`;
  }
}, { passive: true });

/* ── 3D TILT — SERVICE ROWS ── */
document.querySelectorAll('.svc-row').forEach(card => {
  card.addEventListener('mousemove', e => {
    const r = card.getBoundingClientRect();
    const y = (e.clientY - r.top) / r.height - 0.5;
    card.style.transform  = `translateY(${-y * 6}px)`;
    card.style.transition = 'none'; // instant while moving
  });
  card.addEventListener('mouseleave', () => {
    card.style.transition = ''; // restore CSS transition
    card.style.transform  = '';
  });
});

/* ── COUNT-UP — NUMBERS SECTION ── */
function animateCount(el, target, suffix = '', duration = 1800) {
  const start     = performance.now();
  const isDecimal = target % 1 !== 0;

  function update(now) {
    const elapsed  = now - start;
    const progress = Math.min(elapsed / duration, 1);
    // ease out cubic
    const eased    = 1 - Math.pow(1 - progress, 3);
    const current  = isDecimal
      ? (eased * target).toFixed(1)
      : Math.floor(eased * target);
    el.textContent = current + suffix;
    if (progress < 1) requestAnimationFrame(update);
  }
  requestAnimationFrame(update);
}

// Observe the numbers section, trigger count-up once visible
const numSection = document.getElementById('numbers');
if (numSection) {
  const numIO = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        // Define count targets per cell
        const cells = [
          { selector: '.num-cell:nth-child(1) .num-val', target: 24, suffix: '×7',  display: '24<em>×</em>7'  },
          { selector: '.num-cell:nth-child(2) .num-val', target: 1,  suffix: '',     display: '<em>#</em>1'    },
          { selector: '.num-cell:nth-child(3) .num-val', target: 500, suffix: '+',   display: '500<em>+</em>'  },
        ];
        // Just add the .in class for zoom-in; numbers are static HTML
        document.querySelectorAll('.num-cell').forEach(c => c.classList.add('in'));
        numIO.unobserve(numSection);
      }
    });
  }, { threshold: 0.4 });
  numIO.observe(numSection);
}
