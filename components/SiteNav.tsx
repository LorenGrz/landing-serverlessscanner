import Logo from './Logo';
import { links, mainAction } from '@/lib/site';

// nav-centre (dealt nav-cards, dealt again: the page has no photographs for its cards).
export const NAV = [
  { href: '#analisis', label: 'Análisis' },
  { href: '#resultados', label: 'Resultados' },
  { href: '#stack', label: 'Stack' },
  { href: '#preguntas', label: 'Preguntas' },
] as const;

export default function SiteNav() {
  return (
    <header className="nav nav--centre">
      <div className="wrap nav__bar">
        <a className="skip-link" href="#top">
          Saltar al contenido
        </a>
        <Logo />
        <nav className="nav__links" aria-label="Principal">
          {NAV.map((item) => (
            <div className="nav__item" key={item.href}>
              <a className="nav__link" href={item.href}>
                {item.label}
              </a>
            </div>
          ))}
        </nav>
        <div className="nav__actions">
          <a className="btn btn--primary" href={links.repo}>
            {mainAction}
          </a>
        </div>
        <button className="nav__toggle" type="button" aria-expanded="false" aria-label="Menú">
          <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
            <path d="M2 5h14M2 13h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        </button>
      </div>
    </header>
  );
}
