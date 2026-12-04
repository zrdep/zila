const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];

$('#ano').textContent = new Date().getFullYear();

/* topo: o caule acompanha a rolagem */
const topo = $('.topo'), trilho = $('.trilho'), links = $$('a', trilho);
const secoes = links.map(a => $(a.getAttribute('href')));
const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;
const ultimo = links.length - 1;

/* posição de rolagem que corresponde a cada nó */
function paradas() {
  const fim = Math.max(document.documentElement.scrollHeight - innerHeight, 1);
  return secoes.map((s, i) => i === 0 ? 0 : Math.min(s.getBoundingClientRect().top + scrollY - topo.offsetHeight, fim - (ultimo - i)));
}
function rolar() {
  const y = scrollY;
  topo.classList.toggle('rolada', y > 8);
  const p = paradas();
  let i = 0;
  while (i < ultimo - 1 && y >= p[i + 1] - 2) i++;
  const trecho = Math.min(Math.max((y - p[i]) / (p[i + 1] - p[i] || 1), 0), 1);
  const lido = (i + trecho) / ultimo;
  trilho.style.setProperty('--lido', lido);
  /* o pólen segue a curva do caule */
  const meia = lido * 12, parte = meia % 1;
  trilho.style.setProperty('--onda', (Math.floor(meia) % 2 ? 1 : -1) * 18 * parte * (1 - parte) + 'px');
  const atual = Math.floor(lido * ultimo + .02);
  links.forEach((a, n) => {
    a.classList.toggle('brotou', n <= atual);
    n === atual ? a.setAttribute('aria-current', 'location') : a.removeAttribute('aria-current');
  });
}
addEventListener('scroll', rolar, { passive: true });
addEventListener('resize', rolar);
addEventListener('load', rolar);
rolar();

/* arrastar o caule rola a página */
let inicio = null, arrastou = false;
function levar(x) {
  const r = trilho.getBoundingClientRect(), p = paradas();
  const t = Math.min(Math.max((x - r.left) / r.width, 0), 1) * ultimo;
  const i = Math.min(Math.floor(t), ultimo - 1);
  scrollTo({ top: p[i] + (p[i + 1] - p[i]) * (t - i), behavior: 'instant' });
}
trilho.addEventListener('pointerdown', e => {
  if (e.button) return;
  inicio = e.clientX;
  arrastou = false;
});
addEventListener('pointermove', e => {
  if (inicio === null) return;
  if (!arrastou && Math.abs(e.clientX - inicio) > 6) { arrastou = true; trilho.classList.add('arrastando'); }
  if (arrastou) levar(e.clientX);
});
['pointerup', 'pointercancel'].forEach(t => addEventListener(t, () => {
  inicio = null;
  trilho.classList.remove('arrastando');
}));

/* folhinhas voando no clique */
function folhas(x, y) {
  if (calmo) return;
  for (let i = 0; i < 9; i++) {
    const f = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    const a = i / 9 * Math.PI * 2, d = 45 + (i % 3) * 18;
    f.setAttribute('viewBox', '0 0 220 220');
    f.setAttribute('class', 'folhinha');
    f.innerHTML = '<use href="#zila-broto" width="220" height="220"/>';
    f.style.cssText = `left:${x}px;top:${y}px;--x:${Math.cos(a) * d}px;--y:${Math.sin(a) * d + 24}px;--r:${(i - 4) * 50}deg`;
    f.addEventListener('animationend', () => f.remove());
    document.body.append(f);
  }
}
trilho.addEventListener('click', e => {
  if (arrastou) { e.preventDefault(); arrastou = false; return; }
  const a = e.target.closest('a');
  if (!a) { levar(e.clientX); return; }
  const r = $('.no', a).getBoundingClientRect();
  folhas(r.left + r.width / 2, r.top + r.height / 2);
});
$$('.pedir, .chamada .botao, .social').forEach(b => b.addEventListener('click', e => {
  const r = b.getBoundingClientRect();
  folhas(e.clientX || r.left + r.width / 2, e.clientY || r.top + r.height / 2);
  if (b.classList.contains('pedir')) $('#contato').scrollIntoView({ behavior: calmo ? 'auto' : 'smooth' });
}));

/* brotos do rodapé */
const jardim = $('.jardim');
const tons = ['#2B6221', '#3A762B', '#224E1A', '#2B6221', '#428232'];
jardim.innerHTML = [54, 86, 44, 112, 62, 96, 48, 128, 58, 82, 42, 104, 56].map((tam, i) =>
  `<svg viewBox="0 0 228 164" style="--s:clamp(${Math.round(tam * .6)}px,${(tam / 12.5).toFixed(1)}vw,${tam}px);--d:${i * 70}ms;--v:${(2.9 + (i % 4) * .45).toFixed(2)}s;--tom:${tons[i % tons.length]}"><use href="#zila-folhas"/></svg>`).join('');
jardim.addEventListener('click', e => {
  const broto = e.target.closest('svg');
  if (!broto) return;
  const r = broto.getBoundingClientRect();
  folhas(r.left + r.width / 2, r.top + r.height * .4);
});

/* anima o jardim e a logo quando aparecem na tela */
const aoAparecer = new IntersectionObserver(entradas => entradas.forEach(e => {
  if (!e.isIntersecting) return;
  e.target.classList.add('animar');
  aoAparecer.unobserve(e.target);
}), { threshold: .2 });
[jardim, $('.gigante')].forEach(el => aoAparecer.observe(el));

['copy', 'cut', 'contextmenu', 'dragstart', 'selectstart'].forEach(tipo =>
  document.addEventListener(tipo, e => { if (!e.target.closest?.('input, textarea')) e.preventDefault(); }));
