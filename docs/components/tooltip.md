---
title: Tooltip
---

import ComponentExample from '@site/src/components/ComponentPreview';

Use for brief, optional help on a focusable trigger.

## Live example

<ComponentExample id="tooltip" />

[Open in the component gallery](/components#tooltip)

## API

Use template `gojang/tooltip`.

Pass `components.TooltipData` from the [components package](../public-components.md).

| Field | Behavior |
| --- | --- |
| `ID` | Unique ID of the description, attached to the trigger with `aria-describedby`. |
| `Label` | Visible label of the button that reveals the tooltip. |
| `Text` | Short description shown on hover or keyboard focus. |

## Example

Set up the example data in your handler.

```go
visibility := components.TooltipData{
    ID: "visibility-help", Label: "Public visibility",
    Text: "Anyone with the link can read this post.",
}
// Pass visibility as Data.VisibilityHelp.
```

```html
{{template "gojang/tooltip" .Data.VisibilityHelp}}
```

## Usage

Escape dismisses the tooltip. Put important instructions and validation messages in visible content, where they remain available without hover or keyboard focus.
