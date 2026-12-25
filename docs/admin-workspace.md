---
id: admin-workspace
title: "Admin Workspace"
description: "Automatically discover Ent models and manage their records in Gojang's Airtable-style permission-aware workspace."
---

# Admin Workspace

Gojang automatically discovers the models in your generated Ent client and lists them in the workspace at `/admin`. A verified, active user needs `admin.access` to enter, plus the model’s `.view` grant to see its records. Each mutation requires its own grant as well. The screenshots below show a sample project tracker built with Ent.

## Manage access

Superusers can open **Access control** in the shared admin sidebar or visit
`/admin/access`. Create roles using the permission matrix, assign roles to users,
preview new grants, set optional expiration dates, and inspect which roles
contribute to each account's effective permissions.

For a detailed walkthrough, see [Roles & permissions (RBAC)](./authorization.md).
Authorization tables are not exposed through generic model CRUD.

## Work in the grid

Select a resource from the sidebar, then choose **Grid view**. Edit supported fields directly in a cell. HTMX refreshes the changed cells and rows in place.

[![The Projects grid with editable fields and the Search, Fields, Filter, and Sort controls](/img/admin-projects-grid.png)](/img/admin-projects-grid.png)

- **Search** finds case-insensitive matches across the resource's configured text fields. Users search by email, and Posts search by subject and body. Search works alongside the selected filter.
- **Fields** controls which columns are visible.
- **Filter** narrows the result to matching records. In the sample grid, choose **Status**, select **equals**, and enter `In progress`.
- **Sort** orders records by a supported field. For example, sort **Due Date** in ascending order to see upcoming deadlines first.
- **Rows per page** controls how many records appear at a time. The grid shows the result count and page controls.

Gojang applies supported filters and sorts in the database before counting and paginating rows. An explicit grid sort takes precedence over the resource's default order.

## Edit records and follow relationships

Choose **Add record** to create a row, or **Open** to edit or delete an existing one in the side drawer. If validation fails, the editor stays open with field errors and retains the submitted non-sensitive values.

[![The Client onboarding record drawer with editable project fields and a link to related milestones](/img/admin-project-record.png)](/img/admin-project-record.png)

Supported Ent relationships link to a grid scoped to the selected record when the user has view permission for the related model. For example, **Open related Milestones** shows the milestones linked to **Client onboarding**.

## Open the workspace in your app

1. [Start Gojang](./quick-start.md#run-gojang) and [seed the first admin](./quick-start.md#create-the-first-admin) if you need a superuser account.
2. Sign in as the superuser (or a user with the required grants) and open `http://localhost:8080/admin`.
3. Try a built-in resource such as **Posts**, or [add your own Ent model](./quick-start-data-model.md). Run `task schema-gen`, apply the schema, and [sync permissions](./authorization.md#add-permissions-to-a-feature). Assign `admin.access` and the relevant model grants to non-superusers.

## Customize a resource

Use optional overrides in `app/gojang/admin/models.go` to set labels, icons, default columns, hidden or read-only fields, and save hooks. Add `SearchFields: []string{"Name", "Notes"}` to a `ModelRegistration` to offer search across those Go fields on a model with visible Ent text fields named `Name` and `Notes`. See the [admin development guide](https://github.com/gojangframework/gojang/blob/3ca5157f756091f4323a0c258a398acd3a76b95d/app/gojang/admin/README.md#filtering-sorting-and-search) for the field rules and examples.
