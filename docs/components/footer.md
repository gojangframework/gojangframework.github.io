---
title: Footer
---

import ComponentExample from '@site/src/components/ComponentPreview';

Use for site-wide links such as contact, legal, or accessibility information.

## Live example

<ComponentExample id="footer" />

[Open in the component gallery](/components#footer)

## API

Use template `gojang/footer`.

Pass `components.FooterData` from the [components package](../public-components.md).

| Field | Behavior |
| --- | --- |
| `Text` | Optional plain text displayed at the start of the footer. |
| `Navigation` | A `components.LinksData` value with an accessible `Label` and ordered `Links`. The navigation is omitted when the list is empty. |

## Example

Set up the example data in your handler.

```go
footer := components.FooterData{
    Text: "© Gojang",
    Navigation: components.LinksData{
        Label: "Footer navigation",
        Links: []components.LinkData{
            {Text: "Privacy", URL: "/privacy"},
            {Text: "Contact", URL: "/contact"},
        },
    },
}
// Pass footer as Data.Footer.
```

```html
{{template "gojang/footer" .Data.Footer}}
```

## Usage

Render the footer once in the layout when those links should appear throughout the site. Supply links for routes your application serves.
