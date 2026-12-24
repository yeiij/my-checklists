# My Checklists

A personal, folder-based checklist website. Built with Jekyll, Markdown, plain CSS and JavaScript. Designed for GitHub Pages.

The site builds its navigation automatically from Markdown source paths: add or remove a folder or checklist and the menu updates on the next deployment.

## Structure

```text
my-checklists/
├── _config.yml
├── _includes/
├── _layouts/
├── assets/
│   ├── css/
│   └── js/
├── checklists/
│   └── aircraft/
│       └── a-10c-ii/
│           ├── cold-start.md
│           └── taxi.md
├── index.md
├── Gemfile
└── README.md
```

## Create a checklist

Create a Markdown file anywhere under `checklists/`, nesting folders as needed. For example, `checklists/homelab/server-maintenance.md`:

```markdown
---
layout: checklist
title: Server Maintenance
order: 1
description: Routine server maintenance.
---

## Preparation

- [ ] Verify available disk space.
- [ ] Confirm recent backups.
- [ ] Review running services.
```

The navigation will show the folder and checklist automatically. Use any folder depth; no separate catalog or menu configuration is required. The front matter fields `layout: checklist` and `title` are required. The optional `order` sorts pages within their folder; `description`, `subtitle`, `scope` and `reference` add contextual information.

Markdown task lists support plain text, links, images and formatted control names. Use `**Wait:**` in a task to highlight a waiting condition.

Progress is saved in browser localStorage, independently for each checklist URL. Adding or rearranging tasks preserves existing progress; renaming a checklist path or changing task text may reset the affected progress. Reset only clears the current checklist. No server, user account, tracking or synchronization is required.

## Appearance

The site uses a custom, dark-first theme. Select **Dark**, **Light**, or **System** in the top bar. The selection is saved in your browser independently of checklist progress.

## Publish on GitHub Pages

1. Create a GitHub repository named `my-checklists`.
2. Commit the contents of this directory to the root of the `main` branch.
3. Go to Settings → Pages → Build and deployment.
4. Choose Deploy from a branch, select `main` and `/(root)`, and save.
5. The site will be available at `https://<username>.github.io/my-checklists/`.

GitHub Pages runs Jekyll automatically. Do not add a `.nojekyll` file or disable Jekyll. No custom GitHub Actions workflow is necessary.

## Local preview (optional)

Ruby and Bundler are required for local builds only:

```bash
bundle install
bundle exec jekyll serve
```

Open http://localhost:4000. To check a production build, run `bundle exec jekyll build`.

## Tests

```bash
node tests/test_logic.js
node tests/test_theme.js
```

The included aircraft procedures are for DCS simulation only; they are not full real-world aircraft checklists.
