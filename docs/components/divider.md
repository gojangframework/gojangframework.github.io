---
title: Divider
---

import ComponentExample from '@site/src/components/ComponentPreview';

Use to separate related sections with a semantic horizontal rule.

## Live example

<ComponentExample id="divider" />

[Open in the component gallery](/components#divider)

## API

Use template `gojang/divider`.

This template takes no component data. Pass the current template context when calling it.


## Example

```html
<section aria-label="Account settings">
    <h2>Profile</h2>
    <p>Set the name displayed on your posts.</p>
    {{template "gojang/divider" .}}
    <h2>Notifications</h2>
    <p>Choose which updates to receive.</p>
</section>
```

## Usage

Use headings to describe sections and the divider to make the boundary visible. The component needs neither JavaScript nor an HTMX request.
