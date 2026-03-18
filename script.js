// ============================================
//   AMOS OTOO PORTFOLIO — script.js
// ============================================

// ---- HAMBURGER MENU ----
function toggleMenu() {
    document.getElementById('menuLinks').classList.toggle('open');
    document.getElementById('hamburgerIcon').classList.toggle('open');
  }

// ---- CUSTOM CURSOR ----
const cursor = document.getElementById('cursor');
const trail = document.getElementById('cursorTrail');
let mx = 0, my = 0, tx = 0, ty = 0;
 
document.addEventListener('mousemove', function(e) {
  mx = e.clientX;
  my = e.clientY;
  cursor.style.transform = `translate(${mx - 7}px, ${my - 7}px)`;
});

(function animateTrail() {
    tx += (mx - tx) * 0.12;
    ty += (my - ty) * 0.12;
    trail.style.transform = `translate(${tx - 18}px, ${ty - 18}px)`;
    requestAnimationFrame(animateTrail);
  })();

// ---- SCROLL REVEAL ----
const revealObserver = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry, i) {
      if (entry.isIntersecting) {
        setTimeout(function() {
          entry.target.classList.add('visible');
        }, i * 100);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.reveal').forEach(function(el) {
    revealObserver.observe(el);
  });