---
title: Modal
---

import ComponentExample from '@site/src/components/ComponentPreview';

Use for a short task that needs focus, such as reviewing a confirmation or editing a record without leaving the page.

## Live example

<ComponentExample id="modal" />

[Open in the component gallery](/components#modal)

## API

Use template `gojang/modal`.

Pass `components.ModalData` from the [components package](../public-components.md).

| Field | Behavior |
| --- | --- |
| `ID, Title` | Unique dialog ID and accessible title. |
| `Text, CloseLabel` | Body text and close button label for a static dialog. |
| `ContentID` | Optional unique ID for an HTMX-loaded dialog body. Provide the visible heading and close button in the fragment. |
| `FocusFallback` | Optional element ID to focus when the opener is gone. |
| `ManagedEditor` | Set only for integration with Gojang’s existing revision-aware editor, as used by public posts. |

## Example

Set up the example data in your handler.

```go
preview := components.ModalData{
    ID: "draft-preview", Title: "Release notes",
    Text: "This draft is visible only in the editor.", CloseLabel: "Close preview",
}
opener := components.ButtonData{Text: "Preview draft", OpenDialog: "draft-preview"}
// Pass preview as Data.Preview and opener as Data.OpenPreview.
```

```html
{{template "gojang/button" .Data.OpenPreview}}
{{template "gojang/modal" .Data.Preview}}
```

## Usage

The native dialog contains focus while open. Close with Escape or an element marked `data-gojang-close`. Focus returns to the opener when it is still available.

## Load a dialog body with HTMX

For a dialog rendered with `components.ModalData{ID: "account-editor", Title: "Edit email", ContentID: "account-editor-body"}`, target that content ID in the opener.

```html
<button class="gj-button" type="button" hx-get="/account/email/dialog"
    hx-target="#account-editor-body" hx-swap="innerHTML" hx-sync="#account-editor-body:replace">
    Edit email
</button>
{{template "gojang/modal" .Data.EmailEditor}}
```

Render `gojang/modal/header` with `components.ModalHeadingData{ID: "account-editor-title", Title: "Edit email", CloseLabel: "Close"}` at the start of the returned fragment. Keep the dialog body in place on HTTP 422 and replace its contents with the invalid form. On success, an empty `<hx-partial hx-target="#account-editor-body" hx-swap="innerHTML"></hx-partial>` clears the body and closes the dialog.
