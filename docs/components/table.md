---
title: Table
---

import ComponentExample from '@site/src/components/ComponentPreview';

Use to display a header row and records with comparable values.

## Live example

<ComponentExample id="table" />

[Open in the component gallery](/components#table)

## API

Use template `gojang/table`.

Pass `components.TableData` from the [components package](../public-components.md).

| Field | Behavior |
| --- | --- |
| `Caption` | Optional visible table name. Give a caption when a page has multiple tables. |
| `Columns` | Column headings in display order. |
| `Rows` | A slice of `components.TableRow`. Each row supplies `Cells []any` in column order. |
| `EmptyMessage` | Optional message displayed when there are no rows. |
| `Pagination` | Optional pointer to `components.PagerData`. |

## Example

Set up the example data in your handler.

```go
projects := components.TableData{
    Caption: "Projects",
    Columns: []string{"Name", "Status"},
    Rows: []components.TableRow{
        {Cells: []any{"Client onboarding", "In progress"}},
        {Cells: []any{"Research library", "Planned"}},
    },
    EmptyMessage: "No matching projects.",
}
// Pass projects as Data.Projects.
```

```html
{{template "gojang/table" .Data.Projects}}
```

## Usage

Keep each row’s cell count aligned with `Columns`. For HTMX filtering, wrap the table in a results region with a stable ID and a server-rendered fragment. Use [Pagination](./pagination.md) outside the table when the feature owns the pager’s HTMX behavior. Existing templates using `table` with `renderers.TableData` still work.
