// The open source numbers. Everything is counted from the list, so the words can never disagree with it.
import data from "./open-source.json" with { type: "json" };

export const pulls = data.merged;
export const link = (m: { repo: string; number: number }) => `https://github.com/${m.repo}/pull/${m.number}`;
export const day = (iso: string) => new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", timeZone: "UTC" });
const year = (iso: string) => iso.slice(0, 4);

export const projects = [...new Set(pulls.map((m) => m.repo))]
  .map((repo) => ({ repo, name: repo.split("/")[1], pulls: pulls.filter((m) => m.repo === repo) }))
  .sort((a, b) => b.pulls.length - a.pulls.length || a.name.localeCompare(b.name));

const first = pulls[0].merged, last = pulls[pulls.length - 1].merged;
const from = first.slice(0, 7) === last.slice(0, 7) ? day(first).split(" ")[0] : day(first);
export const span = `${from}${year(first) === year(last) ? "" : " " + year(first)} to ${day(last)} ${year(last)}`;
export const checked = `${day(data.checked)} ${year(data.checked)}`;

const tones = ["#2438ff", "#ff5533", "#ffc91f", "#c2126b", "#8fd0ff", "#ffffff", "#7a1fff"];
export const tone = (repo: string) => tones[projects.findIndex((p) => p.repo === repo) % tones.length];
