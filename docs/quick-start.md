---
id: quick-start
title: "Quick Start Guide"
sidebar_label: "Quick Start"
description: "Clone, configure, and run Gojang with its bundled SQLite driver."
---

# Quick Start Guide

## Prerequisites

- The latest patch of a supported Go release, with a minimum version of 1.26.0.
- Git and [Task](./installation.md#task).

```bash
go install github.com/go-task/task/v3/cmd/task@latest
```

## Run Gojang

Clone the Gojang repository and copy the example configuration.

**Bash**

```bash
git clone https://github.com/gojangframework/gojang
cd gojang
cp .env.example .env
openssl rand -base64 32
```

**PowerShell**

```powershell
git clone https://github.com/gojangframework/gojang
Set-Location gojang
Copy-Item .env.example .env
$secretBytes = New-Object byte[] 32
$rng = [System.Security.Cryptography.RandomNumberGenerator]::Create()
$rng.GetBytes($secretBytes)
$rng.Dispose()
[Convert]::ToBase64String($secretBytes)
```

Paste the generated value into `SESSION_KEY` in `.env`, then run these commands in either shell.

```bash
task run
```

Visit `http://localhost:8080`.

The default `DATABASE_URL=sqlite://./dev.db` uses the bundled pure-Go SQLite driver. `AUTO_MIGRATE=true` lets Ent initialize the schema on first startup. For versioned SQL, set `AUTO_MIGRATE=false` and run `task migrate`, review `task permissions-check`, run `task permissions-sync` and check again before starting the app. See the [migration instructions](./taskfile-guide.md#database-migration-commands) or the [PostgreSQL walkthrough](./postgres-example.md).

For live reload, [install Air](./installation.md#air) and run `task dev` in place of `task run`.

## Create The First Admin

After the server has started and the schema is ready, open a second terminal in the project directory and run the seed task. Sign in with the new verified superuser account and visit `/admin`. Use **Access control** to [create roles and assign permissions](./authorization.md).

```bash
task seed
```

## Useful Commands

```bash
task run          # Build and run the web server
task dev          # Run server with live reload
task build        # Build the web binary
task test         # Generate models and run tests
task migrate      # Apply versioned SQL migrations
task permissions-list  # List registered permission keys
task permissions-check # Preview catalog changes
task permissions-sync  # Apply catalog changes
task seed         # Seed the initial admin login
task schema-gen   # Generate Ent code from app/schema
```

Plain Go fallbacks are also available:

```bash
go run ./app/cmd/web
go run ./app/cmd/seed
go generate ./app/gojang/models
go test ./...
```

Next, add a page with [Creating Static Pages](./creating-static-pages.md) or add data with [Quick Start: Adding a Data Model](./quick-start-data-model.md).
