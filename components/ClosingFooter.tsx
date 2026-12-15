import Logo from './Logo';
import { links, mainAction } from '@/lib/site';

// footer.closing: row 1 the dealt close (close-type: the h2, a line, the big button across the .wrap),
// row 2 the dealt footer (footer-statement: the lit ground, inset 8px), its columns named as the nav.
export default function ClosingFooter() {
  return (
    <footer className="footer closing footer--statement" id="contact" aria-labelledby="close-h">
      <div className="wrap">
        <div className="closing__cta close--type">
          <div className="section-head">
            <h2 id="close-h">El código completo está en GitHub</h2>
            <p>El repositorio LorenGrz/ServerlessScanner tiene el frontend y el template SAM.</p>
          </div>
          <a className="btn btn--primary btn--xl btn--wide" href={links.repo}>
            {mainAction}
            <svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true">
              <path className="m-arrow__stem" d="M1 6h8" />
              <path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" />
            </svg>
          </a>
        </div>
        <div className="closing__links">
          <div className="grid">
            <div className="span-4 stack-4">
              <Logo />
              <p className="footer__lede">Roadmaps serverless para infraestructura SaaS.</p>
            </div>
            <div className="span-2 start-7 footer__col">
              <h3>Producto</h3>
              <ul>
                <li>
                  <a href="#analisis">Análisis</a>
                </li>
                <li>
                  <a href="#resultados">Resultados</a>
                </li>
              </ul>
            </div>
            <div className="span-2 footer__col">
              <h3>Técnica</h3>
              <ul>
                <li>
                  <a href="#stack">Stack</a>
                </li>
                <li>
                  <a href="#preguntas">Preguntas</a>
                </li>
              </ul>
            </div>
            <div className="span-2 footer__col">
              <h3>Autor</h3>
              <ul>
                <li>
                  <a href={links.portfolio}>Portfolio</a>
                </li>
                <li>
                  <a href={links.email}>Email</a>
                </li>
              </ul>
            </div>
          </div>
          <div className="footer__legal">
            <span>&copy; 2026 Lorenzo Graizzaro. Proyecto de portfolio.</span>
            <div className="socials" />
            <span>Los nombres y logos de productos son marcas de sus dueños.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
