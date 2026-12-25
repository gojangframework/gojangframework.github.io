---
id: admin-workspace
title: "Admin Workspace"
description: "Manage Ent records with Gojang’s permission-aware admin grids, advanced filters, saved views, bulk actions, and CSV workflows."
---

# Admin Workspace

Gojang automatically discovers the models in your generated Ent client and lists them in the workspace at `/admin`. A verified, active user needs `admin.access` to enter, plus the model’s `.view` grant to see its records. Each mutation requires its own grant as well. The screenshots show the built-in Posts resource running in Gojang v0.8.0 with demonstration data. CSV and bulk capabilities are opt-in per resource; controls appear only when the user has the appropriate permissions.

## Manage access

Superusers can open **Access control** in the shared admin sidebar or visit
`/admin/access`. Create roles using the permission matrix, assign roles to users,
preview new grants, set optional expiration dates, and inspect which roles
contribute to each account's effective permissions.

For a detailed walkthrough, see [Roles & permissions (RBAC)](./authorization.md).
Authorization tables are not exposed through generic model CRUD.

## Work in the grid

Select a resource from the sidebar, then choose **Grid view**. Edit supported fields directly in a cell. HTMX refreshes the changed cells and rows in place. The record selection toolbar stays compact until records are selected or all matching records are targeted.

[![Gojang v0.8 Posts grid showing search, fields, filters, saved views, CSV actions, and the selection toolbar](/img/admin/grid.png)](/img/admin/grid.png)

- **Search** finds case-insensitive matches across the resource's configured text fields. Users search by email, and Posts search by subject and body. Search works alongside the selected filter.
- **Fields** controls which columns are visible and their order. Use the move buttons to rearrange columns.
- **Filter** narrows the result to matching records. For example, choose **Subject**, select **contains**, and enter `Release:`.
- **Sort** orders records by a supported field. For example, sort **Created At** in descending order to see newer records first.
- **Rows per page** controls how many records appear at a time. The grid shows the result count and page controls.

Gojang applies supported filters and sorts in the database before counting and paginating rows. An explicit grid sort takes precedence over the resource's default order.

## Edit records and follow relationships

Choose **Add record** to create a row, or **Open** to edit or delete an existing one in the side drawer. If validation fails, the editor stays open with field errors and retains the submitted non-sensitive values.

[![Post editor drawer with editable subject and body and the linked author](/img/admin/record-drawer.png)](/img/admin/record-drawer.png)

Supported Ent relationships link to a grid scoped to the selected record when the user has view permission for the related model. For example, a post exposes its author relationship when the user has access to that user record. A user record can also link to its related posts.

## Advanced filters

Use **Advanced filters** to combine up to 20 typed conditions. Choose **All conditions (AND)** or **Any condition (OR)**, select a field and operator for each row, and apply. Search and the basic filter are combined with the advanced group using AND. Changing filters resets pagination.

[![Two advanced filter conditions match release subjects and product update bodies, showing four matching records](/img/admin/advanced-filters.png)](/img/admin/advanced-filters.png)

| Field type | Supported operators |
| --- | --- |
| Text and email | Equals, not equals, contains, does not contain, starts with, ends with, one of, empty |
| Integer and float | Equals, not equals, comparisons, between, one of, empty |
| Boolean | Equals, not equals, one of (true/false), empty |
| Date and time | Equals, comparisons, between, on date, one of, empty |
| UUID ID | Equals, not equals, one of, empty |

Enter a range as `lower..upper`, a list as comma-separated values, and dates as `YYYY-MM-DD` or RFC3339 timestamps. On-date filters use a UTC calendar day. Other date-only comparisons use UTC midnight.

Advanced conditions execute in SQL before counting and paging. Text comparisons are case-insensitive and treat wildcard characters literally. Only authorized, visible scalar Ent fields may be filtered. Empty represents NULL (or an empty string for text). The basic formatted-value filter and sort can fall back to in-memory processing for the grid; bulk and export operations reject unsupported criteria.

## Saved views

Open **Saved views**, enter a name, and choose **Save current view**. A saved view preserves the search, filters, sort, visible columns, column order and page size. It always starts on page one.

[![Saved views panel with a Product releases view, rename, duplicate, update from current, default and delete controls](/img/admin/saved-views.png)](/img/admin/saved-views.png)

Open a saved view by its name, rename or duplicate it, update it from the current grid, delete it, or set it as the default for that resource. **Reset grid** bypasses the default. Views are private, versioned, and scoped to the owner and resource; they never grant additional model or field access. Unavailable criteria must be corrected before reuse. Related record contexts cannot be saved. Each user can store up to 50 uniquely named views per resource.

## Bulk actions

Select row checkboxes or the checkbox in the grid header. The contextual toolbar appears and highlights the selected rows. Use **Records** to target all matching records instead of the selected rows (up to 500 records). Pick an action, choose the field and new value for an update, and click **Review action**.

[![Four selected records with the bulk edit toolbar, field picker, new value, review action, and export selected buttons](/img/admin/bulk-actions.png)](/img/admin/bulk-actions.png)

Review the operation and record count before confirming. Delete operations display a separate destructive warning.

[![Delete confirmation showing the resource, affected record count, and permanent deletion warning](/img/admin/delete-confirmation.png)](/img/admin/delete-confirmation.png)

Bulk edits and deletes run transactionally, and a failure rolls back database writes. All-matching actions snapshot the exact IDs and reject execution when membership changes. Explicit selections are reloaded inside the authorized scope. Confirmations are user- and resource-bound, single-use and expire after ten minutes. Custom actions can be registered by developers. User account bulk mutations are intentionally unavailable.

## CSV export

