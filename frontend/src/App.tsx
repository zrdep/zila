import { useRef } from 'react';
import type { MouseEvent } from 'react';
import Sprite from './components/Sprite';
import Topo from './components/Topo';
import Rodape from './components/Rodape';
import Inicio from './components/Inicio';
import { useFolhas } from './hooks/useFolhas';
import { useTrilho } from './hooks/useTrilho';
import { useProtecao } from './hooks/useProtecao';

export default function App() {
  const topoRef = useRef<HTMLElement>(null);
  const trilhoRef = useRef<HTMLDivElement>(null);
  const { lista, soltar, remover } = useFolhas();

  useTrilho(topoRef, trilhoRef, soltar);
  useProtecao();

  const aoPedir = (e: MouseEvent<HTMLButtonElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    soltar(e.clientX || r.left + r.width / 2, e.clientY || r.top + r.height / 2);
    const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;
    document.getElementById('contato')?.scrollIntoView({ behavior: calmo ? 'auto' : 'smooth' });
  };

  return (
    <>
      <Sprite />

      {/* ================= TOPO ================= */}
      <Topo topoRef={topoRef} trilhoRef={trilhoRef} onPedir={aoPedir} />

      {/* ================= CONTEÚDO ================= */}
      <main>
        <Inicio folhas={soltar} onPedir={aoPedir} />
        <section id="flores"></section>
        <section id="sobre"></section>
      </main>

      {/* ================= RODAPÉ ================= */}
      <Rodape folhas={soltar} />

      {/* folhinhas voando no clique */}
      {lista.map((f) => (
        <svg
          key={f.id}
          viewBox="0 0 220 220"
          className="folhinha"
          style={
            {
              left: `${f.x}px`,
              top: `${f.y}px`,
              '--x': `${f.dx}px`,
              '--y': `${f.dy}px`,
              '--r': `${f.rot}deg`,
            } as React.CSSProperties
          }
          onAnimationEnd={() => remover(f.id)}
        >
          <use href="#zila-broto" width="220" height="220" />
        </svg>
      ))}
    </>
  );
}
