---
title: Combobox
---

import ComponentExample from '@site/src/components/ComponentPreview';

Use a combobox to select one value from a list that can be filtered by typing.

## Live example

<ComponentExample id="combobox" />

[Open in the component gallery](/components#combobox)

## API

Use template `gojang/combobox`.

Pass `components.ComboboxData` from the [components package](../public-components.md).

| Field | Behavior |
| --- | --- |
| Field.ID, Field.Name, Field.Label | Supply a unique field ID, form field name, and visible label. |
| Field.Options | Give each option a label and a nonempty submitted value. Mark up to one option Selected. |
| Field.Required, Field.Disabled | Control native validation and whether the field can be changed. |
| Field.Help, Field.Error | Describe the field and display a validation error. |
| `EmptyLabel`, `NoResults`, `SelectionRequired` | Override the placeholder, no-results text, and validation message. |

## Example

Set up the example data in your handler.

```go
data := components.ComboboxData{
    Field: components.FieldData{
        ID: "owner", Name: "owner", Label: "Project owner", Required: true,
        Options: []components.Option{
            {Label: "Mina Park", Value: "mina", Selected: true},
            {Label: "Sam Rivera", Value: "sam"},
        },
    },
    EmptyLabel: "Choose a person",
}
// Pass data as Data.Combobox.
```

```html
{{template "gojang/combobox" .Data.Combobox}}
```

## Usage

The enhanced field filters the supplied options locally. Use Up and Down to move through results, Enter to select, and Escape to close. A native select handles submission when JavaScript is disabled. Validate the submitted value against the choices available to the current user.
