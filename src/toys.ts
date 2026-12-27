// One small working demo per project. The logic is real, the data is made up.
import { achievements } from "./content";
import { link, projects, pulls, tone } from "./log";

type Toy = (card: HTMLElement, calm: boolean) => void;
const q = <T extends HTMLElement>(r: HTMLElement, s: string) => r.querySelector<T>(s)!;
const qq = <T extends HTMLElement>(r: HTMLElement, s: string) => [...r.querySelectorAll<T>(s)];
const rupees = (n: number) => "₹" + n.toLocaleString("en-IN");
const press = (all: HTMLElement[], i: number) => all.forEach((b, n) => b.setAttribute("aria-pressed", String(n === i)));

/* ---- Achievements: pick a tile, read the story. These are real. ---- */
const trophies: Toy = (card) => {
  card.innerHTML = `<div class="toy"><h3>What I've won and earned</h3>
    <div class="wins">${achievements.map(([big, small]) => `<button type="button"><b>${big}</b><span>${small}</span></button>`).join("")}</div>
    <p class="verdict story" aria-live="polite"></p></div>`;
  const tiles = qq(card, ".wins button");
  const pick = (i: number) => { press(tiles, i); q(card, ".story").textContent = achievements[i][2]; };
  tiles.forEach((b, i) => b.addEventListener("click", () => pick(i)));
  pick(0);
};

/* ---- Open source: one square for each merged pull request. These are real too. ---- */
const opensource: Toy = (card) => {
  card.innerHTML = `<div class="toy"><h3>${pulls.length} merged, one square each</h3>
    <div class="wall">${pulls.map((m) => `<button type="button" style="--c:${tone(m.repo)}"></button>`).join("")}</div>
    <p class="verdict pulled" aria-live="polite"><a target="_blank" rel="noopener"></a><small></small></p></div>`;
  const squares = qq(card, ".wall button"), name = (repo: string) => projects.find((p) => p.repo === repo)!.name;
  squares.forEach((b, i) => b.setAttribute("aria-label", `${name(pulls[i].repo)}: ${pulls[i].title}`));
  const pick = (i: number) => {
    press(squares, i);
    const a = q<HTMLAnchorElement>(card, ".pulled a");
    a.href = link(pulls[i]);
    a.textContent = pulls[i].title;
    q(card, ".pulled small").textContent = `${name(pulls[i].repo)}, #${pulls[i].number}`;
  };
  squares.forEach((b, i) => b.addEventListener("click", () => pick(i)));
  pick(Math.max(0, pulls.findIndex((m) => m.repo === "sidhvik17/flashkv" && m.number === 42)));
};

/* ---- CreditSense: the GSTIN gate, with the real check-character sum ---- */
const B36 = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";
function gstinCheck(first14: string) {
  let sum = 0;
  for (let i = 0; i < 14; i++) {
    const p = B36.indexOf(first14[i]) * (i % 2 ? 2 : 1);
    sum += Math.floor(p / 36) + (p % 36);
  }
  return B36[(36 - (sum % 36)) % 36];
}
const creditsense: Toy = (card) => {
  const base = "36ABCDE1234F1Z", good = base + gstinCheck(base), bad = "36ABCDE1284F1Z" + gstinCheck(base);
  card.innerHTML = `<div class="toy gst"><h3>Will this business get past the gate?</h3>
    <label class="sub" for="gstin">A GSTIN is an Indian tax number. Edit it.</label>
    <input id="gstin" maxlength="15" autocomplete="off" spellcheck="false" value="${good}">
    <div class="row"><button class="chip" data-v="${good}">A good one</button><button class="chip" data-v="${bad}">One digit wrong</button></div>
    <ul class="gates"></ul><p class="verdict end" aria-live="polite"></p></div>`;
  const input = q<HTMLInputElement>(card, "input");
  const draw = () => {
    const v = input.value.toUpperCase().replace(/\s/g, "");
    const state = +v.slice(0, 2), full = /^[0-9A-Z]{15}$/.test(v), want = full ? gstinCheck(v.slice(0, 14)) : "";
    const checks: [string, boolean, string][] = [
      ["15 characters", full, `${v.length} of 15`],
      ["State code", /^\d\d/.test(v) && state >= 1 && state <= 38, v.slice(0, 2) || "missing"],
      ["PAN shape", /^[A-Z]{5}\d{4}[A-Z]$/.test(v.slice(2, 12)), v.slice(2, 12) || "missing"],
      ["Check character", full && v[14] === want, full ? `sum says ${want}, got ${v[14]}` : "waiting"],
    ];
    q(card, ".gates").innerHTML = checks.map(([n, ok]) => `<li class="${ok ? "ok" : "no"}">${n}<span class="mono"></span></li>`).join("");
    qq(card, ".gates span").forEach((s, i) => (s.textContent = checks[i][2])); // typed text goes in as text, never as HTML
    q(card, ".verdict").innerHTML = checks.every((c) => c[1])
      ? "Through the gate.<small>Now the model may score it.</small>"
      : "Stopped at the gate.<small>The model never sees this application.</small>";
  };
  input.addEventListener("input", draw);
  qq(card, "[data-v]").forEach((b) => b.addEventListener("click", () => { input.value = b.dataset.v!; draw(); }));
  draw();
};

