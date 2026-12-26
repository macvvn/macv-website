import fs from "node:fs"
import path from "node:path"

// Blog posts live as Markdown in content/blog/*.md, with a small front matter
// block (title, description, slug, date…). They are read at build time only.
// The renderer below covers the subset the posts use: headings, paragraphs,
// lists, task lists, tables, blockquotes, code blocks, bold, inline code, links.

export type Post = {
  slug: string
  title: string // SEO title (50–55 chars)
  description: string // meta description (150–155 chars)
  date: string
  heading: string // the article's H1
  html: string
  toc: { id: string; text: string }[]
  minutes: number
  image?: { src: string; alt: string } // hero, also used as og:image
  credits: string[] // image credits (inline markdown), shown once at the end of the post
}

const dir = path.join(process.cwd(), "content", "blog")

function frontMatter(src: string) {
  const m = src.match(/^---\n([\s\S]*?)\n---\n?/)
  const data: Record<string, string> = {}
  if (!m) return { data, body: src }
  for (const line of m[1].split("\n")) {
    const kv = line.match(/^(\w+):\s*(.*)$/)
    if (kv) data[kv[1]] = kv[2].replace(/^"(.*)"$/, "$1")
  }
  return { data, body: src.slice(m[0].length) }
}

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;")

function inline(s: string) {
  return esc(s)
    .replace(/`([^`]+)`/g, "<code>$1</code>")
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, t, h) => `<a href="${h}">${t}</a>`)
}

export function slugify(s: string) {
  return s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
}

function render(body: string) {
  const lines = body.split("\n")
  const out: string[] = []
  const toc: Post["toc"] = []
  const credits: string[] = []
  let heading = ""
  let i = 0
  const isBlock = (l: string) => /^(#{1,6} |> |\||```|- |\d+\. |!\[|\^ )/.test(l) || l.trim() === ""

  while (i < lines.length) {
    const l = lines[i]
    if (l.trim() === "") { i++; continue }

    if (l.startsWith("```")) {
      const code: string[] = []
      i++
      while (i < lines.length && !lines[i].startsWith("```")) code.push(lines[i++])
      i++
      out.push(`<pre><code>${esc(code.join("\n"))}</code></pre>`)
      continue
    }

    // Figure: ![alt](src) on its own line, optional caption on the next line starting with "^ "
    const img = l.match(/^!\[([^\]]*)\]\(([^)\s]+)\)\s*$/)
    if (img) {
      i++
      // the "^ " line is the image credit: collected, not shown under the image
      if (i < lines.length && lines[i].startsWith("^ ")) credits.push(lines[i++].slice(2))
      out.push(`<figure><img src="${esc(img[2])}" alt="${esc(img[1])}" loading="lazy" decoding="async" /></figure>`)
      continue
    }

    const h = l.match(/^(#{1,6}) (.*)$/)
    if (h) {
      const level = h[1].length
      const text = h[2].trim()
      if (level === 1) heading = text // rendered by the page as its H1
      else {
        const id = slugify(text)
        if (level === 2) toc.push({ id, text: text.replace(/\*\*/g, "") })
        out.push(`<h${level} id="${id}">${inline(text)}</h${level}>`)
      }
      i++
      continue
    }

    if (l.startsWith("> ")) {
      const q: string[] = []
      while (i < lines.length && lines[i].startsWith(">")) q.push(lines[i++].replace(/^>\s?/, ""))
      out.push(`<blockquote><p>${inline(q.join(" "))}</p></blockquote>`)
      continue
    }

    if (l.startsWith("|")) {
      const rows: string[][] = []
      while (i < lines.length && lines[i].startsWith("|")) {
        rows.push(lines[i++].trim().replace(/^\||\|$/g, "").split("|").map((c) => c.trim()))
      }
      const [head, , ...rest] = rows
      out.push(
        `<div class="table-wrap"><table><thead><tr>${head.map((c) => `<th>${inline(c)}</th>`).join("")}</tr></thead><tbody>` +
          rest.map((r) => `<tr>${r.map((c) => `<td>${inline(c)}</td>`).join("")}</tr>`).join("") +
          `</tbody></table></div>`
      )
      continue
    }

    if (/^(- |\d+\. )/.test(l)) {
      const ordered = /^\d+\. /.test(l)
      const items: string[] = []
      while (i < lines.length && /^(- |\d+\. )/.test(lines[i])) {
        let item = lines[i++].replace(/^(- |\d+\. )/, "")
        // continuation lines indented under the item
        while (i < lines.length && /^\s{2,}\S/.test(lines[i])) item += " " + lines[i++].trim()
        const task = item.match(/^\[( |x)\] (.*)$/)
        items.push(
          task
            ? `<li class="task"><span class="box${task[1] === "x" ? " done" : ""}" aria-hidden="true"></span>${inline(task[2])}</li>`
            : `<li>${inline(item)}</li>`
        )
      }
      out.push(ordered ? `<ol>${items.join("")}</ol>` : `<ul>${items.join("")}</ul>`)
      continue
    }

    const p: string[] = []
    while (i < lines.length && !isBlock(lines[i])) p.push(lines[i++])
    out.push(`<p>${inline(p.join(" "))}</p>`)
  }

  return { heading, html: out.join("\n"), toc, credits }
}

function load(file: string): Post {
  const src = fs.readFileSync(path.join(dir, file), "utf8")
  const { data, body } = frontMatter(src)
  const { heading, html, toc, credits } = render(body)
  const words = body.split(/\s+/).filter(Boolean).length
  return {
    slug: data.slug || file.replace(/\.md$/, ""),
    title: data.title,
    description: data.description,
    date: data.date,
    heading: heading || data.title,
    html,
    toc,
    minutes: Math.max(1, Math.round(words / 220)),
    image: data.image ? { src: data.image, alt: data.image_alt || "" } : undefined,
    credits: [...(data.image_credit ? [data.image_credit] : []), ...credits],
  }
}

export function getPosts(): Post[] {
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".md"))
    .map(load)
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : a.slug.localeCompare(b.slug)))
}

export function getPost(slug: string) {
  return getPosts().find((p) => p.slug === slug)
}

export { inline as inlineMarkdown }

export const blogHref = (slug: string) => `/blog/${slug}`

export function formatDate(d: string) {
  const [y, m, day] = d.split("-")
  return `${day}/${m}/${y}`
}
