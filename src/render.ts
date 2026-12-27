import { about, alsoFinished, certificates, journey, me, numbers, numbersDate, openSource, worlds } from "./content.ts";
import log from "./open-source.json" with { type: "json" };

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
const out = (href: string) => (href.startsWith("http") ? `href="${href}" target="_blank" rel="noopener"` : `href="${href}"`);

function sheet(i: number) {
  const w = worlds[i];
  const tag = i === 0 ? "h1" : "div";
  const hide = i === 0 ? "" : ' aria-hidden="true"';
  return `
<div class="sheet" data-i="${i}" style="--bg:${w.bg};--ink:${w.ink}">
  <${tag} class="name"${hide}><span class="first">${me.first}</span> <span class="last">${me.last}</span></${tag}>
  <nav class="nav" aria-label="Main"><a href="#work" data-go="1">Work</a><a href="#open-source">Open source</a><a href="#about">About</a><a class="box" href="#hello">Say hello</a></nav>
  <div class="side">
    <div class="bubble">
      <h2>${w.name}</h2>
      <p class="line">${esc(w.line)}</p>
      <p class="meta">${esc(w.meta)}</p>
      <p class="links">${w.links.map((l, n) => `<a class="${n ? "plain" : "box"}" ${out(l.href)}${/^#\d$/.test(l.href) ? ` data-go="${+l.href.slice(1) - 1}"` : ""}>${l.label}</a>`).join("")}</p>
    </div>
    <div class="slot"></div>
  </div>
  <ol class="list" aria-label="Jump to a screen">${worlds.map((x, n) => `<li><button type="button" data-go="${n}"${n === i ? ' aria-current="true"' : ""}>${x.name}</button></li>`).join("")}</ol>
  <div class="foot"><p class="open"><b>Open to SDE internships and entry-level roles.</b><span>Scroll, or press 1 to ${worlds.length}. Every window works, so touch things.</span></p></div>
</div>`;
}

/* ---- open source: every number is counted from the list, so none of them can drift ---- */
const day = (iso: string) => new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", timeZone: "UTC" });
const year = (iso: string) => iso.slice(0, 4);
const projects = [...new Set(log.merged.map((m) => m.repo))]
  .map((repo) => ({ repo, name: repo.split("/")[1], pulls: log.merged.filter((m) => m.repo === repo) }))
  .sort((a, b) => b.pulls.length - a.pulls.length || a.name.localeCompare(b.name));
const first = log.merged[0].merged, last = log.merged[log.merged.length - 1].merged;
const sameMonth = first.slice(0, 7) === last.slice(0, 7);
const span = `${sameMonth ? day(first).split(" ")[0] : day(first)}${year(first) === year(last) ? "" : " " + year(first)} to ${day(last)} ${year(last)}`;
const tones = ["#2438ff", "#ff5533", "#ffc91f", "#c2126b", "#8fd0ff", "#ffffff", "#7a1fff"];
const picks = () => `<ul class="certs">${openSource.picks.map(([what, where, href]) => `<li><a ${out(href)}><b>${esc(what)}</b><span>${esc(where)}</span></a></li>`).join("")}</ul>`;

function openSourceSection() {
  return `
<section class="oss" id="open-source" aria-labelledby="oss-title">
  <div class="oss-top">
    <p class="huge" aria-hidden="true">${log.merged.length}</p>
    <div>
      <h2 id="oss-title"><span class="sr">${log.merged.length} </span>pull requests merged into ${projects.length} open source projects</h2>
      <p class="when">${span}</p>
      <p>${esc(openSource.lead)}</p>
      <a class="box" href="/open-source/">See all ${log.merged.length}</a>
    </div>
  </div>
  ${picks()}
</section>`;
}

export function openSourcePage() {
  return `
<main class="oss oss-page">
  <nav class="oss-nav" aria-label="Main"><a href="/">${me.first} ${me.last}</a><a href="/#about">About</a><a class="box" href="/#hello">Say hello</a></nav>
  <h1>${log.merged.length} merged.</h1>
  <p class="oss-lead">Pull requests of mine that ${projects.length} open source projects accepted, ${span}. ${esc(openSource.lead)}</p>
  <div class="wall">${log.merged.map((m) => {
    const p = projects.findIndex((x) => x.repo === m.repo);
    return `<a ${out(`https://github.com/${m.repo}/pull/${m.number}`)} style="--c:${tones[p % tones.length]}" aria-label="${esc(`${projects[p].name}: ${m.title}`)}"></a>`;
  }).join("")}</div>
  <p class="wall-caption small">One square for each, oldest first. Point at one to see what it is.</p>
  <section class="oss-own"><h2>${openSource.own.name}</h2><p>${esc(openSource.own.text)}</p><a class="box" ${out(openSource.own.href)}>See the project</a></section>
  <h2 class="oss-all">Every one, by project</h2>
  ${projects.map((p, n) => `<section class="oss-project">
    <div><h3><i style="background:${tones[n % tones.length]}"></i><a ${out("https://github.com/" + p.repo)}>${esc(p.name)}</a></h3><p>${esc(openSource.about[p.repo] ?? "")}</p><p><b>${p.pulls.length} merged</b></p></div>
    <ul>${p.pulls.map((m) => `<li><a ${out(`https://github.com/${m.repo}/pull/${m.number}`)}>${esc(m.title)}</a><span>#${m.number}, ${day(m.merged)}</span></li>`).join("")}</ul>
  </section>`).join("")}
  <p class="small">Counted on ${day(log.checked)} ${year(log.checked)}. Only pull requests to other people's projects are here.</p>
  <p class="oss-back"><a class="box" href="/">Back to the portfolio</a></p>
</main>`;
}

export function page() {
  return `
<a class="skip" href="#about">Skip to About</a>
<main>
<section class="run" id="work" style="--n:${worlds.length}" aria-label="Achievements and projects">
  <div class="stage">
    ${worlds.map((_, i) => sheet(i)).join("")}
    <div class="reel"><div class="strip">${worlds.map((w) => `<div class="card" id="toy-${w.id}" role="group" aria-label="${w.name}${w.id === "achievements" ? "" : " demo"}" style="--card:${w.card};--card-ink:${w.cardInk};--hot:${w.hot};--hot-ink:${w.hotInk}"></div>`).join("")}</div></div>
    <div class="guide" aria-hidden="true"><i class="shadow"></i><canvas></canvas></div>
  </div>
</section>
${openSourceSection()}

<section class="about" id="about">
  <div class="about-text">
    <h2>${about.title.join("<br>")}</h2>
    <p class="lead">${esc(about.lead)}</p>
    ${about.body.map((p) => `<p>${esc(p)}</p>`).join("")}
  </div>
  <figure class="portrait">${me.photo ? `<img src="${me.photo}" width="960" height="1200" loading="lazy" alt="${me.first} ${me.last} in a black suit and tie">${me.photoOff ? `<img class="off" src="${me.photoOff}" width="640" height="800" loading="lazy" alt="${me.first} in sunglasses at an outdoor concert"><button type="button" aria-pressed="false">Off duty</button>` : ""}` : `<img class="stand-in" alt="A small blocky figure of ${me.first} in a hoodie, waving" hidden>`}</figure>
  <div class="journey">
    <h3>How I got here</h3>
    <dl>${journey.map(([y, t]) => `<div><dt>${y}</dt><dd>${esc(t)}</dd></div>`).join("")}</dl>
  </div>
</section>

<section class="proof" aria-label="Numbers and certificates">
  <ul class="numbers">${numbers.map(([n, t]) => `<li><b>${n}</b><span>${esc(t)}</span></li>`).join("")}</ul>
  <p class="small">${numbersDate}</p>
  <h2 id="certificates">Certificates</h2>
  <ul class="certs">${certificates.map(([n, by]) => `<li><b>${esc(n)}</b><span>${esc(by)}</span></li>`).join("")}</ul>
  <p class="small">${esc(alsoFinished)}</p>
</section>

<section class="hello" id="hello">
  <div class="hello-top">
    <div>
      <h2>Hiring?<br>Say hello.</h2>
      <p>I'm open to SDE internships and entry-level roles.</p>
      <a class="box" href="mailto:${me.email}">Email me</a>
    </div>
    <ul>
      <li><a ${out(me.linkedin)}>LinkedIn</a></li>
      <li><a ${out(me.github)}>GitHub</a></li>
      <li><a ${out(me.leetcode)}>LeetCode</a></li>
      <li><a href="#work" data-go="1">Back to the projects</a></li>
    </ul>
  </div>
  <p class="giant" aria-hidden="true">${[...me.first].map((c) => `<span>${c}</span>`).join("")}</p>
</section>
</main>`;
}