/* ---- Budget Desk: code picks the channel, and still does when the model is off ---- */
const budget: Toy = (card) => {
  const STEP = 10000, MIN = 20;
  type Channel = [name: string, spent: number, cap: number, results: number];
  const asks: { who: string; ch: Channel[] }[] = [
    { who: "A dental clinic wants bookings", ch: [["Search", 64000, 80000, 80], ["Video", 42000, 90000, 30], ["Social", 38000, 60000, 40]] },
    { who: "A gym wants sign-ups", ch: [["Search", 79000, 80000, 110], ["Video", 30000, 70000, 24], ["Social", 45000, 90000, 60]] },
    { who: "A new bakery wants orders", ch: [["Search", 9000, 50000, 6], ["Video", 4000, 40000, 1], ["Social", 12000, 50000, 11]] },
  ];
  let n = 0, up = true;
  card.innerHTML = `<div class="toy"><h3></h3><p class="sub">Where should the next ${rupees(STEP)} go?</p><ul class="channels"></ul>
    <p class="verdict" aria-live="polite"></p>
    <div class="row end"><button class="chip go" data-next>Next request</button><button class="chip" data-llm>Unplug the model</button></div></div>`;
  const draw = () => {
    const a = asks[n];
    const pick = a.ch.filter(([, spent, cap, got]) => got >= MIN && spent + STEP <= cap).sort((x, y) => x[1] / x[3] - y[1] / y[3])[0];
    q(card, "h3").textContent = a.who;
    q(card, ".channels").innerHTML = a.ch.map((c) => {
      const why = c[3] < MIN ? "too little data" : c[1] + STEP > c[2] ? "at its cap" : `${rupees(Math.round(c[1] / c[3]))} each`;
      return `<li class="${c === pick ? "pick" : ""}">${c[0]}<div class="bar"><i style="width:${(c[1] / c[2]) * 100}%"></i></div><em>${why}</em></li>`;
    }).join("");
    const why = pick ? "It has the cheapest result with room under its cap." : `Show me ${MIN} results from one channel and I'll change my mind.`;
    q(card, ".verdict").innerHTML = `${pick ? `${pick[0]} gets it.` : "Nobody gets it yet."}<small>${why} ${up ? "The model read the brief." : "The model is down, so the rules engine read the brief."}</small>`;
  };
  q(card, "[data-next]").addEventListener("click", () => { n = (n + 1) % asks.length; draw(); });
  q(card, "[data-llm]").addEventListener("click", (e) => {
    up = !up;
    (e.currentTarget as HTMLElement).textContent = up ? "Unplug the model" : "Plug it back in";
    draw();
  });
  draw();
};

