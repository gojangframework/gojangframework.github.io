---
title: Toast
---

import ComponentExample from '@site/src/components/ComponentPreview';

Use for a dismissible message after an action, such as saving or publishing a post.

## Live example

<ComponentExample id="toast" />

[Open in the component gallery](/components#toast)

## API

Use template `gojang/toast`.

Pass `components.ToastData` from the [components package](../public-components.md).

| Field | Behavior |
| --- | --- |
| `Text` | Visible message. |
| `Variant` | Default informational style. Use `success`, `warning`, or `error`. Errors use the alert role. |
| `DismissLabel` | Visible label of the dismiss button. |

## Example

Set up the example data in your handler.

```go
notice := components.ToastData{
    Text: "Post saved.", Variant: "success", DismissLabel: "Dismiss",
}
// Pass notice as Data.Toast.
```

```html
<hx-partial hx-target="#notifications" hx-swap="innerHTML">
    {{template "gojang/toast" .Data.Toast}}
</hx-partial>
```

## Usage

Give the page a stable `<div id="notifications"></div>` and return the example partial after a successful HTMX mutation. The component’s JavaScript removes the toast when dismissed. Use [Alert](./alert.md) for feedback that should stay inline.
