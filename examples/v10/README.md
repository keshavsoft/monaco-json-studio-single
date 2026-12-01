# Monaco JSON Studio Single — V10 example

This example creates a single-pane Monaco JSON Studio using the modular V10 source.

```bash
node examples/v10/create-single-studio.mjs
```

The generated application is written to `output/monaco-json-studio-single-v10`.

## Three lifecycle entry points

- **Form load:** `js/events/form-load/index.js` initializes Monaco and the existing footer updates.
- **Select file:** `js/events/select-file/index.js` opens the file picker and loads the selected file into the active editor.
- **Render:** `js/events/render/index.js` reads the active editor and opens the separate output page.

The central `js/index.js` only starts form initialization and connects the declarative event bindings to these modules.
