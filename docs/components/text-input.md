---
title: Text Input
---

import ComponentExample from '@site/src/components/ComponentPreview';

Use for a one-line field such as a title, email address, password, or search query.

## Live example

<ComponentExample id="text-input" />

[Open in the component gallery](/components#text-input)

## API

Use template `gojang/text-input`.

Pass `components.FieldData` from the [components package](../public-components.md).

| Field | Behavior |
| --- | --- |
| `ID, Name, Label` | Use a unique DOM `ID`, a form submission `Name`, and a visible `Label`. |
| `Type` | Defaults to `text`. Set a native type such as `email`, `search`, or `password`. |
| `Value` | Initial or submitted text. The password template omits it. |
| `Placeholder, Autocomplete, MaxLength` | Optional input hints, autocomplete token, and length limit. |
| `Help, Error` | Optional help and error text linked to the field. `Error` marks the control invalid. |
| `Required, Disabled, Autofocus` | Set the corresponding native control attributes. |

## Example

Set up the example data in your handler.

```go
email := components.FieldData{
    ID: "contact-email", Name: "email", Label: "Email address",
    Type: "email", Autocomplete: "email", Required: true,
    Value: submittedEmail, Error: fieldErrors["email"],
}
// Pass email as Data.Email.
```

```html
{{template "gojang/text-input" .Data.Email}}
```

## Usage

On validation failure, reuse the same field ID and rebuild the data with the submitted value and field error. Keep the label visible when adding a placeholder. See the [server validation example](../public-components.md#server-validation).
