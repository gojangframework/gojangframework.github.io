---
title: Timeline
---

import ComponentExample from '@site/src/components/ComponentPreview';

Show dated events such as an order history or an activity log.

## Live example

<ComponentExample id="timeline" />

[Open in the component gallery](/components#timeline)

## API

Use template `gojang/timeline`.

Pass `components.TimelineData` from the [components package](../public-components.md).

| Field | Behavior |
| --- | --- |
| `Label` | An optional accessible name for the timeline. |
| `Items` | A slice of TimelineItem values. Give each item a Title and optional Text, Time, and DateTime. |

## Example

Set up the example data in your handler.

```go
data := components.TimelineData{
    Label: "Order history",
    Items: []components.TimelineItem{
        {Title: "Order confirmed", Time: "Jan 10", DateTime: "2027-01-10"},
        {Title: "Order shipped", Time: "Jan 12", DateTime: "2027-01-12"},
    },
}
// Pass data as Data.Timeline.
```

```html
{{template "gojang/timeline" .Data.Timeline}}
```

## Usage

Pass events in the order you want to display them. Use Time for the visible label and DateTime for a machine-readable date or timestamp.
