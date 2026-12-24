---
title: Search Input
---

import ComponentExample from '@site/src/components/ComponentPreview';

Add a labelled search field and an optional submit button to a results page.

## Live example

<ComponentExample id="search-input" />

[Open in the component gallery](/components#search-input)

## API

Use template `gojang/search-input`.

Pass `components.SearchInputData` from the [components package](../public-components.md).

| Field | Behavior |
| --- | --- |
| Field | Set a unique ID, form name, label, and optional value, placeholder, help, or error. |
| `SubmitLabel` | Set a label to render a submit button beside the search field. |

## Example

Set up the example data in your handler.

```go
data := components.SearchInputData{
    Field: components.FieldData{ID: "directory-query", Name: "q", Label: "Find a person"},
    SubmitLabel: "Search",
}
// Pass data as Data.SearchInput.
```

```html
<form action="/directory" method="get" hx-get="/directory"
    hx-target="#directory-results" hx-swap="outerHTML">
    {{template "gojang/search-input" .Data.SearchInput}}
</form>
```

## Usage

Use a GET form so the URL carries the query. Keep the form outside the region being replaced, and return a fragment with the matching target ID. See [Filterable and paginated results](../public-components.md#filterable-and-paginated-results) for the full pattern.
