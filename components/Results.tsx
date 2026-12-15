import type { ReactNode } from 'react';
import { asset } from '@/lib/site';
import MsIcon, { type MsIconName } from './MsIcon';

// bento: the scan large, four results small; the card ground is silk-folds (the hero effect's
// family, dealt), one seed per panel, held still. Two screens as two groups (.g2). The fragments are
// the app's UI, in English like the app.

const PANEL = {
  'data-fx': 'silk-folds',
  'data-fx-palette': '{"bg":"#cdd6c6","surface":"#dce3d6","ink":"#262d24","accent":"#6c8e63"}',
  'data-fx-params': '{"speed":0,"calmY":0.95}',
} as const;

const CHECK = (
  <span className="ui-file__check">
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <path d="m4.5 8.2 2.3 2.3 4.7-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  </span>
);

const FILES = [
  { icon: 'image', name: 'infra-diagram.png', kind: 'PNG' },
  { icon: 'md', name: 'README.md', kind: 'Markdown' },
  { icon: 'pdf', name: 'network-map.pdf', kind: 'PDF' },
  { icon: 'image', name: 'ec2-console.jpg', kind: 'JPEG' },
  { icon: 'image', name: 'deploy-flow.png', kind: 'PNG' },
  { icon: 'pdf', name: 'runbook.pdf', kind: 'PDF' },
  { icon: 'md', name: 'ARCHITECTURE.md', kind: 'Markdown' },
  { icon: 'image', name: 'db-schema.png', kind: 'PNG' },
];

function Card({ span, icon, title, children, label, panel, seed }: {
  span: string;
  icon: MsIconName;
  title: string;
  children: ReactNode;
  label: string;
  panel: ReactNode;
  seed: number;
}) {
  return (
    <article className={`card card--row card--open m-nolift ${span}`}>
      <h3>
        <MsIcon name={icon} className="card-ico" />
        {title}
      </h3>
      <p>{children}</p>
      <div className="panel" role="img" aria-label={label} {...PANEL} data-fx-seed={seed}>
        {panel}
      </div>
    </article>
  );
}

const SWITCH = (on: boolean, label: string) => (
  <button className={`ui-switch${on ? ' is-on' : ''}`} type="button" role="switch" aria-checked={on} aria-label={label} tabIndex={-1}>
    <i />
  </button>
);

