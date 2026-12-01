import { createSingleStudio } from '../../src/index.js';

const examples = [
    ['single', './output/v13-single'],
    ['split-render', './output/v13-split-render'],
    ['new-tab', './output/v13-new-tab']
];

for (const [mode, folder] of examples) {
    console.log(`${mode}: ${createSingleStudio('', folder, mode)}`);
}
