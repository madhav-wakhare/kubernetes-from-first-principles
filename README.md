# Kubernetes from First Principles

A course that teaches Kubernetes from the ground up, starting with Linux processes and ending with EKS, Karpenter and KEDA on AWS.

Live site: https://madhav-wakhare.github.io/kubernetes-from-first-principles/

Built with [Astro Starlight](https://starlight.astro.build/) and deployed to GitHub Pages by `.github/workflows/deploy.yml` on every push to `main`.

## Run locally

```bash
npm install
npm run dev
```

## Layout

```
src/content/docs/
  index.mdx              landing page
  start-here.mdx         how the course works
  foundations/           Part 1, chapters 01-05
  control-loop/          Part 2, chapters 06-10
  workloads/             Part 3, chapters 11-14
  networking/            Part 4, chapters 15-20
  state-and-config/      Part 5, chapters 21-22
  production/            Part 6, chapters 23-28
  extending/             Part 7, chapters 29-31
  eks/                   Part 8, chapters 32-39
  advanced-aws/          Part 9, chapters 40-45
```

## Writing a chapter

Each chapter is an `.mdx` file with this frontmatter:

```yaml
title: "Why containers exist"
description: "One sentence on what the chapter solves."
chapter: "01"          # shown above the title
duration: "2-3 hours"  # shown above the title
status: outline        # remove once the chapter is written
sidebar:
  label: "01 · Why containers exist"
```

Follow the shape of `foundations/01-why-containers.mdx`: open with the problem, build the answer in numbered sections, use ASCII diagrams, tables and `<Tabs>` for commands, put traps in `<Aside>` callouts, and end with "The one takeaway" and "Check yourself".

`scripts/gen-outlines.py` holds the full chapter plan and creates outline files for any chapter that does not exist yet:

```bash
python3 scripts/gen-outlines.py src/content/docs
```
