// Reveal on scroll
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
document.querySelectorAll('.reveal').forEach((el) => io.observe(el));

const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Count-up numbers
const counter = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (!e.isIntersecting) return;
    const el = e.target;
    const target = +el.dataset.count;
    counter.unobserve(el);
    if (reduced) { el.textContent = target; return; }
    const start = performance.now();
    const dur = 1400;
    const tick = (t) => {
      const p = Math.min((t - start) / dur, 1);
      el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });
}, { threshold: 0.5 });
document.querySelectorAll('[data-count]').forEach((el) => counter.observe(el));

// Typing prompt
const prompt = document.querySelector('.prompt__text');
if (prompt) {
  const text = prompt.dataset.text;
  const typer = new IntersectionObserver((entries) => {
    if (!entries[0].isIntersecting) return;
    typer.disconnect();
    if (reduced) { prompt.textContent = text; return; }
    let i = 0;
    const step = () => {
      prompt.textContent = text.slice(0, ++i);
      if (i < text.length) setTimeout(step, 18 + Math.random() * 30);
    };
    step();
  }, { threshold: 0.4 });
  typer.observe(prompt);
}
