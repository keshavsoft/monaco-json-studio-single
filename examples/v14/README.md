# V14 examples

These examples use the V14 named-option CLI. Run them from the package root.

## Generate all three layouts

```bash
npx monaco-json-studio-single@1.14.0 --type single --out ./examples/v14/output-single

npx monaco-json-studio-single@1.14.0 --type split-render --out ./examples/v14/output-split --url https://example.com/form.json

npx monaco-json-studio-single@1.14.0 --type new-tab --out ./examples/v14/output-new-tab --url https://example.com/form.json
```

`--url` is optional in every mode. If provided, it becomes the initial JSON source URL configured in the generated studio. The browser fetches it at runtime; the server must permit CORS requests and return JSON.

## Test from the source checkout

```bash
npm install
npm test

node bin/index.js --type single --out ./examples/v14/local-single
node bin/index.js --type split-render --out ./examples/v14/local-split
node bin/index.js --type new-tab --out ./examples/v14/local-new-tab
```

Serve each generated directory over HTTP before opening it in the browser.

## More information

- [Project README](../../README.md)
- [CLI guide](../../docs/npx-usage.html)
- [NPM / API guide](../../docs/npm-usage.html)
- [npm package page](https://www.npmjs.com/package/monaco-json-studio-single)
