import { Fragment, useCallback, useEffect, useRef, useState } from 'react';
import type { CSSProperties, MouseEvent, PointerEvent } from 'react';
import type { Folhas } from '../hooks/useFolhas';

const BUQUES = [
  {
    img: '/images/buques/a.png',
    largura: 805,
    nome: 'Paixão',
    desc: 'Rosas vermelhas, mosquitinho e eucalipto, num papel vinho com laço de cetim.',
    cor: '#F2CDBF',
    petala: '#C8202F',
  },
  {
    img: '/images/buques/b.png',
    largura: 769,
    nome: 'Ensolarado',
    desc: 'Girassóis, rosas brancas e solidago, embrulhados em papel kraft.',
    cor: '#F5D98C',
    petala: '#E5A81F',
  },
  {
    img: '/images/buques/c.png',
    largura: 728,
    nome: 'Doçura',
    desc: 'Lírios, rosas cor-de-rosa e mosquitinho, num laço rosa com cartão.',
    cor: '#F6D0DA',
    petala: '#E27C9C',
  },
];

/* pétalas caindo no fundo: posição, atraso, duração, tamanho, vento */
const PETALAS = [
  [6, 0, 11, 14, 60],
  [18, 4, 14, 10, -40],
  [31, 8, 12, 16, 80],
  [44, 2, 15, 11, -70],
  [57, 6, 13, 13, 50],
  [69, 1, 16, 9, -30],
  [81, 5, 12, 15, 70],
  [93, 9, 14, 12, -60],
];

/* linha do tempo do scroll (0 a 1) */
const INTRO_FIM = 0.14; // título sai, vitrine assume o centro
const PASSO = 0.31; // quanto de scroll cada troca de buquê usa
const FINAL_INI = 0.8; // começa o "escolha o seu"
const FINAL_FIM = 0.97;

