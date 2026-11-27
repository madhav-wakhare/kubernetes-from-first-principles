# Kubernetes from First Principles

A free, 45-chapter course that teaches Kubernetes from the ground up: Linux containers, the control loop, workloads, networking, storage, production operations, and then Amazon EKS, Karpenter and KEDA.

Live site: https://madhav-wakhare.github.io/kubernetes-from-first-principles/

Built with [Astro](https://astro.build/) and MDX, searched with [Pagefind](https://pagefind.app/), and deployed to GitHub Pages by `.github/workflows/deploy.yml` on every push to `main`.

## Run locally

```bash
npm install
npm run dev        # writing mode, no search
npm run build      # full build including the search index
npm run preview    # serve the built site, with search
```

## Layout

```
src/
  content/chapters/    one .mdx file per chapter, e.g. 01-why-containers.mdx
  data/parts.ts        the nine parts, site title, description and repo link
  pages/index.astro    landing page
  pages/[slug].astro   chapter page: rail table of contents, header, prose, prev/next
  components/mdx/      Callout, Diagram, Steps, CodeTabs, Takeaway
  components/diagrams/ hand-drawn SVG diagrams, one folder per chapter
  styles/global.css    design tokens (colours, type, spacing) and prose styles
scripts/gen-outlines.py  the full chapter plan; creates outline files for missing chapters
```

## Writing a chapter

Frontmatter:

```yaml
title: "Why Containers Exist"
summary: "One paragraph: what the chapter covers and why. Used under the title, on the landing card and as the meta description."
chapter: 1
duration: "2-3 hours"
part: foundations     # a key from src/data/parts.ts
status: outline       # remove this line once the chapter is written
```

Follow the shape of `01-why-containers.mdx`:

- Every `##` heading is a numbered section and appears in the left rail. `###` headings appear nested under it.
- Open each section with a precise definition, put key terms in **bold**, and explain why the thing exists before how it works.
- Use `<Diagram caption="...">` with an SVG component for anything with boxes and arrows.
- Use `<p class="analogy">` for one short everyday comparison.
- Use `####` for small uppercase sub-headings such as "Why X is a deliberate design".
- Use `<Callout title="..." kind="info|warn|ok">` for rules of thumb and traps, `<Steps>` around a numbered list for sequences, and `<CodeTabs labels={[...]}>` around fenced code blocks for alternatives.
- End each major section with `<Takeaway>`, and end the chapter with a debugging cheat-sheet and "Check yourself" questions.

To change the accent colour, edit `--accent` and `--dg-accent` in `src/styles/global.css`.
