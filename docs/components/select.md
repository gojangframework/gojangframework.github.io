---
title: Select
---

import ComponentExample from '@site/src/components/ComponentPreview';

Use for choosing one or more values from a list of options.

## Live example

<ComponentExample id="select" />

[Open in the component gallery](/components#select)

## API

Use template `gojang/select`.

Pass `components.FieldData` from the [components package](../public-components.md).

| Field | Behavior |
| --- | --- |
| `ID, Name, Label` | Use a unique DOM `ID`, a form submission `Name`, and a visible `Label`. |
| `Options` | A slice of `components.Option`. Each option has `Label`, `Value`, `Selected`, and `Disabled`. |
| `Value` | The matching option is selected. Set this to the stored or submitted value for a single-select field. |
| `Multiple` | Allows several selections. Use the options’ `Selected` flags to represent the selected set. |
| `Help, Error` | Optional help and error text linked to the field. `Error` marks the control invalid. |
| `Required, Disabled, Autofocus` | Set the corresponding native control attributes. |

## Example

Set up the example data in your handler.

```go
status := components.FieldData{
    ID: "post-status", Name: "status", Label: "Status", Value: "draft",
    Options: []components.Option{
        {Label: "Draft", Value: "draft"},
        {Label: "Published", Value: "published"},
    },
}
// Pass status as Data.Status.
```

```html
{{template "gojang/select" .Data.Status}}
```

## Usage

Place the select inside a GET form when using it as a filter. For a multiple select, read all submitted values from `r.Form[fieldName]`. See [Pagination](./pagination.md) for retaining filters when moving between pages.
