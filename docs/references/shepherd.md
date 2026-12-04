# Docs with no shell

Read this when you have no shell: a Spacesheep Shepherd turn, or an agent with only the
spacesheep MCP's tools. There is no docs.js, so you write the page yourself. This page
replaces SKILL.md's steps. Read this skill's files with `use_skill` (`file`, and `offset`
for the next part), or through the MCP with `get_skill` (`skill` `@spacesheep/docs`,
`path`).

## New pages only

docs.js is what keeps the person's words safe while it edits a page. Without it, you write
a page once and never save over it. Write only:

- on a new space,
- in a Shepherd turn, on the space you're on when its page is empty: nothing in its body,
  such as the app's empty sheet, this skill's page.html with nothing typed on it, or the
  "working on it" page, or
- in a Shepherd turn, when the person started a rough draft on the app's blank sheet (no
  `docs-ledger` yet) and explicitly asks you to flesh out, expand or format that draft:
  write the whole document with `@page` from `references/page.html`, keeping every point
  and sentence they wrote intact inside `<main data-ss-id="d-doc">`. Never patch minimal
  `@css` onto a bare starter sheet.

Through the MCP, write only new spaces. A page with anything on it is the person's, even
one word, and through the MCP so is any space that exists already. Don't save it. Propose
a change in your reply (through the MCP, as a comment on its block with `create_comment`),
or say an agent with a shell can make it with the Docs skill.

## The page

Copy this template whole (the exact contents of `references/page.html`), from
`<!doctype html>` to `</html>`, keeping its entire `<head>` and `<style>` verbatim — never
invent your own CSS or omit the canvas/paper-sheet styles so every Docs page shares the
exact same polished look. Change only the `<title>` and what goes inside
`<main data-ss-id="d-doc">`. Keep its two marks exactly as they are:

- `<meta name="ss-edit" content="open">`: the page opens in Edit, so the person can type
  on it at once, and their typing saves to the space.
- `<meta name="docs-ledger" content="">`, empty. Only docs.js fills it. Empty means every
  block counts as the person's, so docs.js never rewrites one without asking.

