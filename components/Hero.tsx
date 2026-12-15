import { asset, links, mainAction } from '@/lib/site';

// hero-collage (dealt): the words on span-5; on span-6 start-7 the lit frame holding the app's real
// "New Analysis" screen at its own scale, cut by the frame's right and bottom edges, and one small card
// over its lower left that shows the result (its steps loop: data-ly-steps). The frame's ground is the
// page's one effect, fluted-glass, held still.
export default function Hero() {
  return (
    <section className="hero hero--collage" data-enter aria-labelledby="hero-h">
      <div className="wrap">
        <div className="hero-text grid hero__grid">
          <div className="hero__text span-5">
            <h1 id="hero-h">Plan de migración a AWS serverless para CTOs</h1>
            <p className="hero__lead">
              Subí diagramas o el README y describí tu stack: Serverless Scanner calcula un score de
              preparación de 0 a 100 y arma un plan de 30 días con código SAM.
            </p>
            <div className="btn-row">
              <a className="btn btn--primary" href={links.repo}>
                {mainAction}
                <svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true">
                  <path className="m-arrow__stem" d="M1 6h8" />
                  <path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" />
                </svg>
              </a>
              <a className="btn btn--secondary" href="#analisis">
                Ver cómo funciona
              </a>
            </div>
            <p className="hero__proof">Proyecto de portfolio de Lorenzo Graizzaro, con el código en GitHub.</p>
          </div>
          <div
            className="hero__art span-6 start-7"
            role="img"
            aria-label="La pantalla New Analysis de Serverless Scanner, con la subida de diagramas, y un análisis terminado con su score calculado"
            data-fx="fluted-glass"
            data-fx-seed="31"
            data-fx-params='{"speed":0}'
          >
            <div className="ly-piece ly-piece--main shot-win" aria-hidden="true">
              <div className="shot-win__bar">
                <span className="shot-win__dots">
                  <i />
                  <i />
                  <i />
                </span>
                <span>Serverless Scanner · New Analysis</span>
              </div>
              <div className="shot-win__view">
                <img
                  src={asset('screenshot-new-analysis.png')}
                  alt=""
                  width={1440}
                  height={900}
                  fetchPriority="high"
                  data-source="client"
                  data-subject="la pantalla New Analysis de la app"
                />
              </div>
            </div>
            <div className="ly-piece ly-piece--note d-card" aria-hidden="true" data-ly-steps="700">
              <div className="d-card__row">
                <h5>Gym Booking SaaS</h5>
                <span className="d-chip" data-step data-step-at="4">
                  Ready
                </span>
              </div>
              <div className="d-note__line" data-step>
                <i>✓</i>
                <span>
                  <b>Diagrams and README</b> uploaded
                </span>
              </div>
              <div className="d-note__line" data-step>
                <i>✓</i>
                <span>
                  Stack: <b>React, Node.js, PostgreSQL</b>
                </span>
              </div>
              <div className="d-note__line" data-step>
                <i>✓</i>
                <span>
                  <b>Readiness score</b> calculated
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
