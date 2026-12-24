---
title: Command Palette
---

import ComponentExample from '@site/src/components/ComponentPreview';

Give users keyboard access to a searchable list of navigation links.

## Live example

<ComponentExample id="command-palette" />

[Open in the component gallery](/components#command-palette)

## API

Use template `gojang/command-palette`.

Pass `components.CommandPaletteData` from the [components package](../public-components.md).

| Field | Behavior |
| --- | --- |
| `ID`, `OpenLabel`, `Title`, `CloseLabel` | Provide a unique dialog ID and labels for the opener, dialog, and close control. |
| `SearchLabel`, `NoResults` | Set the search field label and optional no-results message. |
| `Links` | Provide a slice of LinkData values to search locally. |
| `Shortcut` | Enable Ctrl+K or Command+K on one palette per page. |

## Example

Set up the example data in your handler.

```go
data := components.CommandPaletteData{
    ID: "commands", OpenLabel: "Open commands", Title: "Project commands",
    CloseLabel: "Close commands", SearchLabel: "Find a command", Shortcut: true,
    Links: []components.LinkData{
        {Text: "Open projects", URL: "/projects"},
        {Text: "Find an article", URL: "/articles"},
    },
}
// Pass data as Data.CommandPalette.
```

```html
{{template "gojang/command-palette" .Data.CommandPalette}}
```

## Usage

Use the arrow keys to move to results. Enter from the search field opens the first match. Escape closes the dialog and returns focus to the opener.
