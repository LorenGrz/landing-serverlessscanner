import MsIcon, { type MsIconName } from './MsIcon';

// What the app returns, one card per screen of its own (Dashboard, Opportunity Detail, Roadmap, Export),
// text only: the landing has one real screenshot of the app and it is the hero's.

const CARDS: { icon: MsIconName; title: string; body: string }[] = [
  { icon: 'dashboard', title: 'Serverless Score de 0 a 100', body: 'Con un resumen ejecutivo y el ahorro anual estimado.' },
  { icon: 'scatter_plot', title: 'Matriz de migración', body: 'Cruza el ahorro con la complejidad de cada oportunidad.' },
  { icon: 'block', title: 'Lo que no conviene migrar', body: 'Con la razón técnica y cuándo revisarlo.' },
  { icon: 'lightbulb', title: 'Cada oportunidad con su template SAM', body: 'Fit score, arquitectura AWS de destino y cronograma por fases.' },
  { icon: 'checklist', title: 'Roadmap de 30 días', body: 'Semana por semana, con el estado de cada fase.' },
  { icon: 'picture_as_pdf', title: 'El análisis en un PDF', body: 'Para quien decide y no es técnico.' },
];

export default function Results() {
  return (
    <section className="section" id="resultados" aria-labelledby="resultados-h">
      <div className="wrap">
        <div className="section-head">
          <h2 id="resultados-h">
            Lo que devuelve Serverless Scanner. <span className="muted">Del stack que describís al PDF para quien decide.</span>
          </h2>
        </div>
        <div className="grid">
          {CARDS.map((c) => (
            <article className="card card--row card--open m-nolift span-4" key={c.title}>
              <h3>
                <MsIcon name={c.icon} className="card-ico" />
                {c.title}
              </h3>
              <p>{c.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
