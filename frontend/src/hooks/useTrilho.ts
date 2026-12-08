import { useEffect } from 'react';
import type { RefObject } from 'react';
import type { Folhas } from './useFolhas';

/**
 * O caule do topo acompanha a rolagem (e, ao ser arrastado, rola a página).
 * Mesma lógica do script.js original, agora como hook.
 */
export function useTrilho(
  topoRef: RefObject<HTMLElement>,
  trilhoRef: RefObject<HTMLDivElement>,
  folhas: Folhas,
) {
  useEffect(() => {
    const topo = topoRef.current;
    const trilho = trilhoRef.current;
    if (!topo || !trilho) return;

    const links = [...trilho.querySelectorAll<HTMLAnchorElement>('a')];
    const secoes = links.map((a) => document.querySelector<HTMLElement>(a.getAttribute('href')!)!);
    const ultimo = links.length - 1;

    /* posição de rolagem que corresponde a cada nó */
    const paradas = () => {
      const fim = Math.max(document.documentElement.scrollHeight - innerHeight, 1);
      return secoes.map((s, i) =>
        i === 0 ? 0 : Math.min(s.getBoundingClientRect().top + scrollY - topo.offsetHeight, fim - (ultimo - i)),
      );
    };

    const rolar = () => {
      const y = scrollY;
      topo.classList.toggle('rolada', y > 8);
      const p = paradas();
      let i = 0;
      while (i < ultimo - 1 && y >= p[i + 1] - 2) i++;
      const trecho = Math.min(Math.max((y - p[i]) / (p[i + 1] - p[i] || 1), 0), 1);
      const lido = (i + trecho) / ultimo;
      trilho.style.setProperty('--lido', String(lido));
      /* o pólen segue a curva do caule */
      const meia = lido * 12;
      const parte = meia % 1;
      trilho.style.setProperty('--onda', (Math.floor(meia) % 2 ? 1 : -1) * 18 * parte * (1 - parte) + 'px');
      const atual = Math.floor(lido * ultimo + 0.02);
      links.forEach((a, n) => {
        a.classList.toggle('brotou', n <= atual);
        if (n === atual) a.setAttribute('aria-current', 'location');
        else a.removeAttribute('aria-current');
      });
    };

    /* arrastar o caule rola a página */
    let inicio: number | null = null;
    let arrastou = false;
    const levar = (x: number) => {
      const r = trilho.getBoundingClientRect();
      const p = paradas();
      const t = Math.min(Math.max((x - r.left) / r.width, 0), 1) * ultimo;
      const i = Math.min(Math.floor(t), ultimo - 1);
      scrollTo({ top: p[i] + (p[i + 1] - p[i]) * (t - i), behavior: 'instant' as ScrollBehavior });
    };
    const aoPressionar = (e: PointerEvent) => {
      if (e.button) return;
      inicio = e.clientX;
      arrastou = false;
    };
    const aoMover = (e: PointerEvent) => {
      if (inicio === null) return;
      if (!arrastou && Math.abs(e.clientX - inicio) > 6) {
        arrastou = true;
        trilho.classList.add('arrastando');
      }
      if (arrastou) levar(e.clientX);
    };
    const aoSoltar = () => {
      inicio = null;
      trilho.classList.remove('arrastando');
    };
    const aoClicar = (e: MouseEvent) => {
      if (arrastou) {
        e.preventDefault();
        arrastou = false;
        return;
      }
      const a = (e.target as Element).closest('a');
      if (!a) {
        levar(e.clientX);
        return;
      }
      const r = a.querySelector('.no')!.getBoundingClientRect();
      folhas(r.left + r.width / 2, r.top + r.height / 2);
    };

    addEventListener('scroll', rolar, { passive: true });
    addEventListener('resize', rolar);
    addEventListener('load', rolar);
    trilho.addEventListener('pointerdown', aoPressionar);
    addEventListener('pointermove', aoMover);
    addEventListener('pointerup', aoSoltar);
    addEventListener('pointercancel', aoSoltar);
    trilho.addEventListener('click', aoClicar);
    rolar();

    return () => {
      removeEventListener('scroll', rolar);
      removeEventListener('resize', rolar);
      removeEventListener('load', rolar);
      trilho.removeEventListener('pointerdown', aoPressionar);
      removeEventListener('pointermove', aoMover);
      removeEventListener('pointerup', aoSoltar);
      removeEventListener('pointercancel', aoSoltar);
      trilho.removeEventListener('click', aoClicar);
    };
  }, [topoRef, trilhoRef, folhas]);
}
