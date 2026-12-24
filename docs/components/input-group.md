---
title: Input Group
---

import ComponentExample from '@site/src/components/ComponentPreview';

Show a text field next to a prefix or suffix such as a currency or unit.

## Live example

<ComponentExample id="input-group" />

[Open in the component gallery](/components#input-group)

## API

Use template `gojang/input-group`.

Pass `components.InputGroupData` from the [components package](../public-components.md).

| Field | Behavior |
| --- | --- |
| Field | Pass the usual Text Input data, including its label and native input type. |
| `Prefix`, `Suffix` | Optional text on the leading or trailing side of the input. |

## Example

Set up the example data in your handler.

```go
data := components.InputGroupData{
    Field: components.FieldData{
        ID: "price", Name: "price", Label: "Price in US dollars", Type: "number",
    },
    Prefix: "$", Suffix: "USD",
}
// Pass data as Data.InputGroup.
```

```html
{{template "gojang/input-group" .Data.InputGroup}}
```

## Usage

The prefix and suffix are visual context and do not change the submitted value. Include essential units in the associated label or help text.
