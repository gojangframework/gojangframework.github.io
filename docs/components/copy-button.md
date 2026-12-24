---
title: Copy Button
---

import ComponentExample from '@site/src/components/ComponentPreview';

Copy a reference, link, or other plain text and announce the result.

## Live example

<ComponentExample id="copy-button" />

[Open in the component gallery](/components#copy-button)

## API

Use template `gojang/copy-button`.

Pass `components.CopyButtonData` from the [components package](../public-components.md).

| Field | Behavior |
| --- | --- |
| `Text`, `Value` | Set the visible button label and the exact text to copy. |
| `SuccessText`, `ErrorText` | Override the text announced after a successful or failed copy. |

## Example

Set up the example data in your handler.

```go
data := components.CopyButtonData{
    Text: "Copy post reference", Value: "POST-1042", SuccessText: "Reference copied",
}
// Pass data as Data.CopyButton.
```

```html
{{template "gojang/copy-button" .Data.CopyButton}}
```

## Usage

The button appears when the Clipboard API is available, typically on HTTPS or localhost. Keep important values visible so people can still select and copy them manually.
