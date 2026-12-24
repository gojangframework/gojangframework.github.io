---
title: Button Group
---

import ComponentExample from '@site/src/components/ComponentPreview';

Group related buttons under a shared accessible label.

## Live example

<ComponentExample id="button-group" />

[Open in the component gallery](/components#button-group)

## API

Use template `gojang/button-group`.

Pass `components.ButtonGroupData` from the [components package](../public-components.md).

| Field | Behavior |
| --- | --- |
| `Label` | An accessible name that describes the group’s purpose. |
| `Buttons` | A slice of ButtonData values. Each uses the existing Button API. |

## Example

Set up the example data in your handler.

```go
data := components.ButtonGroupData{
    Label: "Draft actions",
    Buttons: []components.ButtonData{
        {Text: "Save draft", Type: "submit", Name: "action", Value: "save"},
        {Text: "Preview", Variant: "secondary", OpenDialog: "draft-preview"},
    },
}
// Pass data as Data.ButtonGroup.
```

```html
{{template "gojang/button-group" .Data.ButtonGroup}}
```

## Usage

Supply the submit behavior or dialog target for each button. Use a form around a group with submit buttons, and render any referenced dialogs with matching IDs.
