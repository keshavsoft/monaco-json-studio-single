# Single package example

From the monaco-json-studio-single folder, run:

    node .\examples\create-single-studio.mjs

This creates ./monaco-json-studio-single-example with no initial URL. To supply the two inputs explicitly:

    node .\examples\create-single-studio.mjs https://example.com/data.json .\my-single-studio

The supplied URL is loaded by the generated browser app, so the remote server must allow the browser request through CORS. The output folder must not already exist.

The example imports createSingleStudio from the package public entry point, just as an NPM consumer would.

