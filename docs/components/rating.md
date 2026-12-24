---
title: Rating
---

import ComponentExample from '@site/src/components/ComponentPreview';

Collect a single rating using native radio buttons.

## Live example

<ComponentExample id="rating" />

[Open in the component gallery](/components#rating)

## API

Use template `gojang/rating`.

Pass `components.RatingData` from the [components package](../public-components.md).

| Field | Behavior |
| --- | --- |
| `ID`, `Name`, `Label` | Provide an ID prefix, a shared submission name, and a fieldset legend. |
| `Options` | Provide labelled Option values. Mark one Selected to set the initial rating. |
| `Required`, `Disabled` | Apply native constraints to the group. |

## Example

Set up the example data in your handler.

```go
data := components.RatingData{
    ID: "helpful", Name: "helpful", Label: "Was this guide helpful?",
    Options: []components.Option{
        {Label: "Not helpful", Value: "1"},
        {Label: "Somewhat helpful", Value: "2"},
        {Label: "Very helpful", Value: "3"},
    },
}
// Pass data as Data.Rating.
```

```html
{{template "gojang/rating" .Data.Rating}}
```

## Usage

Give the scale enough context that users can interpret every option. Validate that the submitted rating belongs to the allowed values.
