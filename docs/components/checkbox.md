---
title: Checkbox
---

import ComponentExample from '@site/src/components/ComponentPreview';

Use for independent choices, consent, or selecting several options from a group.

## Live example

<ComponentExample id="checkbox" />

[Open in the component gallery](/components#checkbox)

## API

Use template `gojang/checkbox`.

Pass `components.FieldData` from the [components package](../public-components.md).

| Field | Behavior |
| --- | --- |
| `ID, Name, Label` | Use a unique DOM `ID`, a form submission `Name`, and a visible `Label`. |
| `Checked` | Sets the initial or restored state. |
| `Value` | Submitted when checked. Defaults to `on`. |
| `Help, Error` | Optional help and error text linked to the field. `Error` marks the control invalid. |
| `Required, Disabled, Autofocus` | Set the corresponding native control attributes. |

## Example

Set up the example data in your handler.

```go
digest := components.FieldData{
    ID: "digest", Name: "digest", Label: "Send a weekly digest",
    Value: "yes", Checked: preferences.WeeklyDigest,
}
// Pass digest as Data.Digest.
```

```html
{{template "gojang/checkbox" .Data.Digest}}
```

## Usage

An unchecked checkbox contributes no form value. To render several choices for one field, give each a distinct `ID` and `Value`, then reuse the same `Name`. Use a [Fieldset](./fieldset.md) to label related checkboxes as a group.
