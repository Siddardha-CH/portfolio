// Every word and link on the page lives here. Change this file to update the site.
import { projects, pulls, span } from "./log.ts";

export interface World {
  id: string;
  name: string;
  line: string;        // what the character says
  meta: string;
  links: { label: string; href: string }[];
  bg: string; ink: string;       // the whole screen
  card: string; cardInk: string; // the demo window
  hot: string; hotInk: string;   // the accent inside the window
}

const gh = "https://github.com/Siddardha-CH/";

export const me = {
  first: "Siddardha",
  last: "Chiluveru",
  email: "siddardhachiluveru@gmail.com",
  github: "https://github.com/Siddardha-CH",
  linkedin: "https://www.linkedin.com/in/siddardha-c-5baba0204/",
  leetcode: "https://leetcode.com/u/siddardha_1712/",
  // Both pictures live in /public. Without a photo the 3D figure stands in; photoOff is the one behind the button.
  photo: "/me.webp",
  photoOff: "/me-off-duty.webp",
};

// The first screen. Each one is a tile: the big words, the small words, and what shows when it is picked.
export const achievements: [string, string, string][] = [
  ["Top 14%", "HackerRank Orchestrate", "Rank 620 of 4,448, with an agent that plans ad budgets."],
  ["Certified", "Salesforce Agentforce", "Certified Agentforce Specialist, Salesforce's certificate for building AI agents."],
  ["873", "TCS CodeVita global rank", "Season 13, and the best result in my college."],
  ["Runner-up", "AGENTX Hackathon", "Finance domain, with a loan status agent built on Salesforce."],
  ["933", "LeetCode problems", "Contest rating 1,698, and a longest streak of 299 days."],
  ["CCNA 1-3", "Cisco certificates", "All three CCNA courses, plus Machine Learning from NPTEL."],
];

