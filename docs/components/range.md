---
title: Range Slider
---

import ComponentExample from '@site/src/components/ComponentPreview';

Let people choose a numeric value within a defined interval.

## Live example

<ComponentExample id="range" />

[Open in the component gallery](/components#range)

## API

Use template `gojang/range`.

Pass `components.RangeData` from the [components package](../public-components.md).

| Field | Behavior |
| --- | --- |
| Field | Provide a unique ID, name, label, and optional help or error text. |
| `Min`, `Max`, `Step` | Define the numeric interval. Step defaults to 1. |
| `Value` | Pass a pointer to the initial value. A nil pointer lets the browser choose its default. |

## Example

Set up the example data in your handler.

```go
initial := 70.0
data := components.RangeData{
    Field: components.FieldData{ID: "threshold", Name: "threshold", Label: "Budget threshold"},
    Min: 0, Max: 100, Step: 5, Value: &initial,
}
// Pass data as Data.RangeSlider.
```

```html
{{template "gojang/range" .Data.RangeSlider}}
```

## Usage

The numeric display follows the native slider. Use a labelled numeric input when the user needs to type a precise value.
