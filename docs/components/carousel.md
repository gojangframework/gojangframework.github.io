---
title: Carousel
---

import ComponentExample from '@site/src/components/ComponentPreview';

Present a small sequence of images or text panels with Previous and Next controls.

## Live example

<ComponentExample id="carousel" />

[Open in the component gallery](/components#carousel)

## API

Use template `gojang/carousel`.

Pass `components.CarouselData` from the [components package](../public-components.md).

| Field | Behavior |
| --- | --- |
| `ID`, `Label` | Set a unique section ID and a label that describes the slide collection. |
| `PrevLabel`, `NextLabel` | Override the previous and next button labels. |
| `Slides` | Pass CarouselSlide values with optional ImageURL, ImageAlt, Title, and Text. |

## Example

Set up the example data in your handler.

```go
data := components.CarouselData{
    ID: "guides", Label: "Featured guides",
    Slides: []components.CarouselSlide{
        {Title: "Build your first page", Text: "Add a route and render a Go template."},
        {Title: "Add HTMX", Text: "Update a results region without leaving the page."},
    },
}
// Pass data as Data.Carousel.
```

```html
{{template "gojang/carousel" .Data.Carousel}}
```

## Usage

Navigation wraps from the last slide to the first. It advances only when requested. All slides remain readable when JavaScript is disabled.
