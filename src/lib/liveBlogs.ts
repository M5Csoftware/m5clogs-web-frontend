import { getBackendUrl } from "./adminAuth";
import type { BlogBlock, BlogPost } from "./blogs";

export async function fetchLiveBlogs(): Promise<BlogPost[]> {
  try {
    const res = await fetch(`${getBackendUrl()}/api/blogs`, {
      cache: "no-store",
    });
    if (!res.ok) return [];
    const json = (await res.json()) as { success?: boolean; data?: BlogPost[] };
    return json.success && Array.isArray(json.data) ? json.data : [];
  } catch {
    return [];
  }
}

export async function fetchLiveBlogBySlug(
  slug: string
): Promise<BlogPost | null> {
  try {
    const res = await fetch(
      `${getBackendUrl()}/api/blogs/${encodeURIComponent(slug)}`,
      { cache: "no-store" }
    );
    if (!res.ok) return null;
    const json = (await res.json()) as { success?: boolean; data?: BlogPost };
    return json.success && json.data ? json.data : null;
  } catch {
    return null;
  }
}

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function inlineMd(text: string): string {
  let html = escapeHtml(text || "");
  html = html.replace(/\*\*\*(.*?)\*\*\*/g, "<strong><em>$1</em></strong>");
  html = html.replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>");
  html = html.replace(/\*(.*?)\*/g, "<em>$1</em>");
  html = html.replace(
    /\[(.*?)\]\((.*?)\)/g,
    '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>'
  );
  html = html.replace(/\n/g, "<br />");
  return html;
}

export function renderBlogBlocksToHtml(blocks: BlogBlock[]): string {
  if (!Array.isArray(blocks) || blocks.length === 0) return "";
  return blocks
    .map((block) => {
      switch (block.type) {
        case "heading": {
          const level =
            block.style === "h3" || block.style === "h4" ? block.style : "h2";
          return `<${level}>${inlineMd(block.text || "")}</${level}>`;
        }
        case "subheading":
          return `<h3>${inlineMd(block.text || "")}</h3>`;
        case "paragraph": {
          const pHtml = `<p>${inlineMd(block.text || "")}</p>`;
          if (block.layout && block.layout !== "none" && block.src) {
            const fig = `<figure style="margin:0"><img src="${escapeHtml(block.src)}" alt="${escapeHtml(block.alt || "")}" style="width:100%;border-radius:10px;display:block" />${block.caption ? `<figcaption class="muted" style="font-size:.84rem;margin-top:6px">${escapeHtml(block.caption)}</figcaption>` : ""}</figure>`;
            if (block.layout === "left-image") {
              return `<div style="display:grid;grid-template-columns:1fr 1.2fr;gap:20px;align-items:center;margin:20px 0">${fig}${pHtml}</div>`;
            }
            if (block.layout === "right-image") {
              return `<div style="display:grid;grid-template-columns:1.2fr 1fr;gap:20px;align-items:center;margin:20px 0">${pHtml}${fig}</div>`;
            }
            if (block.layout === "top-image") {
              return `${fig}${pHtml}`;
            }
            return `${pHtml}${fig}`;
          }
          return pHtml;
        }
        case "list": {
          const tag = block.style === "numbered" ? "ol" : "ul";
          const items = (block.items || [])
            .filter((x) => x && x.trim())
            .map((item) => `<li>${inlineMd(item)}</li>`)
            .join("");
          return items ? `<${tag}>${items}</${tag}>` : "";
        }
        case "callout": {
          const btn =
            block.buttonText && block.buttonLink
              ? `<p style="margin-top:12px;margin-bottom:0"><a class="btn btn-p btn-sm" href="${escapeHtml(block.buttonLink)}">${escapeHtml(block.buttonText)}</a></p>`
              : "";
          return `<div style="margin:24px 0;padding:18px 20px;border-left:4px solid var(--persimmon);background:var(--paper);border-radius:0 10px 10px 0"><p style="margin:0">${inlineMd(block.text || "")}</p>${btn}</div>`;
        }
        case "image": {
          if (!block.src) return "";
          return `<figure style="margin:26px 0"><img src="${escapeHtml(block.src)}" alt="${escapeHtml(block.alt || "")}" style="width:100%;height:auto;border-radius:12px;display:block;border:1px solid var(--line)" />${block.caption ? `<figcaption class="muted" style="font-size:.86rem;margin-top:8px;text-align:center">${escapeHtml(block.caption)}</figcaption>` : ""}</figure>`;
        }
        case "slideshow": {
          const imgs = (block.images || []).filter((i) => i.src);
          if (!imgs.length) return "";
          return `<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:14px;margin:24px 0">${imgs.map((img) => `<figure style="margin:0"><img src="${escapeHtml(img.src)}" alt="${escapeHtml(img.alt || "")}" style="width:100%;border-radius:10px;display:block" />${img.caption ? `<figcaption class="muted" style="font-size:.82rem;margin-top:6px">${escapeHtml(img.caption)}</figcaption>` : ""}</figure>`).join("")}</div>`;
        }
        case "table": {
          const rows = block.tableData || [];
          if (!rows.length) return "";
          const head = rows[0]
            .map((c) => `<th>${inlineMd(c)}</th>`)
            .join("");
          const body = rows
            .slice(1)
            .map(
              (r) =>
                `<tr>${r.map((c) => `<td>${inlineMd(c)}</td>`).join("")}</tr>`
            )
            .join("");
          return `<div style="overflow-x:auto;margin:24px 0"><table class="adm-table" style="border:1px solid var(--line);border-radius:10px;overflow:hidden"><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table></div>`;
        }
        case "divider":
          return `<hr style="border:0;border-top:1px solid var(--line);margin:28px 0" />`;
        default:
          return "";
      }
    })
    .join("\n");
}
