---
title: "Add Data Model Skill"
sidebar_label: "Add Data Model"
description: "Guide AI agents through adding Ent schemas, generated models, CRUD handlers, templates, migrations, and admin behavior."
---

# Add Data Model Skill

Use this skill when creating or modifying database-backed resources.

## Workflow

1. Read [Quick Start: Adding a Data Model](../quick-start-data-model.md) for simple resources or [Creating Pages with Data Models](../creating-data-models.md) for relationships and production-ready flows.
2. Add or update the Ent schema in `app/schema/<resource>.go`.
3. Run `task schema-gen`.
4. Add form structs and validation tags in `app/views/forms/forms.go` when public UI accepts user input.
5. Create a feature package such as `app/products/` with handlers, routes, and templates.
6. Register the feature route in `app/cmd/web/main.go`.
7. Rely on admin auto-discovery for normal generated Ent models. Apply the schema, review generated permission keys, and synchronize the catalog.
8. Add admin overrides in `app/gojang/admin/models.go` only when custom admin metadata or behavior is needed.
9. Run `go test ./...`.

## Key Patterns

- Reuse typed form controls and a shared dialog from [Public site components](../public-components.md). Follow `app/posts/` for public CRUD with HTMX and authorization checks.
- Use generated Ent predicate packages such as `post.IDEQ(id)`.
- Protect create, update, and delete routes with `middleware.RequireAuth(sm, client)` followed by the appropriate `RequirePermission` or resource policy.
- For user-owned records, check the action grant and actor ownership, then constrain the write predicate. See [Authorization](./authorization.md).
- Keep model-specific public handlers outside the framework admin package.

## Admin Integration

Plain generated Ent models appear in the admin registry after generation, but users need the workspace and model-specific grants. Use `RegisterModel` overrides only for custom list fields, hidden fields, read-only fields, hooks, virtual inputs, or eager loading.


Generated grids provide advanced filters and private saved views. Explicitly opt in to CSV and bulk operations with `ModelRegistration.Operations` and authorize the operation grants. Preserve model hooks. See [workspace configuration](../admin-workspace.md#enable-csv-and-bulk-operations).
