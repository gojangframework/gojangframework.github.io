---
title: Textarea
---

import ComponentExample from '@site/src/components/ComponentPreview';

Use for multiline input such as a post body, a comment, or a support message.

## Live example

<ComponentExample id="textarea" />

[Open in the component gallery](/components#textarea)

## API

Use template `gojang/textarea`.

Pass `components.FieldData` from the [components package](../public-components.md).

| Field | Behavior |
| --- | --- |
| `ID, Name, Label` | Use a unique DOM `ID`, a form submission `Name`, and a visible `Label`. |
| `Value` | Initial or submitted multiline text. |
| `Rows` | Defaults to four visible rows. |
| `MaxLength, Placeholder` | Optional text length limit and input hint. |
| `Help, Error` | Optional help and error text linked to the field. `Error` marks the control invalid. |
| `Required, Disabled, Autofocus` | Set the corresponding native control attributes. |

## Example

Set up the example data in your handler.

```go
message := components.FieldData{
    ID: "message", Name: "message", Label: "Message",
    Rows: 6, MaxLength: 2000, Required: true,
    Value: submittedMessage, Error: fieldErrors["message"],
}
// Pass message as Data.Message.
```

```html
{{template "gojang/textarea" .Data.Message}}
```

## Usage

Keep the submitted text in `Value` when an HTMX validation response replaces the form. Render the textarea in the same form fragment for both initial display and retries.
