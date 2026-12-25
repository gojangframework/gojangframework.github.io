---
id: intro
title: "Gojang Framework"
sidebar_label: "Introduction"
description: "Gojang is an AI-native, batteries-included web framework for Go and HTMX."
---

# Gojang Framework

Gojang is a modern web framework for Go applications that want server-rendered HTML, HTMX interactions, type-safe data models, and production defaults without assembling every foundation by hand.

[Gojang v0.8.0](./release-notes.md#gojang-v080) adds [advanced filters, saved views, bulk actions, and CSV import/export](./admin-workspace.md) to the admin workspace. It builds on [role-based access control](./authorization.md) and includes 53 reusable public UI components with [interactive examples](/components). It bundles HTMX 4.0.2 and supports pure-Go SQLite and PostgreSQL on Go 1.26.0 or newer.

## Why Gojang

- **AI-native workflow:** Gojang ships with agent-readable skills that guide common framework work.
- **Batteries included:** Authentication, sessions, CSRF, admin CRUD, Ent models, security headers, logging, and tests are part of the template.
- **Reusable HTMX UI components** save development time by providing ready-to-use form controls, navigation, and dialogs for full pages and server-rendered partials. AI coding agents can follow the [component API](./public-components.md) to reuse existing templates, write less UI code, and spend fewer tokens generating it.
- **Admin by default:** Generated Ent models are discovered by the admin registry without manual CRUD handlers. Access is controlled by model-level and operation-specific permissions.
- **Production minded:** Deployment, rate limiting, email, audit logging, and security docs are built into the project.

Start with the [Quick Start](./quick-start.md), then use [Creating Static Pages](./creating-static-pages.md) or [Quick Start: Adding a Data Model](./quick-start-data-model.md) depending on what you are building.

For an existing app, see the [v0.8 upgrade guide](./admin-workspace.md#upgrade-and-verify), the [RBAC upgrade guide](./authorization.md#upgrade-from-062), the [HTMX 4 migration guide](./htmx4-migration.md) and the [database migration options](./taskfile-guide.md#database-migration-commands).

For a PostgreSQL app on v0.5.0, follow the [v0.5.1 upgrade walkthrough](./postgres-example.md) to rehearse the upgrade with existing records.
