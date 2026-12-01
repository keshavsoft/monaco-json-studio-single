import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { renderHeader, assetsDir as headerAssetsDir } from 'monaco-json-studio-base-header';
import { normalizeBodyConfig, renderBody, assetsDir as bodyAssetsDir } from 'monaco-json-studio-base-body';
import { renderFooter, assetsDir as footerAssetsDir } from 'monaco-json-studio-base-footer';
// import { returnString } from '../../../../json-to-html-zero/src/v3/index.js';
import { returnString } from '../../../../dom/json-to-html-zero/src/v3/index.js';

import { createOutputFolder, createOutputFolders, writeOutputFile, copyOutputFile, copyOutputTree } from '../v6/outputFiles/index.js';

const moduleDir = path.dirname(fileURLToPath(import.meta.url));
const assetsDir = path.resolve(moduleDir, '..', '..', 'assets', 'v9');

const htmlDocument = ({ title, headHtml, bodyHtml }) => returnString({
    tagName: 'html', attributes: { lang: 'en' }, children: [
        { tagName: 'head', rawHtml: `<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${title}</title>${headHtml}` },
        { tagName: 'body', rawHtml: bodyHtml }
    ]
});

function copyAssets({ cssDir, jsDir }) {
    [
        [path.join(headerAssetsDir, 'css', 'header.css'), 'header.css'],
        [path.join(bodyAssetsDir, 'css', 'body.css'), 'body.css'],
        [path.join(footerAssetsDir, 'css', 'footer.css'), 'footer.css'],
        [path.join(assetsDir, 'css', 'studio.css'), 'studio.css']
    ].forEach(([source, name]) => copyOutputFile({ inSourcePath: source, inTargetPath: path.join(cssDir, name) }));

    [
        [path.join(headerAssetsDir, 'js'), path.join(jsDir, 'header')],
        [path.join(bodyAssetsDir, 'js', 'body'), path.join(jsDir, 'body')],
        [path.join(bodyAssetsDir, 'js', 'monaco'), path.join(jsDir, 'monaco')],
        [path.join(footerAssetsDir, 'js'), path.join(jsDir, 'footer')]
    ].forEach(([source, target]) => copyOutputTree({ inSourceDir: source, inTargetDir: target }));

    for (const file of ['index.js']) copyOutputFile({ inSourcePath: path.join(assetsDir, 'js', file), inTargetPath: path.join(jsDir, file) });
    for (const file of ['stage.js', 'new-window.js', 'output-page.js']) {
        copyOutputFile({ inSourcePath: path.join(assetsDir, 'js', 'render', file), inTargetPath: path.join(jsDir, 'render', file === 'new-window.js' ? 'index.js' : file) });
    }
}

export function createSingleStudio(inFetchUrl = '', inFolderName = './monaco-json-studio-single-v9') {
    const fetchUrl = typeof inFetchUrl === 'string' ? inFetchUrl.trim() : '';
    const bodyConfig = normalizeBodyConfig({ layout: 'single', url: fetchUrl });
    const headerHtml = renderHeader({ type: 'file-picker', label: 'Monaco JSON Studio · Single', badge: 'JSON', extraButtons: [{ text: 'Render', action: 'renderOutput', icon: 'bi-play-fill' }] });
    const bodyHtml = renderBody(bodyConfig);
    const footerHtml = renderFooter({ type: 'cursor' });

    const headHtml = [
        '<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css">',
        '<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/monaco-editor/0.52.2/min/vs/editor/editor.main.min.css">',
        '<link rel="stylesheet" href="./css/header.css">', '<link rel="stylesheet" href="./css/body.css">',
        '<link rel="stylesheet" href="./css/footer.css">', '<link rel="stylesheet" href="./css/studio.css">'
    ].join('');
    const pageBody = `<div class="studio-app">${headerHtml}${bodyHtml}${footerHtml}</div><script src="https://cdnjs.cloudflare.com/ajax/libs/monaco-editor/0.52.2/min/vs/loader.min.js"></script><script type="module" src="./js/index.js"></script>`;
    const pageHtml = '<!doctype html>\n' + htmlDocument({ title: 'Monaco JSON Studio · Single (v9)', headHtml, bodyHtml: pageBody });

    const outputBody = '<main class="output-page"><h1>JSON Output</h1><div id="renderOutput" class="stage-card" aria-live="polite"><p class="stage-placeholder">Choose a JSON file or edit the specification, then click Render.</p></div></main><script type="module" src="./js/render/output-page.js"></script>';
    const outputHtml = '<!doctype html>\n' + htmlDocument({ title: 'JSON Output', headHtml: '<link rel="stylesheet" href="./css/header.css"><link rel="stylesheet" href="./css/studio.css">', bodyHtml: outputBody });

    const targetDir = createOutputFolder({ inFolderName });
    const { cssDir, dataDir, jsDir } = createOutputFolders({ inTargetDir: targetDir });
    writeOutputFile({ inFilePath: path.join(targetDir, 'index.html'), inContent: pageHtml });
    writeOutputFile({ inFilePath: path.join(targetDir, 'output.html'), inContent: outputHtml });
    copyAssets({ cssDir, jsDir });

    bodyConfig.panes.forEach((pane) => writeOutputFile({ inFilePath: path.join(dataDir, pane.fileName), inContent: `${pane.contentText}\n` }));
    writeOutputFile({ inFilePath: path.join(jsDir, 'state.js'), inContent: `export const paneConfigs = ${JSON.stringify(bodyConfig.panes, null, 2)};\nexport const state = { activePane: 0, editors: [], currentSource: {}, outputType: 'new-window' };\n` });
    return targetDir;
}

export default createSingleStudio;
