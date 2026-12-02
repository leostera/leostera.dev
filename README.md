# leostera.dev

The index of my projects, live at https://leostera.dev. The list lives in
`src/projects.ts`; the Worker renders the page, `/cards.css` and `/llms.txt`
from it.

```sh
bun install
bun run dev        # http://localhost:8797
bun test && bun run typecheck
bun run deploy     # personal Cloudflare account
```
