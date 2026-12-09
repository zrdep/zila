import type { CSSProperties, MouseEvent, RefObject } from 'react';

const CAULE =
  'M0 10Q25 1 50 10T100 10T150 10T200 10T250 10T300 10T350 10T400 10T450 10T500 10T550 10T600 10';

export const SECOES = [
  { id: 'inicio', nome: 'Início' },
  { id: 'flores', nome: 'Flores' },
  { id: 'sobre', nome: 'Sobre' },
  { id: 'contato', nome: 'Contato' },
];

interface Props {
  topoRef: RefObject<HTMLElement>;
  trilhoRef: RefObject<HTMLDivElement>;
  onPedir: (e: MouseEvent<HTMLButtonElement>) => void;
}

/** Cabeçalho: logo, trilho (caule) de navegação e botão de pedido. */
export default function Topo({ topoRef, trilhoRef, onPedir }: Props) {
  const ultimo = SECOES.length - 1;
  return (
    <header className="topo" ref={topoRef}>
      <a className="marca" href="#inicio" aria-label="Zila Floricultura, início">
        <svg className="logo" viewBox="0 0 1256 854" aria-hidden="true">
          <use href="#zila-logo" />
        </svg>
      </a>
      <nav aria-label="Principal">
        <div className="trilho" ref={trilhoRef}>
          <svg className="caule" viewBox="0 0 600 20" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <linearGradient id="caule-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#2B6221" />
                <stop offset="100%" stopColor="#7BB347" />
              </linearGradient>
            </defs>
            <path d={CAULE} />
          </svg>
          <svg className="caule vivo" viewBox="0 0 600 20" preserveAspectRatio="none" aria-hidden="true">
            <path d={CAULE} stroke="url(#caule-grad)" />
          </svg>
          <span className="polen" aria-hidden="true"></span>
          {SECOES.map((s, i) => (
            <a key={s.id} href={`#${s.id}`} style={{ '--p': (i / ultimo).toFixed(4) } as CSSProperties}>
              <svg className="broto" viewBox="0 0 228 164" aria-hidden="true">
                <use href="#zila-folhas" />
              </svg>
              <span className="no" aria-hidden="true"></span>
              <span className="nome">{s.nome}</span>
            </a>
          ))}
        </div>
      </nav>
      <button type="button" className="botao pedir" onClick={onPedir}>
        <svg className="pedir-icone" viewBox="0 0 228 164" aria-hidden="true">
          <use href="#zila-folhas" />
        </svg>
        <span>Fazer pedido</span>
      </button>
    </header>
  );
}
