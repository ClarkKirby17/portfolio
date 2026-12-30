const $ = <T extends HTMLElement>(s: string, from: ParentNode = document) => from.querySelector<T>(s);
const $$ = (s: string, from: ParentNode = document) => [...from.querySelectorAll<HTMLElement>(s)];
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const smooth: ScrollBehavior = calm ? 'auto' : 'smooth';
const root = document.documentElement;

$('#theme')!.onclick = () => {
  const light = root.dataset.theme !== 'light';
  if (light) root.dataset.theme = 'light'; else delete root.dataset.theme;
  try { localStorage.setItem('theme', light ? 'light' : 'dark'); } catch {}
};

const menu = $('#menu')!, open = $('#open')!;
const setMenu = (on: boolean) => { menu.classList.toggle('on', on); open.setAttribute('aria-expanded', String(on)); };
open.onclick = () => setMenu(!menu.classList.contains('on'));
menu.onclick = () => setMenu(false);
addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });

// Underline the part of the page you are in.
const spy = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) $$('[data-nav]').forEach((a) => a.classList.toggle('here', a.dataset.nav === e.target.id)); }), { rootMargin: '-45% 0px -50% 0px' });
$$('section[id], footer[id]').forEach((s) => spy.observe(s));

// Each part pops in the first time you reach it. Without this script, everything simply shows.
if (!calm) {
  const pop = new IntersectionObserver((es) => {
    let n = 0;
    es.forEach((e) => {
      if (!e.isIntersecting) return;
      const el = e.target as HTMLElement;
      pop.unobserve(el);
      el.style.opacity = '';
      el.animate([{ opacity: 0, transform: 'translateY(56px) scale(.9)' }, { opacity: 1, transform: 'translateY(-6px) scale(1.012)', offset: 0.7 }, { opacity: 1, transform: 'none' }], { duration: 640, delay: Math.min(n++ * 60, 480), easing: 'cubic-bezier(.2,.75,.3,1)', fill: 'backwards' });
    });
  }, { threshold: 0.08 });
  // Only parts below the screen, so nothing you can already see blinks.
  $$('[data-pop]').forEach((el) => { if (el.getBoundingClientRect().top > innerHeight) { el.style.opacity = '0'; pop.observe(el); } });
}

// Step by step pictures: arrows, swipe or arrow keys.
$$('[data-show]').forEach((show) => {
  const track = $('.track', show)!, slides = [...track.children] as HTMLElement[], count = $('[data-count]', show), label = $('[data-label]', show), dots = $$('[data-to]', show);
  const step = () => (slides[1]?.offsetLeft ?? 1) - slides[0].offsetLeft;
  const at = () => Math.round(track.scrollLeft / step());
  const go = (d: number) => track.scrollTo({ left: ((at() + d + slides.length) % slides.length) * step(), behavior: smooth });
  $$('[data-go]', show).forEach((b) => (b.onclick = () => go(Number(b.dataset.go))));
  track.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); go(e.key === 'ArrowRight' ? 1 : -1); } });
  dots.forEach((d) => (d.onclick = () => track.scrollTo({ left: Number(d.dataset.to) * step(), behavior: smooth })));
  let last = 0;
  track.addEventListener('scroll', () => {
    const now = at();
    if (now === last || !slides[now]) return;
    last = now;
    if (count) count.textContent = `${now + 1} of ${slides.length}`;
    if (label) label.textContent = dots[now].dataset.name!;
    dots.forEach((d, i) => (i === now ? d.setAttribute('aria-current', 'true') : d.removeAttribute('aria-current')));
  }, { passive: true });
});

// Larger pictures.
const box = $<HTMLDialogElement>('.box');
if (box) {
  const items = $$('[data-open]'), img = $<HTMLImageElement>('img', box)!, label = $('p', box)!;
  let now = 0;
  const show = (n: number) => { now = (n + items.length) % items.length; img.src = items[now].dataset.full!; img.alt = label.textContent = items[now].dataset.label!; };
  items.forEach((b, n) => (b.onclick = () => { show(n); box.showModal(); }));
  $$('[data-turn]', box).forEach((b) => (b.onclick = () => show(now + Number(b.dataset.turn))));
  box.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight') show(now + 1); if (e.key === 'ArrowLeft') show(now - 1); });
  box.onclick = (e) => { if (e.target === box || (e.target as HTMLElement).closest('[data-close]')) box.close(); };
}

// The project list.
$$('[data-kind]').forEach((b) => (b.onclick = () => {
  $$('[data-kind]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
  $$('[data-kinds]').forEach((r) => { r.hidden = !!b.dataset.kind && !r.dataset.kinds!.split(' ').includes(b.dataset.kind); });
}));
