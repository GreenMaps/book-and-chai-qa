// Posts a short summary of a Playwright run to Slack.
//
//   SLACK_WEBHOOK_URL   incoming webhook for #bc-qa-runs (no webhook: print only)
//   SLACK_ALERTS_URL    optional second webhook (#bc-alerts), used only when the run failed
//   RUN_LABEL           what ran, e.g. "Before production deploy" or "Nightly"
//   SITE_URL            the site that was tested
//   RUN_URL             link to the GitHub Actions run
//   REPORT_URL          optional link to the HTML report
//   COMMIT              optional commit being deployed
//
// Reads reports/results.json from Playwright's JSON reporter.
import { readFileSync, existsSync } from "node:fs";

const file = process.argv[2] ?? "reports/results.json";
const env = process.env;

function collect(suites, out = []) {
  for (const s of suites ?? []) {
    for (const spec of s.specs ?? []) {
      for (const t of spec.tests ?? []) {
        if (t.status === "unexpected") out.push(`${spec.title} [${t.projectName}]`);
      }
    }
    collect(s.suites, out);
  }
  return out;
}

let stats = { expected: 0, unexpected: 0, flaky: 0, skipped: 0, duration: 0 };
let failed = [];
let noResults = false;
if (existsSync(file)) {
  const report = JSON.parse(readFileSync(file, "utf8"));
  stats = { ...stats, ...report.stats };
  failed = collect(report.suites);
} else {
  noResults = true;
}

const ok = !noResults && stats.unexpected === 0;
const minutes = (stats.duration / 60000).toFixed(1);
const icon = ok ? ":white_check_mark:" : ":x:";
const label = env.RUN_LABEL || "E2E run";
const lines = [
  `${icon} *${label}*: ${ok ? "passed" : noResults ? "no results (the run broke before testing)" : "FAILED"}`,
  `Site: ${env.SITE_URL || "?"}${env.COMMIT ? ` · commit \`${env.COMMIT.slice(0, 7)}\`` : ""}`,
  `Passed ${stats.expected} · Failed ${stats.unexpected} · Flaky ${stats.flaky} · Skipped ${stats.skipped} · ${minutes} min`
];
if (failed.length) {
  lines.push("*Failed:*");
  for (const f of failed.slice(0, 10)) lines.push(`• ${f}`);
  if (failed.length > 10) lines.push(`…and ${failed.length - 10} more`);
}
const links = [env.RUN_URL && `<${env.RUN_URL}|Run>`, env.REPORT_URL && `<${env.REPORT_URL}|HTML report>`].filter(Boolean);
if (links.length) lines.push(links.join(" · "));
const text = lines.join("\n");

console.log(text);

async function post(url) {
  const res = await fetch(url, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ text })
  });
  if (!res.ok) console.error(`Slack answered ${res.status}: ${await res.text()}`);
}

if (env.SLACK_WEBHOOK_URL) await post(env.SLACK_WEBHOOK_URL);
else console.log("(SLACK_WEBHOOK_URL not set: not posted)");
if (!ok && env.SLACK_ALERTS_URL) await post(env.SLACK_ALERTS_URL);
