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
- Tailwind CSS 3 (`tailwind.config.ts` con la paleta de la app, `postcss.config.js`), Inter con `next/font/google`
  y solo la capa de movimiento del kit taste (`public/assets/motion/`).

## Commands

- `npm ci` · `npm run dev` · `npm run build` (genera `./out`) · `npm run lint`

## Diseño (2026-12-22, rama `feat/landing-sencilla`)

Sigue el molde de la landing del Anotador de truco (`landing-anotadortruco`) a pedido de Loren (2026-12-22): la
versión anterior (run de taste, con diagrama hub, stack y momento animado) "no tenía sentido"; esta explica en
criollo qué hace la herramienta y para quién.

- **Archivos:** todo en `app/page.tsx` (secciones, pasos y tarjetas como constantes), `app/layout.tsx` (metadatos,
  Inter, script `ENTER`), `app/globals.css` (tokens de la capa de movimiento, `.section` con `--h/--hm`, botones),
  `components/Shot.tsx` (captura en marco de ventana), `components/Logo.tsx` (glifo Material `qr_code_scanner`,
  Apache 2.0, blanco sobre cuadrado negro como en el sidebar de la app), `components/KitMotion.tsx` (carga
  `motion.js` después de la hidratación) y `lib/base.ts` (`BASE` y los links).
- **Paleta y tipografía:** las de la app (`frontend/tailwind.config.ts` e `index.html` de ServerlessScanner): fondo
  `#f7f9fb`, tinta `#191c1e`, botones negros como su "Run Scan", acento `#8a5100`, Inter.
- **Secciones (pantallas a 1440x900):** header (logo, nombre, "Ver el código"); hero (1: qué es y para quién, la
  captura real `public/screenshot-new-analysis.png`); `#como-funciona` (1: "Un análisis en 3 pasos", sin captura);
  `#funciones` (1: "Lo que te devuelve", 4 tarjetas); cierre y footer (1). Sin sección de capturas: hay una sola.
- **Datos:** cada línea sale del código de la app (`frontend/src`): los pasos de `pages/NewAnalysis.tsx` (nombre
  obligatorio, más de 40 tecnologías, problemas opcionales) y `pages/Progress.tsx` (cinco etapas y el tablero); lo
  que devuelve, de `types.ts` y las páginas Dashboard, OpportunityDetail, Roadmap y Export. Los archivos que se
  suben en New Analysis no viajan al análisis (`api.ts`: el payload es nombre, stack y problemas), por eso la página
  no dice que los lee. La app no está en línea (backend dado de baja, repo solo frontend): la acción principal es
  "Ver el código".
- **Base path:** `basePath` solo bajo GitHub Actions (`next.config.js`, con `env: { GITHUB_ACTIONS }`); todo archivo
  de `public/` va con `BASE` de `lib/base.ts`.
- **Qué no va:** diagramas, stack, arquitectura, efectos, momentos, íconos de stack, mocks de la UI de la app ni
  funciones que no tiene. Del kit taste quedan solo `public/assets/motion/motion.css` y `motion.js`, copias sin
  editar.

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