```html
<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light dark">
<title>Document</title>
<meta name="docs-ledger" content="">
<meta name="ss-edit" content="open">
<style>
:root {
  --canvas: #f5f4f0;
  --paper: #ffffff;
  --ink: #181715;
  --body-ink: #2c2a26;
  --soft: #5c5850;
  --muted: #8a847a;
  --border: #e7e4dc;
  --rule: #ece9e2;
  --accent: #4c5fd5;
  --link: #3652b8;
  --quote-bg: #f8f7f3;
  --code-bg: #f3f1ec;
  --todo: #9a948b;
  --blank: #fdf1cf;
  --blank-border: #ead28f;
  --shadow: 0 1px 2px rgba(24, 22, 18, 0.04), 0 10px 30px rgba(24, 22, 18, 0.045);
  --font: ui-sans-serif, -apple-system, BlinkMacSystemFont, "SF Pro Text", "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
  --mono: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
}
@media (prefers-color-scheme: dark) {
  :root {
    --canvas: #111113;
    --paper: #1a1a1d;
    --ink: #f2f0ec;
    --body-ink: #d9d6cf;
    --soft: #a49f96;
    --muted: #78736b;
    --border: #2a2a2f;
    --rule: #252529;
    --accent: #8294ff;
    --link: #93abff;
    --quote-bg: #222226;
    --code-bg: #242429;
    --todo: #77716a;
    --blank: #3b341e;
    --blank-border: #62542b;
    --shadow: 0 1px 2px rgba(0, 0, 0, 0.25), 0 12px 32px rgba(0, 0, 0, 0.28);
  }
}
* { box-sizing: border-box; }
html { background: var(--canvas); color: var(--body-ink); -webkit-text-size-adjust: 100%; }
body {
  margin: 0;
  min-height: 100vh;
  padding: clamp(1rem, 3.2vw, 2.5rem) clamp(0.75rem, 3vw, 2rem) clamp(2.5rem, 6vw, 4.5rem);
  font: 16px/1.68 var(--font);
  -webkit-font-smoothing: antialiased;
  text-rendering: optimizeLegibility;
}
main {
  max-width: 760px;
  min-height: calc(100vh - 5rem);
  margin: 0 auto;
  padding: clamp(2.25rem, 5vw, 3.75rem) clamp(1.5rem, 6vw, 4.25rem) clamp(3.5rem, 7vw, 5.25rem);
  background: var(--paper);
  border: 1px solid var(--border);
  border-radius: 14px;
  box-shadow: var(--shadow);
}
h1, h2, h3 { color: var(--ink); font-family: var(--font); margin: 0; }
h1 {
  font-size: clamp(1.75rem, 3.2vw, 2.25rem);
  font-weight: 700;
  line-height: 1.18;
  letter-spacing: -0.028em;
  margin-bottom: 1.25rem;
}
h1:not(:last-child) { padding-bottom: 1.05rem; border-bottom: 1px solid var(--rule); margin-bottom: 1.5rem; }
section + section { margin-top: 2rem; padding-top: 1.65rem; border-top: 1px solid var(--rule); }
h2 {
  font-size: 1.22rem;
  font-weight: 650;
  line-height: 1.3;
  letter-spacing: -0.018em;
  margin: 0 0 0.75rem;
}
section:not(:first-of-type) h2 { margin-top: 0; }
h3 {
  font-size: 1rem;
  font-weight: 600;
  line-height: 1.4;
  letter-spacing: -0.01em;
  margin: 1.35rem 0 0.45rem;
}
p, ul, ol, blockquote, pre, table { margin: 0 0 0.95rem; }
p:last-child, ul:last-child, ol:last-child, blockquote:last-child { margin-bottom: 0; }
strong { font-weight: 600; color: var(--ink); }
ul, ol { padding-left: 1.45rem; }
li { margin: 0.4rem 0; padding-left: 0.2rem; }
li::marker { color: var(--muted); font-weight: 500; }
blockquote {
  margin: 1.25rem 0;
  padding: 0.9rem 1.2rem;
  background: var(--quote-bg);
  border-left: 3px solid var(--accent);
  border-radius: 0 8px 8px 0;
  color: var(--soft);
}
a {
  color: var(--link);
  text-decoration: underline;
  text-decoration-thickness: 1px;
  text-underline-offset: 2.5px;
  text-decoration-color: color-mix(in srgb, currentColor 38%, transparent);
}
a:hover { text-decoration-color: currentColor; }
hr { border: 0; border-top: 1px solid var(--rule); margin: 1.75rem 0; }
code {
  font-family: var(--mono);
  font-size: 0.88em;
  background: var(--code-bg);
  padding: 0.12em 0.38em;
  border-radius: 4px;
}
pre {
  background: var(--code-bg);
  padding: 0.9rem 1.1rem;
  border-radius: 8px;
  overflow-x: auto;
  line-height: 1.5;
}
pre code { background: none; padding: 0; font-size: 0.86rem; }
table { width: 100%; border-collapse: collapse; font-size: 0.94rem; }
th, td { text-align: left; padding: 0.55rem 0.75rem; border-bottom: 1px solid var(--rule); vertical-align: top; }
th { color: var(--ink); font-weight: 600; background: var(--quote-bg); }
section[data-ss-id="d-s0"] p { font-size: 1.08rem; line-height: 1.65; color: var(--soft); }
mark.blank {
  background: var(--blank);
  border: 1px solid var(--blank-border);
  color: var(--ink);
  border-radius: 4px;
  padding: 0.04em 0.32em;
  font-weight: 500;
}
mark.blank:focus { outline: 2px solid var(--accent); outline-offset: 1px; }
.todo:empty::before { content: "Writing…"; color: var(--todo); font-style: italic; }
@media (max-width: 640px) {
  html { background: var(--paper); }
  body { padding: 0; font-size: 15.5px; }
  main { min-height: 100vh; padding: 1.75rem 1.25rem 3.5rem; border: 0; border-radius: 0; box-shadow: none; }
  h1 { font-size: 1.65rem; }
  section + section { margin-top: 1.65rem; padding-top: 1.35rem; }
}
@page { size: A4; margin: 16mm 18mm; }
@media print {
  html { background: #fff; color: #111; }
  body { padding: 0; min-height: auto; font-size: 10.5pt; line-height: 1.48; }
  main { max-width: none; min-height: auto; padding: 0; background: none; border: 0; border-radius: 0; box-shadow: none; }
  h1 { font-size: 17pt; margin: 0 0 8pt; padding-bottom: 6pt; border-bottom: 0.5pt solid #d4d4d4; }
  section + section { margin-top: 12pt; padding-top: 10pt; border-top: 0.5pt solid #e2e2e2; }
  h2 { font-size: 12pt; margin: 0 0 4pt; break-after: avoid; }
  h3 { font-size: 10.5pt; margin: 8pt 0 2pt; break-after: avoid; }
  p, ul, ol, blockquote { margin: 0 0 6pt; }
  blockquote { background: none; border-left: 2pt solid #999; padding: 2pt 0 2pt 9pt; border-radius: 0; }
  section[data-ss-id="d-s0"] p { font-size: 11pt; color: #333; }
  mark.blank { background: none; border: 0; padding: 0; font-weight: inherit; }
  a { color: inherit; text-decoration: none; }
}
</style>
</head>
<body>
<main data-ss-id="d-doc">
</main>
</body>
</html>
```

