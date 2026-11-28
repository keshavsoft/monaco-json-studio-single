import { createSingleStudio } from 'monaco-json-studio-single';

const [inFetchUrl = '', inFolderName = './monaco-json-studio-single-example'] =
    process.argv.slice(2);

const localFolderPath = createSingleStudio(inFetchUrl, inFolderName);

console.log(inFetchUrl ? 'Single Studio was generated from ' + inFetchUrl + '.' : 'Single Studio was generated with no initial URL.');
console.log('Open: ' + localFolderPath + '/index.html');

