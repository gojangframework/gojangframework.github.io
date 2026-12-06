---
title: Radio
---

import ComponentExample from '@site/src/components/ComponentPreview';

Use for one choice from a short list that should stay visible.

## Live example

<ComponentExample id="radio" />

[Open in the component gallery](/components#radio)

## API

Use template `gojang/radio`.

Pass `components.FieldData` from the [components package](../public-components.md).

| Field | Behavior |
| --- | --- |
| `ID, Name, Label` | Use a unique DOM `ID`, a form submission `Name`, and a visible `Label`. |
| `Checked` | Marks this option as selected. Set one checked value per group. |
| `Value` | Submitted when this option is selected. Set a distinct value for each option. |
| `Help, Error` | Optional help and error text linked to the field. `Error` marks the control invalid. |
| `Required, Disabled, Autofocus` | Set the corresponding native control attributes. |

## Example

Set up the example data in your handler.

```go
visibility := []components.FieldData{
    {ID: "visibility-public", Name: "visibility", Label: "Public", Value: "public", Checked: true},
    {ID: "visibility-private", Name: "visibility", Label: "Private", Value: "private"},
}
// Pass visibility as Data.Visibility.
```

```html
<fieldset class="gj-fieldset">
    <legend>Visibility</legend>
    {{range .Data.Visibility}}{{template "gojang/radio" .}}{{end}}
</fieldset>
```

## Usage

Give related radios the same `Name` and different IDs. Use [Fieldset](./fieldset.md) when the group can be rendered entirely from the `Radios` slice.
