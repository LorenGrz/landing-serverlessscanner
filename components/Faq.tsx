// faq: the page's calm section before the close, every answer open (no accordion), on the page's split.
const QUESTIONS = [
  {
    q: '¿Puedo probar la app?',
    a: 'No en línea: la app ya no está desplegada. El código completo está en el repositorio de GitHub.',
  },
  {
    q: '¿Qué tengo que subir?',
    a: 'Diagramas de arquitectura, capturas o el README del proyecto, y una descripción del stack que usás hoy.',
  },
  {
    q: '¿Qué devuelve el análisis?',
    a: 'Un score de preparación de 0 a 100, el ahorro anual estimado por servicio, la lista de lo que no conviene migrar y un plan de 30 días con código SAM.',
  },
  {
    q: '¿Para quién está pensado?',
    a: 'Para un CTO o un arquitecto que tiene que decidir qué migrar sin auditar toda la infraestructura a mano.',
  },
  {
    q: '¿Sobre qué infraestructura trabaja?',
    a: 'Sobre infraestructura SaaS existente, en EC2 o en servidores tradicionales, con AWS serverless como destino.',
  },
];

export default function Faq() {
  return (
    <section className="section" id="preguntas" aria-labelledby="preguntas-h">
      <div className="wrap">
        <div className="grid grid--top">
          <div className="span-5 stack-4">
            <h2 id="preguntas-h">Preguntas sobre Serverless Scanner</h2>
            <p className="t-lead">Un proyecto de portfolio de Lorenzo Graizzaro.</p>
          </div>
          <div className="faq span-6 start-7">
            {QUESTIONS.map((item) => (
              <div className="faq__item" key={item.q}>
                <h3>{item.q}</h3>
                <p>{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
