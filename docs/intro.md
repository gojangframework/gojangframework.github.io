---
id: intro
title: "Gojang Framework"
sidebar_label: "Introduction"
description: "Gojang is an AI-native, batteries-included web framework for Go and HTMX."
---

# Gojang Framework

Gojang is a modern web framework for Go applications that want server-rendered HTML, HTMX interactions, type-safe data models, and production defaults without assembling every foundation by hand.

[Gojang v0.5.1](https://github.com/gojangframework/gojang/blob/9e71360c170ec0b4c70e3c6dcb4daa0bac9f0e8b/CHANGELOG.md#v051-2026-12-05) adds record search to the admin workspace, applies supported filters and sorts before pagination in the database, and fixes `task migrate` and `task migrate-down`. It bundles HTMX 4.0.2 and supports pure-Go SQLite and PostgreSQL on Go 1.26.0 or newer.

## Why Gojang

- **AI-native workflow:** Gojang ships with agent-readable skills that guide common framework work.
- **Batteries included:** Authentication, sessions, CSRF, admin CRUD, Ent models, security headers, logging, and tests are part of the template.
- **HTMX 4:** Build dynamic interfaces with Go templates, server-rendered partials, and morphing.
- **Admin by default:** Generated Ent models are discovered by the admin registry without manual CRUD handlers.
- **Production minded:** Deployment, rate limiting, email, audit logging, and security docs are built into the project.

Start with the [Quick Start](./quick-start.md), then use [Creating Static Pages](./creating-static-pages.md) or [Quick Start: Adding a Data Model](./quick-start-data-model.md) depending on what you are building.

For an existing app, see the [HTMX 4 migration guide](./htmx4-migration.md) and the [database migration options](./taskfile-guide.md#database-migration-commands).

For a PostgreSQL app on v0.5.0, follow the [v0.5.1 upgrade walkthrough](./postgres-example.md) to rehearse the upgrade with existing records.
