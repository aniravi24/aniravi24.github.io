# Personal website

Built with [Astro](https://astro.build/), deployed to GitHub Pages at [aniravi.com](https://aniravi.com).

## Develop

```sh
bun install
bun run dev      # local dev server
bun run build    # static build to dist/ (+ Pagefind search index)
bun check        # type check (run `bun --bun astro sync` first on a fresh clone)
bun lint         # lint
bun fmt          # format
```

Requires Bun 1.5+ (pinned via `packageManager`).

Posts live in `src/content/blog/*.md`. Pushing to `main` builds and deploys automatically.
