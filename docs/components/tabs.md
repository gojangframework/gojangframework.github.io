---
title: Tabs
---

import ComponentExample from '@site/src/components/ComponentPreview';

Use to switch among related panels in the same part of a page.

## Live example

<ComponentExample id="tabs" />

[Open in the component gallery](/components#tabs)

## API

Use template `gojang/tabs`.

Pass `components.TabsData` from the [components package](../public-components.md).

| Field | Behavior |
| --- | --- |
| `ID` | Unique prefix for the generated tab and panel IDs. |
| `Label` | Accessible name of the tab list. |
| `Items` | Ordered `components.Tab` values, each with a `Label` for the control and `Text` for the panel. |

## Example

Set up the example data in your handler.

```go
account := components.TabsData{
    ID: "account-tabs", Label: "Account sections",
    Items: []components.Tab{
        {Label: "Details", Text: "Manage your profile."},
        {Label: "Activity", Text: "No recent activity."},
    },
}
// Pass account as Data.AccountTabs.
```

```html
{{template "gojang/tabs" .Data.AccountTabs}}
```

## Usage

Left and Right arrows, Home, and End move focus. Enter or Space activates the focused tab. Without JavaScript, the links navigate to panels that remain visible. Keep the tab and panel IDs stable when replacing their content with HTMX.

## Custom panel markup

Use the same data attributes with your own HTML when panels contain images, forms, or other components. Give every tab link an ID and set its fragment URL to the matching panel ID.

```html
<div class="gj-tabs" data-gojang-tabs>
    <div class="gj-tabs__links" data-gojang-tablist aria-label="Project views">
        <a id="summary-tab" href="#summary-panel" data-gojang-tab>Summary</a>
        <a id="activity-tab" href="#activity-panel" data-gojang-tab>Activity</a>
    </div>
    <section id="summary-panel" data-gojang-panel>
        {{template "gojang/table" .Data.Summary}}
    </section>
    <section id="activity-panel" data-gojang-panel>
        {{template "gojang/list" .Data.Activity}}
    </section>
</div>
```
