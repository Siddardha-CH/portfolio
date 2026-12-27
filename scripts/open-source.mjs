// Fetches every merged pull request on other people's projects and saves the list the site is built from.
// Run it when you want the numbers refreshed:  npm run open-source
import { writeFileSync } from "node:fs";
const user = "Siddardha-CH", items = [];
for (let page = 1; ; page++) {
  const res = await fetch(`https://api.github.com/search/issues?q=type:pr+is:merged+author:${user}+-user:${user}&per_page=100&page=${page}`, { headers: { "User-Agent": "portfolio-build" } });
  if (!res.ok) throw new Error(`GitHub answered ${res.status}`);
  const got = await res.json();
  items.push(...got.items);
  if (items.length >= got.total_count || !got.items.length) break;
}
const merged = items
  .map((i) => ({ repo: i.repository_url.split("/repos/")[1], number: i.number, title: i.title, merged: i.pull_request.merged_at }))
  .sort((a, b) => a.merged.localeCompare(b.merged));
if (!merged.length) throw new Error("No pull requests found, so the old list was kept.");
writeFileSync(new URL("../src/open-source.json", import.meta.url), JSON.stringify({ checked: new Date().toISOString().slice(0, 10), merged }, null, 1) + "\n");
console.log(`${merged.length} merged pull requests in ${new Set(merged.map((m) => m.repo)).size} projects`);
