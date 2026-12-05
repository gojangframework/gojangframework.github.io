---
title: "Render HTMX UI Skill"
sidebar_label: "Render HTMX UI"
description: "Guide AI agents through Gojang server-rendered UI, templates, partials, reusable components, and HTMX interactions."
---

# Render HTMX UI Skill

Use this skill to build or modify server-rendered interfaces with Go templates and HTMX.

## Workflow

1. Read [HTMX Integration Patterns](../htmx-patterns.md) and [Rendering Primitives](../rendering-primitives-guide.md). For existing templates or scripts, check the [HTMX 4 migration guide](../htmx4-migration.md).
2. Inspect existing templates in `app/posts/templates/` and shared templates in `app/views/templates/`.
3. Use full page templates for normal navigation.
4. Use `.partial.html` templates for modal, list, card, and refresh fragments.
5. Render with `Renderer.Render`, `Renderer.RenderPartial`, or `Renderer.RenderComponent` as appropriate.
6. Keep hidden `csrf_token` inputs for native forms and use the shared request bootstrap for HTMX.
7. Run `go test ./...`; for renderer changes, include `go test ./app/gojang/views/renderers`.

## HTMX Patterns

- Open modals with `hx-get`.
- Submit creates with `hx-post`, edits with `hx-put`, and deletes with `hx-delete`.
- Return `<hx-partial>` updates for the list or grid and clear the editor after a successful write.
- Use `innerMorph` or `outerMorph` with stable record and field IDs to preserve focus.
- For recoverable validation, return HTTP 422 with field errors and submitted values. Use `HX-Retarget` and `HX-Reswap` when the success target differs.
- Set targets and swaps explicitly. Use `:inherited` for attributes intended to apply to descendants.

## Template Conventions

Full pages define `title` and `content`. Partials use the `.partial.html` suffix and render without `base.html`. Shared components live in `app/views/templates/components/`. Keep business logic in handlers or view-model helpers, not templates.
