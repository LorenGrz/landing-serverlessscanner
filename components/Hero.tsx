import { asset, links, mainAction } from '@/lib/site';

// hero-collage (dealt): the words on span-5; on span-6 start-7 the lit frame holding the app's real
// "New Analysis" screen at its own scale, cut by the frame's right and bottom edges. The frame's ground
// is the page's one effect, fluted-glass, held still.
export default function Hero() {
  return (
    <section className="hero hero--collage" data-enter aria-labelledby="hero-h">
      <div className="wrap">
        <div className="hero-text grid hero__grid">
          <div className="hero__text span-5">
            <h1 id="hero-h">Plan de migración a AWS serverless para CTOs</h1>
            <p className="hero__lead">
              Describí tu producto y tu stack: Serverless Scanner devuelve un Serverless Score de 0 a 100,
              las oportunidades de migración con su template SAM y un roadmap de 30 días.
            </p>
            <div className="btn-row">
              <a className="btn btn--primary" href={links.repo}>
                {mainAction}
                <svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true">
                  <path className="m-arrow__stem" d="M1 6h8" />
                  <path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" />
                </svg>
              </a>
              <a className="btn btn--secondary" href="#resultados">
                Ver cómo funciona
              </a>
            </div>
            <p className="hero__proof">Proyecto de portfolio de Lorenzo Graizzaro, con el código en GitHub.</p>
          </div>
          <div
            className="hero__art span-6 start-7"
            role="img"
            aria-label="La pantalla New Analysis de Serverless Scanner"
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
          </div>
        </div>
      </div>
    </section>
  );
}
