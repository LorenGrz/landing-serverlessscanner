import { LogoMark } from './Logo';
import MsIcon, { type MsIconName } from './MsIcon';

// app-frame: the product big, one window across the .wrap. The list pane is the kit's `window` holding
// the opportunities of the sample stack the app's own screen suggests (Gym Booking SaaS: React, Node.js,
// PostgreSQL, Stripe, Twilio, Redis); the open pane is the kit's `code` with the SAM template of the
// selected row, the section's one loop. The app's own UI is in English, as in its screenshot.

const SIDE: { icon: MsIconName; label: string; count?: string; on?: boolean }[] = [
  { icon: 'dashboard', label: 'Dashboard' },
  { icon: 'lightbulb', label: 'Opportunities', count: '9', on: true },
  { icon: 'architecture', label: 'Architecture' },
  { icon: 'route', label: 'Roadmap' },
  { icon: 'ios_share', label: 'Export' },
  { icon: 'settings', label: 'Settings' },
];

const ROWS: { tone: number; ini: string; who: string; sub: string; st: string; cls?: string; effort: string }[] = [
  { tone: 1, ini: 'SW', who: 'Stripe webhooks', sub: 'Express route on EC2', st: 'Migrate', effort: 'Low' },
  { tone: 3, ini: 'BR', who: 'Booking reminders', sub: 'Cron job on EC2', st: 'Migrate', effort: 'Low' },
  { tone: 4, ini: 'SM', who: 'SMS confirmations', sub: 'Twilio worker', st: 'Migrate', effort: 'Low' },
  { tone: 2, ini: 'PU', who: 'Photo uploads', sub: 'Local disk on EC2', st: 'Migrate', effort: 'Medium' },
  { tone: 5, ini: 'NR', who: 'Nightly reports', sub: 'Cron job and PDF', st: 'Migrate', effort: 'Medium' },
  { tone: 3, ini: 'CS', who: 'Class search', sub: 'Express API', st: 'Migrate', effort: 'Medium' },
  { tone: 1, ini: 'WF', who: 'Web frontend', sub: 'React on Nginx', st: 'Migrate', effort: 'Medium' },
  { tone: 4, ini: 'SE', who: 'Sessions', sub: 'Redis on EC2', st: 'Review', cls: 'is-you', effort: 'High' },
  { tone: 2, ini: 'DB', who: 'Main database', sub: 'PostgreSQL on EC2', st: "Don't migrate", cls: 'is-done', effort: 'High' },
];

