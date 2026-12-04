import { products } from './data/portfolio';
import { useEffect, useRef, useState } from 'react';
import './styles/main.css';
import PaperAtmosphere from './ui/PaperAtmosphere';

const writing = []; // { title, url, date }

export default function App() {
  const evalPost = writing.find(({ title }) => /agent eval/i.test(title));
  const portraitRef = useRef(null);
  const [portraitReady, setPortraitReady] = useState(false);

  useEffect(() => {
    let active = true;
    portraitRef.current.decode().then(() => {
      if (active) setPortraitReady(true);
    }).catch(() => {});
    return () => { active = false; };
  }, []);

  return <><PaperAtmosphere /><main>
    <header>
      <div className="portrait-frame">
        <img ref={portraitRef} className={portraitReady ? 'portrait portrait-ready' : 'portrait'} src="/images/portrait.webp" alt="Shan Irshad" width="180" height="180" fetchPriority="high" />
      </div>
      <div className="header-copy">
        <h1>Shan Irshad{' '}
          <span className="name-mascot" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="32" height="32" shapeRendering="crispEdges">
              <path fill="#c98646" d="M11 1h3v3h-3z" />
              <path fill="#283a35" d="M12 4h1v2h5v2h2v3h2v3h-2v4h-3v2H7v-2H4v-4H2v-3h2V8h2V6h6z" />
              <path fill="#729781" d="M7 7h10v2h2v8h-3v2H8v-2H5V9h2z" />
              <path fill="#b9ce9b" d="M7 8h10v2H7zm-1 2h2v4H6z" />
              <path fill="#374f48" d="M9 10h8v6H8v-5h1z" />
              <path fill="#f8e5af" d="M10 12h2v2h-2zm4 0h2v2h-2z" />
              <path fill="#dc9d66" d="M5 14h2v1H5zm12 0h2v1h-2z" />
              <path className="mascot-foot mascot-foot-left" fill="#283a35" d="M7 19h3v3H5v-2h2z" />
              <path className="mascot-foot mascot-foot-right" fill="#283a35" d="M14 19h3v1h2v2h-5z" />
            </svg>
          </span>
        </h1>
        <div className="intro-copy">
          <p>i’m working on {evalPost ? <a href={evalPost.url}>agent reliability</a> : 'agent reliability'}: evals, rl environments, and safety. specifically, how to verify long-horizon agent tasks and bound what an agent can do without oversight.</p>
          <p>i got into it from the infra side, building incident triage and automation at <a href="https://www.mastercard.com/">mastercard</a>,{/* TODO: add one concrete outcome, e.g. "cut triage time X%" */} then applying language and vision models at <a href="https://www.nutrifyai.app/">nutrify&#160;ai</a>. now i’m a fintech pm at <a href="https://www.capitalone.com/">capital one</a> and a venture analyst at <a href="https://www.lvlup.vc/">lvlup ventures</a> working with early stage startups.</p>
          <p>i studied computer science at <a href="https://www.utdallas.edu/">ut dallas</a>.</p>
        </div>
      </div>
    </header>

    <section aria-labelledby="projects-title">
      <h2 id="projects-title">Selected work</h2>
      <ul className="projects">
        {products.map(project => <li key={project.id} data-project={project.id}>
          <span>{project.link ? <a href={project.link}>{project.title}</a> : project.title}</span>
          <div className="project-copy"><p>{project.shortDescription}</p></div>
        </li>)}
      </ul>
    </section>

    {writing.length > 0 && <section aria-labelledby="writing-title">
      <h2 id="writing-title">writing</h2>
      <ul className="writing-list">
        {writing.map(({ title, url, date }) => <li key={url}>
          <a href={url}>{title}</a>
          <span className="writing-date">{date}</span>
        </li>)}
      </ul>
    </section>}

    <section aria-labelledby="connect-title">
      <h2 id="connect-title">Connect</h2>
      <ul className="connect-links">
        <li><a href="https://github.com/shanirsh">github</a></li>
        <li><a href="https://www.linkedin.com/in/shan-irshad/">linkedin</a></li>
        <li><a href="https://x.com/shanirshad_">x</a></li>
        <li><a href="mailto:shanirshad8@gmail.com">email</a></li>
        <li><a href="https://calendly.com/shanirshad8/30min">schedule a chat</a></li>
      </ul>
    </section>
  </main></>;
}
