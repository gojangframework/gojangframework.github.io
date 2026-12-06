---
title: Label
---

import ComponentExample from '@site/src/components/ComponentPreview';

Use an explicit label for a custom form control rendered outside the built-in field templates.

## Live example

<ComponentExample id="label" />

[Open in the component gallery](/components#label)

## API

Use template `gojang/label`.

Pass `components.LabelData` from the [components package](../public-components.md).

| Field | Behavior |
| --- | --- |
| `For` | DOM ID of the control that the label describes. |
| `Text` | Visible label text. |

## Example

Set up the example data in your handler.

```go
label := components.LabelData{For: "topic", Text: "Topic"}
// Pass label as Data.TopicLabel.
```

```html
{{template "gojang/label" .Data.TopicLabel}}
<input class="gj-control" id="topic" name="topic" type="text">
```

## Usage

Use the field’s `Label` property when rendering components such as [Text Input](./text-input.md) or [Select](./select.md). Those templates already render the label association.