export default function AppFrame() {
  return (
    <section className="section" id="analisis" aria-labelledby="analisis-h">
      <div className="wrap">
        <div className="grid grid--top">
          <h2 className="span-5" id="analisis-h">
            Cada oportunidad trae su template SAM
          </h2>
          <p className="span-6 start-7 muted app-intro">
            El scanner revisa tu stack servicio por servicio: estima el ahorro anual de migrar cada uno,
            marca la complejidad y escribe el template de Infrastructure-as-Code listo para deployar.
          </p>
        </div>
        <div
          className="ui app fill"
          role="img"
          aria-label="Serverless Scanner con nueve servicios de un SaaS de reservas y su veredicto, y el template SAM de los webhooks de Stripe abierto al lado"
          data-ui-pause-host
        >
          <div className="app__pane app__pane--list">
            <div className="ui ui-panel ui-win" data-ui="window" data-open="Queued" data-work="Scanning" data-done="Migrate">
              <div className="ui-win__bar">
                <span className="ui-dots" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </span>
                <span className="ui-win__crumb">
                  <LogoMark className="ui-brand" />
                  Gym Booking SaaS <i>/</i> <b>Opportunities</b>
                </span>
                <span className="ui-spacer" />
                <span className="ui-win__search" aria-hidden="true">
                  <svg className="ui-icon" viewBox="0 0 16 16">
                    <circle cx="7" cy="7" r="4.5" />
                    <path d="m10.5 10.5 3 3" />
                  </svg>
                  <span className="ui-win__ph">Search</span>
                  <span className="ui-kbd">/</span>
                </span>
              </div>
              <div className="ui-win__body">
                <nav className="ui-win__side" aria-hidden="true">
                  {SIDE.map((s) => (
                    <span className={`ui-win__nav${s.on ? ' is-on' : ''}`} key={s.label}>
                      <MsIcon name={s.icon} className="ui-ms" />
                      {s.label}
                      {s.count ? <em>{s.count}</em> : null}
                    </span>
                  ))}
                </nav>
                <div className="ui-win__main">
                  <div className="ui-win__cols" aria-hidden="true">
                    <span>Service</span>
                    <span>Today</span>
                    <span>Verdict</span>
                    <span>Effort</span>
                  </div>
                  <ul className="ui-win__rows">
                    {ROWS.map((r) => (
                      <li className="ui-win__row" data-row key={r.who}>
                        <span className="ui-avatar" data-tone={r.tone}>
                          {r.ini}
                        </span>
                        <span className="ui-win__who">{r.who}</span>
                        <span className="ui-win__sub">{r.sub}</span>
                        <span className={`ui-win__st${r.cls ? ` ${r.cls}` : ''}`} data-st>
                          {r.st}
                        </span>
                        <span className="ui-win__age">{r.effort}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
          <div className="app__pane app__pane--open" data-ui-loop>
            <div className="ui ui-panel ui-code" data-ui="code">
              <div className="ui-code__tabs">
                <span className="ui-code__tab is-on">
                  <i className="ui-code__lang">YML</i>template.yaml
                </span>
                <span className="ui-code__tab">
                  <i className="ui-code__lang">JS</i>stripe.mjs
                </span>
                <span className="ui-spacer" />
                <span className="ui-chip ui-chip--plain ui-code__chip" data-code-chip>
                  SAM
                </span>
              </div>
              <pre className="ui-code__pre">
                <code>
                  <span className="ui-code__ln" data-n="1">
                    <span className="k">AWSTemplateFormatVersion</span>: <span className="n">&apos;2010-09-09&apos;</span>
                  </span>
                  {'\n'}
                  <span className="ui-code__ln" data-n="2">
                    <span className="k">Transform</span>: AWS::Serverless-2016-10-31
                  </span>
                  {'\n'}
                  <span className="ui-code__ln" data-n="3">
                    <span className="k">Description</span>: Stripe webhooks, moved off EC2
                  </span>
                  {'\n'}
                  <span className="ui-code__ln" data-n="4"> </span>
                  {'\n'}
                  <span className="ui-code__ln" data-n="5">
                    <span className="k">Globals</span>:
                  </span>
                  {'\n'}
                  <span className="ui-code__ln" data-n="6">
                    {'  '}
                    <span className="k">Function</span>:
                  </span>
                  {'\n'}
                  <span className="ui-code__ln is-mark" data-n="7">
                    {'    '}
                    <span className="k">Runtime</span>: <span className="f">nodejs22.x</span>
                  </span>
                  {'\n'}
                  <span className="ui-code__ln" data-n="8">
                    {'    '}
                    <span className="k">Architectures</span>: [<span className="f">arm64</span>]
                  </span>
                  {'\n'}
                  <span className="ui-code__ln" data-n="9">
                    {'    '}
                    <span className="k">Timeout</span>: <span className="n">10</span>
                  </span>
                  {'\n'}
                  <span className="ui-code__ln" data-n="10"> </span>
                  {'\n'}
                  <span className="ui-code__ln" data-n="11">
                    <span className="k">Resources</span>:
                  </span>
                  {'\n'}
                  <span className="ui-code__ln" data-n="12">
                    {'  '}
                    <span className="f">StripeWebhookFunction</span>:
                  </span>
                  {'\n'}
                  <span className="ui-code__ln" data-n="13">
                    {'    '}
                    <span className="k">Type</span>: AWS::Serverless::Function
                  </span>
                  {'\n'}
                  <span className="ui-code__ln" data-n="14">
                    {'    '}
                    <span className="k">Properties</span>:
                  </span>
                  {'\n'}
                  <span className="ui-code__ln" data-n="15">
                    {'      '}
                    <span className="k">Handler</span>: src/webhooks/stripe.handler
                  </span>
                  {'\n'}
                  <span className="ui-code__ln" data-n="16">
                    {'      '}
                    <span className="k">Events</span>:
                  </span>
                  {'\n'}
                  <span className="ui-code__ln" data-n="17">
                    {'        '}
                    <span className="f">StripeEvent</span>:
                  </span>
                  {'\n'}
                  <span className="ui-code__ln" data-n="18">
                    {'          '}
                    <span className="k">Type</span>: Api
                  </span>
                  {'\n'}
                  <span className="ui-code__ln" data-n="19">
                    {'          '}
                    <span className="k">Properties</span>:
                  </span>
                  {'\n'}
                  <span className="ui-code__ln" data-n="20" data-note="Same path the Express route answered on.">
                    {'            '}
                    <span className="k">Path</span>: /webhooks/stripe
                  </span>
                  {'\n'}
                  <span className="ui-code__ln" data-n="21">
                    {'            '}
                    <span className="k">Method</span>: post
                  </span>
                  {'\n'}
                  <span className="ui-code__ln" data-n="22">
                    {'      '}
                    <span className="k">Environment</span>:
                  </span>
                  {'\n'}
                  <span className="ui-code__ln" data-n="23">
                    {'        '}
                    <span className="k">Variables</span>:
                  </span>
                  {'\n'}
                  <span className="ui-code__ln" data-n="24" data-note="The signing secret stays in Secrets Manager.">
                    {'          '}
                    <span className="k">STRIPE_SECRET_ARN</span>: !Ref StripeSecret
                  </span>
                  {'\n'}
                  <span className="ui-code__ln" data-n="25"> </span>
                  {'\n'}
                  <span className="ui-code__ln" data-n="26">
                    {'  '}
                    <span className="f">StripeSecret</span>:
                  </span>
                  {'\n'}
                  <span className="ui-code__ln" data-n="27">
                    {'    '}
                    <span className="k">Type</span>: AWS::SecretsManager::Secret
                  </span>
                  {'\n'}
                  <span className="ui-code__ln" data-n="28">
                    <span className="c"># generated by Serverless Scanner</span>
                  </span>
                </code>
              </pre>
              <div className="ui-code__hint" data-code-hint>
                <span className="ui-dot" />
                <span data-code-text>Node.js 22 on arm64, the same runtime as the app.</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
