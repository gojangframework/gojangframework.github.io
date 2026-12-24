---
title: Tag Input
---

import ComponentExample from '@site/src/components/ComponentPreview';

Edit a list of short labels such as categories or search keywords.

## Live example

<ComponentExample id="tag-input" />

[Open in the component gallery](/components#tag-input)

## API

Use template `gojang/tag-input`.

Pass `components.TagInputData` from the [components package](../public-components.md).

| Field | Behavior |
| --- | --- |
| Field | Provide a unique ID, name, label, and optional placeholder, help, or error. Separate initial tags in Value with newlines. |
| `AddLabel`, `RemoveLabel` | Override the Add button text and the accessible prefix for each Remove button. |

## Example

Set up the example data in your handler.

```go
data := components.TagInputData{
    Field: components.FieldData{
        ID: "tags", Name: "tags", Label: "Post tags",
        Value: "go\nhtmx", Help: "Add one tag at a time.",
    },
}
// Pass data as Data.TagInput.
```

```html
{{template "gojang/tag-input" .Data.TagInput}}
```

## Usage

Use Enter or the Add button to turn the current entry into a removable tag. The field submits one newline-delimited string. Without JavaScript it renders as a textarea, where the user can enter one tag per line.
