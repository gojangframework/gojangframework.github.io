---
title: Loading
---

import ComponentExample from '@site/src/components/ComponentPreview';

Use to show a status message while an HTMX request is in flight.

## Live example

<ComponentExample id="loading" />

[Open in the component gallery](/components#loading)

## API

Use template `gojang/loading`.

Pass `components.LoadingData` from the [components package](../public-components.md).

| Field | Behavior |
| --- | --- |
| `ID` | DOM ID to select from the requesting element’s `hx-indicator`. |
| `Text` | Status text, such as Loading posts. |

## Example

Set up the example data in your handler.

```go
activity := components.LoadingData{ID: "posts-loading", Text: "Loading posts"}
// Pass activity as Data.Loading.
```

```html
<button type="button" class="gj-button" hx-get="/posts/fragment" hx-target="#posts"
    hx-swap="innerHTML" hx-indicator="#posts-loading" hx-disable="this">
    Refresh posts
</button>
{{template "gojang/loading" .Data.Loading}}
<div id="posts"></div>
```

## Usage

HTMX adds `htmx-request` to the indicator during the request. Keep it outside the area being replaced if it should survive the swap. The spinner respects reduced-motion preferences. Use [Progress](./progress.md) when your app has a measured completion value.
