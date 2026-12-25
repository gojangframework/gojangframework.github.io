---
id: authorization
title: "Role-Based Access Control"
sidebar_label: "Roles & Permissions (RBAC)"
description: "Manage roles, assign permission grants, protect custom routes, and configure workspace data operations in Gojang v0.8."
---

# Role-based access control (RBAC)

A verified, active user receives the union of the permissions on their unexpired
role assignments. A missing principal, an unknown permission, or a missing grant
denies access. A superuser has every registered permission, subject to account
and last-active-superuser protections. Authentication and public routes remain
separate. Anyone can still read the public post list.

## How access works

Roles group permission keys. Users can have multiple roles, and each assignment
can have its own expiration date. Gojang resolves the active grants for each
request. You do not need to sign out and back in after an assignment changes.

| Built-in access | Default behavior |
| --- | --- |
| Member | New accounts receive `posts.create`, `posts.update_own` and `posts.delete_own`. |
| Legacy staff | First-sync compatibility role for existing staff; admin workspace plus Posts and Users CRUD. |
| Superuser | Every registered permission; only superusers manage roles and assignments. This is an account flag, not a role assignment. |

The Member and Legacy staff system roles cannot be edited or deleted. Custom roles
start with explicitly selected grants. Nothing is granted simply because you
generated a new Ent model. Roles are additive; there is no deny-role precedence.

## Configure a role

1. Sign in as a verified superuser. Open **Admin → Access control** at
   `/admin/access`. The **Roles** and **User access** tabs share the workspace
   sidebar. System roles are read-only. Only superusers can change roles, assign
   them, revoke them or save the shared workspace order.

   [![Access control Roles tab with searchable system and custom roles](/img/admin/access-roles.png)](/img/admin/access-roles.png)

2. In **Roles**, select **New role**. Create **Post reviewer** with
   `admin.access` and `posts.view`. Leave `users.view` unchecked to keep user
   records and author relations out of the grid. The model matrix supports
   row/column selection, search and a selected-only filter; hidden selections
   are retained. Ownership and custom grants are grouped separately. The
   dependency warning is guidance for the admin workspace; it never adds
   grants unless you explicitly choose **Add required grants**.

   For example, a separate Content editor role could grant view, create, and update for Posts.

   [![Role editor with the resource permission matrix and selected grants](/img/admin/role-editor.png)](/img/admin/role-editor.png)

3. Use **Duplicate** to start a new custom role with an existing role's name,
   description and grants. An original role's assignments are not copied.
4. In **User access**, search for an account by email or filter by role/status.

   Open **Manage access**, select a role and choose **Preview assignment**.
   Review added and already-effective grants. Confirm with an optional
   expiration date (00:00 UTC). The preview reflects the current grants; the
   role's actual grants are evaluated when the assignment is used.

   [![User access drawer previewing the additional permissions from a Content operations role](/img/admin/assignment-preview.png)](/img/admin/assignment-preview.png)

5. For strictly read-only access, revoke **Member** and any other role that
   grants writes. Adding a narrower role never subtracts permissions. The
   effective permission table lists contributing roles; expired assignments
   do not contribute. Superusers are identified separately. Test in another
   session at `/admin/t/post?view=grid`.

   A user with both Member and Post reviewer can still create posts and edit or delete their own posts.

   [![User access drawer showing effective permissions and contributing roles](/img/admin/effective-permissions.png)](/img/admin/effective-permissions.png)

6. To retire a custom role, revoke its assignments, including expired entries,
   then delete it. The Roles table counts all assignments and links to the
   filtered user table. Successful changes emit structured `access.changed`
   logs. Retain these logs externally if you need a durable history.

Both lists use server-side search, sorting, and 25-row pagination. The account
schema has email as its identifier. Role and account details open in responsive
drawers, with keyboard dismissal and an unsaved-change warning. Direct links
`/admin/access?role=<id>` and `/admin/access?user=<id>` remain supported.

| Grant | Effect |
| --- | --- |
| `admin.access` | Enter the workspace. No records are visible by this grant alone. |
| `<resource>.view` | Open a model's grid and drawers. Related links require access to the target too. |
| `<resource>.create`, `.update`, `.delete` | Corresponding write operation. Admin writes also require view access. |
| `posts.update_own`, `posts.delete_own` | Owner-only actions in the public posts feature. No generic grid write access. |
| `users.view` | Access the separate /users directory. The corresponding write grants control mutations. |

Treat user administration as privileged. It includes editing credentials for
ordinary accounts. Only superusers can modify superuser accounts, grant superuser
status or change another user's account with a non-Member role. Roles and
assignments have dedicated controls and are excluded from generic CRUD.

## Workspace data operations in 0.8

Generated model permission keys include export, import, bulk update and bulk delete. These are independent of the standard CRUD grants. A model must also opt into each operation through `ModelRegistration.Operations`. The new keys surface in the access editor under Custom permissions.

| Operation | Required grants |
| --- | --- |
| CSV export | `admin.access`, `<resource>.view`, `<resource>.export` |
| CSV import | `admin.access`, `<resource>.view`, `<resource>.create`, `<resource>.import` |
| Bulk edit | `admin.access`, `<resource>.view`, `<resource>.update`, `<resource>.bulk_update` |
| Bulk delete | `admin.access`, `<resource>.view`, `<resource>.delete`, `<resource>.bulk_delete` |
| Custom bulk action | `admin.access`, `<resource>.view`, and the registered custom grant; the action must enforce its own business-specific write rules |

