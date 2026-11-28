import { Fragment } from "react";

// Small markdown renderer for chat replies: paragraphs, headings (as bold lines), bullet and numbered
// lists, **bold**, *italic*, `code` and [links](url). Output is React text nodes only, never raw HTML,
// and links are limited to http(s), mailto and same-site paths.
const INLINE = /(\*\*[^*]+\*\*|\*[^*\s][^*]*\*|`[^`]+`|\[[^\]]+\]\([^)\s]+\))/g;
const SAFE_URL = /^(https?:\/\/|mailto:|\/)/i;

function inline(text) {
  return text.split(INLINE).map((part, i) => {
    if (!part) return null;
    if (part.startsWith("**")) return <strong key={i} className="font-semibold">{part.slice(2, -2)}</strong>;
    if (part.startsWith("`")) {
      return <code key={i} className="rounded bg-theme-muted-bg px-1 py-0.5 font-mono text-[0.85em]">{part.slice(1, -1)}</code>;
    }
    if (part.startsWith("*")) return <em key={i}>{part.slice(1, -1)}</em>;
    const link = part.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/);
    if (link) {
      return SAFE_URL.test(link[2]) ? (
        <a key={i} href={link[2]} target="_blank" rel="noopener noreferrer" className="font-medium text-theme-accent underline underline-offset-2 break-words">
          {link[1]}
        </a>
      ) : (
        <Fragment key={i}>{link[1]}</Fragment>
      );
    }
    return <Fragment key={i}>{part}</Fragment>;
  });
}

function toBlocks(source) {
  const blocks = [];
  for (const line of source.split("\n")) {
    const bullet = line.match(/^\s*[-*•]\s+(.*)/);
    const numbered = line.match(/^\s*\d+[.)]\s+(.*)/);
    const heading = line.match(/^#{1,6}\s+(.*)/);
    const last = blocks[blocks.length - 1];
    if (bullet || numbered) {
      const type = bullet ? "ul" : "ol";
      const text = (bullet || numbered)[1];
      if (last?.type === type) last.items.push(text);
      else blocks.push({ type, items: [text] });
    } else if (heading) {
      blocks.push({ type: "p", text: `**${heading[1].replace(/\*\*/g, "")}**` });
    } else if (!line.trim()) {
      blocks.push({ type: "gap" });
    } else if (last?.type === "p") {
      last.text += ` ${line.trim()}`;
    } else {
      blocks.push({ type: "p", text: line.trim() });
    }
  }
  return blocks.filter((b) => b.type !== "gap");
}

export default function Markdown({ children, className = "" }) {
  return (
    <div className={`space-y-2 ${className}`}>
      {toBlocks(children).map((block, i) => {
        if (block.type === "p") return <p key={i}>{inline(block.text)}</p>;
        const List = block.type;
        return (
          <List key={i} className={`space-y-1 pl-5 ${block.type === "ul" ? "list-disc" : "list-decimal"}`}>
            {block.items.map((item, j) => <li key={j}>{inline(item)}</li>)}
          </List>
        );
      })}
    </div>
  );
}
