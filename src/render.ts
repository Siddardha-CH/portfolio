import { about, alsoFinished, certificates, journey, me, numbers, numbersDate, openSource, worlds } from "./content.ts";
import { checked, day, link, projects, pulls, tone } from "./log.ts";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
const out = (href: string) => (href.startsWith("http") ? `href="${href}" target="_blank" rel="noopener"` : `href="${href}"`);

// One full screen. On its own page (solo) the menus lead back to the portfolio.
function sheet(i: number, solo = false) {
  const home = solo ? "/" : "";
  const w = worlds[i];
  const tag = i === 0 || solo ? "h1" : "div";
  const hide = i === 0 || solo ? "" : ' aria-hidden="true"';
  return `
<div class="sheet" data-i="${i}" style="--bg:${w.bg};--ink:${w.ink}">
  <${tag} class="name"${hide}><span class="first">${me.first}</span> <span class="last">${me.last}</span></${tag}>
  <nav class="nav" aria-label="Main">${solo ? `<a href="/#3">Work</a>` : `<a href="#work" data-go="2">Work</a><a href="/open-source/" data-go="1">Open source</a>`}<a href="${home}#about">About</a><a class="box" href="${home}#hello">Say hello</a></nav>
  <div class="side">
    <div class="bubble">
      <h2>${w.name}</h2>
      <p class="line">${esc(w.line)}</p>
      <p class="meta">${esc(w.meta)}</p>
      <p class="links">${(solo ? [{ label: "See the list", href: "#list" }, w.links[1]] : w.links).map((l, n) => `<a class="${n ? "plain" : "box"}" ${out(l.href)}${/^#\d$/.test(l.href) ? ` data-go="${+l.href.slice(1) - 1}"` : ""}>${l.label}</a>`).join("")}</p>
    </div>
    <div class="slot"></div>
  </div>
  <ol class="list" aria-label="Jump to a screen">${worlds.map((x, n) => `<li>${solo ? `<a href="/#${n + 1}"${n === i ? ' aria-current="page"' : ""}>${x.name}</a>` : `<button type="button" data-go="${n}"${n === i ? ' aria-current="true"' : ""}>${x.name}</button>`}</li>`).join("")}</ol>
  <div class="foot"><p class="open"><b>Open to SDE internships and entry-level roles.</b><span>${solo ? `Scroll for all ${pulls.length}, project by project.` : "Scroll, or use the number keys. Every window works, so touch things."}</span></p></div>
</div>`;
}

const card = (i: number) => { const w = worlds[i]; return `<div class="card" id="toy-${w.id}" role="group" aria-label="${w.name}${/^(achievements|opensource)$/.test(w.id) ? "" : " demo"}" style="--card:${w.card};--card-ink:${w.cardInk};--hot:${w.hot};--hot-ink:${w.hotInk}"></div>`; };
const stage = (screens: number[], solo = false) => `<div class="stage">
    ${screens.map((i) => sheet(i, solo)).join("")}
    <div class="reel"><div class="strip">${screens.map(card).join("")}</div></div>
    <div class="guide" aria-hidden="true"><i class="shadow"></i><canvas></canvas></div>
  </div>`;

export function openSourcePage() {
  return `
<a class="skip" href="#list">Skip to the list</a>
<main>
<section class="run" style="--n:1" aria-label="Open source">
  ${stage([worlds.findIndex((w) => w.id === "opensource")], true)}
</section>
<section class="oss" id="list">
  <h2 class="oss-all">Read these first</h2>
  <ul class="certs">${openSource.picks.map(([what, where, href]) => `<li><a ${out(href)}><b>${esc(what)}</b><span>${esc(where)}</span></a></li>`).join("")}</ul>
  <section class="oss-own"><h2>${openSource.own.name}</h2><p>${esc(openSource.own.text)}</p><a class="box" ${out(openSource.own.href)}>See the project</a></section>
  <h2 class="oss-all">All ${pulls.length}, by project</h2>
  ${projects.map((p) => `<section class="oss-project">
    <div><h3><i style="background:${tone(p.repo)}"></i><a ${out("https://github.com/" + p.repo)}>${esc(p.name)}</a></h3><p>${esc(openSource.about[p.repo] ?? "")}</p><p><b>${p.pulls.length} merged</b></p></div>
    <ul>${p.pulls.map((m) => `<li><a ${out(link(m))}>${esc(m.title)}</a><span>#${m.number}, ${day(m.merged)}</span></li>`).join("")}</ul>
  </section>`).join("")}
  <p class="small">Counted on ${checked}. Only pull requests to other people's projects are here.</p>
  <p class="oss-back"><a class="box" href="/">Back to the portfolio</a></p>
</section>
</main>`;
}

export function page() {
  return `
<a class="skip" href="#about">Skip to About</a>
<main>
<section class="run" id="work" style="--n:${worlds.length}" aria-label="Achievements and projects">
  ${stage(worlds.map((_, i) => i))}
</section>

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
      <li><a href="#work" data-go="2">Back to the projects</a></li>
    </ul>
  </div>
  <p class="giant" aria-hidden="true">${[...me.first].map((c) => `<span>${c}</span>`).join("")}</p>
</section>
</main>`;
}