const limitar = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const suave = (a: number, b: number, v: number) => {
  const t = limitar((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const rgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
const misturarCor = (a: string, b: string, t: number) => {
  const [x, y] = [rgb(a), rgb(b)];
  return `rgb(${x.map((v, i) => Math.round(mix(v, y[i], t))).join(' ')})`;
};

interface Props {
  folhas: Folhas;
  onPedir: (e: MouseEvent<HTMLButtonElement>) => void;
}

/** Início: vitrine de buquês contada pelo scroll (título → um buquê por vez → todos lado a lado). */
export default function Inicio({ folhas, onPedir }: Props) {
  const secRef = useRef<HTMLElement>(null);
  const fixoRef = useRef<HTMLDivElement>(null);
  const giroRef = useRef<HTMLDivElement>(null);
  const buqueRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const nomeRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const infoRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [ativo, setAtivo] = useState(0);
  const [fase, setFase] = useState<'abertura' | 'vitrine' | 'final'>('abertura');

  /* motor: lê o scroll e posiciona tudo a cada quadro */
  useEffect(() => {
    const sec = secRef.current;
    const fixo = fixoRef.current;
    if (!sec || !fixo) return;
    let quadro = 0;

    const atualizar = () => {
      quadro = 0;
      const celular = innerWidth <= 820;
      const topo = parseFloat(getComputedStyle(fixo).top) || 0;
      const total = sec.offsetHeight - fixo.offsetHeight;
      const p = limitar((topo - sec.getBoundingClientRect().top) / total);

      const intro = suave(0, INTRO_FIM, p);
      const bruto = limitar((p - INTRO_FIM) / (PASSO * 2)) * 2;
      const base = Math.min(Math.floor(bruto), 1);
      const c = base + suave(0.25, 0.75, bruto - base); // descansa em cada buquê
      const fim = suave(FINAL_INI, FINAL_FIM, p);

      const k = Math.min(Math.floor(c), 1);
      const t = c - k;
      fixo.style.setProperty('--p', p.toFixed(4));
      fixo.style.setProperty('--intro', intro.toFixed(4));
      fixo.style.setProperty('--fim', fim.toFixed(4));
      fixo.style.setProperty('--avanco', (c / 2).toFixed(4));
      fixo.style.setProperty('--cor', misturarCor(BUQUES[k].cor, BUQUES[k + 1].cor, t));
      fixo.style.setProperty('--petala', misturarCor(BUQUES[k].petala, BUQUES[k + 1].petala, t));

      BUQUES.forEach((_, i) => {
        const d = i - c;
        const ad = Math.abs(d);

        /* abertura: leque com um de cada lado */
        const leque = [
          { x: 0, y: 0, s: 1, r: 0, o: 1 },
          { x: 52, y: -6, s: 0.58, r: 12, o: 1 },
          { x: -52, y: -6, s: 0.58, r: -12, o: 1 },
        ][i];
        /* vitrine: carrossel guiado pelo scroll */
        const roda = {
          x: d * (celular ? 70 : 78),
          y: Math.min(ad, 1.5) * 8,
          s: 1 - Math.min(ad, 1.5) * 0.42,
          r: d * 16,
          o: limitar(1.7 - ad),
        };
        /* final: no desktop, os 3 lado a lado; no celular, 2 em cima + 1 embaixo */
        const fila = celular
          ? [
              { x: -46, y: -62, s: 0.52, r: 0, o: 1 },
              { x: 46, y: -62, s: 0.52, r: 0, o: 1 },
              { x: 0, y: 8, s: 0.56, r: 0, o: 1 },
            ][i]
          : {
              x: (i - 1) * 118,
              y: -16,
              s: 0.76,
              r: 0,
              o: 1,
            };
        const a = intro;
        const pos = {
          x: mix(mix(leque.x, roda.x, a), fila.x, fim),
          y: mix(mix(leque.y, roda.y, a), fila.y, fim),
          s: mix(mix(leque.s, roda.s, a), fila.s, fim),
          r: mix(mix(leque.r, roda.r, a), fila.r, fim),
          o: mix(mix(leque.o, roda.o, a), fila.o, fim),
        };
        const el = buqueRefs.current[i];
        if (el) {
          el.style.transform = `translate(calc(-50% + ${pos.x}%), ${pos.y}%) rotate(${pos.r}deg) scale(${pos.s})`;
          el.style.opacity = pos.o.toFixed(3);
          el.style.zIndex = String(10 - Math.round(mix(i, ad * 2, a) * (1 - fim)));
          el.style.filter = `saturate(${mix(1, 0.75, limitar(ad) * (1 - fim)).toFixed(2)})`;
        }

        const nome = nomeRefs.current[i];
        if (nome) {
          nome.style.transform = `translate(calc(-50% + ${d * 62}vw), -50%)`;
          nome.style.opacity = (limitar(1 - ad * 1.2) * intro * (1 - fim)).toFixed(3);
        }

        const info = infoRefs.current[i];
        if (info) {
          const vis = limitar(1 - ad * 2.5) * intro * (1 - fim);
          info.style.opacity = vis.toFixed(3);
          info.style.transform = `translateY(${d * 46}px)`;
          info.style.visibility = vis > 0.05 ? 'visible' : 'hidden';
          info.style.pointerEvents = vis > 0.6 ? 'auto' : 'none';
        }
      });

      setAtivo(Math.round(c));
      setFase(fim > 0.5 ? 'final' : intro > 0.5 ? 'vitrine' : 'abertura');
    };

    const pedir = () => {
      if (!quadro) quadro = requestAnimationFrame(atualizar);
    };
    atualizar();
    addEventListener('scroll', pedir, { passive: true });
    addEventListener('resize', pedir);
    return () => {
      removeEventListener('scroll', pedir);
      removeEventListener('resize', pedir);
      cancelAnimationFrame(quadro);
    };
  }, []);

  /* rola a página até o ponto em que o buquê i fica no centro */
  const irPara = useCallback((i: number) => {
    const sec = secRef.current;
    const fixo = fixoRef.current;
    if (!sec || !fixo) return;
    const topo = parseFloat(getComputedStyle(fixo).top) || 0;
    const total = sec.offsetHeight - fixo.offsetHeight;
    const alvo = sec.getBoundingClientRect().top + scrollY - topo + (INTRO_FIM + PASSO * i) * total;
    const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;
    scrollTo({ top: alvo + 2, behavior: calmo ? 'auto' : 'smooth' });
  }, []);

  const aoClicarBuque = (i: number, e: MouseEvent<HTMLButtonElement>) => {
    if (fase === 'final' || (fase === 'vitrine' && i === ativo)) {
      const r = e.currentTarget.getBoundingClientRect();
      folhas(e.clientX || r.left + r.width / 2, e.clientY || r.top + r.height * 0.3);
      return;
    }
    irPara(i);
  };

  /* leve inclinação 3D seguindo o mouse */
  const aoMover = (e: PointerEvent<HTMLDivElement>) => {
    const el = giroRef.current;
    if (!el || e.pointerType !== 'mouse') return;
    el.style.setProperty('--rx', ((e.clientX / innerWidth) * 2 - 1).toFixed(3));
    el.style.setProperty('--ry', ((e.clientY / innerHeight) * 2 - 1).toFixed(3));
  };

  return (
    <section id="inicio" className="inicio" ref={secRef}>
      <div className="inicio-fixo" ref={fixoRef} data-fase={fase} onPointerMove={aoMover}>
        <div className="petalas" aria-hidden="true">
          {PETALAS.map(([x, d, t, s, v], i) => (
            <span
              key={i}
              style={
                {
                  '--x': `${x}%`,
                  '--d': `${d}s`,
                  '--t': `${t}s`,
                  '--s': `${s}px`,
                  '--vento': `${v}px`,
                } as CSSProperties
              }
            />
          ))}
        </div>

        {/* abertura */}
        <div className="abertura" {...(fase !== 'abertura' ? { inert: '' } : {})}>
          <h1>
            {['Flores', 'que', 'dizem'].map((p, i) => (
              <Fragment key={p}>
                <span className="palavra" style={{ '--i': i } as CSSProperties}>
                  {p}
                </span>{' '}
              </Fragment>
            ))}
            <span className="palavra destaque" style={{ '--i': 3 } as CSSProperties}>
              por você
              <svg className="risco" viewBox="0 0 300 24" preserveAspectRatio="none" aria-hidden="true">
                <path pathLength={1} d="M4 16 C 60 4 110 22 160 12 S 250 6 296 14" />
              </svg>
            </span>
          </h1>
          <p className="inicio-sub">
            Buquês montados à mão, do jeito que a ocasião pede. Escolha o seu, chame a gente no
            WhatsApp e a entrega fica por nossa conta.
          </p>
          <div className="inicio-acoes">
            <button type="button" className="botao" onClick={onPedir}>
              <svg className="icone-btn" viewBox="0 0 228 164" aria-hidden="true">
                <use href="#zila-folhas" />
              </svg>
              Encomendar um buquê
            </button>
            <button type="button" className="ver-todos" onClick={() => irPara(0)}>
              Conhecer os buquês
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 5v14M6 13l6 6 6-6" />
              </svg>
            </button>
          </div>
        </div>

        {/* palco com os buquês */}
        <div className="palco">
          <span className="sol" aria-hidden="true"></span>
          {/* nomes gigantes vazados por cima do círculo e atrás dos buquês */}
          <div className="nomes" aria-hidden="true">
            {BUQUES.map((b, i) => (
              <span key={b.nome} ref={(el) => (nomeRefs.current[i] = el)}>
                {b.nome}
              </span>
            ))}
          </div>
          <div className="palco-giro" ref={giroRef}>
            {BUQUES.map((b, i) => (
              <button
                key={b.img}
                type="button"
                className="buque"
                ref={(el) => (buqueRefs.current[i] = el)}
                style={{ '--i': i } as CSSProperties}
                aria-label={`Buquê ${b.nome}`}
                onClick={(e) => aoClicarBuque(i, e)}
              >
                <span
                  className="buque-halo"
                  style={{ '--halo': b.cor } as CSSProperties}
                  aria-hidden="true"
                />
                <img
                  src={b.img}
                  alt=""
                  width={b.largura}
                  height={1024}
                  draggable={false}
                  decoding="async"
                  {...{ fetchpriority: i === 0 ? 'high' : 'auto' }}
                />
                <span className="rotulo">{b.nome}</span>
              </button>
            ))}
          </div>
        </div>

        {/* ficha de cada buquê na vitrine */}
        {BUQUES.map((b, i) => (
          <div
            key={b.nome}
            className="ficha"
            ref={(el) => (infoRefs.current[i] = el)}
            aria-hidden={fase !== 'vitrine' || ativo !== i}
          >
            <p className="ficha-num">
              <b>{String(i + 1).padStart(2, '0')}</b> / {String(BUQUES.length).padStart(2, '0')}
            </p>
            <h2>{b.nome}</h2>
            <p className="ficha-desc">{b.desc}</p>
            <button type="button" className="botao" onClick={onPedir}>
              Quero esse
            </button>
          </div>
        ))}

        {/* final: todos lado a lado */}
        <div className="final" {...(fase !== 'final' ? { inert: '' } : {})}>
          <h2>Qual combina com você?</h2>
          <p>Montamos na hora com flores do dia. Escolha o seu e chame a gente.</p>
          <button type="button" className="botao" onClick={onPedir}>
            <svg className="icone-btn" viewBox="0 0 228 164" aria-hidden="true">
              <use href="#zila-folhas" />
            </svg>
            Encomendar agora
          </button>
        </div>

        {/* caule de progresso: um broto para cada buquê */}
        <nav className="progresso" aria-label="Buquês">
          <span className="progresso-vivo" aria-hidden="true"></span>
          {BUQUES.map((b, i) => (
            <button
              key={b.nome}
              type="button"
              className={'progresso-no' + (i <= ativo && fase !== 'abertura' ? ' brotou' : '')}
              style={{ '--k': i / (BUQUES.length - 1) } as CSSProperties}
              aria-label={`Ver buquê ${b.nome}`}
              aria-current={fase === 'vitrine' && i === ativo}
              onClick={() => irPara(i)}
            >
              <svg viewBox="0 0 228 164" aria-hidden="true">
                <use href="#zila-folhas" />
              </svg>
              <span>{b.nome}</span>
            </button>
          ))}
        </nav>

        {/* dica para rolar */}
        <div className="dica" aria-hidden="true">
          <span className="mouse">
            <i />
          </span>
          Role para descobrir
        </div>
      </div>
    </section>
  );
}
