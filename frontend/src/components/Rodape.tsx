import { useEffect, useState } from 'react';
import type { CSSProperties, MouseEvent } from 'react';
import { SECOES } from './Topo';
import { useAparecer } from '../hooks/useAparecer';
import type { Folhas } from '../hooks/useFolhas';

/* brotos do rodapé */
const TONS = ['#2B6221', '#3A762B', '#224E1A', '#2B6221', '#428232'];
const TAMANHOS = [54, 86, 44, 112, 62, 96, 48, 128, 58, 82, 42, 104, 56];

/* horário de funcionamento (horário de Brasília) */
const ABRE = 8;
const FECHA = 15;
const ENDERECO = 'Rua das Ruas, 88, Bairro dos Bairros, SP';
const MAPA = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ENDERECO)}`;

/** Diz se a loja está aberta agora e quando abre/fecha. */
function statusLoja(agora = new Date()) {
  const sp = new Date(agora.toLocaleString('en-US', { timeZone: 'America/Sao_Paulo' }));
  const dia = sp.getDay(); // 0 = domingo
  const hora = sp.getHours() + sp.getMinutes() / 60;
  const util = dia >= 1 && dia <= 5;

  if (util && hora >= ABRE && hora < FECHA) {
    return { aberto: true, texto: `Aberto agora · fecha às ${FECHA}h` };
  }
  if (util && hora < ABRE) return { aberto: false, texto: `Fechado · abre hoje às ${ABRE}h` };
  const amanhaUtil = dia >= 0 && dia <= 4; // dom a qui → amanhã é dia útil
  return {
    aberto: false,
    texto: amanhaUtil ? `Fechado · abre amanhã às ${ABRE}h` : `Fechado · abre segunda às ${ABRE}h`,
  };
}

function useStatusLoja() {
  const [status, setStatus] = useState(statusLoja);
  useEffect(() => {
    const id = setInterval(() => setStatus(statusLoja()), 60_000);
    return () => clearInterval(id);
  }, []);
  return status;
}

interface Props {
  folhas: Folhas;
}

/** Rodapé: jardim animado, chamada para contato, colunas e logo gigante. */
export default function Rodape({ folhas }: Props) {
  const [jardimRef, jardimAnimar] = useAparecer<HTMLDivElement>();
  const [gigRef, gigAnimar] = useAparecer<HTMLDivElement>();
  const status = useStatusLoja();

  const aoClicarBotao = (e: MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    folhas(e.clientX || r.left + r.width / 2, e.clientY || r.top + r.height / 2);
  };

  const aoClicarJardim = (e: MouseEvent<HTMLDivElement>) => {
    const broto = (e.target as Element).closest('svg:not(.terra)');
    if (!broto) return;
    const r = broto.getBoundingClientRect();
    folhas(r.left + r.width / 2, r.top + r.height * 0.4);
  };

  /* o broto do logo fica ~40% da largura e ~15% da altura */
  const aoClicarLogo = (e: MouseEvent<SVGSVGElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    folhas(r.left + r.width * 0.4, r.top + r.height * 0.15);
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
        {/* terra ondulada onde os brotos estão plantados */}
        <svg className="terra" viewBox="0 0 1200 40" preserveAspectRatio="none">
          <path
            className="terra-chao"
            d="M0 18 C 100 6 200 28 300 16 S 500 6 600 18 S 800 30 900 16 S 1100 8 1200 18 V40 H0 Z"
          />
          <path
            className="terra-borda"
            d="M0 18 C 100 6 200 28 300 16 S 500 6 600 18 S 800 30 900 16 S 1100 8 1200 18"
          />
        </svg>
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
          <p className={'status' + (status.aberto ? ' aberto' : '')} aria-live="polite">
            <span className="luz" aria-hidden="true"></span>
            {status.texto}
          </p>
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
          <address>
            Rua das Ruas, 88
            <br />
            Bairro dos Bairros
            <br />
            Bem ali ó, SP
          </address>
          <p className="detalhe">Seg a Sex, das {ABRE}h às {FECHA}h</p>
          <a className="mapa" href={MAPA} target="_blank" rel="noreferrer">
            Como chegar <span aria-hidden="true">↗</span>
          </a>
        </div>
        <div>
          <h3>Acompanhe</h3>
          <ul>
            <li>
              <button type="button" className="social" onClick={aoClicarBotao}>
                <svg className="icone-social" viewBox="0 0 24 24" aria-hidden="true">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.3" cy="6.7" r=".6" />
                </svg>
                Instagram <span aria-hidden="true">↗</span>
              </button>
            </li>
            <li>
              <button type="button" className="social" onClick={aoClicarBotao}>
                <svg className="icone-social" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                </svg>
                WhatsApp <span aria-hidden="true">↗</span>
              </button>
            </li>
          </ul>
        </div>
      </div>

      <div className={'gigante' + (gigAnimar ? ' animar' : '')} ref={gigRef}>
        <svg className="letreiro" viewBox="0 0 1256 854" aria-hidden="true" onClick={aoClicarLogo}>
          <use href="#zila-logo" />
        </svg>
        <span className="sombra" aria-hidden="true"></span>
      </div>

      <div className="base">
        <p>
          © <span id="ano">{new Date().getFullYear()}</span> Zila
        </p>
        <p className="feito">Cultivado</p>
        <a className="subir" href="#inicio">
          Voltar ao topo
          <b aria-hidden="true">
            <svg viewBox="0 0 24 24">
              <path d="M12 19V5M5 12l7-7 7 7" />
            </svg>
          </b>
        </a>
      </div>
    </footer>
  );
}
