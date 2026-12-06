---
title: Badge
---

import ComponentExample from '@site/src/components/ComponentPreview';

Use for a short status or category next to the record it describes.

## Live example

<ComponentExample id="badge" />

[Open in the component gallery](/components#badge)

## API

Use template `gojang/badge`.

Pass `components.BadgeData` from the [components package](../public-components.md).

| Field | Behavior |
| --- | --- |
| `Text` | Visible status or category name. |
| `Variant` | Default blue style. Use `success`, `warning`, `error`, or `neutral` for other treatments. |

## Example

Set up the example data in your handler.

```go
status := components.BadgeData{Text: "Published", Variant: "success"}
// Pass status as Data.Status.
```

```html
{{template "gojang/badge" .Data.Status}}
```

## Usage

Include text such as “Draft” or “Published” so color is supplementary. Use [Alert](./alert.md) when the message needs to be announced.
