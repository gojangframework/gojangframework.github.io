---
title: Accordion
---

import ComponentExample from '@site/src/components/ComponentPreview';

Use for grouped disclosures such as FAQs. Each item has a visible question or summary and a text body.

## Live example

<ComponentExample id="accordion" />

[Open in the component gallery](/components#accordion)

## API

Use template `gojang/accordion`.

Pass `components.AccordionData` from the [components package](../public-components.md).

| Field | Behavior |
| --- | --- |
| `ID` | Group name for the native disclosures. Use a distinct name for each accordion so one item in each group can remain open. |
| `Items` | Ordered `components.DisclosureData` values. |
| `DisclosureData.ID, Label, Text, Open` | Optional DOM ID, visible summary, body text, and the initial open state. |

## Example

Set up the example data in your handler.

```go
faq := components.AccordionData{
    ID: "posting-faq",
    Items: []components.DisclosureData{
        {ID: "faq-edit", Label: "How do I edit a post?", Text: "Open your post and choose Edit.", Open: true},
        {ID: "faq-draft", Label: "Where are my drafts?", Text: "Filter posts by Draft."},
    },
}
// Pass faq as Data.FAQ.
```

```html
{{template "gojang/accordion" .Data.FAQ}}
```

## Usage

Enter or Space toggles a focused summary. The disclosures work without JavaScript. Supply at most one initially open item in a named group.
