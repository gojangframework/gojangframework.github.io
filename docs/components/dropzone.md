---
title: File Dropzone
---

import ComponentExample from '@site/src/components/ComponentPreview';

Let people drop files or select them with the native file picker.

## Live example

<ComponentExample id="dropzone" />

[Open in the component gallery](/components#dropzone)

## API

Use template `gojang/dropzone`.

Pass `components.FieldData` from the [components package](../public-components.md).

| Field | Behavior |
| --- | --- |
| `ID`, `Name`, `Label` | Use a unique ID, form field name, and visible label. |
| `Accept`, `Multiple` | Provide an optional comma-separated extension or MIME type list. Set Multiple to allow several files. |
| `Help`, `Error` | Give upload instructions or show a validation error. |
| `Required`, `Disabled` | Apply native form constraints to the file input. |

## Example

Set up the example data in your handler.

```go
data := components.FieldData{
    ID: "attachments", Name: "attachments", Label: "Attachments",
    Accept: ".pdf,image/*", Multiple: true, Help: "Drop PDFs or images here, or choose files.",
}
// Pass data as Data.FileDropzone.
```

```html
{{template "gojang/dropzone" .Data.FileDropzone}}
```

## Usage

Use multipart encoding for native and HTMX uploads. Check the file count, type, and size on the server. The [File Input reference](./file-input.md) shows multipart form markup.
