// split-text-left on the dark band (rhythm dark-band), the page's moment: iris-opens (dealt) opens the
// section's ground through a circle as it scrolls in. The picture is a hub diagram: the one Lambda
// function the app ran on before its backend was decommissioned, and the tools around it, each with its
// real icon (icons.mjs scan).

const HUB = {
  layout: 'hub',
  alt: 'Una función AWS Lambda en el centro, con API Gateway, AWS SAM, React, TypeScript, Tailwind CSS y Vite alrededor.',
  center: { label: 'Lambda', icon: 'logos:aws-lambda', meta: 'Node.js 22, arm64' },
  spokes: [
    { label: 'API Gateway', icon: 'logos:aws-api-gateway' },
    { label: 'AWS SAM', icon: 'aws' },
    { label: 'React 18', icon: 'react' },
    { label: 'TypeScript', icon: 'typescript' },
    { label: 'Tailwind CSS', icon: 'tailwindcss' },
    { label: 'Vite', icon: 'vitejs' },
  ],
};

export default function StackSection() {
  return (
    <section
      className="section ground-inverse"
      id="stack"
      aria-labelledby="stack-h"
      data-moment="iris-opens"
      data-moment-opts='{"from": "base"}'
    >
      <div className="wrap">
        <div className="grid grid--top fill">
          <div className="span-5 stack-text">
            <h2 id="stack-h">El análisis corría en una función de AWS Lambda</h2>
            <p className="t-lead">
              La función servía la app y le pedía el análisis a Claude en Amazon Bedrock. Ese backend se dio de
              baja: el repositorio guarda el frontend.
            </p>
            <ul className="rows">
              <li>
                <span className="rows__name">AWS Lambda con Node.js 22 en arm64</span>
              </li>
              <li>
                <span className="rows__name">Amazon API Gateway, desplegado con AWS SAM</span>
              </li>
              <li>
                <span className="rows__name">Claude Haiku 4.5 en Amazon Bedrock</span>
              </li>
              <li>
                <span className="rows__name">React 18, TypeScript, Tailwind CSS y Vite</span>
              </li>
            </ul>
          </div>
          <div className="frame frame--fill span-6 start-7">
            <div className="dg" data-diagram={JSON.stringify(HUB)} />
          </div>
        </div>
      </div>
    </section>
  );
}
