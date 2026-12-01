#!/usr/bin/env node
import { createSingleStudio, OUTPUT_TYPES } from '../src/index.js';

const args = process.argv.slice(2);

function showHelp() {
    console.log(`
Monaco JSON Studio Single v7

Create a one-pane studio from an optional initial JSON URL, output folder, and output type:

  npx monaco-json-studio-single [fetch-url] [folder-name] [output-type]

Output types:
  ${OUTPUT_TYPES.join(' | ')}

Defaults:
  fetch URL   : empty
  folder      : ./monaco-json-studio-single
  output type : json

If the output folder already exists, generation stops. Choose another folder or remove the existing one.

Examples:
  npx monaco-json-studio-single
  npx monaco-json-studio-single https://example.com/data.json
  npx monaco-json-studio-single https://example.com/data.json ./my-json-studio split-render
  npx monaco-json-studio-single https://example.com/data.json ./my-json-studio new-window
`);
}

if (args.includes('--help') || args.includes('-h')) {
    showHelp();
    process.exit(0);
}

if (args.length > 3) {
    console.error('Provide at most a fetch URL, an output folder name, and an output type.');
    showHelp();
    process.exit(1);
}

const fetchUrl = args[0] ?? '';
const folderName = args[1];
const outputType = args[2];

try {
    const folderPath = createSingleStudio(fetchUrl, folderName, outputType);
    const resolvedType = outputType ?? 'json';
    console.log(`Single Studio (${resolvedType}) was generated${fetchUrl ? ` from ${fetchUrl}` : ''}.`);
    console.log(`Open: ${folderPath}/index.html`);
    if (resolvedType === 'new-window') {
        console.log(`Output Tab: ${folderPath}/output.html`);
    }
} catch (error) {
    console.error(`Could not generate Single Studio: ${error.message}`);
    process.exit(1);
}
