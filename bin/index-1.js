#!/usr/bin/env node
import { createSingleStudio } from '../src/index.js';

const [fetchUrl = '', folderName = './monaco-json-studio-single', mode = 'single', ...rest] = process.argv.slice(2);
const modes = ['single', 'split-render', 'new-tab'];
const help = () => console.log(`Monaco JSON Studio Single · Bootstrap 5 (v12)\n\nUsage:\n  npx monaco-json-studio-single [fetch-url] [folder] [mode]\n\nModes:\n  ${modes.join(' | ')}\n\nExamples:\n  npx monaco-json-studio-single "" ./studio single\n  npx monaco-json-studio-single "" ./studio-split split-render\n  npx monaco-json-studio-single "" ./studio-new-tab new-tab`);
if (process.argv.includes('--help') || process.argv.includes('-h')) { help(); process.exit(0); }
if (rest.length || !modes.includes(mode)) { console.error(`Invalid mode. Choose: ${modes.join(', ')}`); help(); process.exit(1); }
try {
    const output = createSingleStudio(fetchUrl, folderName, mode);
    console.log(`Generated ${mode} Bootstrap 5 studio: ${output}`);
    console.log(`Open ${output}/index.html`);
} catch (error) {
    console.error(`Generation failed: ${error.message}`);
    process.exit(1);
}
