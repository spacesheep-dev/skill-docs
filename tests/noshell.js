// The no-shell path (references/shepherd.md): an agent with no docs.js writes new pages only, from page.html with
// its two marks, and the ledger left empty, so docs.js counts every block on them as the person's. Its examples
// are read from shepherd.md itself, so the words and the tool can't drift apart. Loaded by tests/run.js.
"use strict";
const assert = require("assert");
const path = require("path");
const fs = require("fs");
const os = require("os");
const { fakeSpace } = require("./fake");

module.exports = function ({ test, ROOT }) {
  const D = require(path.join(ROOT, "docs/assets/docs.js"));
  const read = (f) => fs.readFileSync(path.join(ROOT, "docs", f), "utf8");
  const starter = read("references/page.html"), guide = read("references/shepherd.md");
  const tmp = () => fs.mkdtempSync(path.join(os.tmpdir(), "docs-noshell-"));
  const go = (s, dir, args) => { const lines = []; const code = D.run({ io: s.io, dir, log: (l) => lines.push(String(l)) }, args); return { code, out: lines.join("\n") }; };
  // shepherd.md's indented examples, in order: the blank page's <main>, then the document's.
  const examples = guide.split(/\n\n/).filter((b) => /^ {4}</.test(b)).map((b) => b.replace(/^ {4}/gm, ""));
  const MARKS = ['<meta name="ss-edit" content="open">', '<meta name="docs-ledger" content="">'];
  // The page as shepherd.md says to make it: page.html whole, its title and its <main> changed, nothing else.
  const pageWith = (title, main) => starter.replace("<title>Document</title>", `<title>${title}</title>`).replace(/<main data-ss-id="d-doc">\n<\/main>/, main);
  // docs.js on a page it didn't make: every command that writes refuses, and nothing is drawn or saved.
  const untouched = (page) => {
    const s = fakeSpace({ "index.html": page }), dir = tmp();
    for (const args of [["start", s.id], ["outline", "T", "One"], ["blank", "T"]]) {
      const r = go(s, dir, args);
      assert.notStrictEqual(r.code, 0, `${args[0]}: refused`);
      assert.match(r.out, /never written over/);
    }
    assert.strictEqual(s.files["index.html"], page);
    assert.strictEqual(s.saves.length, 0);
    assert.ok(!s.pushes.some((p) => p.html || p.edits), "nothing drawn on it");
  };

  test("shepherd.md keeps both of page.html's marks, and SKILL.md sends a no-shell agent to it first", () => {
    for (const m of MARKS) { assert.ok(starter.includes(m), `page.html has ${m}`); assert.ok(guide.includes(m), `shepherd.md says to keep ${m}`); }
    const body = read("SKILL.md").split(/^# Docs\n/m)[1].trim();
    assert.match(body.split("\n\n")[0], /no shell[\s\S]*references\/shepherd\.md/, "the first paragraph");
    assert.strictEqual(examples.length, 2, "the blank page's main, then the document's");
  });

  test("shepherd.md embeds references/page.html verbatim so no-shell agents never skip reading it", () => {
    const m = /```html\n([\s\S]*?)\n```/.exec(guide);
    assert.ok(m, "shepherd.md carries a fenced html template");
    assert.strictEqual(m[1] + "\n", starter, "embedded template matches references/page.html byte-for-byte");
  });

  test("a blank ask: the page is page.html with the title and nothing else, as docs.js blank makes it, and the person's", () => {
    const [main] = examples, title = /<h1>([^<]+)<\/h1>/.exec(main)[1];
    const page = pageWith(title, main);
    for (const m of MARKS) assert.ok(page.includes(m));
    assert.ok(!/data-ss-id="d-(?!doc)/.test(page.slice(page.indexOf("<body>"))), "no block of the tool's");
    const s = fakeSpace(), dir = tmp();
    assert.strictEqual(go(s, dir, ["start", s.id]).code, 0);
    assert.strictEqual(go(s, dir, ["blank", title]).code, 0);
    assert.strictEqual(s.files["index.html"], page, "docs.js blank makes the same page");
    assert.strictEqual(s.saves.length, 1);
    assert.strictEqual(D.ledgerOf(page), null, "no ledger: every line on it is the person's");
    untouched(page);
  });

  test("docs.js blank writes a title with $ patterns as text: one <title>, one <main>, the title escaped in both", () => {
    const title = "R$&D $' $` $$ & <b>";
    const s = fakeSpace(), dir = tmp();
    assert.strictEqual(go(s, dir, ["start", s.id]).code, 0);
    assert.strictEqual(go(s, dir, ["blank", title]).code, 0);
    const page = s.files["index.html"], shown = D.esc(title);
    assert.strictEqual(page.match(/<title>/g).length, 1, "one <title>");
    assert.strictEqual(page.match(/<main\b/g).length, 1, "one <main>");
    assert.ok(page.includes(`<title>${shown}</title>`), "the title, as typed");
    assert.ok(page.includes(`<main data-ss-id="d-doc">\n<h1>${shown}</h1>\n</main>`), "the heading, as typed, and nothing else in <main>");
  });

  test("a first draft: page.html with the document, its ledger empty, so docs.js counts every block as the person's", () => {
    const doc = examples[1], page = pageWith("Sublet proposal", `<main data-ss-id="d-doc">\n${doc}\n</main>`);
    for (const m of MARKS) assert.ok(page.includes(m));
    const tags = new Set([...doc.matchAll(/<([a-z][a-z0-9]*)/g)].map((m) => m[1]));
    for (const t of tags) assert.ok(["h1", "h2", "section", "p", "h3", "ul", "ol", "li", "blockquote", "strong", "em", "br", "a", "mark"].includes(t), `the example uses only allowed tags: ${t}`);
    assert.strictEqual(D.ledgerOf(page), null);
    untouched(page);
  });

  test("a page a person has typed in is never saved over: docs.js blank refuses it, and shepherd.md says to save only new pages", () => {
    const typed = starter.replace('<main data-ss-id="d-doc">\n', '<main data-ss-id="d-doc">\n<p>My own first line</p>\n');
    const s = fakeSpace({ "index.html": typed }), dir = tmp();
    assert.strictEqual(go(s, dir, ["start", s.id]).code, 0, "start reads it as blank but for their line");
    const r = go(s, dir, ["blank", "Notes"]);
    assert.notStrictEqual(r.code, 0);
    assert.match(r.out, /never written over/);
    assert.strictEqual(s.files["index.html"], typed);
    assert.strictEqual(s.saves.length, 0);
    assert.ok(!s.pushes.some((p) => p.html || p.edits));
    // The person types on the blank page: it stays theirs.
    untouched(pageWith("Packing list", '<main data-ss-id="d-doc">\n<h1>Packing list</h1>\n<p>Socks</p>\n</main>'));
    assert.match(guide, /## New pages only/);
    assert.match(guide, /Never save it again/);
  });

  test("the MCP save makes a new space with create_space, using only fields it takes, and never saves onto one", () => {
    const mcp = /- \*\*Through the MCP:\*\*([\s\S]*?)(?=\n- |\n\n|$)/.exec(guide)[1];
    assert.match(mcp, /`create_space`/);
    // create_space's fields, from spacesheep's shared/doors.json: what the bullet passes must be among them.
    const TAKES = ["title", "emoji", "description", "visibility", "files", "label"];
    const named = [...mcp.matchAll(/`(\w+)`(?! *:)/g)].map((m) => m[1]).filter((n) => !/^create_|^get_/.test(n));
    for (const n of named) assert.ok(TAKES.includes(n), `create_space takes ${n}`);
    // create_version merges onto a space's newer edits: it's named only to forbid it.
    assert.match(mcp, /Never `create_version`/);
    for (const n of ["skill", "keep_others", "parent", "live_link"]) assert.ok(!mcp.includes("`" + n + "`"), `no ${n}`);
  });
};
