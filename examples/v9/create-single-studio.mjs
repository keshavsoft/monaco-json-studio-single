import { createSingleStudio } from '../../src/v9/index.js';

const outputFolder = createSingleStudio('', './output/monaco-json-studio-single-v9');
console.log(`Monaco JSON Studio generated at: ${outputFolder}`);