/* ---- Ghost Data: find every leftover copy before calling it deleted ---- */
const ghost: Toy = (card) => {
  const names = ["Main database", "Read replica", "Search index", "App logs", "CSV export", "Analytics", "Support desk", "Backups", "CRM sync"];
  const left: Record<number, string> = { 1: "Row still here", 4: "Old email, row 212", 6: "Name in a ticket", 7: "Last night's copy" };
  let state: ("new" | "found" | "clean")[] = [];
  card.innerHTML = `<div class="toy"><h3>Priya's account says "deleted". Is it?</h3><div class="stores"></div>
    <div class="row"><p class="verdict" aria-live="polite" style="flex:1"></p><button class="chip" data-reset>Start over</button></div></div>`;
  const grid = q(card, ".stores");
  const draw = () => {
    grid.innerHTML = names.map((n, i) => `<button type="button" class="${state[i]}">${n}<small>${state[i] === "new" ? "Look inside" : state[i] === "found" ? left[i] : "Clean"}</small></button>`).join("");
    const todo = state.filter((s) => s === "new").length, found = state.filter((s) => s === "found").length;
    q(card, ".verdict").innerHTML = found
      ? `Not deleted.<small>${found} ${found === 1 ? "copy" : "copies"} found. Press one to erase it.</small>`
      : todo
        ? `Not proven.<small>${todo} ${todo === 1 ? "place" : "places"} left to check.</small>`
        : "Deleted, with proof.<small>All nine places checked and clean.</small>";
  };
  const reset = () => { state = names.map(() => "new"); draw(); };
  grid.addEventListener("click", (e) => {
    const b = (e.target as Element).closest("button");
    if (!b) return;
    const i = [...grid.children].indexOf(b);
    state[i] = state[i] === "new" && left[i] ? "found" : "clean";
    draw();
    (grid.children[i] as HTMLElement).focus({ preventScroll: true });
  });
  q(card, "[data-reset]").addEventListener("click", reset);
  reset();
};

/* ---- OfferLedger: every figure knows its page ---- */
const offerledger: Toy = (card) => {
  const price = 240, shares = 4.5, fresh = 0.9, profit = 36; // rupees, crore shares, crore shares, crore rupees
  const cap = price * shares, capText = `₹${cap.toLocaleString("en-IN")} crore`;
  const src: Record<string, [string, string]> = {
    price: ["Offer document, page 1", `Offer price: <mark>₹${price} per share</mark>.`],
    cap: ["Worked out from pages 1 and 64", `<mark>₹${price}</mark> × <mark>${shares} crore shares</mark> = ${capText}.`],
    issue: ["Worked out from pages 1 and 3", `<mark>₹${price}</mark> × <mark>${fresh} crore new shares</mark> = ₹${price * fresh} crore.`],
    pe: ["Worked out from pages 1, 64 and 102", `Value <mark>${capText}</mark> ÷ profit <mark>₹${profit} crore</mark> = ${cap / profit}.`],
    staff: ["Two sources disagree", "Page 12 says <mark>1,140</mark>. Page 88 says <mark>1,410</mark>. A person has to decide."],
  };
  const b = (k: string, t: string) => `<button type="button" data-k="${k}" aria-pressed="false">${t}</button>`;
  card.innerHTML = `<div class="toy"><h3>Press a number to see where it came from.</h3><div class="ledger">
    <p class="note">Marigold Foods is raising ${b("issue", `₹${price * fresh} crore`)} at ${b("price", `₹${price}`)} a share. That values it at ${b("cap", capText)}, or ${b("pe", `${cap / profit} times`)} its profit. It employs ${b("staff", "1,140?")} people.</p>
    <div class="paper" aria-live="polite"></div></div><p class="sub end">Marigold Foods is made up. The sums are real.</p></div>`;
  const keys = qq(card, "[data-k]");
  const show = (k: string) => {
    press(keys, keys.findIndex((x) => x.dataset.k === k));
    q(card, ".paper").innerHTML = `<b>${src[k][0]}</b><p>${src[k][1]}</p>`;
  };
  keys.forEach((x) => x.addEventListener("click", () => show(x.dataset.k!)));
  show("cap");
};

