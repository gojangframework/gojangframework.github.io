---
title: Progress
---

import ComponentExample from '@site/src/components/ComponentPreview';

Use to show measurable completion or a task whose total is still unknown.

## Live example

<ComponentExample id="progress" />

[Open in the component gallery](/components#progress)

## API

Use template `gojang/progress`.

Pass `components.ProgressData` from the [components package](../public-components.md).

| Field | Behavior |
| --- | --- |
| `ID, Label` | Unique control ID and visible label linked to the native progress element. |
| `Max` | Positive maximum for measured progress. The native default is one when omitted. |
| `Value` | Pointer to a `float64`. Pass a pointer even for zero. A nil pointer renders indeterminate progress. |

## Example

Set up the example data in your handler.

```go
value := 65.0
upload := components.ProgressData{
    ID: "upload-progress", Label: "Upload progress", Max: 100, Value: &value,
}
// Pass upload as Data.Upload.
```

```html
<div id="upload-status">
    {{template "gojang/progress" .Data.Upload}}
</div>
```

## Usage

When the server tracks a background task, refresh the wrapping region with a fragment containing the latest measured value. For a plain pending HTMX request, use [Loading](./loading.md). The progress component displays the values supplied by the app.
