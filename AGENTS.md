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

- Hidden truths live only in `src/lib/truths.server.ts` and reach the browser only through `revealTruth` in `src/lib/reveal.functions.ts`, one question per call. Never import that module from a component or route, and never put truth text in `src/lib/cases.ts` or in Local Storage (only the reveal flag is stored). Why: the reveal must not be readable from the page source or bundles.
- Public level content is `src/lib/cases.ts`; add a level there and its truths under the same slug and question ids in `truths.server.ts`. `src/test/progress.test.ts` fails when a question has no truth or truth text leaks into public data.
- User entries go through `src/lib/progress/` (zod-validated, versioned Local Storage) and the `useCaseProgress` hook; components never touch `localStorage` directly. Stored ids (level slugs, question ids, card ids) must not be renamed. Why: one place handles corrupt data and failed saves, and renaming would drop players' progress.
- A level is one `FlipCard` (`src/components/game/`) whose face comes from the address (`/play/$slug?step=&q=`), resolved by `resolveStage` in `src/lib/game.ts`. Add or change stages there, not with component state. Why: reload and the browser's back button must keep the player's place, and the truth face must stay unreachable before a reveal.
- Colours come only from the tokens in `src/styles.css`; the `.inverse` class swaps them to white-on-black for a subtree. Why: the design is strictly monochrome.
- Fonts are self-hosted from `public/fonts` via `@font-face` in `src/styles.css`; no external font or tracking requests. Why: the privacy statement on `/privacy` promises it.
- No database, sign-in, AI or digital card drawing: the app is stateless on the server by design.