/* ---- Recoup: five guardrails, checked in code ---- */
const recoup: Toy = (card) => {
  const cases = [
    { n: "Card declined", amt: 2400, dnd: false, hour: 15, tries: 1, days: 2, chance: 0.6, cost: 4 },
    { n: "It's 11 pm", amt: 1800, dnd: false, hour: 23, tries: 1, days: 1, chance: 0.6, cost: 4 },
    { n: "Do not disturb", amt: 5200, dnd: true, hour: 11, tries: 0, days: 5, chance: 0.5, cost: 4 },
    { n: "Fourth retry", amt: 900, dnd: false, hour: 12, tries: 3, days: 9, chance: 0.3, cost: 4 },
    { n: "₹12 owed", amt: 12, dnd: false, hour: 12, tries: 1, days: 30, chance: 0.2, cost: 4 },
  ];
  card.innerHTML = `<div class="toy"><h3>Should we chase this payment?</h3><div class="row">${cases.map((c) => `<button class="chip" data-c>${c.n}</button>`).join("")}</div>
    <ul class="gates"></ul><p class="verdict end" aria-live="polite"></p></div>`;
  const chips = qq(card, "[data-c]");
  const draw = (i: number) => {
    const c = cases[i], worth = c.amt * c.chance;
    const rules: [name: string, ok: boolean, detail: string, otherwise: string][] = [
      ["Customer allows contact", !c.dnd, c.dnd ? "on the DND list" : "yes", "Leave them alone."],
      ["Outside quiet hours", c.hour >= 8 && c.hour < 21, `${c.hour}:00`, "Wait until 8 in the morning."],
      ["Under 3 retries", c.tries < 3, `${c.tries} so far`, "Stop retrying. Hand it to a person."],
      ["Within 60 days", c.days <= 60, `day ${c.days}`, "Too old to chase automatically."],
      ["Worth the cost", worth > c.cost, `${rupees(+worth.toFixed(1))} vs ${rupees(c.cost)}`, "Chasing it costs more than it brings back."],
    ];
    press(chips, i);
    q(card, ".gates").innerHTML = rules.map(([n, ok, d]) => `<li class="${ok ? "ok" : "no"}">${n}<span>${d}</span></li>`).join("");
    const no = rules.find((r) => !r[1]);
    q(card, ".verdict").innerHTML = no
      ? `${no[3]}<small>Blocked, and written to the audit log.</small>`
      : `Send a payment link for ${rupees(c.amt)}.<small>All five rules agree. Written to the audit log.</small>`;
  };
  chips.forEach((b, i) => b.addEventListener("click", () => draw(i)));
  draw(0);
};

/* ---- SmartAttend: scan the room, and never mark anyone twice ---- */
const smartattend: Toy = (card, calm) => {
  const kids = ["Asha", "Ravi", "Meera", "Kabir", "Zoya", "Arjun", "Neha", "Dev", "Isha", "&nbsp;"];
  const skin = ["#c68a63", "#a86b45", "#e0aa83", "#8d5636"], hair = ["#1a1412", "#3a2317", "#0f0f14"], top = ["#c2126b", "#2438ff", "#ffc91f", "#00a372", "#ff5533"];
  const face = (i: number) => `<svg viewBox="0 0 12 14" aria-hidden="true"><path fill="${top[i % 5]}" d="M1 11h10v3H1z"/><path fill="${skin[(i * 3) % 4]}" d="M2 2h8v9H2z"/><path fill="${hair[i % 3]}" d="M1 0h10v3H1z${i % 2 ? "" : "M1 3h1.6v7H1zM9.4 3H11v7H9.4z"}"/><path fill="#14110f" d="M3.6 5h1.3v1.6H3.6zM7.1 5h1.3v1.6H7.1z"/><path fill="#fff" d="M4.4 8.3h3.2v.9H4.4z"/></svg>`;
  card.innerHTML = `<div class="toy"><h3>Ten people walked in. Take attendance.</h3>
    <div class="class">${kids.map((k, i) => `<div class="kid">${face(i)}<span>${k}</span></div>`).join("")}<i class="beam"></i></div>
    <div class="row"><button class="chip go">Scan the room</button><p class="verdict" aria-live="polite" style="flex:1">Nobody marked yet.</p></div></div>`;
  const btn = q<HTMLButtonElement>(card, ".go"), out = q(card, ".verdict"), people = qq(card, ".kid"), beam = q(card, ".beam");
  let done = false;
  const finish = () => {
    btn.disabled = false;
    btn.textContent = "Scan again";
    out.innerHTML = done
      ? "Already marked today.<small>The server answers 409, so nobody is counted twice.</small>"
      : "9 present, 1 stranger.<small>No face on file means no mark.</small>";
    done = true;
  };
  const mark = (i: number) => {
    const stranger = i === people.length - 1;
    people[i].classList.add(stranger ? "unknown" : "here");
    if (stranger) q(people[i], "span").textContent = "Who?";
  };
  btn.addEventListener("click", () => {
    if (calm) { people.forEach((_, i) => mark(i)); finish(); return; }
    btn.disabled = true;
    out.textContent = "Looking…";
    beam.animate([{ left: "0%", opacity: 1 }, { left: "100%", opacity: 1 }], { duration: 1300, easing: "linear" });
    people.forEach((_, i) => setTimeout(() => mark(i), 130 + (i % 5) * 260));
    setTimeout(finish, 1400);
  });
};

