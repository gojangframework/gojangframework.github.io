---
id: admin-workspace
title: "Admin Workspace"
description: "Automatically discover Ent models and manage their records in Gojang's Airtable-style staff workspace."
custom_edit_url: https://github.com/gojangframework/gojangframework.github.io/edit/main/docs/admin-workspace.md
---

# Admin Workspace

Gojang automatically discovers the models in your generated Ent client and lists them in the staff workspace at `/admin`. Once the database schema is ready, each resource shows its existing records. The screenshots below show a sample project tracker built with Ent.

## Work in the grid

Select a resource from the sidebar, then choose **Grid view**. Edit supported fields directly in a cell. HTMX refreshes the changed cells and rows in place.

[![The Projects grid with editable text, dates, checkboxes, and the Fields, Filter, and Sort controls](/img/admin-projects-grid.png)](/img/admin-projects-grid.png)

- **Fields** controls which columns are visible.
- **Filter** narrows the result to matching records. In the sample grid, choose **Status**, select **equals**, and enter `In progress`.
- **Sort** orders records by a supported field. For example, sort **Due Date** in ascending order to see upcoming deadlines first.
- **Rows per page** controls how many records appear at a time. The grid shows the result count and page controls.

## Edit records and follow relationships

Choose **Add record** to create a row, or **Open** to edit or delete an existing one in the side drawer. If validation fails, the editor stays open with field errors and retains the submitted non-sensitive values.

[![The Client onboarding record drawer with editable project fields and a link to related milestones](/img/admin-project-record.png)](/img/admin-project-record.png)

Supported Ent relationships link to a grid scoped to the selected record. For example, **Open related Milestones** shows the milestones linked to **Client onboarding**.

## Open the workspace in your app

1. [Start Gojang](./quick-start.md#run-gojang) and [seed the first admin](./quick-start.md#create-the-first-admin) if you need a staff account.
2. Sign in as staff and open `http://localhost:8080/admin`.
3. Try a built-in resource such as **Posts**, or [add your own Ent model](./quick-start-data-model.md). Generate the Ent code and apply the schema so Gojang can discover the model at startup and load its records.

## Customize a resource

Use optional overrides in `app/gojang/admin/models.go` to set labels, icons, default columns, hidden or read-only fields, and save hooks. See the [admin development guide](https://github.com/gojangframework/gojang/blob/v0.5.0/app/gojang/admin/README.md#customization) for examples.
