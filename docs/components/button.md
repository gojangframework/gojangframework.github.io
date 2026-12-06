---
title: Button
---

import ComponentExample from '@site/src/components/ComponentPreview';

Use for a form submission or a browser action such as opening a dialog.

## Live example

<ComponentExample id="button" />

[Open in the component gallery](/components#button)

## API

Use template `gojang/button`.

Pass `components.ButtonData` from the [components package](../public-components.md).

| Field | Behavior |
| --- | --- |
| `Text` | Visible button label. |
| `Type` | Defaults to `button`. Set `submit` to submit the enclosing form. |
| `Variant` | Leave empty for the primary style, or use `secondary` or `danger`. |
| `ID, Name, Value` | Optional DOM ID and submitter name and value. The template emits `value` when `Name` is set. |
| `Disabled` | Prevents activation. |
| `OpenDialog` | DOM ID of the dialog or drawer to open, without a leading `#`. |

## Example

Set up the example data in your handler.

```go
save := components.ButtonData{Text: "Save post", Type: "submit"}
cancel := components.ButtonData{Text: "Reset", Type: "reset", Variant: "secondary"}
// Pass save as Data.Save and cancel as Data.Cancel.
```

```html
<div class="gj-actions">
    {{template "gojang/button" .Data.Save}}
    {{template "gojang/button" .Data.Cancel}}
</div>
```

## Usage

For HTMX submissions, put `hx-post` and `hx-target` on the enclosing form. For a standalone request button, use native `<button>` markup with the `gj-button` class and place HTMX attributes on that element. See [Modal](./modal.md) for dialog openers.
