# AGENTS.md

Single source of truth for humans and AI agents (Codex, Cursor, Claude, others) working on **landing-serverlessscanner**. If this file and the code disagree, the code wins - fix this file.

## Documentation map (read this instead of the code)

1. `AGENTS.md` (this file) - map, how we work, workflow contract.
2. `.agents/CONTEXT.md` - current stack/architecture snapshot and repo facts.
3. `docs/plans/HANDOFF.md` - current state and how to resume, read first if work is mid-flight.
4. `docs/decisions/` - ADRs: why a non-trivial trade-off was decided the way it was.

## Purpose

Sitio estático de portfolio para [Serverless Scanner](https://github.com/LorenGrz/ServerlessScanner) — una herramienta que analiza infraestructura SaaS y genera un roadmap de migración a AWS serverless con estimación de ROI.

## Stack

- Next.js 16 (App Router, `output: 'export'`, `trailingSlash`), React 19, TypeScript. npm, Node 22 (CI).
- Sin Tailwind: el estilo es el kit de la skill `design-taste-frontend` (taste-skill 2.5.1) más `public/page.css`.

## Commands

- `npm ci` · `npm run dev` · `npm run build` (genera `./out`) · `npm run lint`

## Diseño (2026-12-15, rama `feat/taste-redesign`)

Rediseño completo con el run de taste (`SKILL.md` sección 4) dentro de este proyecto Next.

- **Tipo de página:** software (`<html data-type="software">`, metas `site-kind`/`page-type` en `metadata.other`).
- **Deal:** hero `collage`; nav `nav-centre` (salió `nav-cards`, re-dealt: no hay fotos para sus cards);
  cierre `close-type`; footer `footer-statement`; ritmo `dark-band`; botones `solid`; marca: el logo propio
  (glifo Material `qr_code_scanner`, salió `initial`); tipografía `funnel` (Funnel Display/Sans + DM Mono);
  radio `sharp`; ground `sage`; efecto `fluted-glass` en el marco del hero (quieto); sin CSS grounds
  (salieron `bg-halo`/`bg-dots`; halo no encaja con el app-frame, re-dealt: todo plano);
  momento `iris-opens` en `#stack` (salió `counter-rolls`, re-dealt: no hay cifras de prueba).
- **Colores de marca:** `start.mjs brand` con los tokens de la landing original (fondo `#f7f9fb`, tinta
  `#191c1e`, acento `#8a5100`); el bloque `:root` está en `app/layout.tsx` tal como lo imprimió.
- **Secciones (pantallas a 1440x900):** hero (1, la captura real `public/screenshot-new-analysis.png` a su
  escala, cortada por el marco), `#resultados` (1: seis cards de solo texto, una por lo que devuelve la
  app), `#stack` dark band con diagrama hub (1), `footer.closing` (1). Sin FAQ: sola ocupaba menos de una
  pantalla y sin visual (regla de taste), y la landing original no tenía.
- **Solo contenido real (2026-12-16, rama `fix/real-content`):** la página no lleva mocks de la UI de la
  app (fragmentos `data-ui` del kit, ventanas o dashboards dibujados) ni funciones que la app no tiene.
  Salieron la card de resultado del hero, la sección `#analisis` (ventana y template SAM inventados), los
  paneles de `#resultados` y `share.jpg` (captura del hero viejo). La única captura es
  `public/screenshot-new-analysis.png`, real, de la landing original (commit `e7526e8`); también es la
  imagen de Open Graph. La app no está en línea (GitHub Pages de `LorenGrz/ServerlessScanner` da 404) y su
  repo no tiene capturas, así que no hay otras. Los datos salen del código de la app: el backend
  (Lambda Node.js 22 arm64, API Gateway, SAM, Claude Haiku 4.5 en Bedrock) se dio de baja y el repo es
  solo frontend; los archivos que se suben en New Analysis no viajan al análisis (el payload es nombre,
  stack y dolores), por eso la página no dice que los lee.
- **Cómo carga el kit:** `public/assets/` son copias sin editar del kit (el gate falla con `kit-edited` si se
  tocan; para actualizarlas, copiar de nuevo desde la skill). Los CSS van como `<link>` en `app/layout.tsx`
  con `asset()` (`lib/site.ts`, antepone el `basePath`). Los módulos JS (system, motion, layout, diagrams)
  los inyecta `components/KitScripts.tsx` después de la hidratación, para que React no pise lo que el kit
  cambia en el DOM. El CSS de página (solo dentro de visuales) vive en `public/page.css`.
- **Íconos:** reales de `icons.mjs` en `public/assets/icons` (créditos en `icons-credits.json`); el logo y
  los glifos de la app (Material Symbols, Apache 2.0) van inline (`components/Logo.tsx`, `MsIcon.tsx`).
- **Links que salen:** repo `https://github.com/LorenGrz/ServerlessScanner` (acción principal "Ver el código"
  en nav, hero y cierre), portfolio y email en el footer (`lib/site.ts`).

### Correr el gate de taste

`.taste-skill/` y `shots/` están en `.gitignore`. Con Node 22, desde la raíz del repo:

```bash
S=~/.claude/skills/design-taste-frontend
npm run build
node $S/scripts/gate.mjs --start out/index.html --root out --kind software \
  --category "roadmap de migración a AWS serverless" --primary "Ver el código"   # solo la primera vez
node $S/scripts/gate.mjs out/index.html      # tiene que terminar en GATE: PASS
```

Reconstruir (`npm run build`) antes de cada corrida: el gate mira el export, no el código. Un cambio de
íconos se resuelve con `node $S/scripts/icons.mjs scan out/index.html --out public/assets/icons --colour`
y otro build.

Waiver vigente (`.taste-skill/waivers.json`, no versionado; recrearlo si se borra la carpeta):
`container-edges` en `section#stack > div.mo-io__stage`. Es la capa del momento `iris-opens` que arma el
`moment.js` del kit: queda en `display: none` cuando el disco abre y no existe con movimiento reducido ni en
el teléfono, pero la corrida rápida del gate no recorre el scroll y la mide en su estado inicial.

## Workflow contract

These rules describe this repo's CURRENT reality, detected by `project-init`'s `adopt.sh` on 2026-10-10 - not an aspiration. If a row says "nothing (convention only)", that rule is not mechanically enforced today.

| Rule | Documented | Enforced by |
|---|---|---|
| Single branch flow - `master` is both base and release branch | this section | nothing (convention only) |
| No consistent branch naming convention observed | this section | nothing (convention only) |
| Direct commits to `master` observed (1 of last 3 commits, no PR/merge-commit flow for most of them) | this section | nothing (convention only) |
| ~66% of the last 3 commit subjects on `master` are Conventional Commits | this section | nothing (convention only) |
| CI: Deploy to GitHub Pages (deploy.yml): push,workflow_dispatch | this section | nothing requires it to pass before merge |
| Repo allows: squash=true, merge-commit=true, rebase=true; delete-branch-on-merge=false | this section | GitHub repo settings (`gh repo view`) |

Changing any rule above: update this table and every enforcement point in the same change, and record it in `docs/decisions/`.

### Recommended (not enforced yet)
- Branch protection on `master` (required status checks, no force-push).


## Documentation rules

- Any decision with a real trade-off (architecture, a hard-to-reverse library/service choice, data model, security trade-off) gets a new ADR under the ADR directory above.
- When work pauses mid-flight, update `docs/plans/HANDOFF.md` before stopping, not after.
- A change that alters architecture, env vars, commands, or deploy updates `AGENTS.md` and `.agents/CONTEXT.md` in the same change.
- Changing any "Workflow contract" rule updates every enforcement point in the same change, per that section above.
