<!-- LOVABLE:BEGIN -->

> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.

<!-- LOVABLE:END -->

- Keep the CA Inter Company Law catalogue chapter-organized in `src/data/company-law.ts`; verify legal values, deadlines, penalties and exam cutoffs against applicable ICAI material and amendment supplements before changing them.
- Represent forms and deadlines as structured compliance steps (form, filer, recipient, time limit, trigger and optional note) so students can identify who acts, where and when.
- Key Company Rules in `sectionRules` by the exact section string and explain every short rule-book name in `ruleBookLegend`; mismatched keys silently lose study rows.
- Store LLP and other-law material in separate data modules and combine it through `src/data/study-chapters.ts`; each chapter declares the typed views its subject needs, and LLP rules stay with their sections.
- Keep exam-ready English provisions in chapter-keyed files under `src/data/provisions/`, keyed to exact section, definition or concept identifiers; attach compliance details only to the governing split section.
