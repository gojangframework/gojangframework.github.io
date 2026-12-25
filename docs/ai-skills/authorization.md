---
title: "Authorization Skill"
sidebar_label: "Authorization"
description: "Guide AI agents through Gojang RBAC, custom permissions, ownership policies, and authorization tests."
---

# Authorization Skill

Use the built-in `gojang-authorization` skill when creating or reviewing
role grants, permission enforcement, catalog synchronization, and access
management. The skill lives in
[`.agents/skills/gojang-authorization/SKILL.md`](https://github.com/gojangframework/gojang/blob/3f1c3605328c79f39821c652cf24df69f1636c58/.agents/skills/gojang-authorization/SKILL.md).

## Workflow

1. Read [Roles & permissions](../authorization.md); inspect `app/gojang/authz` and `app/access/permissions.go`.
2. Identify resource, action, and record boundary. Use generated keys, and register custom actions once in the shared startup function.
3. Chain authentication and permission middleware. For ownership, enforce both the grant and the owner predicate on writes. Apply visibility before count, search, sorting, and pagination.
4. Enforce workspace entry, resource view, and mutation grants separately. Check direct URLs, relations, grids, drawers, inline edits, and the sidebar.
5. Run `task schema-gen` after schema changes, review paired migrations, and preview and sync the catalog against disposable databases. Keep role assignments explicit.
6. Extend `app/cmd/web/rbac_test.go` and `tests/ui/rbac.spec.mjs`. Run `go test -race ./...` and `task test-ui`.

## Access management UI

Keep `/admin/access` superuser-only, preserve the shared sidebar, bounded Ent
queries, and serializable mutations. Permission-matrix filters must retain
hidden selected grants. Assignment previews must not mutate data. Show effective
permission sources and distinguish expired assignments.

Test permission denial by direct request, multiple-role union, revocation without
sign-out, protected account updates, and two-session access changes. Never treat
the legacy staff flag or hidden UI controls as authorization.


In v0.8, generated model keys include export, import, bulk_update and bulk_delete. Require operation-specific grants and model opt-ins in addition to workspace and resource permissions. Saved views are owner-scoped. See [workspace operation permissions](../authorization.md#workspace-data-operations-in-08).
