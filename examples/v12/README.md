# V12 · Bootstrap 5 example

Generate all three layouts:

```bash
node examples/v12/create-single-studio.mjs
```

Or use the CLI:

```bash
npx monaco-json-studio-single "" ./studio-single single
npx monaco-json-studio-single "" ./studio-split split-render
npx monaco-json-studio-single "" ./studio-new-tab new-tab
```

Bootstrap 5.3.3 is loaded from jsDelivr. Bootstrap utility/grid classes provide the page layout; the small `bootstrap-layout.css` file only sizes Monaco's editor surface.
