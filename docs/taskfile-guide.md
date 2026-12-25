---
id: taskfile-guide
title: "Taskfile Commands Guide"
sidebar_label: "Taskfile Commands"
description: "Use Gojang Task commands for development, builds, tests, migrations, seeding, schema generation, and operations."
---

# Taskfile Commands Guide

This guide provides documentation for the Taskfile commands available in the Gojang framework. Task is a cross-platform task runner and build tool that replaces Make.

## Prerequisites

Use Go 1.26.0 or newer. Task sets `CGO_ENABLED=0`. For direct Go commands, use
`export CGO_ENABLED=0` in Bash or `$env:CGO_ENABLED = '0'` in PowerShell.

Install Task (if not already installed):

**macOS/Linux:**
```bash
go install github.com/go-task/task/v3/cmd/task@latest
```

Or using Homebrew:
```bash
brew install go-task
```

**Windows:**
```bash
go install github.com/go-task/task/v3/cmd/task@latest
```

Or using Chocolatey:
```bash
choco install go-task
```

## Available Commands

Run `task --list` to see all available tasks.

---

## Database Migration Commands

Choose one schema workflow per new database. Use `AUTO_MIGRATE=true` (the default)
to let Ent create and update the schema at web startup. For versioned SQL, set
`AUTO_MIGRATE=false` and apply migrations before starting the web server or
seeding the first admin. Review and sync the permission catalog after migrations. The web server checks both the schema and permissions at startup. SQLite
and PostgreSQL have separate baselines that match the Ent schema. The CLI
selects the baseline using `DATABASE_URL`. See the [migration command reference](https://github.com/gojangframework/gojang/blob/3f1c3605328c79f39821c652cf24df69f1636c58/app/cmd/migrate/README.md)
for URL examples.

Since v0.5.1, `task migrate` and `task migrate-down` run the full migration package.

<span id="task-migrate"></span>

### Apply pending migrations

```bash
task migrate
```

<span id="task-migrate-down"></span>

### Roll back the latest migration

```bash
task migrate-down
```

The down migration can remove data. Test it on a copy of the database and
verify the backup before running it against a deployment database.

For direct Go commands, set `CGO_ENABLED=0` and use `go run ./app/cmd/migrate up`
or `go run ./app/cmd/migrate down`. Use the direct commands on v0.5.0 checkouts.

When upgrading from v0.5.0 to v0.5.1, keep the existing migration files and
history. Follow the [PostgreSQL walkthrough](./postgres-example.md) to verify an
upgrade with existing records.

### Upgrade legacy SQLite

Use this procedure for a SQLite database at version 1 or 2 of the stock
Gojang v0.3.3 SQL migrations. Stop the app, take a backup, and rehearse the
upgrade on a copy. Set `DATABASE_URL` to the database you intend to upgrade
and set `CGO_ENABLED=0` in your shell.

```bash
go run ./app/cmd/migrate upgrade-legacy-sqlite
go run ./app/cmd/migrate up
go run ./app/cmd/permissions check
# Review pending changes or errors before syncing.
go run ./app/cmd/permissions sync
go run ./app/cmd/permissions check
```

The upgrade preserves account data, assigns UUIDs to users, and records version
1 of the current SQLite migration history. The command rejects dirty migration
histories and customized schemas. For a return to the legacy schema, restore the
backup. If your app uses its own SQL migrations, retain its applied files and
history and create app-specific migrations for any needed schema changes.

---

### task migrate-create

Creates an up and down SQL file in the selected database dialect's directory.
Install the standalone `migrate` command first. Its `create` command needs no
database build tags.

```bash
go install github.com/golang-migrate/migrate/v4/cmd/migrate@v4.19.0
task migrate-create name=add_products
task migrate-create name=add_products dialect=postgres
```

SQLite is the default dialect. The files go under
`app/gojang/models/migrations/sqlite/` or `app/gojang/models/migrations/postgres/`.
Write SQL for the selected backend and match the generated Ent schema. Commit
both migration files and test applying and rolling them back on a development
database managed by versioned SQL.

---

## Other Development Commands

### task dev
Run server with live reload (requires Air).

```bash
task dev
```

### task build
Build the web binary.

```bash
task build
```

### task test
Run tests.

```bash
task test
```

### task test-ui

Run the HTMX browser suite on Chromium, Firefox, and WebKit. Install the
test dependencies and browser binaries on first use.

```bash
npm ci
npx playwright install
task test-ui
```

The fixture uses a disposable SQLite database and stubs email and reCAPTCHA.
Use `npm run test:ui -- --project=chromium` for a focused run after setting
`CGO_ENABLED=0` in your shell.

### Permission commands

After applying versioned migrations, use these commands before starting the
release. `permissions-list` prints all registered keys without a database.
`permissions-check` previews changes in a transaction and rolls it back;
exit code 1 indicates pending changes or an error. Review the output before
applying `permissions-sync`.

```bash
task permissions-list
task permissions-check
task permissions-sync
task permissions-check
```

Equivalent commands are `go run ./app/cmd/permissions list`, `check` and `sync`.
Check and sync use the target `DATABASE_URL`, including configuration from
`.env`. Run one release job for a shared database. With `AUTO_MIGRATE=false`,
web startup rejects pending permissions; Ent automatic migration synchronizes
them during startup.

See [the RBAC upgrade guide](./authorization.md#upgrade-from-062) for initial
role backfill and removed or renamed permission keys. For the [v0.8 upgrade](./admin-workspace.md#upgrade-and-verify), apply migration `000003` before synchronizing the new operation keys; review and explicitly assign intended grants.

### task seed
Seed database with initial admin login.

```bash
task seed
```

### task schema-gen
Generate Ent code after schema changes.

```bash
task schema-gen
```

### task clean
Clean build artifacts and generated files.

```bash
task clean
```

### task run
Build and run the server.

```bash
task run
```

---

<span id="migration-workflow"></span>
<span id="tips-and-best-practices"></span>

## Versioned Migration Workflow

1. Update `app/schema/`, run `task schema-gen` (including generated CRUD permission metadata), and generate a migration pair for each backend your app supports.
2. Write and review the SQL. Follow the existing initial migration for that dialect, including UUIDs and indexes.
3. Run `task migrate` against a disposable test database. Test `task migrate-down` on the disposable database, then reapply the migration. Review and sync permissions, then check for pending changes.
4. Back up the target database before deployment. Apply migrations once before starting the new web processes with `AUTO_MIGRATE=false`.

Keep applied migration files stable. Commit a new pair for each subsequent schema change.
For SQLite backups you can optionally use the standalone `sqlite3` shell with
`sqlite3 app.db ".backup backup.db"`. PostgreSQL has `pg_dump`.

### Inspecting a migration version

For version or dirty-state inspection, install the standalone migration CLI
with the relevant pure Go drivers. The build tags are `sqlite` and `postgres`.

```bash
go install -tags 'sqlite postgres' github.com/golang-migrate/migrate/v4/cmd/migrate@v4.19.0
migrate -path app/gojang/models/migrations/sqlite -database "sqlite://app.db" version
```

Use the `postgres` directory and PostgreSQL URL for a PostgreSQL database. If
a database is marked dirty, inspect and repair the schema before using the CLI's
`force VERSION` command. `force` sets the recorded version without running SQL.

---

## Related Documentation

- [Creating Data Models](./creating-data-models.md)
- [Deployment Guide](./deployment-guide.md)
- [Quick Start Guide](./quick-start-data-model.md)

---

For more information about Task, visit [taskfile.dev](https://taskfile.dev/).
