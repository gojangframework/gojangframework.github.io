---
title: File Input
---

import ComponentExample from '@site/src/components/ComponentPreview';

Use for selecting files to upload with a form.

## Live example

<ComponentExample id="file-input" />

[Open in the component gallery](/components#file-input)

## API

Use template `gojang/file-input`.

Pass `components.FieldData` from the [components package](../public-components.md).

| Field | Behavior |
| --- | --- |
| `ID, Name, Label` | Use a unique DOM `ID`, a form submission `Name`, and a visible `Label`. |
| `Accept` | Optional browser picker hint such as `image/*` or `.pdf`. |
| `Multiple` | Allows selection of more than one file. |
| `Help, Error` | Optional help and error text linked to the field. `Error` marks the control invalid. |
| `Required, Disabled, Autofocus` | Set the corresponding native control attributes. |

## Example

Set up the example data in your handler.

```go
attachments := components.FieldData{
    ID: "attachments", Name: "attachments", Label: "Attachments",
    Accept: ".pdf,image/*", Multiple: true,
    Help: "Choose PDFs or images.",
}
// Pass attachments as Data.Attachments.
```

```html
<form action="/attachments" method="post" enctype="multipart/form-data"
    hx-post="/attachments" hx-encoding="multipart/form-data" hx-target="#upload-result">
    <input type="hidden" name="csrf_token" value="{{.CSRFToken}}">
    {{template "gojang/file-input" .Data.Attachments}}
    <button type="submit" class="gj-button">Upload</button>
</form>
<div id="upload-result"></div>
```

## Usage

Set multipart encoding for both native and HTMX submissions. Validate file type and size in the upload handler. If a validation response replaces the file input, the user will need to select the files again.
