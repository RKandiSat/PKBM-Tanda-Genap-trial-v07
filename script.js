// ── FLOATING EDUCATION ELEMENTS ──────────────────────────────────────
const symbols = ['📚','📖','✏️','🎓','📝','💡','🔬','📐','🖊️','🌟','📊','🏫','✍️','🎯','🔭'];
function createFloater() {
  const canvas = document.getElementById('heroCanvas');
  if (!canvas) return;
  const el = document.createElement('div');
  el.className = 'floating-el';
  el.textContent = symbols[Math.floor(Math.random() * symbols.length)];
  el.style.left   = Math.random() * 100 + '%';
  el.style.bottom = '-50px';
  el.style.fontSize = (1 + Math.random() * 1.5) + 'rem';
  const duration = 8 + Math.random() * 14;
  el.style.animationDuration = duration + 's';
  el.style.animationDelay   = Math.random() * 4 + 's';
  canvas.appendChild(el);
  setTimeout(() => el.remove(), (duration + 4) * 1000);
}
setInterval(createFloater, 600);
for (let i = 0; i < 8; i++) setTimeout(createFloater, i * 300);

// ── SCROLL REVEAL ─────────────────────────────────────────────────────
const obs = new IntersectionObserver(entries =>
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); }),
  { threshold: 0.1 }
);
document.querySelectorAll('.reveal').forEach(el => obs.observe(el));

// ── TRIAL FORM ────────────────────────────────────────────────────────
function handleTrialSubmit(e) {
  e.preventDefault();
  const btn = e.target.querySelector('.trial-btn');
  btn.textContent = '✅ Reservasi Berhasil! Cek WhatsApp Anda';
  btn.style.background = 'linear-gradient(135deg, #27AE60, #2ECC71)';
  btn.disabled = true;
}

document.addEventListener("DOMContentLoaded", () => {
  document.body.classList.add("fade-in");
  document.querySelectorAll("a.portal-card").forEach(link => {
    link.addEventListener("click", function(e) {
      e.preventDefault();
      const target = this.href;
      document.body.classList.add("fade-out");
      setTimeout(() => {
        window.location.href = target;
      }, 400);
    });
  });
});

