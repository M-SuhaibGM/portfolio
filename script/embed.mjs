// Builds the knowledge base for "Ask suhaib": chunks content/resume.md + src/data/*, embeds each chunk
// and writes src/data/vectors.json (read by app/api/chat/route.js). Runs before `next build`.
// Skips the API call when the chunks have not changed, or when there is no key and a file exists.
import { createHash } from "node:crypto";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { embedMany } from "ai";
import { google } from "@ai-sdk/google";

const root = resolve(import.meta.dirname, "..");
const OUT = resolve(root, "src/data/vectors.json");
const MODEL = "gemini-embedding-001";
const DIMENSIONS = 768; // smaller JSON, plenty for ~40 chunks

const list = (items) => (items?.length ? items.map((i) => `- ${i}`).join("\n") : "");
const section = (label, body) => (body ? `${label}:\n${body}` : "");

// ---- resume.md: one chunk per "##" section, split further on "###" ----
function resumeChunks() {
  const md = readFileSync(resolve(root, "content/resume.md"), "utf8");
  const chunks = [];
  const [intro, ...sections] = md.split(/^## /m);
  chunks.push({ id: "resume:about", source: "resume", text: `About Muhammad Suhaib (suhaib)\n${intro.replace(/^# .*\n/, "").trim()}` });
  for (const block of sections) {
    const [heading, ...rest] = block.split("\n");
    const [lead, ...subs] = rest.join("\n").split(/^### /m);
    if (lead.trim()) chunks.push({ id: `resume:${heading}`, source: "resume", text: `Resume, ${heading}\n${lead.trim()}` });
    for (const sub of subs) {
      const [title, ...body] = sub.split("\n");
      chunks.push({ id: `resume:${heading}:${title}`, source: "resume", text: `Resume, ${heading}: ${title}\n${body.join("\n").trim()}` });
    }
  }
  return chunks;
}

// ---- experience.ts: one chunk per role ----
async function experienceChunks() {
  const { experience } = await import(pathToFileURL(resolve(root, "src/data/experience.ts")).href);
  return experience.map((e) => ({
    id: `experience:${e.company}:${e.dates}`,
    source: "experience",
    text: `Experience: ${e.role} at ${e.company} (${e.dates})\n${list(e.bullets)}`,
  }));
}

// ---- projects.ts + Data.jsx (matched by slug): an overview chunk and a details chunk per project ----
async function projectChunks() {
  const { projects } = await import(pathToFileURL(resolve(root, "src/data/projects.ts")).href);
  // Data.jsx is plain data in a .jsx file, which node cannot import directly: load it as a module string.
  const source = readFileSync(resolve(root, "src/app/components/Data.jsx"), "utf8");
  const { projectsData } = await import(`data:text/javascript;base64,${Buffer.from(source).toString("base64")}`);
  const detail = Object.fromEntries(projectsData.map((p) => [p.slug, p]));

  return projects.flatMap((p) => {
    const d = detail[p.slug] ?? {};
    const challenges = (d.challenges ?? []).map((c) => (typeof c === "string" ? c : `${c.challenge}: ${c.solution}`));
    const overview = [
      `Project: ${d.title ?? p.title}`,
      p.impact,
      d.description,
      section("Problem it solves", d.problem),
      d.role && `Role: ${d.role}`,
      `Tech: ${(d.tech ?? p.tags).join(", ")}`,
      p.liveUrl && `Live demo: ${p.liveUrl}`,
      p.githubUrl && `GitHub: ${p.githubUrl}`,
    ].filter(Boolean).join("\n");
    const details = [
      section("Features", list(d.features)),
      section("Achievements", list(d.achievements)),
      section("Challenges solved", list(challenges)),
    ].filter(Boolean).join("\n");
    return [
      { id: `project:${p.slug}`, source: "project", text: overview },
      ...(details ? [{ id: `project:${p.slug}:details`, source: "project", text: `Project: ${d.title ?? p.title}, details\n${details}` }] : []),
    ];
  });
}

const chunks = [...resumeChunks(), ...(await experienceChunks()), ...(await projectChunks())];
const hash = createHash("sha256").update(JSON.stringify([MODEL, DIMENSIONS, chunks])).digest("hex");

if (process.argv.includes("--dry")) {
  for (const c of chunks) console.log(`${c.id} (${c.text.length} chars)`);
  process.exit(0);
}

const previous = existsSync(OUT) ? JSON.parse(readFileSync(OUT, "utf8")) : null;
if (previous?.hash === hash) {
  console.log(`embed: ${chunks.length} chunks unchanged, keeping src/data/vectors.json`);
  process.exit(0);
}

if (!process.env.GOOGLE_GENERATIVE_AI_API_KEY) {
  if (previous) {
    console.warn("embed: GOOGLE_GENERATIVE_AI_API_KEY not set, keeping the existing (stale) src/data/vectors.json");
  } else {
    // Lets the build pass; the chat route then answers "not available" until embeddings exist.
    writeFileSync(OUT, JSON.stringify({ model: MODEL, dimensions: DIMENSIONS, hash: "", chunks: [] }));
    console.warn("embed: GOOGLE_GENERATIVE_AI_API_KEY not set, wrote an empty src/data/vectors.json");
  }
  process.exit(0);
}

const { embeddings } = await embedMany({
  model: google.embedding(MODEL),
  values: chunks.map((c) => c.text),
  providerOptions: { google: { taskType: "RETRIEVAL_DOCUMENT", outputDimensionality: DIMENSIONS } },
});

const round = (v) => Math.round(v * 1e5) / 1e5;
writeFileSync(
  OUT,
  JSON.stringify({ model: MODEL, dimensions: DIMENSIONS, hash, chunks: chunks.map((c, i) => ({ ...c, embedding: embeddings[i].map(round) })) }),
);
console.log(`embed: wrote ${chunks.length} chunks to src/data/vectors.json`);
