# Monaco JSON Studio Single

V6 creates one Monaco editor pane from an optional initial fetch URL and an output folder.

## Use with NPM

```bash
npm install monaco-json-studio-single
```

```js
import { createSingleStudio } from 'monaco-json-studio-single';

const folderPath = createSingleStudio(
  'https://example.com/data.json',
  './my-json-studio'
);
```

The URL defaults to an empty value. The folder defaults to `./monaco-json-studio-single`. If that folder already exists, generation stops before writing files.

## Use with NPX

```bash
npx monaco-json-studio-single
npx monaco-json-studio-single https://example.com/data.json
npx monaco-json-studio-single https://example.com/data.json ./my-json-studio
```

The first input is the initial fetch URL; the second is the output folder. The studio keeps the file picker, cursor footer, Render button, and preview synchronization from V5.

The generated editor fetches the URL in the browser. A remote server must allow that request through CORS.

## Shared generation code

Single V6 uses `monaco-json-studio-base` for output folder checks, directory creation, and generated file copying. During local development it uses the sibling repository through a `file:` dependency. Publish the base package and replace that local dependency before publishing Single V6.

## Example

See [examples/README.md](examples/README.md) for a runnable JavaScript API example.
