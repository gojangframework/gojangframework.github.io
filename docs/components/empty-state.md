---
title: Empty State
---

import ComponentExample from '@site/src/components/ComponentPreview';

Explain why a list or workspace has no content and help the user decide what to do next.

## Live example

<ComponentExample id="empty-state" />

[Open in the component gallery](/components#empty-state)

## API

Use template `gojang/empty-state`.

Pass `components.EmptyStateData` from the [components package](../public-components.md).

| Field | Behavior |
| --- | --- |
| `Title`, `Text` | State what is empty and optionally give a short explanation. |
| `Action` | Optional pointer to a LinkData value with the label and URL of the next action. |

## Example

Set up the example data in your handler.

```go
data := components.EmptyStateData{
    Title: "No drafts yet", Text: "Start a draft to collect your ideas.",
    Action: &components.LinkData{Text: "Write a draft", URL: "/posts/new"},
}
// Pass data as Data.EmptyState.
```

```html
{{template "gojang/empty-state" .Data.EmptyState}}
```

## Usage

Render it inside the same results region that would display records. For filtered results, offer an action that clears or adjusts the filters when that would help.
