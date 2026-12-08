import type { CSSProperties, MouseEvent } from 'react';
import { SECOES } from './Topo';
import { useAparecer } from '../hooks/useAparecer';
import type { Folhas } from '../hooks/useFolhas';

/* brotos do rodapé */
const TONS = ['#2B6221', '#3A762B', '#224E1A', '#2B6221', '#428232'];
const TAMANHOS = [54, 86, 44, 112, 62, 96, 48, 128, 58, 82, 42, 104, 56];

interface Props {
  folhas: Folhas;
}

/** Rodapé: jardim animado, chamada para contato, colunas e logo gigante. */
export default function Rodape({ folhas }: Props) {
  const [jardimRef, jardimAnimar] = useAparecer<HTMLDivElement>();
  const [gigRef, gigAnimar] = useAparecer<HTMLDivElement>();

  const aoClicarBotao = (e: MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    folhas(e.clientX || r.left + r.width / 2, e.clientY || r.top + r.height / 2);
  };

  const aoClicarJardim = (e: MouseEvent<HTMLDivElement>) => {
    const broto = (e.target as Element).closest('svg');
    if (!broto) return;
    const r = broto.getBoundingClientRect();
    folhas(r.left + r.width / 2, r.top + r.height * 0.4);
  };

  return (
    <footer className="rodape" id="contato">
      <div
        className={'jardim' + (jardimAnimar ? ' animar' : '')}
        aria-hidden="true"
        ref={jardimRef}
        onClick={aoClicarJardim}
      >
        {TAMANHOS.map((tam, i) => (
          <svg
            key={i}
            viewBox="0 0 228 164"
            style={
              {
                '--s': `clamp(${Math.round(tam * 0.6)}px,${(tam / 12.5).toFixed(1)}vw,${tam}px)`,
                '--d': `${i * 70}ms`,
                '--v': `${(2.9 + (i % 4) * 0.45).toFixed(2)}s`,
                '--tom': TONS[i % TONS.length],
              } as CSSProperties
            }
          >
            <use href="#zila-folhas" />
          </svg>
        ))}
      </div>
      <svg className="marca-fundo" viewBox="0 0 969 879" aria-hidden="true">
        <use href="#zila-z" />
      </svg>

      <div className="chamada">
        <div className="chamada-texto">
          <p className="kicker">
            <span className="ponto" aria-hidden="true"></span>Encomendas &amp; Flores
          </p>
          <h2>bla bla bla frase legal</h2>
        </div>
        <div className="chamada-acao">
          <button type="button" className="botao claro" onClick={aoClicarBotao}>
            <svg
              className="icone-btn"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
            </svg>
            <span>Chamar no WhatsApp</span>
          </button>
          <p className="horario-nota">Seg a Sex · 8h às 15h</p>
        </div>
      </div>

      <div className="colunas">
        <div>
          <h3>Navegue</h3>
          <ul>
            {SECOES.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`}>{s.nome}</a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3>Visite</h3>
          <p>
            Rua das Ruas, 88
            <br />
            Bairro dos Bairros
            <br />
            Bem ali ó, SP
          </p>
          <p className="detalhe">Seg – Sex · 8h às 15h</p>
        </div>
        <div>
          <h3>Acompanhe</h3>
          <ul>
            <li>
              <button type="button" className="social" onClick={aoClicarBotao}>
                Instagram <span aria-hidden="true">↗</span>
              </button>
            </li>
            <li>
              <button type="button" className="social" onClick={aoClicarBotao}>
                WhatsApp <span aria-hidden="true">↗</span>
              </button>
            </li>
          </ul>
        </div>
      </div>

      <div className={'gigante' + (gigAnimar ? ' animar' : '')} ref={gigRef}>
        <svg className="letreiro" viewBox="0 0 1256 854" aria-hidden="true">
          <use href="#zila-logo" />
        </svg>
      </div>

      <div className="base">
        <p>
          © <span id="ano">{new Date().getFullYear()}</span> Zila
        </p>
        <a className="subir" href="#inicio">
          Voltar ao topo <b aria-hidden="true">↑</b>
        </a>
      </div>
    </footer>
  );
}
