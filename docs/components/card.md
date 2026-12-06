---
title: Card
---

import ComponentExample from '@site/src/components/ComponentPreview';

Use for a summary, article preview, or other piece of content that belongs together.

## Live example

<ComponentExample id="card" />

[Open in the component gallery](/components#card)

## API

Use template `gojang/card`.

Pass `components.CardData` from the [components package](../public-components.md).

| Field | Behavior |
| --- | --- |
| `Title` | Card heading rendered as an `h2`. |
| `Text` | Optional summary text. |
| `Link` | Optional pointer to `components.LinkData`. |

## Example

Set up the example data in your handler.

```go
card := components.CardData{
    Title: "Release notes",
    Text: "See what changed in the latest release.",
    Link: &components.LinkData{Text: "Read release notes", URL: "/releases"},
}
// Pass card as Data.Card.
```

```html
{{template "gojang/card" .Data.Card}}
```

## Usage

Use the start and end templates when a card needs an image, badges, different heading level, or several actions. The start template accepts an optional DOM ID so the article can be targeted by an HTMX swap.

## Custom card markup

```html
{{template "gojang/card/start" "release-card"}}
    <h3>Latest release</h3>
    {{template "gojang/badge" .Data.Status}}
    <p>{{.Data.Summary}}</p>
{{template "gojang/card/end" .}}
```
