---
title: Menu
---

import ComponentExample from '@site/src/components/ComponentPreview';

Use for a vertical list of links, such as account links inside a dropdown or drawer.

## Live example

<ComponentExample id="menu" />

[Open in the component gallery](/components#menu)

## API

Use template `gojang/menu`.

Pass `components.LinksData` from the [components package](../public-components.md).

| Field | Behavior |
| --- | --- |
| `Label` | Optional accessible name for the link list. |
| `Links` | Ordered links with `Text`, `URL`, and optional `Current`. |

## Example

Set up the example data in your handler.

```go
account := components.LinksData{
    Label: "Account links",
    Links: []components.LinkData{
        {Text: "Profile", URL: "/account"},
        {Text: "Notifications", URL: "/account/notifications"},
    },
}
// Pass account as Data.AccountMenu.
```

```html
{{template "gojang/menu" .Data.AccountMenu}}
```

## Usage

The links use normal Tab navigation. Use `gojang/menu/start` with a label string and `gojang/menu/end` for custom `<li>` elements, such as a sign-out form. See [Dropdown](./dropdown.md) to make the list collapsible.
