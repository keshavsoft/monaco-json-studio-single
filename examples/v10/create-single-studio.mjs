import { createSingleStudio } from '../../src/v10/index.js';

const outputFolder = createSingleStudio(
    'https://keshavsoft.github.io/declarative-spec/json/v6/spec.json',
    './output/monaco-json-studio-single-v10'
);

console.log(`Monaco JSON Studio V10 generated at: ${outputFolder}`);
