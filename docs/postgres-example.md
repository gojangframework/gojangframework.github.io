---
id: postgres-example
title: "PostgreSQL Upgrade Walkthrough"
description: "Rehearse a Gojang v0.5.0 to v0.5.1 upgrade with an existing PostgreSQL database and a post created in the admin workspace."
---

# PostgreSQL Upgrade Walkthrough

For a v0.5.1 installation moving to v0.6.0, use the [PostgreSQL release workflow](./deployment-guide.md#postgresql-release-workflow) and keep the existing migration history. The walkthrough below records the earlier v0.5.0 to v0.5.1 upgrade.

This walkthrough is for the historical v0.5.0 to v0.5.1 upgrade. For v0.7, see the [RBAC upgrade guide](./authorization.md#upgrade-from-062); for v0.8, see the [workspace upgrade guide](./admin-workspace.md#upgrade-and-verify). Use the built-in Post model to check that a post and its author survive the upgrade. The admin workspace discovers Post through Ent. When a staff member creates a post in the grid, Gojang sets that account as the author.

## Prepare a v0.5.0 database

Use a disposable local PostgreSQL database and role, a patched Go toolchain (minimum 1.26.0), and Task. Run these commands in Bash. Adjust the connection URL for your local role and password if needed.

```bash
createdb gojang_walkthrough
git clone https://github.com/gojangframework/gojang.git gojang-walkthrough
cd gojang-walkthrough
git switch --detach v0.5.0

export DATABASE_URL='postgres://localhost:5432/gojang_walkthrough?sslmode=disable'
export AUTO_MIGRATE=false
export DEBUG=true
export DEVHOST=127.0.0.1
export PORT=8080
export APP_BASE_URL='http://127.0.0.1:8080'
export SESSION_KEY="$(openssl rand -base64 32)"
export CGO_ENABLED=0

go run ./app/cmd/migrate up
go run ./app/cmd/seed
go run ./app/cmd/web
```

The HTTP and SSL settings are for the local walkthrough. See the [PostgreSQL release workflow](./deployment-guide.md#postgresql-release-workflow) for production configuration.

## Create a record before upgrading

1. Sign in as the seeded staff user and open `http://127.0.0.1:8080/admin/t/post?view=grid`.
2. Choose **Add record** and save a subject such as `Walkthrough post` and a body. Check that the seeded account appears as the author.
3. Open the record and edit its body. Check the updated value in the grid, then confirm the post appears at `http://127.0.0.1:8080/posts`.

## Upgrade to v0.5.1

Stop the web process and keep the same database URL, session key, and `AUTO_MIGRATE=false` in your shell. Back up the database, then check out the v0.5.1 merge.

```bash
pg_dump -Fc --file=gojang-walkthrough-before-upgrade.dump "$DATABASE_URL"
git fetch origin main
git switch --detach 9e71360c170ec0b4c70e3c6dcb4daa0bac9f0e8b
task migrate
task run
```

The migration reports no pending changes on the v0.5.0 baseline. Keep the existing migration history so v0.5.1 can verify the schema on startup.

Sign in and use **Search** in the Posts grid to find `Walkthrough post`. Verify the edited body and original author, then edit or delete the record to confirm that writes still work.

The framework's [PostgreSQL upgrade test](https://github.com/gojangframework/gojang/blob/9e71360c170ec0b4c70e3c6dcb4daa0bac9f0e8b/app/cmd/migrate/main_test.go) rehearses the upgrade with the v0.5.0 migration binary and an existing post and author.
