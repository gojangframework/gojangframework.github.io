---
title: Steps
---

import ComponentExample from '@site/src/components/ComponentPreview';

Use to show the current stage of a workflow such as signup, checkout, or publishing.

## Live example

<ComponentExample id="steps" />

[Open in the component gallery](/components#steps)

## API

Use template `gojang/steps`.

Pass `components.StepsData` from the [components package](../public-components.md).

| Field | Behavior |
| --- | --- |
| `Label` | Accessible name of the ordered list. |
| `Items` | Ordered `components.Step` values. Each item has a `Label`. Set `Current` on the active stage to emit `aria-current="step"`. |

## Example

Set up the example data in your handler.

```go
publishing := components.StepsData{
    Label: "Publishing progress",
    Items: []components.Step{
        {Label: "Draft"},
        {Label: "Review", Current: true},
        {Label: "Publish"},
    },
}
// Pass publishing as Data.PublishingSteps.
```

```html
{{template "gojang/steps" .Data.PublishingSteps}}
```

## Usage

The indicator shows the workflow state using an ordered list. Use a native link or submit button to advance the workflow, then render the updated current step in the page or HTMX fragment.
