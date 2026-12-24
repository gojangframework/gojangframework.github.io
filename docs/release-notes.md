---
id: release-notes
title: Release Notes
sidebar_label: Release Notes
description: See what changed in Gojang and how to adopt reusable public components.
---

# Release notes

## Gojang v0.6.1

The public component library now has 53 components. The 18 additions cover search and form controls, data display, and application actions.

- [Search and form controls](/components#search-and-form-controls) include Combobox, Date Picker, Search Input, File Dropzone, Range Slider, Input Group, Tag Input, Rating, and OTP Input.
- [Data and content](/components#data-and-content) include Empty State, Stats, Description List, Timeline, and Carousel.
- [Actions and overlays](/components#actions-and-overlays) include Popover, Button Group, Copy Button, and Command Palette.

Each addition has a live example and a [template reference](./public-components.md#component-reference) with Go data and usage details.

### Upgrading from v0.6.0

Deploy the v0.6.1 binary with the matching public templates and component assets. Continue using HTMX 4.0.2 and your existing database migrations.

## Gojang v0.6.0

### Public UI components

Build forms, navigation, content layouts, dialogs, and request feedback with named Go templates and typed data. Plain CSS and browser behavior ship in embedded assets loaded by the public layout. [Try the live examples](/components) or browse the [component API](./public-components.md).

### Public pages

The app homepage demonstrates a draft dialog and introduces the Airtable-style admin workspace with project grid and record drawer screenshots. Public posts use the shared dialog and form controls, and sign-in supports both native and HTMX submission. The component API and updated [AI skills](./ai-skills/overview.md) give agents documented templates to reuse.

### Upgrading

Deploy the v0.6.0 binary with the matching public layout and templates. The public layout loads `/static/components.css` and `/static/components.js` alongside the existing locally bundled HTMX 4.0.2. If you maintain a custom public layout, add those two asset links before adopting the new templates. Existing `table`, `renderers.TableData`, and `renderers.PaginationData` calls remain compatible. Continue with your existing database migration history.

See the [framework changelog](https://github.com/gojangframework/gojang/blob/main/CHANGELOG.md) for earlier releases.
