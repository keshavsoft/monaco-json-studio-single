# Monaco JSON Studio Single

**V14 · npm package version 1.14.0**

Generate a Bootstrap 5 Monaco JSON Studio using a clear named-option CLI. Choose the presentation type, output folder, and optional initial JSON URL independently.

## Quick start

```bash
npx monaco-json-studio-single --help
npx monaco-json-studio-single --type single --out ./studio
```

## CLI contract

| Option | Required | Description |
|---|---:|---|
| `--type <type>` | Yes | `single`, `split-render`, or `new-tab`. |
| `--out <folder>` | Yes | Destination folder. It must not already exist. |
| `--url <url>` | No | Initial JSON source URL. Must be an absolute HTTP(S) URL. |
| `--help`, `-h` | No | Display usage and examples. |

Both `--type` and `--out` are required. `--url` is optional. Options can appear in any order and support `--key=value` syntax.

### Single IDE

```bash
npx monaco-json-studio-single --type single --out ./studio-single
```

### Split render (50/50)

```bash
npx monaco-json-studio-single --type split-render --out ./studio-split --url https://example.com/form.json
```

### New tab output

```bash
npx monaco-json-studio-single --type new-tab --out ./studio-new-tab --url https://example.com/form.json
```

The URL is optional in every mode. It configures the initial JSON source; the browser fetches it when the generated studio opens. The remote server must permit cross-origin access (CORS).

## New-tab Render behavior

The Render action opens `output.html` directly from the button interaction, then transfers the editor JSON through same-origin local storage and BroadcastChannel when available. If the browser blocks the popup, the studio reports that the user must allow pop-ups and click Render again.

## Output structure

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
    ├── events/
    ├── monaco/
    ├── body/
    ├── footer/
    └── render/
```

## Local testing before publishing

```bash
npm test
node bin/index.js --type single --out ./test-single
node bin/index.js --type split-render --out ./test-split
node bin/index.js --type new-tab --out ./test-new-tab
```

Serve a generated folder over HTTP (for example, with `npx http-server ./test-new-tab`) and open its `index.html`. Browser module loading and Monaco assets should be tested over HTTP rather than `file://`.

## JavaScript API

```js
import { createSingleStudio, OUTPUT_TYPES } from 'monaco-json-studio-single';

const outputFolder = createSingleStudio(
  'https://example.com/form.json',
  './my-studio',
  'split-render'
);

console.log(outputFolder, OUTPUT_TYPES);
```

The programmatic API retains its positional signature: `createSingleStudio(fetchUrl, folderName, mode)`.

## Documentation

- [CLI / npx usage](docs/npx-usage.html)
- [npm usage](docs/npm-usage.html)
- [Project story](docs/story.html)
- [Examples](examples/v14/README.md)

## Package

- Package: `monaco-json-studio-single`
- CLI: `monaco-json-studio-single`
- Version: `1.14.0`
- License: MIT
