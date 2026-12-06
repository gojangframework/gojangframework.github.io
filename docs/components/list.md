---
title: List
---

import ComponentExample from '@site/src/components/ComponentPreview';

Use for a set of short rows that can contain links or plain text.

## Live example

<ComponentExample id="list" />

[Open in the component gallery](/components#list)

## API

Use template `gojang/list`.

Pass `[]components.LinkData` from the [components package](../public-components.md).

| Field | Behavior |
| --- | --- |
| `Text` | Label of each row. |
| `URL` | Optional destination. An empty URL renders a text-only row. |
| `Current` | Marks the current page when the row is a link. |

## Example

Set up the example data in your handler.

```go
resources := []components.LinkData{
    {Text: "Getting started", URL: "/getting-started"},
    {Text: "Support articles", URL: "/support"},
    {Text: "More resources coming soon"},
}
// Pass resources as Data.Resources.
```

```html
{{template "gojang/list" .Data.Resources}}
```

## Usage

Use `gojang/list/start` and `gojang/list/end` to render custom list items. Keep each row inside its own `<li>` so the list remains semantic.
