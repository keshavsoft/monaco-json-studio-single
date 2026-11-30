# Monaco JSON Studio Single

**V8 · npm package version 1.8.0**

Monaco JSON Studio Single generates a ready-to-open, single-editor JSON workspace. V8 gives the CLI one clear contract: choose an output directory with `--out`, optionally choose a presentation with `--type`, and optionally provide an initial JSON URL with `--url`.

The CLI uses named options rather than positional arguments. This removes the need for empty-string placeholders and prevents a URL from accidentally being interpreted as an output directory.

## Quick start

```bash
# Display the complete help guide
npx monaco-json-studio-single

# Or request help explicitly
npx monaco-json-studio-single --help

# Generate the default JSON studio
npx monaco-json-studio-single --out ./my-json-studio
```

## CLI options

| Option | Required | Default | Description |
| --- | --- | --- | --- |
| `--out <directory>` | Yes | — | Directory where the studio will be generated. The destination must not already exist. |
| `--type <type>` | No | `json` | Studio presentation: `json`, `split-render`, or `new-window`. |
| `--url <url>` | No | Empty | Absolute HTTP or HTTPS URL for the initial JSON document. |
| `--help`, `-h` | No | — | Print the CLI help guide. Invoking the CLI without arguments also prints help. |

Options can be supplied in any order and support both separated and equals forms:

```bash
--out ./my-studio
--out=./my-studio
--type split-render
--type=split-render
--url https://example.com/data.json
--url=https://example.com/data.json
```

## Output types

| Type | Generated experience |
| --- | --- |
| `json` | One-pane Monaco JSON editor. This is the default. |
| `split-render` | Monaco editor alongside an output preview. |
| `new-window` | Monaco editor plus a separate `output.html` page. |

## Examples

```bash
# Default one-pane editor
npx monaco-json-studio-single --out ./examples/v8/json

# Editor with a side-by-side preview
npx monaco-json-studio-single --out ./examples/v8/split-render --type split-render

# Editor with a separate output page
npx monaco-json-studio-single --out ./examples/v8/new-window --type new-window

# Start with a remote JSON document
npx monaco-json-studio-single --out ./remote-json --url https://example.com/data.json

# Combine presentation and initial URL
npx monaco-json-studio-single --out ./remote-window --type new-window --url https://example.com/data.json
```

## Validation and safety rules

The CLI validates all supplied options before generating files. It rejects:

- A missing or empty `--out` value.
- An unknown option or an option supplied more than once.
- An option without its value.
- An unsupported `--type` value.
- A malformed URL or a URL that does not use `http://` or `https://`.
- An output destination that already exists. Existing files are not overwritten.

On an error, the CLI prints the reason and points to `--help`.

### Initial URL and CORS

The URL is configured as the studio's initial JSON source. The generated studio loads it in the browser; the remote server must permit the browser request through CORS. A valid URL does not guarantee that the remote server will allow the request.

## npm / JavaScript API

Install the package in a Node.js ESM project:

```bash
npm install monaco-json-studio-single
```

Use the programmatic API:

```js
import { createSingleStudio, OUTPUT_TYPES } from 'monaco-json-studio-single';

const folderPath = createSingleStudio(
  'https://example.com/data.json',
  './my-json-studio',
  'split-render'
);

console.log(folderPath);
console.log(OUTPUT_TYPES);
```

The JavaScript API is separate from the CLI interface. Its existing positional signature remains:

```js
createSingleStudio(fetchUrl, folderName, outputType);
```

Defaults are an empty `fetchUrl`, the package's default folder name, and `json` output. The named CLI flags do not change this programmatic API.

## Documentation

- [Project story](docs/story.html)
- [CLI / npx guide](docs/npx-usage.html)
- [npm API guide](docs/npm-usage.html)
- [Output types](docs/json.html), [split-render](docs/split-render.html), and [new-window](docs/new-window.html)
- [Dependencies](docs/dependencies.html)

## Package details

- Package: `monaco-json-studio-single`
- CLI: `monaco-json-studio-single`
- Project generation: V8
- Package version: `1.8.0`
- License: MIT
