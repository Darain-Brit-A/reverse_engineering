# Rules for All AI Assistants

Every AI assistant working in this repository must follow these rules, whether it is Claude, ChatGPT, Copilot, Cursor, Gemini, or any other. Read this file before making any change. If these rules conflict with your defaults, **these rules win**.

## About the project

This is a hackathon project. The goal is to **recreate an existing website by looking at it**. The rebuilt site should match the original as closely as possible in layout, spacing, colours, typography, content structure, responsiveness, and interactions.

---

## Rule 1: Document every prompt (mandatory)

Every prompt given to an AI must be recorded in `PROMPTS.md` at the root of the repository. If the file doesn't exist yet, create it.

After finishing each task, **add a new entry at the bottom** of `PROMPTS.md` in this format:

```markdown
### <N>. <Short title>
- **Date:** YYYY-MM-DD
- **AI / Tool:** <e.g. Claude Code, ChatGPT, Cursor>
- **Prompt:**
  > <the exact prompt, copied word for word>
- **Result:** <1–3 sentences on what was done>
- **Files changed:** <list of files>
```

- Copy the prompt **exactly** as it was given. Don't rephrase it or fix its spelling.
- Number the entries in order. Never edit or delete earlier entries.
- Log prompts that failed or were abandoned too, and say so in **Result**.

## Rule 2: Commit after every change (mandatory)

After **every** change, make a git commit. Never finish a task with uncommitted work.

1. Update `PROMPTS.md` first (Rule 1), so the log entry goes into the same commit.
2. Stage only the files related to the change: `git add <files>`.
3. Write a clear commit message, for example:
   - `feat: add navbar`
   - `style: match hero spacing to original`
   - `fix: mobile menu not closing`
   - `docs: update prompt log`
4. Keep one logical change per commit.
5. Never commit secrets, API keys, `.env` files, `node_modules/`, or build output.
6. Never force-push or rewrite history unless the team asks for it.

## Rule 3: Recreating the website

1. **Observe first.** Study the original site before writing code: its sections, grid, colours, fonts, and how it behaves at different screen sizes.
2. **Build section by section**, from top to bottom (header → main sections → footer), and commit after each one.
3. **Compare often.** Check your version against the original at desktop (~1440px), tablet (~768px), and mobile (~375px) widths.
4. **Rebuild, don't copy.** Write the code yourself. Don't paste the original site's source code. Use placeholders or free alternatives for copyrighted images, logos, and paid fonts.
5. **Reuse values.** Define colours, font sizes, and spacing once (for example as CSS variables) and reuse them everywhere.
6. **Use semantic, accessible HTML:** proper tags (`header`, `nav`, `main`, `section`, `footer`), alt text on images, and real buttons and links.
7. **Make it responsive.** The page should never scroll sideways on mobile.

## Rule 4: Code quality

- Keep the code simple and consistent with what is already in the repo.
- Don't add new frameworks or libraries without a clear reason.
- Don't commit dead code, commented-out blocks, or leftover debug logs.
- Make sure the site runs without errors before committing.

## Rule 5: AI behaviour

- **Stay in scope.** Only do what was asked.
- **Say what you assumed.** If something about the original site is unclear, make a sensible choice and tell the user what you chose.
- **Be honest.** If something doesn't match the original yet or doesn't work, say so.
- **Check before you delete.** Look at what a file contains before deleting or overwriting it.

---

## Checklist before finishing any task

- [ ] The change matches the original website as closely as possible
- [ ] Checked at desktop, tablet, and mobile sizes
- [ ] No errors in the browser console
- [ ] Prompt documented in `PROMPTS.md`
- [ ] Changes committed with a clear message
