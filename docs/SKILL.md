---
name: docs
description: Use when someone wants a document written on a page they and others will read, comment on and edit together, such as a proposal, a letter, a brief, a plan, a policy or a report, or a blank document they write on themselves ("a blank doc I can write on"). It writes the document live on a space, section by section, so the person watches it fill in, and it never changes words they typed without their yes.
license: MIT
---

# Docs

**With no shell (a Shepherd turn, or the spacesheep MCP alone), first read
references/shepherd.md (`use_skill`, or `get_skill` with `path`): it replaces the steps
below.**

**First, before you read on or decide anything:** run
`node <this skill's folder>/assets/docs.js -C <folder> start <link>`, with the space the
person gave you (`start --new "<title>"` with none), where `<folder>` is an empty folder
you work in. It puts a status on the page at once and says what the space holds. When
it's empty, it prints how to write the outline, the next command. When it holds a
document already, it lists its blocks and prints the rest of this skill.

**A blank ask** ("a blank doc I can write on", "an empty doc"): after `start`, run
`node <this skill's folder>/assets/docs.js -C <folder> blank "<title>"` in place of the
outline. The page gets the title and nothing else, open in Edit, and is the person's to
write on: send nothing more to it.

**The person watches the page fill in.** The status is your first command, ahead of all
thinking; the headings follow within 30 seconds, and a new section at least every 45.
Plan one section, write it, then plan the next: never plan the whole document before its
first section goes in.

**The person may be typing on the page while you write.** Docs pages open in Edit for
them. What they type is theirs: `docs.js` writes around it and never changes it, and
`blocks` shows it. Don't wait for them to stop, and don't repeat or undo what they wrote.

You write text, never the page: `docs.js` turns it into the page, shows it on every open
tab and saves it. Never deploy, push or edit the page any other way.
