import { products } from './data/portfolio';
import { useEffect, useRef, useState } from 'react';
import './styles/main.css';
import PaperAtmosphere from './ui/PaperAtmosphere';

const writing = []; // { title, url, date }

export default function App() {
  const evalPost = writing.find(({ title }) => /agent eval/i.test(title));
  const [birdDeparted, setBirdDeparted] = useState(false);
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
        <h1 className={birdDeparted ? "bird-departed" : undefined} onMouseEnter={() => setBirdDeparted(true)}>Shan Irsha<span className="bird-perch">d
          <svg className="name-bird" viewBox="0 0 20 16" width="20" height="16" aria-hidden="true">
            <path className="bird-flight-wing bird-far-wing" fill="#46525b" d="M11 9 9 6 10 3 13 0 14 4 13 7z" />
            <path fill="#202428" d="M1 13 6.5 9Q8 6.5 13 6l3 1c0 3.5-2.5 6-6 6H7l-5 1 .8-1.5Z" />
            <path className="bird-folded-wing" fill="#3c4851" d="M6 11c1-2.6 3.1-4 6.2-3.3 0 2.2-2.7 3.7-6.2 3.3Z" />
            <path className="bird-flight-wing bird-near-wing" fill="#252b31" d="M12 8 9 4 5 2 0 1l1 3 2 1v2l3 1 1 2 3 1z" />
            <path className="bird-feet" fill="#554d43" d="M9 12h1v3H8v-1h1zm4 0h1v3h-2v-1h1z" />
            <g className="bird-head">
              <path fill="#202428" d="M11 7c0-3 1-4.7 3.4-4.7 1.6 0 2.7.9 3 2.1L20 5.6l-2.9.9C16.8 8 15.4 9 13 9Z" />
              <circle cx="15.8" cy="4.4" r=".55" fill="#e6dac1" />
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
