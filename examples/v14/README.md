# V14 CLI examples

Generate one of the three layouts from the package root:

```bash
npx monaco-json-studio-single --type single --out ./examples/v14/output-single
npx monaco-json-studio-single --type split-render --out ./examples/v14/output-split --url https://example.com/form.json
npx monaco-json-studio-single --type new-tab --out ./examples/v14/output-new-tab --url https://example.com/form.json
```

The URL is optional. When supplied, it becomes the initial JSON source configured in the generated editor. The remote server must allow browser access through CORS.

For local package testing before publishing:

```bash
node bin/index.js --type single --out ./examples/v14/output-single
```
