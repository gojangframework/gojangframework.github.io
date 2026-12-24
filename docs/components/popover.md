---
title: Popover
---

import ComponentExample from '@site/src/components/ComponentPreview';

Reveal contextual help or a short list of links beside an action.

## Live example

<ComponentExample id="popover" />

[Open in the component gallery](/components#popover)

## API

Use template `gojang/popover`.

Pass `components.PopoverData` from the [components package](../public-components.md).

| Field | Behavior |
| --- | --- |
| `ID`, `Label` | Supply a unique popover ID and the trigger button label. |
| `Title`, `Text` | Optional heading and body copy. |
| `Links` | Optional slice of LinkData values. |

## Example

Set up the example data in your handler.

```go
data := components.PopoverData{
    ID: "visibility-help", Label: "Visibility help",
    Title: "Public posts", Text: "Anyone with the link can read a public post.",
    Links: []components.LinkData{{Text: "Publishing guide", URL: "/help/publishing"}},
}
// Pass data as Data.Popover.
```

```html
{{template "gojang/popover" .Data.Popover}}
```

## Usage

The browser’s Popover API handles toggling, Escape, and click-away dismissal. For custom feature markup, place it between `gojang/popover/start` and `gojang/popover/end`.
