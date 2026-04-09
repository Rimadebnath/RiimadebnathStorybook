# Blinkit-Inspired Storybook Guide

A Blinkit-inspired design system guide built with React, Vite, and Storybook. The goal is to make the system feel useful to both designers and developers during quick walkthroughs, not just as a flat component inventory.

## Live Links

- GitHub repo: https://github.com/Rimadebnath/RiimadebnathStorybook
- GitHub Pages: https://rimadebnath.github.io/RiimadebnathStorybook/
- Vercel production: https://riimadebnath-storybook.vercel.app
- Chromatic: workflow is configured and will publish after `CHROMATIC_PROJECT_TOKEN` is added

## What Is Included

- Guide-first Storybook structure for onboarding and review
- Foundations stories for color, typography, spacing, and UI rules
- Blinkit-inspired merchandising, promo, and grocery card patterns
- Template stories that show how the parts combine into a landing flow
- GitHub Actions workflow for GitHub Pages deployment
- GitHub Actions workflow for Chromatic publishing

## Local Development

```bash
npm install
npm run storybook
```

## Build Commands

```bash
npm run build
npm run build-storybook
```

## GitHub Pages

The repository includes `.github/workflows/deploy-pages.yml`, which builds Storybook and publishes `storybook-static` to GitHub Pages on every push to `main`.

Expected URL:

```text
https://rimadebnath.github.io/RiimadebnathStorybook/
```

## Chromatic

The repository includes `.github/workflows/chromatic.yml`, based on Chromatic's GitHub Action guidance.

To finish Chromatic setup:

1. Create a Chromatic project and connect this GitHub repository.
2. Copy the project token from Chromatic.
3. In GitHub, open this repository's Settings.
4. Go to Secrets and variables, then Actions.
5. Add a repository secret named `CHROMATIC_PROJECT_TOKEN`.

After that, every push and pull request can publish Storybook to Chromatic.

## Vercel

This repo is already linked to Vercel and deployed from source.

Production URL:

```text
https://riimadebnath-storybook.vercel.app
```

The repository includes `vercel.json` so Vercel can build the Storybook output from source.

## Notes

- The public Blinkit homepage was used as reference for visible interaction and merchandising patterns.
- This project is an inspired system guide, not a literal product clone.
