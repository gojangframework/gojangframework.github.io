---
title: "Render HTMX UI Skill"
sidebar_label: "Render HTMX UI"
description: "Guide AI agents through Gojang server-rendered UI, templates, partials, reusable components, and HTMX interactions."
---

# Render HTMX UI Skill

Use this skill to build or modify server-rendered interfaces with Go templates and HTMX.

## Workflow

1. Check [Public site components](../public-components.md) for the named template and its data type. Read [HTMX Integration Patterns](../htmx-patterns.md) and [Rendering Primitives](../rendering-primitives-guide.md). For existing templates or scripts, check the [HTMX 4 migration guide](../htmx4-migration.md).
2. Inspect existing templates in `app/posts/templates/` and shared templates in `app/views/templates/`.
3. Use full page templates for normal navigation.
4. Use `.partial.html` templates for modal, list, card, and refresh fragments.
5. Render with `Renderer.Render`, `Renderer.RenderPartial`, or `Renderer.RenderComponent` as appropriate.
6. Keep hidden `csrf_token` inputs for native forms and use the shared request bootstrap for HTMX.
7. Run `go test ./...` and `task test-ui` for changes to shared rendering or browser interactions.

## HTMX Patterns

- Render `gojang/modal` with a unique content ID. Open it with `hx-get` and target that ID using an `innerHTML` swap. The public posts flow uses the managed dialog and preserves its revision-aware request handling. Close a public native dialog with `data-gojang-close`.
- Submit creates with `hx-post`, edits with `hx-put`, and deletes with `hx-delete`.
- Return `<hx-partial>` updates for the list or grid and clear the editor after a successful write.
- Use `innerMorph` or `outerMorph` with stable record and field IDs to preserve focus.
- For recoverable validation, return HTTP 422 with field errors and submitted values. Use `HX-Retarget` and `HX-Reswap` when the success target differs.
- Set targets and swaps explicitly. Use `:inherited` for attributes intended to apply to descendants.

## Template Conventions

Full pages define `title` and `content`. Partials use the `.partial.html` suffix and render without `base.html`. Shared public components live in individual directories under `app/views/templates/components/`. Place the named template in `component.html`, scoped CSS in `component.css`, and browser behavior in `component.js` when needed. The public layout loads `/static/components.css` and `/static/components.js`. Place feature-only named templates in `app/<feature>/templates/components/`. Keep business logic in handlers or view models.


Preserve advanced grid filter state across field, page, search, sort and drawer interactions. Keep selection tied to the rendered grid and use native CSRF-protected forms for CSV and confirmation screens. See [admin workspace](../admin-workspace.md).
