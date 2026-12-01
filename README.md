# Monaco JSON Studio Single

**KeshavSoft · V14 · npm package `1.14.0`**

Generate a ready-to-run Monaco JSON Studio with Bootstrap 5 layout styling. Choose one of three presentation modes, select an output directory, and optionally provide the URL of the initial JSON document.

- **Single IDE** — one Monaco editor fills the workspace.
- **Split Render** — Monaco on the left and an output preview on the right.
- **New Tab** — edit in the studio and open the output page in a separate browser tab.

## Install / run

No global installation is required. Use `npx`:

```bash
npx monaco-json-studio-single@1.14.0 --help
```

## Quick start

```bash
npx monaco-json-studio-single@1.14.0 --type single --out ./studio-single
```

Open the generated `index.html` through a local HTTP server.

## CLI reference

```text
npx monaco-json-studio-single --type <single|split-render|new-tab> --out <folder> [--url <http-url>]
```

| Option | Required | Description |
|---|---:|---|
| `--type <type>` | Yes | Presentation: `single`, `split-render`, or `new-tab`. |
| `--out <folder>` | Yes | New output directory. The directory must not already exist. |
| `--url <url>` | No | Initial JSON source URL. Must be an absolute `http://` or `https://` URL. |
| `--help`, `-h` | No | Print CLI help. |

Options can be supplied in any order. Both `--out ./studio` and `--out=./studio` forms are accepted.

### 1. Single IDE

```bash
npx monaco-json-studio-single@1.14.0 --type single --out ./studio-single
```

Creates one Monaco editor with the studio header and footer.

### 2. Split Render (50/50)

```bash
npx monaco-json-studio-single@1.14.0 --type split-render --out ./studio-split --url https://example.com/form.json
```

Creates a two-column workspace: Monaco on the left and the preview region on the right. On smaller screens, Bootstrap's responsive grid stacks the columns.

### 3. New Tab

```bash
npx monaco-json-studio-single@1.14.0 --type new-tab --out ./studio-new-tab --url https://example.com/form.json
```

Creates the editor page and a separate `output.html` page. Use the Render control to open the output page in a new tab.

## Initial JSON URL

`--url` is optional. When supplied, it is configured as the initial JSON source for the generated studio. The browser fetches the URL when the studio loads; therefore:

- The URL must return JSON.
- The remote server must allow browser requests from the studio's origin (CORS).
- The generated studio needs network access to that URL.

The CLI validates that the URL is absolute and uses HTTP or HTTPS. It does not download the JSON at generation time.

## Generated files

The output directory contains `index.html`, `output.html`, and the required `css/`, `data/`, and `js/` assets. Keep the generated directory together; the HTML pages refer to assets using relative paths.

```text
studio-single/
├── index.html
├── output.html
├── css/
├── data/
└── js/
    ├── index.js
    ├── state.js
    ├── mode.js
    ├── body/
    ├── monaco/
    ├── footer/
    ├── events/
    └── render/
```

## Local development / test from a checkout

```bash
npm install
npm test

node bin/index.js --type single --out ./test-single
node bin/index.js --type split-render --out ./test-split
node bin/index.js --type new-tab --out ./test-new-tab
```

Serve the generated folder over HTTP (not `file://`). For example:

```bash
npx http-server ./test-single
```

Then open the local URL printed by your server.

## JavaScript API

The package also exposes a programmatic generator:

```js
import { createSingleStudio, OUTPUT_TYPES } from 'monaco-json-studio-single';

const outputFolder = createSingleStudio(
  'https://example.com/form.json', // initial JSON URL (or empty string)
  './my-studio',                   // output directory
  'split-render'                   // single | split-render | new-tab
);

console.log(outputFolder);
console.log(OUTPUT_TYPES);
```

Signature:

```js
createSingleStudio(fetchUrl, folderName, mode)
```

## Documentation

- [Documentation home](docs/index.html)
- [NPX / CLI usage](docs/npx-usage.html)
- [NPM / JavaScript API usage](docs/npm-usage.html)
- [Project story and architecture](docs/story.html)
- [Dependencies](docs/dependencies.html)
- [Examples](examples/v14/README.md)

## npm package

- [monaco-json-studio-single on npm](https://www.npmjs.com/package/monaco-json-studio-single)
- [Package versions](https://www.npmjs.com/package/monaco-json-studio-single?activeTab=versions)
- [GitHub repository](https://github.com/keshavsoft/monaco-json-studio-single)

> **Publishing note:** These documentation updates are in this ZIP. They do not publish a new npm version. The npm links point to the package page; V14 (`1.14.0`) is available through `npx` only if that version has been published to the registry.
