# Changelog

Each release is a heading with its tag. The release workflow uses the words under it as the release's notes.

## v1.0.7

- The skill's page shows its explainer: spacesheep.yaml names the space, `space: "@james/docs-skill"`. It shows a real proposal filling in section by section, what happens to a line someone changed, and the same request without the skill. Nothing in the skill's words or scripts changes.
- The folder's hash is `ad291d0f17f1`.

## v1.0.6

- Embedded `references/page.html` verbatim inside `references/shepherd.md` so no-shell agents (Shepherd / MCP) get the exact document stylesheet in one fewer tool hop instead of skipping `references/page.html` and improvising their own CSS.
- Clarified in `references/shepherd.md` not to add spaces between `<mark class="blank">` and adjacent punctuation or parentheses, and added a test keeping the embedded template byte-for-byte identical to `references/page.html`.
- The folder's hash is `f06fafa9725a`.

## v1.0.5

- Upgraded `references/page.html` to a consistent, polished document layout: a crisp paper sheet over a subtle tinted canvas on desktop (full-bleed on mobile), modern sans-serif typography and clear heading/section hierarchy, styled callout blockquotes, refined lists/links/code/tables, dark mode, and clean A4 print output.
- Kept the v1.0.3–v1.0.4 starter (`assets/blank-starter-1.0.3.html`) recognized as blank in `docs.js` so existing blank or typed starter spaces keep working.
- Updated `references/shepherd.md` so when a person starts a rough draft on a blank sheet and explicitly asks Shepherd to flesh it out or format it, Shepherd writes the full `references/page.html` via `@page` (preserving their drafted points) instead of patching minimal CSS onto a bare starter sheet.
- The folder's hash is `caaac3b546c8`.

## v1.0.4

- Docs works with no shell (a Shepherd turn, or the spacesheep MCP alone). SKILL.md's first line sends such an agent to references/shepherd.md, which replaces the docs.js steps: the agent writes the page itself from page.html, keeping `<meta name="ss-edit" content="open">` and the `docs-ledger` meta, so the page opens in Edit and typing on it saves to the space.
- With no shell, Docs makes new pages only: a blank page or a first draft, in one write, on a new space or, in a Shepherd turn, on one whose page is empty. Through the spacesheep MCP it makes a new space with `create_space` and never calls `create_version`, which merges onto a space's newer edits. It never saves over a page that has anything on it; it proposes the change instead, or says an agent with a shell can make it. The ledger stays empty, so docs.js later counts every block on such a page as the person's and never rewrites one without a yes.
- A blank ask ("a blank doc I can write on", "an empty doc") is Docs too: the page gets its title and nothing else, open in Edit, with no outline. With a shell, `docs.js blank "<title>"` makes the same page, and refuses a space that holds anything. A title with `$&` or `$'` in it is written as typed.
- The skill's description names a blank document the person writes themselves.
- The folder's hash is `51887724c53f`.

## v1.0.3

- Docs pages open in Edit: the page carries `<meta name="ss-edit" content="open">`, so a person who may edit it can type on it straight away, even while Docs is still writing. Docs writes around what they type and never waits for them or undoes it.
- A page Docs made with v1.0.0 to v1.0.2 gets the line with its next save, once, after the ledger. A page that already has a meta named `ss-edit`, with any value, is left as it is, and reading a page (`start`) never changes it.
- The folder's hash is `26bdac051742`.

## v1.0.2

- A blank Docs page that the person has typed a few lines on is now Docs' page to write on. Their lines stay where they typed them, unchanged, and the document is written after them. Docs reads the lines first, as the person's brief, and can use the first one as the document's title.
- Only typed text counts: paragraphs, headings, lists, quotes and code, with plain links and marks. A picture, an embed, a script, a style, a link to anything but a web, mail or phone address, or an id of Docs' own still makes the page the person's, and Docs asks first.
- The folder's hash is `15ac30c4a831`.

## v1.0.1

- A space made with New space or Start from blank holds the app's empty sheet; Docs now counts it as blank and writes there without asking. Anything added to that sheet still makes the page the person's.
- When a space holds a page someone made, Docs' refusal now says what to do with the answer: if the person says to write on that page anyway, the document goes on a new page, never saved over theirs.
- The folder's hash is `7aa5b718a758`.

## v1.0.0

- The first Docs skill: a document written live on a space, section by section; comments become edits on their own block; changes to the person's words wait for their yes; the printed length is checked against what was asked.
- The folder's hash is `d90f207238e5`.
