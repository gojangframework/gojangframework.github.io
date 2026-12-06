---
title: Pagination
---

import ComponentExample from '@site/src/components/ComponentPreview';

Use to move between pages of results while keeping the current query and filters.

## Live example

<ComponentExample id="pagination" />

[Open in the component gallery](/components#pagination)

## API

Use template `gojang/pagination`.

Pass `components.PagerData` from the [components package](../public-components.md).

| Field | Behavior |
| --- | --- |
| `PrevURL, NextURL` | Native links to adjacent pages. An empty URL renders a disabled button for that direction. |
| `Summary` | Current-page text, such as “Page 2 of 4”. |
| `Label, PrevLabel, NextLabel` | Optional navigation and control labels. Defaults are Pagination, Previous, and Next. |

## Example

Set up the example data in your handler.

```go
pager := components.PagerData{
    Label: "Project result pages", Summary: "Page 2 of 4",
    PrevURL: "/projects?status=draft&page=1",
    NextURL: "/projects?status=draft&page=3",
}
// Pass pager as Data.Pager.
```

```html
<section id="project-results" aria-label="Project results">
    {{template "gojang/table" .Data.Projects}}
    <div hx-boost:inherited="target:#project-results swap:outerHTML">
        {{template "gojang/pagination" .Data.Pager}}
    </div>
</section>
```

## Usage

Build the adjacent URLs from the active server-side filter values. Serve the full page for normal navigation and the results region, including its wrapper, for the targeted HTMX request. If you use the standalone pager shown here, leave the table’s `Pagination` field empty. See the [filterable results example](../public-components.md#filterable-and-paginated-results).
