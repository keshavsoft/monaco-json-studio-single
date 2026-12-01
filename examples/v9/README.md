# Monaco JSON Studio Single — V9 experiment

This experiment creates a single Monaco authoring page with a header, a Monaco-only body, and a footer. The **Render** action opens a separate plain HTML output page.

## Build

This experimental workspace expects the sibling folders `monaco-json-studio-single/` and `json-to-html-zero/`. Install the Monaco project's existing dependencies, then run:

```bash
node examples/v9/create-single-studio.mjs
```

The generated folder contains `index.html` and `output.html`.

## Renderer integration point

The output page receives the JSON. To connect the separate JSON-to-DOM project, load its browser bundle on `output.html` and expose this small adapter:

```js
window.renderJsonToDom = (json, container) => {
  // Call the actual JSON-to-DOM library API here.
};
```

The JSON-to-DOM package was not part of these two uploads, so its real API is intentionally not guessed. Until connected, the output page shows the received JSON for inspection.

## Try the sample JSON

Open the generated Studio, use its file picker to select `examples/v9/sample.json`, and click **Render**. The output page receives the parsed JSON.
