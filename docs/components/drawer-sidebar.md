---
title: Drawer Sidebar
---

import ComponentExample from '@site/src/components/ComponentPreview';

Use for navigation that opens in a panel at the side of the page.

## Live example

<ComponentExample id="drawer-sidebar" />

[Open in the component gallery](/components#drawer-sidebar)

## API

Use template `gojang/drawer-sidebar`.

Pass `components.DrawerData` from the [components package](../public-components.md).

| Field | Behavior |
| --- | --- |
| `ID, Title` | Unique drawer ID and visible heading. |
| `CloseLabel` | Accessible name for the close button. |
| `Navigation` | A `components.LinksData` value for the drawer’s navigation landmark and links. |

## Example

Set up the example data in your handler.

```go
drawer := components.DrawerData{
    ID: "mobile-nav", Title: "Navigation", CloseLabel: "Close navigation",
    Navigation: components.LinksData{
        Label: "Mobile navigation",
        Links: []components.LinkData{{Text: "Home", URL: "/"}, {Text: "Posts", URL: "/posts"}},
    },
}
opener := components.ButtonData{Text: "Open navigation", OpenDialog: "mobile-nav"}
// Pass drawer as Data.Drawer and opener as Data.OpenDrawer.
```

```html
{{template "gojang/button" .Data.OpenDrawer}}
{{template "gojang/drawer-sidebar" .Data.Drawer}}
```

## Usage

Escape and the close button close the native dialog and return focus. Selecting a drawer link also closes it. Keep essential destinations available in regular navigation if users must reach them without JavaScript.
