---
title: Stats
---

import ComponentExample from '@site/src/components/ComponentPreview';

Display a small set of related metrics in a responsive grid.

## Live example

<ComponentExample id="stats" />

[Open in the component gallery](/components#stats)

## API

Use template `gojang/stats`.

Pass `components.StatsData` from the [components package](../public-components.md).

| Field | Behavior |
| --- | --- |
| `Label` | Optional accessible name for the group. |
| `Items` | Provide a slice of Stat values with a Label, a formatted Value, and optional Detail text. |

## Example

Set up the example data in your handler.

```go
data := components.StatsData{
    Label: "Publishing activity",
    Items: []components.Stat{
        {Label: "Published posts", Value: "128", Detail: "12 this month"},
        {Label: "Subscribers", Value: "2,416", Detail: "84 new this month"},
    },
}
// Pass data as Data.Stats.
```

```html
{{template "gojang/stats" .Data.Stats}}
```

## Usage

Format values in your handler. Include a unit or reporting period wherever a number would be ambiguous.
