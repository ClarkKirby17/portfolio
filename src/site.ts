const $ = <T extends HTMLElement>(s: string, from: ParentNode = document) => from.querySelector<T>(s);
const $$ = (s: string, from: ParentNode = document) => [...from.querySelectorAll<HTMLElement>(s)];
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const smooth: ScrollBehavior = calm ? 'auto' : 'smooth';
const root = document.documentElement;

// The new theme spreads in a circle from the button. Older browsers just switch.
const themeButton = $('#theme')!;
let spreading = false;
themeButton.onclick = () => {
  if (spreading) return;
  const light = root.dataset.theme !== 'light';
  const change = () => { if (light) root.dataset.theme = 'light'; else delete root.dataset.theme; };
  try { localStorage.setItem('theme', light ? 'light' : 'dark'); } catch {}
  if (calm || !document.startViewTransition) return change();
  const b = themeButton.getBoundingClientRect(), x = b.left + b.width / 2, y = b.top + b.height / 2;
  const far = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  spreading = true;
  root.classList.add('spread');
  const t = document.startViewTransition(change);
  t.ready.then(() => root.animate({ clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${far}px at ${x}px ${y}px)`] }, { duration: 500, easing: 'cubic-bezier(.4,0,.2,1)', fill: 'both', pseudoElement: '::view-transition-new(root)' })).catch(() => {});
  t.finished.finally(() => { spreading = false; root.classList.remove('spread'); });
};

const menu = $('#menu')!, open = $('#open')!;
const setMenu = (on: boolean) => { menu.classList.toggle('on', on); open.setAttribute('aria-expanded', String(on)); };
open.onclick = () => setMenu(!menu.classList.contains('on'));
menu.onclick = () => setMenu(false);
addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });

// Underline the part of the page you are in.
const spy = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) $$('[data-nav]').forEach((a) => a.classList.toggle('here', a.dataset.nav === e.target.id)); }), { rootMargin: '-45% 0px -50% 0px' });
$$('section[id], footer[id]').forEach((s) => spy.observe(s));

// Each part rises in the first time you reach it. Without this script, everything simply shows.
if (!calm) {
  const pop = new IntersectionObserver((es) => {
    let n = 0;
    es.forEach((e) => {
      if (!e.isIntersecting) return;
      const el = e.target as HTMLElement;
      pop.unobserve(el);
      el.style.opacity = '';
      el.animate([{ opacity: 0, transform: 'translateY(16px)' }, { opacity: 1, transform: 'none' }], { duration: 500, delay: Math.min(n++ * 60, 300), easing: 'cubic-bezier(.2,.7,.2,1)', fill: 'backwards' });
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
  // The filled circle stretches toward the next one, following your finger or the arrows.
  let glide: HTMLElement | null = null;
  if (dots.length) { glide = document.createElement('span'); glide.className = 'glide'; dots[0].parentElement!.append(glide); }
  const size = 15;
  const place = () => {
    if (!glide) return;
    const f = Math.max(0, Math.min(track.scrollLeft / step(), dots.length - 1)), i = Math.floor(f), t = f - i;
    const a = dots[i], b = dots[Math.min(i + 1, dots.length - 1)];
    const mid = (d: HTMLElement) => d.offsetLeft + d.offsetWidth / 2;
    const near = a.offsetTop === b.offsetTop, at = near ? a : t < 0.5 ? a : b;
    const from = near ? mid(a) + (mid(b) - mid(a)) * Math.max(0, 2 * t - 1) : mid(at), to = near ? mid(a) + (mid(b) - mid(a)) * Math.min(1, 2 * t) : mid(at);
    glide.style.width = `${to - from + size}px`;
    glide.style.transform = `translate(${from - size / 2}px, ${at.offsetTop + at.offsetHeight / 2 - size / 2}px)`;
  };
  place();
  addEventListener('resize', place);
  let last = 0;
  track.addEventListener('scroll', () => {
    place();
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
  const show = (n: number) => { now = (n + items.length) % items.length; img.src = items[now].dataset.full!; label.textContent = items[now].dataset.label!; img.alt = items[now].dataset.alt ?? items[now].dataset.label!; };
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
