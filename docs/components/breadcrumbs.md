---
title: Breadcrumbs
---

import ComponentExample from '@site/src/components/ComponentPreview';

Use to show where a page sits in the site hierarchy.

## Live example

<ComponentExample id="breadcrumbs" />

[Open in the component gallery](/components#breadcrumbs)

## API

Use template `gojang/breadcrumbs`.

Pass `components.LinksData` from the [components package](../public-components.md).

| Field | Behavior |
| --- | --- |
| `Label` | Accessible name for the navigation landmark, such as Breadcrumbs. |
| `Links` | Ordered `components.LinkData` values from top-level to current page. |
| `LinkData.Current` | Marks the current item with `aria-current="page"` and renders it as text. |

## Example

Set up the example data in your handler.

```go
breadcrumbs := components.LinksData{
    Label: "Breadcrumbs",
    Links: []components.LinkData{
        {Text: "Home", URL: "/"},
        {Text: "Posts", URL: "/posts"},
        {Text: "Edit post", Current: true},
    },
}
// Pass breadcrumbs as Data.Breadcrumbs.
```

```html
{{template "gojang/breadcrumbs" .Data.Breadcrumbs}}
```

## Usage

Link each ancestor to its own page. Rebuild the breadcrumb data when a server-rendered navigation swap changes the current location.
