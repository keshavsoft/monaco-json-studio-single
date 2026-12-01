import { createSingleStudio } from '../../src/index.js';

const examples = [
    ['single', './output/v12-single'],
    ['split-render', './output/v12-split-render'],
    ['new-tab', './output/v12-new-tab']
];

for (const [mode, folder] of examples) {
    console.log(`${mode}: ${createSingleStudio('', folder, mode)}`);
}
