---
id: features
title: "Features Overview"
sidebar_label: "Features"
description: "Explore the features of Gojang v0.7.0."
---

# Features Overview

## Application Foundation

- Go 1.26.0 or newer with Chi routing, Ent ORM, and Go templates.
- Pure-Go SQLite and PostgreSQL support, with Ent startup migrations or versioned SQL baselines.
- `app/` project structure that separates app-owned feature code from framework internals.
- Task-based development workflow for running, building, testing, seeding, migrations, and Ent generation.

## Authentication And Security

- Registration, login, logout, email verification, forgot password, and reset password flows.
- Database-backed roles with multiple user assignments, optional expiration, generated model CRUD permissions, custom action registration, and deny-by-default authorization.
- Session management, CSRF protection, security headers, HTTPS enforcement, validation, and audit logging.
- Per-IP authentication rate limiting with HTMX-aware responses.
- Google reCAPTCHA v3 support for registration and password reset forms.

## Admin Workspace

- Gojang discovers models from your generated Ent client automatically. Their records appear in the admin workspace for users with the required grants once the database schema and permission catalog are in place.
- Airtable-style workspace at `/admin/t/{resource}` with grid views, record drawers, pagination, sorting, and related-record handling.
- Supported filters and sorts run in the database before pagination. Record search matches configured text fields, including user email and post subject and body.
- Superuser-only Access control workspace with role editing, assignment previews, role and account search, and effective grant sources. See [Roles & permissions](./authorization.md).
- Optional registry overrides for searchable fields, field visibility, read-only fields, custom fields, hooks, and query modifiers.

See the [Admin Workspace guide](./admin-workspace.md) for screenshots and instructions for using the grid, record drawers, and related records.

## Rendering And HTMX

- Public and admin renderers are separated.
- Reusable public UI components use typed view data, named Go templates, plain CSS, and embedded browser scripts.
- Full-page templates, partials, shared template functions, and direct component rendering.
- Locally bundled HTMX 4.0.2 with shared CSRF handling for the public and admin layouts.
- Post lists and admin grids update through partial responses and morphing. HTTP 422 responses keep the editor open and retain non-sensitive submitted values.

See the [public component API](./public-components.md), [live gallery](/components), and [HTMX patterns](./htmx-patterns.md) for examples. Use the [migration guide](./htmx4-migration.md) for existing applications.

## AI Skills

Gojang includes agent-readable skills for common framework work: adding data models, adding public pages, working in the admin workspace, auth/security changes, role-based authorization, operations/testing, and HTMX UI rendering.

## Production Support

- Amazon SES email delivery with SMTP fallback and configurable email queue settings.
- Google Analytics integration for production pages.
- A PostgreSQL release workflow that applies versioned migrations before the application starts and verifies the schema on startup.
- Deployment guides for Docker, VPS, cloud platforms, distributed deployments, monitoring, backups, and security hardening.
