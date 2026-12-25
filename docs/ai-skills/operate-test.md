---
title: "Operate And Test Skill"
sidebar_label: "Operate And Test"
description: "Guide AI agents through running, testing, migrating, seeding, building, and preparing Gojang deployments."
---

# Operate And Test Skill

Use this skill for operational workflows: local runs, tests, migrations, seeds, builds, logging checks, deployment readiness, and test strategy.

## Core Commands

Use Go 1.26.0 or newer. Task sets `CGO_ENABLED=0` for the bundled SQLite driver.

```bash
task run
task dev
task build
task test
task schema-gen
task migrate
task permissions-list
task permissions-check
task permissions-sync
task migrate-down
task seed
```

Set `CGO_ENABLED=0` in your shell for direct Go commands.

```bash
go run ./app/cmd/web
go build -o bin/web ./app/cmd/web
go test ./...
go generate ./app/gojang/models
go run ./app/cmd/migrate up
go run ./app/cmd/permissions check
go run ./app/cmd/permissions sync
go run ./app/cmd/migrate down
go run ./app/cmd/seed
```

## Workflow

1. Read `Taskfile.yml` before assuming command names.
2. Use [Taskfile Commands](../taskfile-guide.md), [Testing Best Practices](../testing-best-practices.md), [Deployment Guide](../deployment-guide.md), and [Logging Guide](../logging-guide.md) as references.
3. Run the narrowest useful test first.
4. Run `go test ./...` before finishing code changes.
5. For HTMX changes, run `npm ci`, `npx playwright install`, and `task test-ui` in the framework checkout. When updating the component catalog, regenerate the gallery snapshot and run the docs build if that checkout is in scope.

## Environment Notes

Local config comes from `.env`, with `.env.example` as the template. SQLite and PostgreSQL are supported through `DATABASE_URL`. Auth email links use `APP_BASE_URL`. Email delivery uses SES first when configured, SMTP as fallback, and no email service when neither provider is configured.

Seed the first admin after Ent startup or after the [versioned migrations](../taskfile-guide.md#database-migration-commands) have initialized the schema.

For PostgreSQL releases, rehearse migrations on a restored copy, run one migration job, review and sync permissions, then start the web instances with `AUTO_MIGRATE=false`. See the [release workflow](../deployment-guide.md#postgresql-release-workflow).


For v0.8, apply migration `000003` and synchronize permissions as described in [workspace upgrade notes](../admin-workspace.md#upgrade-and-verify). Use workspace API and browser tests to verify CSV, filters, saved views and bulk actions. Route preview and confirmation requests to the same instance.
