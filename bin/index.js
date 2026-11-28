#!/usr/bin/env node
import { createSingleStudio } from '../src/index.js';

const args = process.argv.slice(2);

function showHelp() {
    console.log(`
Monaco JSON Studio Single v6

Create a one-pane studio from an optional initial JSON URL:

  npx monaco-json-studio-single [fetch-url] [folder-name]

Defaults:
  fetch URL : empty
  folder    : ./monaco-json-studio-single

If the output folder already exists, generation stops. Choose another folder or remove the existing one.

Examples:
  npx monaco-json-studio-single
  npx monaco-json-studio-single https://example.com/data.json
  npx monaco-json-studio-single https://example.com/data.json ./my-json-studio
`);
}

if (args.includes('--help') || args.includes('-h')) {
    showHelp();
    process.exit(0);
}

if (args.length > 2) {
    console.error('Provide only a fetch URL and an output folder name.');
    showHelp();
    process.exit(1);
}

const fetchUrl = args[0] ?? '';
const folderName = args[1];

try {
    const folderPath = createSingleStudio(fetchUrl, folderName);
    console.log(`Single Studio was generated${fetchUrl ? ` from ${fetchUrl}` : ''}.`);
    console.log(`Open: ${folderPath}/index.html`);
} catch (error) {
    console.error(`Could not generate Single Studio: ${error.message}`);
    process.exit(1);
}
