---
title: Toggle
---

import ComponentExample from '@site/src/components/ComponentPreview';

Use for an on-or-off setting presented as a switch.

## Live example

<ComponentExample id="toggle" />

[Open in the component gallery](/components#toggle)

## API

Use template `gojang/toggle`.

Pass `components.FieldData` from the [components package](../public-components.md).

| Field | Behavior |
| --- | --- |
| `ID, Name, Label` | Use a unique DOM `ID`, a form submission `Name`, and a visible `Label`. |
| `Checked` | Sets the on state. |
| `Value` | Submitted when the switch is on. Defaults to `on`. |
| `Help, Error` | Optional help and error text linked to the field. `Error` marks the control invalid. |
| `Required, Disabled, Autofocus` | Set the corresponding native control attributes. |

## Example

Set up the example data in your handler.

```go
updates := components.FieldData{
    ID: "email-updates", Name: "email_updates", Label: "Email updates",
    Checked: preferences.EmailUpdates,
}
// Pass updates as Data.EmailUpdates.
```

```html
{{template "gojang/toggle" .Data.EmailUpdates}}
```

## Usage

The switch submits like a native checkbox. An off switch contributes no form value. The component changes the displayed control state immediately, while the enclosing form decides when the setting is saved.
