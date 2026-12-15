// The Serverless Scanner logo: the Material Symbols "qr_code_scanner" glyph (Apache 2.0) the app and the
// first landing used, beside the name. Drawn inline so no icon font loads.
export const SCANNER_PATH =
  'M80-680v-200h200v80H160v120H80Zm0 600v-200h80v120h120v80H80Zm600 0v-80h120v-120h80v200H680Zm120-600v-120H680v-80h200v200h-80ZM700-260h60v60h-60v-60Zm0-120h60v60h-60v-60Zm-60 60h60v60h-60v-60Zm-60 60h60v60h-60v-60Zm-60-60h60v60h-60v-60Zm120-120h60v60h-60v-60Zm-60 60h60v60h-60v-60Zm-60-60h60v60h-60v-60Zm240-320v240H520v-240h240ZM440-440v240H200v-240h240Zm0-320v240H200v-240h240Zm-60 500v-120H260v120h120Zm0-320v-120H260v120h120Zm320 0v-120H580v120h120Z';

export function LogoMark({ className = 'logo-mark' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 -960 960 960" fill="currentColor" aria-hidden="true">
      <path d={SCANNER_PATH} />
    </svg>
  );
}

export default function Logo() {
  return (
    <a className="nav__logo" href="#top" aria-label="Serverless Scanner">
      <LogoMark />
      <span className="logo-name">Serverless Scanner</span>
    </a>
  );
}
