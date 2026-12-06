---
title: Hero
---

import ComponentExample from '@site/src/components/ComponentPreview';

Use at the top of a public page to introduce its purpose and primary destination.

## Live example

<ComponentExample id="hero" />

[Open in the component gallery](/components#hero)

## API

Use template `gojang/hero`.

Pass `components.CardData` from the [components package](../public-components.md).

| Field | Behavior |
| --- | --- |
| `Title` | Visible page heading. The template renders it as an `h1`. |
| `Text` | Optional introductory text. |
| `Link` | Optional pointer to `components.LinkData` for the primary call to action. |

## Example

Set up the example data in your handler.

```go
hero := components.CardData{
    Title: "Field notes",
    Text: "Read what the community is building.",
    Link: &components.LinkData{Text: "Browse posts", URL: "/posts"},
}
// Pass hero as Data.Hero.
```

```html
{{template "gojang/hero" .Data.Hero}}
```

## Usage

Use one hero for the main page heading. For repeated summaries within the page, use a [Card](./card.md).
