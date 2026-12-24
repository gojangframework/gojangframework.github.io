---
title: Description List
---

import ComponentExample from '@site/src/components/ComponentPreview';

Show labelled details for a record, profile, or order.

## Live example

<ComponentExample id="description-list" />

[Open in the component gallery](/components#description-list)

## API

Use template `gojang/description-list`.

Pass a slice of `components.DescriptionItem` values from the [components package](../public-components.md).

| Field | Behavior |
| --- | --- |
| `Term` | The label for a detail. |
| `Detail` | The associated value or explanation. |

## Example

Set up the example data in your handler.

```go
data := []components.DescriptionItem{
    {Term: "Owner", Detail: "Mina Park"},
    {Term: "Billing cycle", Detail: "Monthly"},
}
// Pass data as Data.DescriptionList.
```

```html
{{template "gojang/description-list" .Data.DescriptionList}}
```

## Usage

Use short labels and format each detail for display before passing it to the template. The rendered markup uses a semantic description list.
