---
title: "Admin Workspace Skill"
sidebar_label: "Admin Workspace"
description: "Guide AI agents through Gojang's registry-driven admin panel and workspace customization."
---

# Admin Workspace Skill

Use this skill when changing the permission-aware admin workspace, model overrides, admin CRUD behavior, or generic admin templates.

## Workflow

1. Read [Admin and User Site Separation](../architecture-separation.md).
2. Inspect current registry overrides in `app/gojang/admin/models.go`.
3. Remember that generated Ent models are discovered from `*models.Client`.
4. Prefer registry configuration over model-specific admin handlers.
5. Change admin templates only for generic behavior shared by resources.
6. Run `go test ./app/gojang/admin`, then `go test ./...`.
7. For grid or drawer interactions, use the [HTMX response patterns](../htmx-patterns.md#multi-target-success-responses) and run `task test-ui`.

## Registry Capabilities

Use model registrations for:

- `ListFields`
- `SearchFields` for visible Ent text fields, using Go field names
- `HiddenFields`
- `ReadonlyFields`
- `OptionalFields`
- `CustomFields`
- `BeforeSave`, `BeforeCreate`, and `BeforeUpdate`
- `QueryModifier`

## Architecture Rules

- Admin routes are mounted under `/admin`.
- Canonical resource workspaces use `/admin/t/{resource}`.
- Admin routes must stay authenticated, permission-checked, and audited. Enforce workspace entry, model view, and each write separately; check related resources as well. Keep role tables outside generic CRUD. See [Authorization](./authorization.md).
- Public handlers should not branch on admin paths or render admin templates.
