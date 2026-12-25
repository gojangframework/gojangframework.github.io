# Gojang documentation

This Docusaurus site documents Gojang v0.8.0. Start with the [release notes](docs/release-notes.md), [admin workspace guide](docs/admin-workspace.md), [roles and permissions guide](docs/authorization.md), [public component API](docs/public-components.md), or [website changelog](CHANGELOG.md).

## Local development

Use the Node.js version pinned in the [deployment workflow](.github/workflows/deploy_docs.yml) and install the locked dependencies.

```sh
npm ci
npm start
```

The dev site runs at [localhost:3000](http://localhost:3000/). Open the [visual component gallery](http://localhost:3000/components) or browse the HTMX UI Components section in the [docs sidebar](http://localhost:3000/docs).

```sh
npm run build
npm run serve
```

The GitHub Pages deployment workflow publishes the generated site. The site version in `package.json` drives the homepage’s Gojang version banner. Update the matching lockfile metadata with it.

## Refresh the visual component gallery

The gallery uses rendered Go templates and the app’s public CSS and JavaScript bundles. Check out the framework revision that the site documents. Run the exporter from that checkout and set the output path to this website’s snapshot directory. This example assumes the website is checked out beside the framework in a directory named gojangframework.github.io.

```sh
go run ./app/cmd/component-gallery -out ../gojangframework.github.io/static/component-gallery
```

Each example ID maps to an API page in `docs/components/`. The gallery and inline API previews share the exported examples. Include the regenerated snapshot with corresponding API changes and verify the website with `npm run build`.
