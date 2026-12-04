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

Read references/page.html and copy it whole, from `<!doctype html>` to `</html>`, keeping
its entire `<head>` and `<style>` verbatim so every Docs page shares the same polished
look. Change only the `<title>` and what goes inside `<main data-ss-id="d-doc">`. Keep its
two marks exactly as they are:

- `<meta name="ss-edit" content="open">`: the page opens in Edit, so the person can type
  on it at once, and their typing saves to the space.
- `<meta name="docs-ledger" content="">`, empty. Only docs.js fills it. Empty means every
  block counts as the person's, so docs.js never rewrites one without asking.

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
give is a blank: `<mark class="blank" tabindex="0">[landlord's name]</mark>`.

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
