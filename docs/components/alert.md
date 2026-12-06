---
title: Alert
---

import ComponentExample from '@site/src/components/ComponentPreview';

Use for inline feedback that belongs near the affected form, list, or action.

## Live example

<ComponentExample id="alert" />

[Open in the component gallery](/components#alert)

## API

Use template `gojang/alert`.

Pass `components.NoticeData` from the [components package](../public-components.md).

| Field | Behavior |
| --- | --- |
| `Text` | Visible message. An empty message renders nothing. |
| `Variant` | Default informational style. Use `success`, `warning`, or `error`. Error uses the alert role, while other variants use status. |

## Example

Set up the example data in your handler.

```go
notice := components.NoticeData{
    Text: "Enter a title before saving your post.",
    Variant: "error",
}
// Pass notice as Data.FormNotice.
```

```html
<div id="post-form-status">
    {{template "gojang/alert" .Data.FormNotice}}
</div>
```

## Usage

Render the alert with the form fragment after server validation. Use field errors on the individual controls as well when the user needs to know which inputs to correct. Use [Toast](./toast.md) for dismissible feedback that sits outside the form layout.
