---
title: Fieldset
---

import ComponentExample from '@site/src/components/ComponentPreview';

Use to give related form controls a shared, visible legend.

## Live example

<ComponentExample id="fieldset" />

[Open in the component gallery](/components#fieldset)

## API

Use template `gojang/fieldset`.

Pass `components.FieldsetData` from the [components package](../public-components.md).

| Field | Behavior |
| --- | --- |
| `Legend` | Visible text describing the group. |
| `Checkboxes` | Checkbox fields rendered before radios. |
| `Radios` | Radio fields rendered after checkboxes. Use matching names for mutually exclusive options. |

## Example

Set up the example data in your handler.

```go
notifications := components.FieldsetData{
    Legend: "Notifications",
    Checkboxes: []components.FieldData{
        {ID: "replies", Name: "replies", Label: "Replies", Checked: true},
        {ID: "digest", Name: "digest", Label: "Weekly digest"},
    },
}
// Pass notifications as Data.Notifications.
```

```html
{{template "gojang/fieldset" .Data.Notifications}}
```

## Usage

Use `gojang/fieldset/start` with a legend string and `gojang/fieldset/end` when the group contains other controls or needs a custom order. Put validation help on the relevant individual fields.

## Custom field group

```html
{{template "gojang/fieldset/start" "Contact details"}}
    {{template "gojang/text-input" .Data.Email}}
    {{template "gojang/select" .Data.Topic}}
{{template "gojang/fieldset/end" .}}
```