// The full-screen stops, in order. Achievements come first, then open source, then the projects.
export const worlds: World[] = [
  {
    id: "achievements", name: "Achievements",
    line: "Hi, I'm Siddardha. Here's what I've won and earned so far. Pick one and I'll show you the story.",
    meta: "Platform Lead at PlantED. Final-year CSE, graduating in 2027",
    links: [{ label: "See my projects", href: "#3" }, { label: "Certificates", href: "#certificates" }],
    bg: "#8fd0ff", ink: "#04192b", card: "#ffffff", cardInk: "#04192b", hot: "#04192b", hotInk: "#ffffff",
  },
  {
    id: "opensource", name: "Open source",
    line: `${pulls.length} of my pull requests merged into ${projects.length} projects. Pick a square to see one.`,
    meta: `${span}. Bug fixes, tests and small features, mostly Java`,
    links: [{ label: `See all ${pulls.length}`, href: "/open-source/" }, { label: "GitHub", href: "https://github.com/Siddardha-CH" }],
    bg: "#7dffb0", ink: "#150a2b", card: "#ffffff", cardInk: "#150a2b", hot: "#150a2b", hotInk: "#7dffb0",
  },
  {
    id: "creditsense", name: "CreditSense",
    line: "I check the paperwork first, then score the loan, then show every point behind the score.",
    meta: "Team of 3. Java 21, Spring Boot, PostgreSQL, XGBoost",
    links: [{ label: "Open it live", href: "https://creditsense-seven.vercel.app/" }, { label: "Code", href: "https://github.com/CreditSense-s/CreditSense" }],
    bg: "#2438ff", ink: "#ffffff", card: "#f4f5ff", cardInk: "#0b1030", hot: "#2438ff", hotInk: "#ffffff",
  },
  {
    id: "budget", name: "Budget Desk",
    line: "500 budget requests, 500 plans. The model reads the brief. Plain Python handles the money.",
    meta: "HackerRank Orchestrate. Rank 620 of 4,448, top 14%",
    links: [{ label: "Read the story", href: "https://www.linkedin.com/feed/update/urn:li:activity:7538999930988937217/" }],
    bg: "#ffc91f", ink: "#17130a", card: "#17130a", cardInk: "#fff6d8", hot: "#ffc91f", hotInk: "#17130a",
  },
  {
    id: "ghost", name: "Ghost Data",
    line: "The dashboard says deleted. I go and look in the replicas, the logs and the backups.",
    meta: "Built for HackerRank Orchestrate, October 2026",
    links: [{ label: "Read the code", href: gh + "hackerrank-orchestrate-october26" }],
    bg: "#1b0f33", ink: "#d9ffe6", card: "#2a1a4d", cardInk: "#e9fff0", hot: "#7dffb0", hotInk: "#150a2b",
  },
  {
    id: "offerledger", name: "OfferLedger",
    line: "Every figure in an IPO note points back to its page. When two sources disagree, I say so.",
    meta: "AUreka Hackathon. Python, FastAPI, React",
    links: [{ label: "Read the code", href: gh + "AUreka" }],
    bg: "#ff5533", ink: "#1c0602", card: "#fff4ef", cardInk: "#24100a", hot: "#1c0602", hotInk: "#ffffff",
  },
  {
    id: "recoup", name: "Recoup",
    line: "A payment failed. Five rules have to agree before anyone messages the customer.",
    meta: "Razorpay AI Buildathon. Java, Spring Boot, 37 tests",
    links: [{ label: "Read the code", href: gh + "razorpay-buildathon" }],
    bg: "#00a372", ink: "#03150f", card: "#03150f", cardInk: "#dcfff2", hot: "#3dffbe", hotInk: "#03150f",
  },
  {
    id: "smartattend", name: "SmartAttend",
    line: "Point a webcam at the class. Faces are matched in the browser, and the video stays there.",
    meta: "Solo. Java 17, Spring Boot, React, face-api.js",
    links: [{ label: "Open it live", href: "https://smartattend-frontend-q97p.onrender.com/" }, { label: "Code", href: gh + "SmartAttendenceSystem" }],
    bg: "#ff9fd2", ink: "#2b0519", card: "#fff5fa", cardInk: "#2b0519", hot: "#c2126b", hotInk: "#ffffff",
  },
  {
    id: "coderefine", name: "CodeRefine",
    line: "Paste your code. You get a score and a list of what to fix, worst first.",
    meta: "Spring Boot, PostgreSQL, React, Groq",
    links: [{ label: "Read the code", href: gh + "STRAM" }],
    bg: "#101010", ink: "#f5f5f5", card: "#1f1f1f", cardInk: "#ececec", hot: "#ff6a3d", hotInk: "#160500",
  },
  {
    id: "designmate", name: "DesignMate",
    line: "A system design interviewer that pushes back. The answers stream in word by word.",
    meta: "Solo. React, TypeScript, Groq, server-sent events",
    links: [{ label: "Open it live", href: "https://designmate-delta.vercel.app/" }, { label: "Code", href: gh + "designmate" }],
    bg: "#8fd0ff", ink: "#04192b", card: "#ffffff", cardInk: "#04192b", hot: "#04192b", hotInk: "#ffffff",
  },
];

export const about = {
  title: ["I build backends that", "can explain themselves."],
  lead: "I'm Siddardha, a final-year computer science student in Hyderabad. I write Java and Spring Boot, and Python when the problem is data or AI.",
  body: [
    "Most of what I build follows one rule: let the model read, and let tested code decide. If the model goes down, my agents still answer. If the evidence is missing, they say so.",
    "I work at PlantED as Platform Lead, and I'm looking for my next role. SDE internships and entry-level backend or software jobs both suit me, in Hyderabad, Bangalore or remote.",
  ],
};

export const journey: [string, string][] = [
  ["Now", "Platform Lead at PlantED, and in my final year of B.Tech CSE at Anurag University. I graduate in 2027."],
  ["2026", "Top 14% of 4,448 in HackerRank Orchestrate with an agent that plans ad budgets."],
  ["2026", "Built Ghost Data for HackerRank Orchestrate, an agent that looks for the copies a deletion left behind."],
  ["2026", "Built Recoup for the Razorpay AI Buildathon, and wrote its machine learning model by hand in Java."],
  ["2025", "Global rank 873 in TCS CodeVita Season 13, and college topper."],
  ["2025", "Runner-up in the finance domain at the AGENTX Hackathon, with a loan status agent on Salesforce."],
  ["2025", "Web development intern at Labmentix."],
];