Open **Export CSV** and select all matching records or the current page, authorized columns, field names or display labels for headers, and an optional UTF-8 BOM for Excel. Choose **Download CSV**. Alternatively select records and use **Export selected** on the bulk toolbar.

[![CSV export panel with matching records, selectable columns, header options and Excel compatibility](/img/admin/csv-export.png)](/img/admin/csv-export.png)

The export streams deterministic database pages in a serializable transaction, in batches of 500 and up to 100,000 rows. Date/time values use UTC RFC3339. Formula-like text is prefixed with an apostrophe to reduce spreadsheet formula-injection risk.

## CSV import

Open **Import CSV**, download a template, and upload a UTF-8 CSV file. Headers match field names or display labels automatically, or enter explicit CSV header mappings. The input limit is 10 MiB and 1,000 rows. Unmapped columns are ignored; required fields must be mapped. Optional blank values leave Ent defaults in effect.

[![CSV import panel with downloadable template, file picker, column mapping and validation action](/img/admin/csv-import.png)](/img/admin/csv-import.png)

Choose **Validate and preview**. A successful preview presents the first five mapped rows in resource field order, the total record count, and a confirmation notice. If validation fails, download the error report, correct the CSV, and upload again.

[![Import review displaying ten affected Posts and the first five mapped rows in a table](/img/admin/import-preview.png)](/img/admin/import-preview.png)

**Confirm import** creates the records in a single transaction using the same model hooks as the record editor. Ent constraints and mutation hooks are checked during execution; a failed transaction creates no records. Version 0.8 supports record creation only, not updating existing rows, upsert, or relationship mapping.

## Use the workspace on smaller screens

The data-management panels wrap on narrow viewports. Click outside an open panel or press Escape while focus is inside it to dismiss it. The grid scrolls horizontally, and selection resets when navigating the grid.

[![Responsive advanced filter panel at a 390-pixel mobile viewport](/img/admin/mobile-filters.png)](/img/admin/mobile-filters.png)

## Open the workspace in your app

1. [Start Gojang](./quick-start.md#run-gojang) and [seed the first admin](./quick-start.md#create-the-first-admin) if you need a superuser account.
2. Sign in as the superuser (or a user with the required grants) and open `http://localhost:8080/admin`.
3. Try a built-in resource such as **Posts**, or [add your own Ent model](./quick-start-data-model.md). Run `task schema-gen`, apply the schema, and [sync permissions](./authorization.md#add-permissions-to-a-feature). Assign `admin.access` and the relevant model grants to non-superusers.

## Customize a resource

Use optional overrides in `app/gojang/admin/models.go` to set labels, icons, default columns, hidden or read-only fields, and save hooks. Add `SearchFields: []string{"Name", "Notes"}` to a `ModelRegistration` to offer search across those Go fields on a model with visible Ent text fields named `Name` and `Notes`. See the [admin development guide](https://github.com/gojangframework/gojang/blob/3f1c3605328c79f39821c652cf24df69f1636c58/app/gojang/admin/README.md#filtering-sorting-and-search) for the field rules and examples.


## Enable CSV and bulk operations

The built-in Post registration opts in to all built-in data operations. For generated resources, advanced filters and private saved views are available in the grid. To enable data movement or batch mutations on a custom resource, extend its registration using allowlists of Go field names:

```go
registry.RegisterModel(admin.ModelRegistration{
    ModelType: &models.Post{},
    SearchFields: []string{"Subject", "Body"},
    Operations: admin.WorkspaceOperations{
        ExportFields:       []string{"ID", "Subject", "Body", "CreatedAt"},
        ImportFields:       []string{"Subject", "Body"},
        BulkEditableFields: []string{"Subject", "Body"},
        BulkDelete:         true,
        ValidateImport: func(ctx context.Context, row map[string]interface{}) error {
            // Optional pure preview validation; do not mutate the database.
            return nil
        },
    },
    // Preserve the existing hooks and query modifier.
})
```

Keep sensitive, hidden, virtual, relationship and protected fields out of these allowlists. Preserve the existing Post author assignment hook when replacing the included Post registration. Use `WorkspaceOperations.Actions` to register custom actions, with a custom permission registered in the application's shared permission startup code. The callback receives the transaction-bound Ent client and authorized IDs. Enforce application-specific write policies within that callback; avoid external side effects that cannot be rolled back.

```go
admin.BulkAction{
    Name: "archive",
    Label: "Archive selected",
    Permission: "products.archive",
    Execute: func(ctx context.Context, client *models.Client, ids []uuid.UUID) error {
        // Use the provided transactional client and enforce application policy.
        return nil
    },
}
```

CSV and bulk actions require explicit [operation-specific permissions](./authorization.md#workspace-data-operations-in-08) in addition to workspace access and resource view. Import also requires create, bulk update requires update, and bulk delete requires delete. Existing roles do not automatically acquire new grants.

## Upgrade and verify

Back up the database. For versioned deployments, apply migration `000003` (or the next available number if your custom app uses that number), then run:

```sh
task migrate
task permissions-check
task permissions-sync
task permissions-check
```

Start the updated server only after the schema and permission checks pass. Ent automatic migration creates the internal saved-view table and synchronizes the catalog during startup; start one instance first. Confirm an active verified superuser can sign in, and explicitly assign intended CSV and bulk grants to existing roles. Rollback removes stored views.

In multiple-instance deployments, keep operation previews and confirmations on the same instance using sticky routing, or repeat a preview on the instance handling confirmation. Saved views persist in the shared database; pending preview state is instance-local.

Run `go test ./...`, `go test -race ./...`, and `task test-ui`. See the [release notes](./release-notes.md#gojang-v080), [authorization guide](./authorization.md), and [deployment guide](./deployment-guide.md).
