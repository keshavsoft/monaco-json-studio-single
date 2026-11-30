import { createSingleStudio } from '../src/index.js';

const [inFetchUrl = '', inFolderName = './monaco-json-studio-single-example', inOutputType = 'json'] =
    process.argv.slice(2);

const localFolderPath = createSingleStudio(inFetchUrl, inFolderName, inOutputType);

console.log(inFetchUrl ? 'Single Studio was generated from ' + inFetchUrl + '.' : 'Single Studio was generated with no initial URL.');
console.log('Open: ' + localFolderPath + '/index.html');

