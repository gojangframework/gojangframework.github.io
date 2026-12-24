---
title: OTP Input
---

import ComponentExample from '@site/src/components/ComponentPreview';

Accept a numeric one-time code in a single field that supports paste and autofill.

## Live example

<ComponentExample id="otp-input" />

[Open in the component gallery](/components#otp-input)

## API

Use template `gojang/otp-input`.

Pass `components.FieldData` from the [components package](../public-components.md).

| Field | Behavior |
| --- | --- |
| `ID`, `Name`, `Label` | Set a unique field ID, submission name, and visible label. |
| `MaxLength` | Set the maximum number of characters. |
| `Help`, `Error`, `Required`, `Disabled` | Provide instructions or validation feedback and set native control state. |

## Example

Set up the example data in your handler.

```go
data := components.FieldData{
    ID: "verification", Name: "code", Label: "Verification code",
    Required: true, MaxLength: 6, Help: "Enter the six digits in your email.",
}
// Pass data as Data.OTPInput.
```

```html
{{template "gojang/otp-input" .Data.OTPInput}}
```

## Usage

Read the submitted code as text to preserve leading zeros. Validate the exact length and code on the server.
