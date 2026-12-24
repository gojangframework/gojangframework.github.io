---
title: Date Picker
---

import ComponentExample from '@site/src/components/ComponentPreview';

Collect a calendar date with the browser’s native date control.

## Live example

<ComponentExample id="date-picker" />

[Open in the component gallery](/components#date-picker)

## API

Use template `gojang/date-picker`.

Pass `components.DatePickerData` from the [components package](../public-components.md).

| Field | Behavior |
| --- | --- |
| Field | Set a unique ID, form name, label, initial Value, and optional help or error text. Required and Disabled apply to the native field. |
| `Min`, `Max` | Set optional inclusive limits. Use YYYY-MM-DD for limits and the initial value. |

## Example

Set up the example data in your handler.

```go
data := components.DatePickerData{
    Field: components.FieldData{
        ID: "delivery", Name: "delivery", Label: "Delivery date", Value: "2027-01-12",
    },
    Min: "2027-01-01", Max: "2027-12-31",
}
// Pass data as Data.DatePicker.
```

```html
{{template "gojang/date-picker" .Data.DatePicker}}
```

## Usage

Browsers display dates in the user’s locale and submit them in YYYY-MM-DD format. Parse and validate the date in the handler before saving it.
