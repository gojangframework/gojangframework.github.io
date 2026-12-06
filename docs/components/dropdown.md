---
title: Dropdown
---

import ComponentExample from '@site/src/components/ComponentPreview';

Use to reveal a small set of links without taking up permanent space.

## Live example

<ComponentExample id="dropdown" />

[Open in the component gallery](/components#dropdown)

## API

Use template `gojang/dropdown`.

Pass `components.DropdownData` from the [components package](../public-components.md).

| Field | Behavior |
| --- | --- |
| `Label` | Visible label of the native disclosure trigger. |
| `Menu` | A `components.LinksData` value for the revealed navigation links. |

## Example

Set up the example data in your handler.

```go
dropdown := components.DropdownData{
    Label: "Account",
    Menu: components.LinksData{
        Label: "Account links",
        Links: []components.LinkData{
            {Text: "Profile", URL: "/account"},
            {Text: "Preferences", URL: "/account/preferences"},
        },
    },
}
// Pass dropdown as Data.AccountDropdown.
```

```html
{{template "gojang/dropdown" .Data.AccountDropdown}}
```

## Usage

The trigger is a native summary and the links use ordinary Tab navigation. With the component script loaded, Escape closes the disclosure and returns focus to its trigger. Use an accessible [Modal](./modal.md) for a workflow that needs focus to stay inside an overlay.
