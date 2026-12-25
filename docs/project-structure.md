---
id: project-structure
title: "Project Structure"
sidebar_label: "Project Structure"
description: "Understand the current Gojang app folder layout."
---

# Project Structure

Gojang uses an `app/` base folder to separate framework internals from app-owned feature code.

```text
app/
├── access/             # App-owned custom permission registration
├── cmd/
│   ├── component-gallery/ # Documentation gallery exporter
│   ├── migrate/        # Migration command
│   ├── permissions/    # List, preview, and sync permission catalog
│   ├── seed/           # Initial admin seed command
│   └── web/            # Web application entry point
├── gojang/             # Framework core: admin, config, auth, models, renderers
├── pages/              # App-owned page handlers, routes, and templates
├── posts/              # Example app-owned data feature
├── schema/             # Ent schema files edited by app developers
└── views/
    ├── i18n/           # Translation files
    ├── static/         # Public styles, images, and bundled HTMX assets
    └── templates/      # Shared public pages and components
        └── components/ # Named templates and colocated component assets
```

## Important Boundaries

- Define data schemas in `app/schema`.
- Generate Ent code into `app/gojang/models` with `go generate ./app/gojang/models` or `task schema-gen`.
- Put public feature packages under `app/<feature>/`. Templates in `app/<feature>/templates/components/` are scoped to that feature’s pages and partials.
- Keep framework admin code under `app/gojang/admin` and authorization code under `app/gojang/authz`. Register custom actions in `app/access/permissions.go`; generated CRUD keys are in `app/gojang/models/permission_metadata.go`. See [RBAC](./authorization.md).
- Keep public templates separate from admin templates.
- Find the versioned SQLite and PostgreSQL migrations in `app/gojang/models/migrations/`.

Read [Admin and User Site Separation](./architecture-separation.md) for the architecture rules behind this layout.
