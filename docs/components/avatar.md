---
title: Avatar
---

import ComponentExample from '@site/src/components/ComponentPreview';

Use to identify an author or account with a portrait or initials.

## Live example

<ComponentExample id="avatar" />

[Open in the component gallery](/components#avatar)

## API

Use template `gojang/avatar`.

Pass `components.AvatarData` from the [components package](../public-components.md).

| Field | Behavior |
| --- | --- |
| `Name` | Accessible name of the avatar. |
| `Initials` | Displayed fallback. Defaults to `?`. |
| `ImageURL` | Optional portrait URL. The component displays the fallback when the image fails. |

## Example

Set up the example data in your handler.

```go
author := components.AvatarData{
    Name: "Mina Park", Initials: "MP", ImageURL: "/static/images/mina.png",
}
// Pass author as Data.Author.
```

```html
{{template "gojang/avatar" .Data.Author}}
```

## Usage

You can leave `ImageURL` empty for an initials-only avatar. Pass the name even when the image is unavailable.
