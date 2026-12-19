import { defineMdastPlugin } from "satteri";

// Zero-dependency reading-time estimate, injected into each post's frontmatter
// at build time. Read it back via `remarkPluginFrontmatter.minutesRead`.
export const readingTime = defineMdastPlugin({
  name: "reading-time",
  after(root, ctx) {
    if (ctx.data.astro === undefined) return;
    const words = ctx.textContent(root).split(/\s+/).filter(Boolean).length;
    const minutes = Math.max(1, Math.round(words / 200));
    ctx.data.astro.frontmatter.minutesRead = `${minutes} min read`;
  },
});
