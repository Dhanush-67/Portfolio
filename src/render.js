import {readFileSync} from 'node:fs';
import {clock} from './clock.js';
import {artwork} from './art.js';
const {profile:p,experience,featured,other}=JSON.parse(readFileSync(new URL('./content.json',import.meta.url)));
const arrow='<span aria-hidden="true">↗</span>';
const tags = items => `<ul class="stack">${items.map(s=>`<li>${s}</li>`).join('')}</ul>`;
const details = item => `<details>
  <summary>Engineering details</summary>
  ${item.details.map(([title,text])=>`<h4>${title}</h4><p>${text}</p>`).join('')}
  <h4>Technology stack</h4>${tags(item.stack)}
</details>`;
const metrics = `<dl class="metrics">
  <div><dt>Merged pull requests</dt><dd>30</dd></div>
  <div><dt>Automated tests authored</dt><dd>600+</dd></div>
  <div><dt>ERP modules migrated</dt><dd>15+</dd></div>
  <div><dt>APIs with authorization gaps addressed</dt><dd>23</dd></div>
</dl>`;
function job(item,i){
  const [title,date]=item.subtitle.split(' | ');
  return `<article class="job">
    <div><h3>${item.name}</h3><p class="role">${title}</p><p class="date">${date.replace(' - ',' – ')}</p></div>
    <div><p>${item.description}</p>${i===0?metrics:''}
    ${tags(i===0?['Python','Django REST Framework','PostgreSQL','React','Celery']:['React Native','TypeScript','Nx','GraphQL','Storybook'])}
    ${details(item)}</div>
  </article>`;
}
function flagship(item,i){
  const stack=[['FastAPI','RabbitMQ','AWS ECS'],['Node.js','GitHub Models','Zod'],['Python','Swift','Qwen']];
  return `<article class="flagship">
    ${artwork(i)}
    <div class="body">
      <h3><a href="${item.repo}">${item.name} ${arrow}</a></h3>
      <p>${item.description}</p>
      ${tags(stack[i])}
      ${details(item)}
    </div>
  </article>`;
}
function supporting(item){
  return `<article class="support">
    <h3><a href="${item.repo}">${item.name} ${arrow}</a></h3>
    <p>${item.description}</p>${tags(item.stack)}
  </article>`;
}
const socials=`<a href="${p.github}">GitHub ${arrow}</a><a href="${p.linkedin}">LinkedIn ${arrow}</a>`;
const resume=`<a href="${p.resume}" target="_blank" rel="noopener">View resume ${arrow}</a>`;
const heading=(index,title)=>`<h2><span aria-hidden="true">0${index} /</span> ${title}</h2>`;

export function render(){
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${p.name} — ${p.role} | University of Toronto</title>
  <meta name="description" content="Dhanush Rai, software developer and University of Toronto Computer Science student. Explore my work in distributed systems, production applications and AI developer tools.">
  <meta name="theme-color" content="#081220">
  <meta property="og:title" content="Dhanush Rai — Software Developer">
  <meta property="og:description" content="${p.intro}">
  <meta property="og:image" content="/share.png">
  <meta property="og:image:alt" content="Dhanush Rai, software developer, beside a blueprint of a mechanical clock">
  <meta property="og:type" content="website">
  <link rel="icon" href="icon.svg" type="image/svg+xml">
  <link rel="stylesheet" href="style.css">
  <script defer src="site.js"></script>
</head>
<body id="home">
  <div class="spotlight" aria-hidden="true"></div>
  <a class="skip" href="#main">Skip to content</a>
  <header>
    <a class="logo" href="#home" aria-label="Dhanush Rai home">DR<span>.</span></a>
    <button class="menu" aria-expanded="false" aria-controls="nav" hidden>Menu</button>
    <nav id="nav" aria-label="Main">
      <a href="#home">Home</a><a href="#experience">Experience</a><a href="#projects">Projects</a><a href="#about">About</a>
    </nav>
    <a class="outline" href="#contact">Get in touch ${arrow}</a>
  </header>
  <main id="main">
    <section class="hero" aria-labelledby="name">
      <div>
        <p class="availability">${p.availability}</p>
        <h1 id="name">${p.name}<span>.</span></h1>
        <p class="title">${p.role}</p>
        <p class="study">${p.study}</p>
        <p class="intro">${p.intro}</p>
        <div class="actions"><a class="primary" href="#projects">View my work <span aria-hidden="true">↓</span></a>${resume}</div>
      </div>
      <div class="instrument">${clock()}
        <button class="pause" hidden aria-label="Pause clock"><svg viewBox="0 0 16 16" width="14" height="14" fill="currentColor" aria-hidden="true"><path d="M4 2h3v12H4zm5 0h3v12H9Z"/><path d="M4 2l9 6-9 6Z"/></svg></button>
      </div>
    </section>
    <div class="rail"><a href="#experience">↓ &nbsp; Experience</a><div>${socials}</div></div>
    <section id="experience">${heading(1,'Experience')}${experience.map(job).join('')}</section>
    <section id="projects">
      ${heading(2,'Featured projects')}
      <div class="projects">${featured.map(flagship).join('')}</div>
      <h3 class="more">More selected work</h3>
      <div class="supporting">${other.map(supporting).join('')}</div>
    </section>
    <section id="about">${heading(3,'About me')}
      <div class="about">
        <div>${p.about.map(t=>`<p>${t}</p>`).join('')}</div>
        <aside><h3>University of Toronto</h3><p>${p.degree}</p><p class="date">${p.dates}</p></aside>
      </div>
    </section>
    <section id="contact">
      ${heading(4,'Contact')}
      <h3>Let’s build something meaningful.</h3>
      <p>${p.contact}</p>
      <div class="actions"><a class="primary" href="mailto:${p.email}">${p.email} ${arrow}</a>${resume}</div>
    </section>
  </main>
  <footer><a href="#home">↑ &nbsp; Back to top</a><div>${socials}</div></footer>
</body>
</html>\n`;
}