[![Content operations role showing the Post import, export and bulk permission checkboxes](/img/admin/data-permissions.png)](/img/admin/data-permissions.png)

After synchronizing permissions, assign the new keys explicitly to existing roles. Generated keys alone do not enable operations. Saved views are owner-scoped and never grant access to records or fields. User bulk mutations remain unavailable. See the [admin workspace guide](./admin-workspace.md#enable-csv-and-bulk-operations) for configuration and [v0.8 upgrade instructions](./admin-workspace.md#upgrade-and-verify).

## Upgrade from 0.6.2

:::caution Access behavior changes

The legacy staff flag no longer authorizes requests. Do not run old and new
web instances against the same production database during this upgrade.

:::

Back up and restore a rehearsal copy. Verify that a known active, verified
superuser can sign in. Use the seed command for initial setup if needed.
Pause account writes during the transition. Review all staff accounts and
application-specific uses of `IsStaff`, `RequireStaff` and `OwnsResource`.

For versioned SQLite and PostgreSQL installations, keep your migration history.
If your app already uses migration 2, allocate the next available version to the
new SQL pair before applying it. Build all commands from the same checkout.

```sh
task migrate
task permissions-check
# Review pending keys and user IDs. Exit 1 means changes are pending or an error occurred.
task permissions-sync
task permissions-check
task run
```

The check performs a transactional preview and rolls it back. Review errors
before syncing. Run sync once per release against the web database. With
`AUTO_MIGRATE=false`, web startup refuses pending changes. With Ent automatic
migration, startup creates the schema and synchronizes the catalog; start a
single instance first. Never apply the SQL baseline over an Ent-created database.

- First sync assigns **Member** to existing ordinary accounts and **Legacy staff**
  to existing staff, skipping superusers. Inactive and unverified users cannot
  exercise grants. Member grants creation and own-post changes. Legacy staff
  grants workspace access and CRUD on posts and users. Review custom resources
  separately. The legacy staff flag has no ongoing authorization effect.
- Registration and the built-in account editors assign Member on account creation.
  For custom provisioning use `authz.AssignMember(ctx, tx.Client(), id)` in the
  same transaction, or explicitly provision another role.
- Subsequent syncs preserve revocations. New models receive no ordinary grants.
  Removing a key disables it and removes its grants. Migrate renamed keys explicitly
  before sync if assignments should survive. Review grants before restoring a key.
- Check public post ownership, role assignments, both user editors and direct
  grid access before restarting traffic. Avoid running old and new versions
  together. Old binaries still trust staff flags. Rolling migration 2 down
  destroys role data. Restore the matched application and database backup for recovery.

## Add permissions to a feature

Run `task schema-gen` after editing Ent schemas, then inspect
`app/gojang/models/permission_metadata.go`. The generator derives plural snake-case
namespaces from Go model names. The admin registry uses the same map. For
custom actions, import `github.com/gojangframework/gojang/app/gojang/authz`
in `app/access/permissions.go` and add this call inside `Register`:

```go
// app/access/permissions.go
package access

import "github.com/gojangframework/gojang/app/gojang/authz"

func Register() {
    authz.Register("reports.export", "Export department reports")
}
```

The web and permission commands call this once at startup. Other entry points
must do the same before serving requests. Keys must match
`^[a-z][a-z0-9_]*\.[a-z][a-z0-9_]*$`. Duplicate or invalid keys fail startup.
Run `task permissions-list`, `task permissions-check` and `task permissions-sync`
against the migrated database, then assign the new grant from Access control.
For application-owned provisioning, use the framework's authorization service and
transactional account patterns; do not expose raw role-assignment tables.

```go
r.Group(func(r chi.Router) {
    r.Use(middleware.RequireAuth(sm, client))
    r.With(middleware.RequirePermission("reports.export")).Post("/reports/export", export)
})
```

Use `authz.Can(ctx, models.PostUpdatePermission)`, `CanAny` or `CanAll` in Go.
Public templates can control visibility with the request's authorization principal:

```html
{{if can .Auth "reports.export"}}
    <button type="submit">Export</button>
{{end}}
```

Template visibility is not authorization. The handler or route middleware must
enforce the same permission against direct requests.
These checks read a request snapshot, refreshed on the next request. The user
mutation service also reloads the actor and grants inside a serializable transaction.

Custom handlers must enforce their own record rules. Follow the post example
for separate edit/delete checks and conditional Ent writes. Apply visibility
predicates before count, search, sort and pagination. Generic admin grants cover
the entire model. Direct Ent calls, raw SQL and custom handlers are not automatically
filtered. Do not use these roles alone for tenant isolation.

## Verify

Run `go test -race ./...`, then `npm ci` and `task test-ui` with Playwright
browsers installed. Set `GOJANG_TEST_POSTGRES_URL` to a disposable database for
the PostgreSQL tests. Set `GOJANG_TEST_PREVIOUS_MIGRATE` to the previous migration
binary for the upgrade rehearsal. See `app/cmd/web/rbac_test.go` and
`tests/ui/rbac.spec.mjs` for direct request, large directory, partial response, permission editor, and two-session tests.

For workspace data operations, also run the API tests in `app/cmd/web/workspace_data_test.go` and the browser workflows in `tests/ui/workspace-data.spec.mjs`.

## Further reading

- [Authentication and authorization](./authentication-authorization.md)
- [Admin workspace](./admin-workspace.md)
- [Permission commands](./taskfile-guide.md#permission-commands)
- [Authorization AI skill](./ai-skills/authorization.md)
- [Merged implementation and release details](https://github.com/gojangframework/gojang/pull/46)