/* ---- CodeRefine: press the bad lines ---- */
const coderefine: Toy = (card) => {
  const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
  const code: { bad: string; good?: string; cost?: number; why?: string }[] = [
    { bad: "User login(String name) {" },
    { bad: '  var key = "s3cret-123";', good: '  var key = System.getenv("KEY");', cost: 24, why: "Critical: a secret in the code" },
    { bad: "  var sql = \"... name='\" + name;", good: '  var sql = "... name = ?";', cost: 30, why: "Critical: SQL injection" },
    { bad: "  try { return db.one(sql, name); }" },
    { bad: "  catch (Exception e) { }", good: "  catch (SQLException e) { throw e; }", cost: 14, why: "High: the error is swallowed" },
    { bad: "}" },
  ];
  const fixed = new Set<number>();
  card.innerHTML = `<div class="toy"><h3>Press the glowing lines to fix them.</h3><div class="code"></div><div class="score end"><p class="verdict" aria-live="polite"></p><b></b></div></div>`;
  const pane = q(card, ".code");
  const draw = () => {
    pane.innerHTML = code.map((c, i) => !c.good ? `<div>${esc(c.bad)}</div>` : fixed.has(i) ? `<div class="fixed">${esc(c.good)}</div>` : `<button type="button" data-l="${i}">${esc(c.bad)}</button>`).join("");
    const open = code.filter((c, i) => c.good && !fixed.has(i)).sort((x, y) => y.cost! - x.cost!);
    q(card, ".score b").textContent = String(100 - open.reduce((s, c) => s + c.cost!, 0));
    q(card, ".verdict").innerHTML = open.length ? `${open[0].why}<small>${open.length} to fix, worst first.</small>` : "Ship it.<small>Nothing left to flag.</small>";
  };
  pane.addEventListener("click", (e) => {
    const b = (e.target as Element).closest<HTMLElement>("[data-l]");
    if (!b) return;
    fixed.add(+b.dataset.l!);
    draw();
    pane.querySelector("button")?.focus({ preventScroll: true });
  });
  draw();
};

/* ---- DesignMate: answers that arrive a word at a time ---- */
const designmate: Toy = (card, calm) => {
  const talk: [string, string][] = [
    ["Design a URL shortener", "Before you draw anything: how many links a day, and how many clicks per link?\n\nSay it's 100 reads for every write. Then the redirect is the part to make fast. What would you cache?"],
    ["Design a chat app", "Start with one message between two people. Where is it stored if the receiver is offline?\n\nGood. Now put 500 people in the group. Are you still writing it once per person?"],
    ["I'd just add a cache", "That could work. Which data goes in it, and how do you find out it's stale?\n\nA cache hides a slow query. Tell me why the query is slow first."],
  ];
  card.innerHTML = `<div class="toy"><h3>Pick a question. I'll push back.</h3><div class="row">${talk.map((t) => `<button class="chip" data-t>${t[0]}</button>`).join("")}</div>
    <p class="chat"></p><p class="sub end">These replies are scripted. The live app talks to a real model.</p></div>`;
  const chips = qq(card, "[data-t]"), out = q(card, ".chat");
  let timer = 0;
  const play = (i: number) => {
    clearTimeout(timer);
    press(chips, i);
    if (calm) { out.textContent = talk[i][1]; return; }
    const words = talk[i][1].split(/(?<=\s)/);
    let n = 0;
    out.textContent = "";
    (function step() {
      out.textContent += words[n++];
      if (n < words.length) timer = window.setTimeout(step, 45 + Math.random() * 60);
    })();
  };
  chips.forEach((b, i) => b.addEventListener("click", () => play(i)));
  press(chips, 0);
  out.textContent = talk[0][1];
};

export const toys: Record<string, Toy> = { achievements: trophies, opensource, creditsense, budget, ghost, offerledger, recoup, smartattend, coderefine, designmate };
