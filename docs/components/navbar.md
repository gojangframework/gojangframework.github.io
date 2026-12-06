---
title: Navbar
---

import ComponentExample from '@site/src/components/ComponentPreview';

Use for the public site’s primary navigation and brand link.

## Live example

<ComponentExample id="navbar" />

[Open in the component gallery](/components#navbar)

## API

Use template `gojang/navbar`.

Pass `components.NavbarData` from the [components package](../public-components.md).

| Field | Behavior |
| --- | --- |
| `Brand` | The brand link as a `components.LinkData` value. |
| `Label` | Accessible name for the navigation landmark. |
| `Links` | Navigation links in display order. Set `Current` on the active page’s link. |

## Example

Set up the example data in your handler.

```go
navbar := components.NavbarData{
    Brand: components.LinkData{Text: "Gojang", URL: "/"},
    Label: "Primary navigation",
    Links: []components.LinkData{
        {Text: "Posts", URL: "/posts", Current: true},
        {Text: "Sign in", URL: "/login"},
    },
}
// Pass navbar as Data.Navbar.
```

```html
{{template "gojang/navbar" .Data.Navbar}}
```

## Usage

The links wrap on narrow screens. Use [Drawer Sidebar](./drawer-sidebar.md) with a separate opener for off-canvas navigation.