## A blank ask

"A blank doc I can write on", "an empty doc", "a page for my notes": the person writes it
themselves. The page holds the title and nothing else, with no outline and no placeholders.
The title is theirs, or "Untitled document" when they named none. It goes in `<title>` and
as the one line in `<main>`:

    <main data-ss-id="d-doc">
    <h1>Packing list</h1>
    </main>

Save it (below), then reply in one line with its link: it's ready for them to type on.

## A document

Decide the title and three to seven headings, then write the whole document in one write,
in order: the title, the opening, then each section. It streams onto the page as you
write it, so the person watches it fill in. Read references/writing.md's "The text" and
"Facts and length" first: they hold here too.

    <h1 data-ss-id="d-title">Sublet proposal</h1>
    <section data-ss-id="d-s0">
    <p data-ss-id="d-s0-1">What this is and what it asks, in one or two sentences.</p>
    </section>
    <section data-ss-id="d-s1">
    <h2 data-ss-id="d-s1-h">What I'm asking</h2>
    <p data-ss-id="d-s1-1">To sublet from <mark class="blank" tabindex="0">[start date]</mark>.</p>
    <ul data-ss-id="d-s1-2"><li>One point</li><li>Another</li></ul>
    </section>

Use only `p`, `h3`, `ul` or `ol` with `li`, `blockquote`, `strong`, `em`, `br` and
`<a href="https://…">`. Write `&` as `&amp;` and `<` as `&lt;`. A fact the person didn't
give is a blank: `<mark class="blank" tabindex="0">[landlord's name]</mark>`. Never put
spaces between `<mark class="blank">` and adjacent punctuation or parentheses (write
`(<mark class="blank" tabindex="0">[dates]</mark>)` and
`<mark class="blank" tabindex="0">[launch date]</mark>.`, never `( [dates] )`).

## Saving it

- **Shepherd, on the dashboard:** `create_space` with the title, 📄 and the page.
- **Shepherd, on an empty space (or fleshing out a draft the person started on a blank sheet):** the whole page as your `@page` block.
- **Through the MCP:** a new space only. `create_space` with the title, 📄, `files`
  `[{"path": "index.html", "content": <the page>}]` and `label` "Document" (or "Blank
  page"), then give its link in your reply. Never `create_version`: on a space that exists,
  it merges your page with what's there, and the person's words with it. On a space they
  have, propose the change instead, as "New pages only" says.

## After it's saved

The page is the person's now. Never save it again, even to fix your own words. When they
ask for a change, propose it as "New pages only" says. Then reply in two or three lines:
what the document holds, and the blanks for them to fill in.
