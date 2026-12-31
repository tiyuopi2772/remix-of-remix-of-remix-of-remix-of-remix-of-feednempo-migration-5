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
- Feed slides are authored on a 1080x1440 canvas and sized only in `calc(N * var(--u))` units (`.feed-frame` / `.feed-slide` in src/styles.css). Why: the slide scales to any screen without JS and stays pixel-proportional.
- Slide copy lives in a data array in the route file, styling in the `.feed-*` classes. Why: text edits never touch layout.
- The feed viewer renders one slide from the central deck registry; its selection lives in the `slide` URL search parameter. Why: dropdown navigation and shared links stay in sync without stacking the deck.
- Download images are prebuilt JPEGs in public/downloads (element screenshots of each slide at 1080x1440, 2x, in Chromium); regenerate them after any slide change. Why: Safari renders DOM-to-image poorly and blocks downloads in the preview frame.
- Keep meetup poster styling scoped to `.feed-kopdar-*` and its background asset. Why: reference-specific visual changes must not restyle other slides.
- Keep promo poster styling scoped to `.feed-promo-*` and the `--promo-*` tokens. Why: the festive red palette must not restyle other slides.
