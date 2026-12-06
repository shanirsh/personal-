import { products } from './data/portfolio';
import { useEffect, useRef, useState } from 'react';
import './styles/main.css';
import PaperAtmosphere from './ui/PaperAtmosphere';

const writing = []; // { title, url, date }

export default function App() {
  const evalPost = writing.find(({ title }) => /agent eval/i.test(title));
  const [birdDeparted, setBirdDeparted] = useState(false);
  const crowLanded = useRef(false);
  const portraitRef = useRef(null);
  const [portraitReady, setPortraitReady] = useState(false);

  useEffect(() => {
    let active = true;
    portraitRef.current.decode().then(() => {
      if (active) setPortraitReady(true);
    }).catch(() => {});
    return () => { active = false; };
  }, []);

  return <>
    <svg className="landscape-filters" width="0" height="0" aria-hidden="true">
      <filter id="coastal-breeze" x="0%" y="0%" width="100%" height="100%" colorInterpolationFilters="sRGB">
        <feFlood floodColor="#808080" result="still" />
        <feTurbulence type="fractalNoise" baseFrequency=".014 .028" numOctaves="2"
          seed="8" x="0%" y="68%" width="100%" height="32%" result="wind" />
        <feComposite in="wind" in2="still" operator="over" result="displacement" />
        <feDisplacementMap in="SourceGraphic" in2="displacement" scale="1" xChannelSelector="R" yChannelSelector="G">
          <animate attributeName="scale" values="1;7;2;6;1" dur="9s" repeatCount="indefinite" />
        </feDisplacementMap>
      </filter>
    </svg>
    <PaperAtmosphere /><main>
    <header>
      <div className="portrait-frame">
        <img ref={portraitRef} className={portraitReady ? 'portrait portrait-ready' : 'portrait'} src="/images/portrait.webp" alt="Shan Irshad" width="180" height="180" fetchPriority="high" />
      </div>
      <div className="header-copy">
        <h1 className={birdDeparted ? "bird-departed" : undefined} onMouseEnter={() => { if (crowLanded.current) setBirdDeparted(true); }}>Shan Irsha<span className="bird-perch">d
          <svg onAnimationEnd={event => { if (event.animationName === "bird-land") crowLanded.current = true; }} className="name-bird" viewBox="0 0 20 16" width="20" height="16" shapeRendering="crispEdges" aria-hidden="true">
            <path className="bird-flight-wing bird-far-wing" fill="#46525b" d="M10 9V5h1V3h1V1h2v5h-1v3z" />
            <path fill="#202428" d="M1 13v-2h2v-1h2V9h2V8h2V7h7v3h-1v2h-2v1H7v-1H4v1z" />
            <path className="bird-folded-wing" fill="#3c4851" d="M6 10h2V9h2V8h3v2h-2v1H6z" />
            <path className="bird-flight-wing bird-near-wing" fill="#252b31" d="M12 9h-2v2H7V9H5V7H3V5H1V2h3v1h2v1h2v2h2v1h2z" />
            <path className="bird-feet" fill="#554d43" d="M9 12h1v3H8v-1h1zm4 0h1v3h-2v-1h1z" />
            <g className="bird-head">
              <path fill="#202428" d="M11 8V5h1V3h4v1h1v1h3v1h-3v2h-2v1h-3V8z" />
              <path className="bird-jaw" fill="#303a41" d="M16 6h3v1h-3z" />
              <path className="bird-eye" fill="#e6dac1" d="M15 4h1v1h-1z" />
            </g>
          </svg>
        </span></h1>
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
