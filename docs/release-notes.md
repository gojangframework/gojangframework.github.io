---
id: release-notes
title: Release Notes
sidebar_label: Release Notes
description: See what changed in Gojang and how to upgrade safely.
---

# Release notes

## Gojang v0.8.0

Gojang expands the [admin workspace](./admin-workspace.md) into a configurable data-management interface with advanced filters, saved views, bulk actions and CSV workflows.

- **Advanced filters:** Combine typed conditions with AND/OR, query before pagination, and preserve the selected grid state.
- **Saved views:** Save private searches, filters, sort, column visibility and order, and page size; set a resource default.
- **Bulk actions:** Select records or all matching records, preview a bulk update, delete or custom operation, and execute it transactionally (up to 500 records).
- **CSV export and import:** Export permitted columns and filtered, paged or selected rows; import new records using templates, column mapping, preview, validation and downloadable error reports.
- **Authorization and UI:** Explicit operation-specific RBAC keys, field allowlists, single-use confirmations, audit summaries, responsive panels, highlighted selections, and structured review pages.

[![Gojang v0.8 advanced filter panel in the built-in Posts grid](/img/admin/advanced-filters.png)](/img/admin/advanced-filters.png)

[Explore the admin workspace guide](./admin-workspace.md) or [read PR #47](https://github.com/gojangframework/gojang/pull/47).

### Upgrading from v0.7.0

Back up the database. For versioned SQLite and PostgreSQL deployments, apply migration `000003`, review `task permissions-check`, run `task permissions-sync` and check again before starting the new server. If a custom application already uses that migration number, allocate the next unused migration version. Ent automatic migration creates the saved-view table and synchronizes permissions at startup; start one instance first.

Existing roles keep their existing grants. Explicitly assign export, import and bulk grants where intended. Saved views are private database records; rolling down the migration removes them. Preview tokens are instance-local and expire after ten minutes, so use sticky routing for preview and confirmation in multi-instance deployments.

See [Upgrade and verify](./admin-workspace.md#upgrade-and-verify) for details. The previous RBAC upgrade still applies when coming from v0.6.2.

## Gojang v0.7.0

Gojang now includes database-backed [role-based access control](./authorization.md).
Define roles, assign multiple roles to users, optionally expire individual
assignments, and inspect the effective permissions and their sources.

- **Access control:** Superusers manage roles and user access in the admin workspace at `/admin/access`. Create and duplicate custom roles, select permissions through a searchable matrix, preview assignments, and revoke access.
- **Authorization:** Admin entry, model visibility, creation, updates and deletion are independently enforced. Public posts remain readable by anyone; own-post edits and deletions require an ownership grant.
- **Developer workflow:** Ent generation produces CRUD permission keys. Register custom actions in `app/access/permissions.go`, use `RequirePermission` on routes, and check grants with `authz.Can` in Go and `can` in templates.
- **Operations:** SQLite and PostgreSQL migrations, permission list/check/sync commands, account protections, and regression tests are included.

[View the full RBAC guide](./authorization.md) or [read PR #46](https://github.com/gojangframework/gojang/pull/46).

### Upgrading from v0.6.2

Back up the database, confirm an active verified superuser, and pause account
writes. For versioned SQL, run `task migrate`, review `task permissions-check`,
apply `task permissions-sync`, then check again before starting the new web
server. Ent automatic migration synchronizes the catalog at startup; start one
instance first. First sync maps ordinary accounts to Member and existing staff to
Legacy staff. Review custom resource grants and migrate application checks away
from the staff flag. Do not mix versions during the transition.

See the [full upgrade instructions](./authorization.md#upgrade-from-062) before
deploying. Rolling down the RBAC migration destroys role data.

## Gojang v0.6.2

Superuser account edits, deletions, and status changes in both user editors are
restricted to superusers. Concurrent mutations cannot remove the last active
superuser. Upgrading from v0.6.1 requires no schema migration.

## Gojang v0.6.1

The public component library now has 53 components. The 18 additions cover search and form controls, data display, and application actions.

- [Search and form controls](/components#search-and-form-controls) include Combobox, Date Picker, Search Input, File Dropzone, Range Slider, Input Group, Tag Input, Rating, and OTP Input.
- [Data and content](/components#data-and-content) include Empty State, Stats, Description List, Timeline, and Carousel.
- [Actions and overlays](/components#actions-and-overlays) include Popover, Button Group, Copy Button, and Command Palette.

Each addition has a live example and a [template reference](./public-components.md#component-reference) with Go data and usage details.

### Upgrading from v0.6.0

Deploy the v0.6.1 binary with the matching public templates and component assets. Continue using HTMX 4.0.2 and your existing database migrations.

## Gojang v0.6.0

### Public UI components

Build forms, navigation, content layouts, dialogs, and request feedback with named Go templates and typed data. Plain CSS and browser behavior ship in embedded assets loaded by the public layout. [Try the live examples](/components) or browse the [component API](./public-components.md).

### Public pages

The app homepage demonstrates a draft dialog and introduces the Airtable-style admin workspace with project grid and record drawer screenshots. Public posts use the shared dialog and form controls, and sign-in supports both native and HTMX submission. The component API and updated [AI skills](./ai-skills/overview.md) give agents documented templates to reuse.

### Upgrading

Deploy the v0.6.0 binary with the matching public layout and templates. The public layout loads `/static/components.css` and `/static/components.js` alongside the existing locally bundled HTMX 4.0.2. If you maintain a custom public layout, add those two asset links before adopting the new templates. Existing `table`, `renderers.TableData`, and `renderers.PaginationData` calls remain compatible. Continue with your existing database migration history.

See the [framework changelog](https://github.com/gojangframework/gojang/blob/main/CHANGELOG.md) for earlier releases.
