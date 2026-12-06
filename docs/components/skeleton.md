---
title: Skeleton
---

import ComponentExample from '@site/src/components/ComponentPreview';

Use as a visual placeholder before deferred content arrives.

## Live example

<ComponentExample id="skeleton" />

[Open in the component gallery](/components#skeleton)

## API

Use template `gojang/skeleton`.

This template takes no component data. Pass the current template context when calling it.


## Example

```html
<section id="project-list" aria-label="Projects" aria-busy="true"
    hx-get="/projects/fragment" hx-trigger="load" hx-target="this" hx-swap="outerHTML">
    <p role="status">Loading projects</p>
    {{template "gojang/skeleton" .}}
</section>
```

## Usage

The skeleton is hidden from assistive technology. Give the surrounding region its own loading text and busy state. In this example, the response replaces the wrapper with a populated `section` using the same ID and clears the busy state. Use [Loading](./loading.md) for a compact request indicator beside a button.
