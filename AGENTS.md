# Rules for All AI Assistants

Every AI assistant working in this repository must follow these rules, whether it is Claude, ChatGPT, Copilot, Cursor, Gemini, or any other. Read this file before making any change. If these rules conflict with your defaults, **these rules win**.

## About the project

This is a hackathon project. The goal is to **recreate an existing website by looking at it**. The rebuilt site should match the original as closely as possible in layout, spacing, colours, typography, content structure, responsiveness, and interactions.

## Tech stack

- **React** is the framework for this project. Build the site as React components.
- Anything beyond React itself (build tool, JavaScript or TypeScript, styling approach, routing, animation libraries) is a **major choice**. Ask the team before deciding (see Rule 3). Once a choice is made, record it in the **Overview** of `IMPLEMENTATION.md` and stick to it.

## Brand colours

- **Lavender is `#5a70f0`.** Whenever the team says "lavender" (or "lavender blue"), use this colour, through the `--color-lavender` CSS variable in `src/index.css`. Don't hard-code another lavender shade. Use `--color-lavender-light` for pale lavender backgrounds.

---

## Rule 1: Document how everything was implemented (mandatory)

Every change must be documented in `IMPLEMENTATION.md` at the root of the repository. If the file doesn't exist yet, create it. The goal is that anyone (a judge, a teammate, or another AI) can read it and understand **how the website was built and why**.

After finishing each task, **add a new section at the bottom** of `IMPLEMENTATION.md` in this format:

```markdown
### <N>. <Feature or section name>
- **Date:** YYYY-MM-DD
- **What was built:** <which part of the original site this recreates, e.g. navbar, hero, pricing cards>
- **How it was implemented:**
  - <structure: HTML elements / components used>
  - <styling: layout technique (flexbox, grid), key colours, fonts, spacing>
  - <behaviour: JavaScript, animations, interactions, responsive breakpoints>
- **Key decisions:** <why it was done this way, and any assumptions made where the original site was unclear>
- **Files changed:** <list of files>
- **Known gaps:** <anything that doesn't match the original yet, or "None">
```

- Write in plain language, explaining the approach, not just listing code.
- Number the sections in order. If a later change replaces an earlier approach, add a new section explaining what changed and why instead of deleting the old one.
- Keep an **Overview** section at the top of the file describing the tech stack, folder structure, and how to run the project, and update it whenever these change.

## Rule 2: Commit after every change (mandatory)

After **every** change, make a git commit. Never finish a task with uncommitted work.

1. Update `IMPLEMENTATION.md` first (Rule 1), so the documentation goes into the same commit.
2. Stage only the files related to the change: `git add <files>`.
3. Write a clear commit message, for example:
   - `feat: add navbar`
   - `style: match hero spacing to original`
   - `fix: mobile menu not closing`
   - `docs: update implementation notes`
4. Keep one logical change per commit.
5. Never commit secrets, API keys, `.env` files, `node_modules/`, or build output.
6. Never force-push or rewrite history unless the team asks for it.

## Rule 3: Ask the team about major choices (mandatory)

Before building, ask the team questions about the website and about how to build it. **Only ask about major choices.** Make minor choices yourself.

**Major choices, so ask first:**
- Project setup: build tool (e.g. Vite or Next.js), JavaScript or TypeScript, folder structure
- Styling approach: plain CSS, CSS Modules, Tailwind, styled-components, etc.
- Adding any new library or dependency (routing, animations, icons, UI kits)
- Which pages and sections to build, and in what order
- How the site should behave where the screenshots don't show it: mobile layout, menus, hover effects, animations, forms
- Anything that would be hard to undo later, or that changes how the rest of the site is built

**Minor choices, so decide yourself:**
- Component and file names, how to split a section into components
- Small spacing, sizing, or colour tweaks to match a screenshot
- Internal code structure, helper functions, and refactoring within a component

How to ask:
- Group your questions together at the start of a task instead of interrupting the team one question at a time.
- For each question, give 2–3 options with a short trade-off and say which one you recommend.
- Wait for the answer before building anything that depends on it.
- Record each answer and the reason in the **Key decisions** of your `IMPLEMENTATION.md` entry, so the same question isn't asked again.

## Rule 4: Recreating the website

1. **Never access the original website.** AI agents are not allowed to use the original site in any way: no opening it in a browser, no browser automation or extensions, no fetching or scraping it, no web searches for its code, and no reading its HTML, CSS, or JavaScript. Only the team members look at the website.
2. **Work only from what the team gives you.** Build from the screenshots, descriptions, measurements, colour codes, and notes the team provides. If something you need is missing (a hover state, a mobile layout, an exact colour), ask the team for it instead of trying to find it yourself.
3. **Build section by section**, from top to bottom (header → main sections → footer), and commit after each one.
4. **Let the team compare.** After each section, ask the team to compare your version with the original at desktop (~1440px), tablet (~768px), and mobile (~375px) widths, and fix whatever differences they report. You can check your own local version, but never the original.
5. **Rebuild, don't copy.** Write all the code yourself. Use placeholders or free alternatives for copyrighted images, logos, and paid fonts.
6. **Reuse values.** Define colours, font sizes, and spacing once (for example as CSS variables) and reuse them everywhere.
7. **Use semantic, accessible JSX:** proper tags (`header`, `nav`, `main`, `section`, `footer`), alt text on images, and real buttons and links.
8. **Make it responsive.** The page should never scroll sideways on mobile.

## Rule 5: Code quality

- Keep the code simple and consistent with what is already in the repo.
- Don't add new frameworks or libraries without asking the team first (Rule 3).
- Keep components small and focused: one component per file, reused wherever the original site repeats a pattern (cards, buttons, list items).
- Don't commit dead code, commented-out blocks, or leftover debug logs.
- Make sure the site runs without errors before committing.

## Rule 6: AI behaviour

- **Stay in scope.** Only do what was asked.
- **Say what you assumed.** For minor details that are unclear, make a sensible choice and tell the team what you chose. For major choices, ask first (Rule 3).
- **Be honest.** If something doesn't match the original yet or doesn't work, say so.
- **Check before you delete.** Look at what a file contains before deleting or overwriting it.

---

## Checklist before finishing any task

- [ ] Major choices were asked, not assumed
- [ ] The change matches the original website as closely as possible
- [ ] Checked at desktop, tablet, and mobile sizes
- [ ] No errors in the browser console
- [ ] Implementation documented in `IMPLEMENTATION.md`
- [ ] Changes committed with a clear message
