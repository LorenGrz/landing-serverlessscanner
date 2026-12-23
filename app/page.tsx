import type { CSSProperties } from 'react';
import { Logo } from '@/components/Logo';
import { Shot } from '@/components/Shot';
import { PORTFOLIO_URL, REPO_URL } from '@/lib/base';

// Every line is backed by the app (LorenGrz/ServerlessScanner, frontend/src): the steps by
// pages/NewAnalysis.tsx and pages/Progress.tsx, what it returns by types.ts and the Dashboard,
// OpportunityDetail, Roadmap and Export pages. The one screenshot is real (public/).
const STEPS = [
  {
    title: 'Poné el nombre de tu producto',
    body: 'Es el único dato obligatorio para correr el escaneo, por ejemplo «Gym Booking SaaS».',
  },
  {
    title: 'Armá tu stack y contá qué te duele',
    body: 'Elegís de una lista de más de 40 tecnologías o sumás las tuyas, y anotás los problemas, como EC2 caro fuera de las horas pico.',
  },
  {
    title: 'Corré el escaneo',
    body: 'Run Scan arma el análisis en cinco etapas y te lleva al tablero con el resultado.',
  },
];

const FEATURES: { title: string; body: string }[] = [
  {
    title: 'Puntúa tu stack de 0 a 100',
    body: 'El Serverless Score viene con un resumen ejecutivo y el ahorro anual estimado.',
  },
  {
    title: 'Ordena lo que conviene migrar',
    body: 'Cada oportunidad trae su ahorro, complejidad, riesgo y la arquitectura de AWS a la que pasaría.',
  },
  {
    title: 'Marca lo que no conviene tocar',
    body: 'Lo que todavía no conviene migrar viene con la razón y cuándo revisarlo.',
  },
  {
    title: 'Arma un plan de 30 días',
    body: 'Semana por semana, con las tareas de cada fase y su estado.',
  },
];

/** Screens per section at 1440x900 (--h) and on a phone (--hm). */
const screens = (h: number, hm = h) => ({ '--h': h, '--hm': hm }) as CSSProperties;

function CodeButton() {
  return (
    <a href={REPO_URL} className="btn btn--primary">
      Ver el código
    </a>
  );
}

export default function Home() {
  return (
    <>
      <header className="nav absolute inset-x-0 top-0 z-10">
        <div className="wrap flex items-center justify-between gap-4 py-5">
          <a href="#contenido" className="skip-link">
            Saltar al contenido
          </a>
          <span className="flex items-center gap-3 font-display text-xl font-black">
            <Logo />
            <span className="hidden sm:inline">Serverless Scanner</span>
          </span>
          <CodeButton />
        </div>
      </header>

      <main id="contenido">
        {/* Hero: what it is, for whom, the main action and the app itself. */}
        <section
          className="hero relative flex min-h-[100svh] flex-col pt-24 lg:pb-16 lg:pt-32"
          style={screens(1)}
          data-enter
          aria-labelledby="hero-h"
        >
          <div className="wrap flex min-h-0 flex-1 flex-col gap-10 lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] lg:items-center lg:gap-16">
            <div className="hero-text flex flex-col items-start gap-6">
              <h1
                id="hero-h"
                className="font-display text-[clamp(2.4rem,5vw,4.25rem)] font-bold leading-[1.04] tracking-tight"
              >
                Qué de tu SaaS conviene pasar <span className="text-secondary">a AWS serverless</span>
              </h1>
              <p className="max-w-xl text-lg leading-relaxed text-on-surface-variant">
                Cargás el nombre de tu producto, su stack y lo que te duele. Te devuelve qué conviene migrar, cuánto
                ahorrarías por año y un plan de 30 días.
              </p>
              <CodeButton />
              <p className="text-sm text-on-surface-variant">
                Pensado para CTOs y líderes técnicos. La app ya no está en línea.
              </p>
            </div>
            <Shot
              file="screenshot-new-analysis.png"
              alt="La pantalla New Analysis de Serverless Scanner: subir diagramas y capturas, el nombre del producto y el stack (React, Node.js, PostgreSQL) con más tecnologías para sumar."
              width={1440}
              height={900}
              priority
            />
          </div>
        </section>

        {/* How a scan goes */}
        <section id="como-funciona" className="section justify-center bg-surface-low" style={screens(1)}>
          <div className="wrap grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] lg:items-start lg:gap-16">
            <div>
              <h2 className="font-display text-[clamp(2rem,3.6vw,3rem)] font-bold leading-tight tracking-tight">
                Un análisis en 3 pasos
              </h2>
              <p className="mt-4 max-w-xl text-lg text-on-surface-variant">
                No le das acceso a tu cuenta de AWS: el análisis sale del nombre, el stack y los problemas que cargás.
              </p>
            </div>
            <ol className="flex flex-col gap-8">
              {STEPS.map((step, i) => (
                <li key={step.title} className="grid grid-cols-[2rem_1fr] gap-x-5">
                  <h3 className="contents">
                    <span className="row-span-2 font-display text-3xl font-bold leading-none text-secondary">{i + 1}</span>
                    <span className="text-lg font-semibold">{step.title}</span>
                  </h3>
                  <p className="col-start-2 mt-1 text-on-surface-variant">{step.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* What it returns */}
        <section id="funciones" className="section justify-center" style={screens(1, 2)}>
          <div className="wrap grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] lg:items-start lg:gap-16">
            <div>
              <h2 className="font-display text-[clamp(2rem,3.6vw,3rem)] font-bold leading-tight tracking-tight">
                Lo que te devuelve Serverless Scanner
              </h2>
              <p className="mt-4 max-w-xl text-lg text-on-surface-variant">
                Un tablero pensado para quien decide, que se exporta como informe para el equipo o el directorio.
              </p>
            </div>
            <ul className="grid gap-3 sm:grid-cols-2 sm:gap-4">
              {FEATURES.map((f) => (
                <li key={f.title} className="rounded-xl border border-outline-variant bg-surface-lowest p-5 sm:p-6">
                  <h3 className="text-lg font-semibold leading-snug">{f.title}</h3>
                  <p className="mt-1.5 text-on-surface-variant">{f.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      {/* The close and the footer, one last screen */}
      <footer className="footer closing section bg-surface-low" style={screens(1)} aria-labelledby="close-h">
        <div className="wrap flex flex-1 flex-col justify-between gap-16">
          <div className="closing__cta grid items-start gap-10 lg:grid-cols-[1fr_auto]">
            <div>
              <h2
                id="close-h"
                className="max-w-3xl font-display text-[clamp(2rem,3.6vw,3rem)] font-bold leading-tight tracking-tight"
              >
                Todo el código de Serverless Scanner, en GitHub
              </h2>
              <p className="mt-4 max-w-xl text-lg text-on-surface-variant">
                El backend que hacía el análisis se dio de baja: el repositorio guarda la app en React.
              </p>
              <div className="mt-10 flex flex-wrap gap-3">
                <CodeButton />
              </div>
            </div>
            <Logo size={240} className="hidden lg:inline-flex" />
          </div>
          <div className="closing__links flex flex-col gap-4 border-t border-outline-variant pt-8 text-sm text-on-surface-variant sm:flex-row sm:items-center sm:justify-between">
            <p>Proyecto de portfolio de Lorenzo Graizzaro.</p>
            <a href={PORTFOLIO_URL} className="btn btn--secondary self-start sm:self-auto">
              Ver el portfolio
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
