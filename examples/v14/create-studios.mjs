import { createSingleStudio } from '../../src/index.js';

const jsonUrl = process.argv[2] || '';

for (const [type, folder] of [
    ['single', './generated/single'],
    ['split-render', './generated/split-render'],
    ['new-tab', './generated/new-tab']
]) {
    console.log(createSingleStudio(jsonUrl, folder, type));
}