export const numbers: [string, string][] = [
  ["933", "LeetCode problems solved"],
  ["873", "global rank, TCS CodeVita Season 13"],
  ["299", "days in a row, my longest streak"],
  ["1,698", "LeetCode contest rating"],
];
export const numbersDate = "LeetCode numbers checked in December 2026.";

export const certificates: [string, string][] = [
  ["Certified Agentforce Specialist", "Salesforce"],
  ["Machine Learning", "NPTEL"],
  ["CCNA 1: Introduction to Networks", "Cisco Networking Academy"],
  ["CCNA 2: Switching, Routing, and Wireless Essentials", "Cisco Networking Academy"],
  ["CCNA 3: Enterprise Networking, Security, and Automation", "Cisco Networking Academy"],
  ["OCI 2025 AI Foundations Associate", "Oracle"],
  ["Python Essentials 1 and 2", "Cisco Networking Academy"],
  ["Data Structures and Algorithms in Java", "Udemy"],
];
export const alsoFinished = "Also finished: Networking Essentials (Cisco), Introduction to HTML, CSS and JavaScript (IBM) and Java Intermediate (SoloLearn).";

// Open source. The full list of merged pull requests is src/open-source.json (refresh it with: npm run open-source).
const pull = (repo: string, n: number) => `https://github.com/${repo}/pull/${n}`;
export const openSource = {
  // The ones worth reading first: what changed, where, and the pull request.
  picks: [
    ["A crash can no longer bring a deleted key back", "flashkv, a database engine", pull("sidhvik17/flashkv", 42)],
    ["Long chains with error handlers stopped overflowing the stack", "higher-kinded-j, a Java library", pull("higher-kinded-j/higher-kinded-j", 2048)],
    ["Every use of the kill switch is now sealed in the audit trail", "regulus, compliance for AI agents", pull("esploro-group/regulus", 358)],
    ["Added /proc/cpuinfo and /proc/version", "an operating system kernel in Java", pull("JackFurton/who-would-build-a-kernel-in-java", 399)],
    ["AWS secret keys left in code now get caught", "hygieneMojo, a Maven plugin", pull("HygieneLabs/hygieneMojo", 152)],
    ["Private fields stay private when JSON fails", "jev-resilience, for Spring WebFlux", pull("Vicente-MD/jev-resilience", 72)],
  ] as [string, string, string][],
  own: {
    name: "spring-check", href: gh + "spring-check",
    text: "I also run a project of my own. spring-check finds common beginner mistakes in Spring Boot code, with 44 rules, and runs as a GitHub Action. More than 30 other people have had their work merged into it.",
  },
  // One plain line for each project. A project without a line still shows up on the page.
  about: {
    "HygieneLabs/hygieneMojo": "A Maven plugin that checks builds for secrets, risky packages and bad settings.",
    "zawstudiodev/zawstudioReelsKit": "A toolkit that renders short vertical videos.",
    "esploro-group/regulus": "Audit trails, policies and a kill switch for AI agents.",
    "rdxhemadri/Fake-News-Detection-System": "A fact-checking tool with an API and a command line.",
    "Vicente-MD/jev-resilience": "A Spring starter that spots failures hidden in successful responses.",
    "higher-kinded-j/higher-kinded-j": "Functional programming tools for modern Java.",
    "sidhvik17/flashkv": "A key-value database engine in plain Java.",
    "ReeceHarding/agent-skills": "Tools that help AI coding agents work better.",
    "mohmad-dev/egypt-id-js": "Reads and checks Egyptian national ID numbers.",
    "zuhalsicim/sql-rewrite-scorecard": "Checks which SQL rewrites are safe when a column can be empty.",
    "draarivpatel-ui/sentinel-lint": "Finds security mistakes in workflows, containers and settings files.",
    "Omnix-hq/Omnix-App": "A team documents and tasks app for phone and desktop.",
    "b0gz1b/dove": "A Discord bot for polls with many voting methods.",
    "JackFurton/who-would-build-a-kernel-in-java": "An operating system kernel written in Java.",
    "KHolodilin/spring-transactional-outbox-kafka": "Reliable messages between Spring Boot, Kafka and PostgreSQL.",
    "OlexiyOdarchuk/monobank-rs": "A Rust library for the monobank API.",
    "nishant-Tiwari24/notype": "Private voice dictation.",
  } as Record<string, string>,
};