export default function Results() {
  return (
    <section className="section g2" id="resultados" aria-labelledby="resultados-h">
      <div className="wrap">
        <div className="group">
          <div className="section-head">
            <h2 id="resultados-h">
              Lo que devuelve cada análisis. <span className="muted">Del archivo que subís al PDF para quien decide.</span>
            </h2>
          </div>
          <div className="grid">
            <Card
              span="span-8"
              icon="upload_file"
              title="Lee diagramas, capturas y README"
              seed={11}
              label="Ocho archivos subidos, entre diagramas PNG, capturas JPEG, PDF y README, leídos uno por uno"
              panel={
                <div className="stage stage--fade-br">
                  <div className="at-corner wide" style={{ ['--w' as string]: '680px', ['--ax' as string]: '40px', ['--ay' as string]: '48px' }} data-ui-loop>
                    <div className="ui ui-files" data-ui="files" data-reading="Reading {n} of {total}">
                      <div className="ui-files__status">
                        <span className="ui-dot" />
                        <span data-files-status>8 files read</span>
                      </div>
                      <ul className="ui-files__grid">
                        {FILES.map((f) => (
                          <li className="ui-file is-done" key={f.name}>
                            <span className="ui-file__icon">
                              <img data-icon={f.icon} src={asset(`assets/icons/${f.icon}.svg`)} alt="" />
                            </span>
                            <span className="ui-file__name">{f.name}</span>
                            <span className="ui-file__kind">{f.kind}</span>
                            <span className="ui-file__bar">
                              <i />
                            </span>
                            {CHECK}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              }
            >
              Subís los archivos y describís el stack: el scanner calcula un score de preparación serverless de 0 a
              100.
            </Card>
            <Card
              span="span-4"
              icon="scatter_plot"
              title="Ordena qué migrar primero"
              seed={12}
              label="Una matriz de ahorro contra complejidad con los webhooks de Stripe en la esquina de mayor ahorro y menor complejidad"
              panel={
                <div className="stage stage--fade-b">
                  <div className="at-rise fit" style={{ ['--fit-max' as string]: '300px', ['--ax' as string]: 'max(24px, 50% - 150px)', ['--ay' as string]: '40px', ['--ay-sm' as string]: '24px' }}>
                    <div className="ui ui-panel ui-matrix">
                      <div className="ui-head">
                        <div className="ui-title">Savings vs. complexity</div>
                      </div>
                      <div className="mx">
                        <div className="mx__plot">
                          <span className="mx__q">Migrate first</span>
                          <i className="mx__dot is-on" style={{ ['--x' as string]: '16%', ['--y' as string]: '20%' }}>
                            <b>Stripe webhooks</b>
                          </i>
                          <i className="mx__dot" style={{ ['--x' as string]: '30%', ['--y' as string]: '38%' }}>
                            <b>Reminders</b>
                          </i>
                          <i className="mx__dot" style={{ ['--x' as string]: '58%', ['--y' as string]: '30%' }}>
                            <b>Photo uploads</b>
                          </i>
                          <i className="mx__dot" style={{ ['--x' as string]: '84%', ['--y' as string]: '74%' }}>
                            <b>Database</b>
                          </i>
                        </div>
                        <div className="mx__axes">
                          <span>Savings ↑</span>
                          <span>Complexity →</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              }
            >
              Una matriz cruza el ahorro con la complejidad de cada servicio.
            </Card>
          </div>
        </div>
        <div className="grid">
          <Card
            span="span-4"
            icon="block"
            title="Separa lo que no conviene migrar"
            seed={13}
            label="Avisos del scanner: la base de datos queda sin migrar con su razón técnica y fecha de revisión"
            panel={
              <div className="stage stage--fade-b">
                <div className="at-rise fit" style={{ ['--fit-max' as string]: '380px', ['--ax' as string]: '24px', ['--ay' as string]: 'calc(100% - 180px)', ['--ay-sm' as string]: 'calc(100% - 180px)' }}>
                  <div className="ui ui-notify" data-ui="notify">
                    <ul className="ui-notify__list" data-notify-list>
                      <li className="ui-note">
                        <span className="ui-note__ico">
                          <MsIcon name="block" className="ui-ms" />
                        </span>
                        <span className="ui-note__text">
                          <span className="ui-note__title">
                            Main database: don&apos;t migrate<time>now</time>
                          </span>
                          <span className="ui-note__body">Long-lived connections. Review again in 6 months.</span>
                        </span>
                      </li>
                      <li className="ui-note">
                        <span className="ui-avatar ui-note__av" data-tone="4">
                          SE
                        </span>
                        <span className="ui-note__text">
                          <span className="ui-note__title">
                            Sessions: review<time>now</time>
                          </span>
                          <span className="ui-note__body">Redis keeps state between requests.</span>
                        </span>
                      </li>
                      <li className="ui-note">
                        <span className="ui-note__ico">
                          <svg className="ui-icon" viewBox="0 0 16 16">
                            <path d="m3.5 8.4 2.8 2.8 6.2-6.4" />
                          </svg>
                        </span>
                        <span className="ui-note__text">
                          <span className="ui-note__title">
                            7 services ready<time>now</time>
                          </span>
                          <span className="ui-note__body">Sorted by savings, lowest effort first.</span>
                        </span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            }
          >
            Cada servicio riesgoso trae la razón técnica y una fecha sugerida para revisarlo.
          </Card>
          <Card
            span="span-4"
            icon="checklist"
            title="Arma el roadmap de 30 días"
            seed={14}
            label="Un roadmap de cinco pasos, de los roles IAM al apagado de EC2, con dos pasos hechos"
            panel={
              <div className="stage stage--fade-b">
                <div className="at-rise fit" style={{ ['--fit-max' as string]: '340px', ['--ax' as string]: 'max(24px, 50% - 170px)', ['--ay' as string]: '40px', ['--ay-sm' as string]: '24px' }}>
                  <div className="ui ui-panel ui-checks" data-ui="checklist">
                    <div className="ui-checks__head">
                      <div className="ui-title">30-day roadmap</div>
                      <span className="ui-spacer" />
                      <div className="ui-meta" data-checks-count>
                        2 of 5
                      </div>
                    </div>
                    <div className="ui-checks__bar">
                      <i data-checks-bar style={{ ['--k' as string]: 0.4 }} />
                    </div>
                    <ul className="ui-checks__list">
                      {[
                        ['Week 1: IAM roles and accounts', true],
                        ['Week 2: first functions live', true],
                        ['Week 3: traffic in parallel', false],
                        ['Week 4: cutover', false],
                        ['Day 30: EC2 decommissioned', false],
                      ].map(([label, done]) => (
                        <li className={`ui-check${done ? ' is-done' : ''}`} key={String(label)}>
                          <span className="ui-check__box">
                            <svg viewBox="0 0 16 16">
                              <path d="m4.5 8.2 2.3 2.3 4.7-5" />
                            </svg>
                          </span>
                          <span className="ui-check__label">{label}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            }
          >
            Semana a semana, del aprovisionamiento IAM al corte y el desmantelamiento final.
          </Card>
          <Card
            span="span-4"
            icon="picture_as_pdf"
            title="Exporta un PDF ejecutivo"
            seed={15}
            label="Las partes del brief ejecutivo en PDF: score, matriz, lista de no migrar y roadmap encendidos"
            panel={
              <div className="stage stage--fade-b">
                <div className="at-right to-edge" style={{ ['--ax' as string]: '24px', ['--ay' as string]: '40px' }}>
                  <div className="ui ui-panel ui-toggles" data-ui="toggles">
                    <div className="ui-head">
                      <MsIcon name="picture_as_pdf" className="ui-ms ui-toggles__ico" />
                      <div className="ui-title">Export Brief</div>
                      <span className="ui-spacer" />
                      <div className="ui-meta" data-tg-count>
                        4 of 5 on
                      </div>
                    </div>
                    <ul className="ui-toggles__list">
                      <li className="ui-tg">
                        <span className="ui-tg__text">
                          <span className="ui-tg__label">Readiness score</span>
                          <span className="ui-tg__sub">From 0 to 100</span>
                        </span>
                        {SWITCH(true, 'Readiness score')}
                      </li>
                      <li className="ui-tg">
                        <span className="ui-tg__text">
                          <span className="ui-tg__label">Savings matrix</span>
                          <span className="ui-tg__sub">Annual savings per service</span>
                        </span>
                        {SWITCH(true, 'Savings matrix')}
                      </li>
                      <li className="ui-tg">
                        <span className="ui-tg__text">
                          <span className="ui-tg__label">Don&apos;t migrate</span>
                          <span className="ui-tg__sub">With the technical reason</span>
                        </span>
                        {SWITCH(true, "Don't migrate")}
                      </li>
                      <li className="ui-tg">
                        <span className="ui-tg__text">
                          <span className="ui-tg__label">SAM templates</span>
                          <span className="ui-tg__sub">For the engineering team</span>
                        </span>
                        {SWITCH(false, 'SAM templates')}
                      </li>
                      <li className="ui-tg">
                        <span className="ui-tg__text">
                          <span className="ui-tg__label">30-day roadmap</span>
                          <span className="ui-tg__sub">Week by week</span>
                        </span>
                        {SWITCH(true, '30-day roadmap')}
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            }
          >
            El análisis completo en un PDF, para quien decide y no es técnico.
          </Card>
        </div>
      </div>
    </section>
  );
}
