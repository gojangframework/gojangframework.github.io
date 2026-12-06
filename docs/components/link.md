---
title: Link
---

import ComponentExample from '@site/src/components/ComponentPreview';

Use to navigate to a page, another site, or a section of the current page.

## Live example

<ComponentExample id="link" />

[Open in the component gallery](/components#link)

## API

Use template `gojang/link`.

Pass `components.LinkData` from the [components package](../public-components.md).

| Field | Behavior |
| --- | --- |
| `Text` | Visible link label. |
| `URL` | Destination used as the native `href`. |
| `Current` | Adds `aria-current="page"` and marks the current route visually. |

## Example

Set up the example data in your handler.

```go
posts := components.LinkData{Text: "Posts", URL: "/posts", Current: true}
// Pass posts as Data.PostsLink.
```

```html
{{template "gojang/link" .Data.PostsLink}}
```

## Usage

Ordinary links remain usable without JavaScript. To enhance a group of links, configure scoped `hx-boost:inherited` on the surrounding markup and keep valid URLs. Use [Button](./button.md) for actions that do not navigate.
