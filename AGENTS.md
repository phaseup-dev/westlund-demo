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
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules
- Practice facts, service lists, team text, FAQ and JSON-LD live in `src/lib/practice.ts`; pages read from it. Why: the visible FAQ and its structured data must never drift apart.
- Appearance uses a root `data-theme` override with device-color-scheme fallback; the header switch restores the visitor's choice after hydration. Why: manual light/dark selection stays consistent with semantic tokens and `dark:` utilities.
- The site header is sticky, and its measured height sets the anchor scroll offset. Why: navigation stays visible without covering linked sections on different screen sizes.
- Fonts are self-hosted via `@fontsource-variable/*`; load nothing from third-party hosts. Why: the site must make no third-party requests for scripts, fonts or widgets.
- Site chrome (header, footer, mobile request bar) lives in `src/components/site/` and is rendered in `__root.tsx` around the single `<main>`.
