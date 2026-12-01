import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { renderHeader, assetsDir as headerAssetsDir } from 'monaco-json-studio-base-header';
import { normalizeBodyConfig, renderBody, assetsDir as bodyAssetsDir } from 'monaco-json-studio-base-body';
import { renderFooter, assetsDir as footerAssetsDir } from 'monaco-json-studio-base-footer';
import { returnString } from 'json-to-html-zero';
import { createOutputFolder, createOutputFolders, writeOutputFile, copyOutputFile, copyOutputTree } from '../v6/outputFiles/index.js';

const version = 'v13';
const moduleDir = path.dirname(fileURLToPath(import.meta.url));
const assetsDir = path.resolve(moduleDir, '..', '..', 'assets', version);
const htmlDocument = ({ title, headHtml, bodyHtml }) => returnString({
    tagName: 'html', attributes: { lang: 'en' }, children: [
        { tagName: 'head', rawHtml: `<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${title}</title>${headHtml}` },
        { tagName: 'body', rawHtml: bodyHtml }
    ]
});

const copyAssets = ({ cssDir, jsDir }) => {
    const requiredSources = [
        path.join(assetsDir, 'css', 'bootstrap-layout.css'),
        path.join(assetsDir, 'js', 'index.js'),
        path.join(assetsDir, 'js', 'events'),
        path.join(assetsDir, 'js', 'render')
    ];
    requiredSources.forEach((source) => {
        if (!fs.existsSync(source)) throw new Error(`Required V13 asset is missing: ${source}`);
    });
    [
        [path.join(headerAssetsDir, 'css', 'header.css'), 'header.css'],
        [path.join(bodyAssetsDir, 'css', 'body.css'), 'body.css'],
        [path.join(footerAssetsDir, 'css', 'footer.css'), 'footer.css'],
        [path.join(assetsDir, 'css', 'bootstrap-layout.css'), 'bootstrap-layout.css']
    ].forEach(([source, name]) => copyOutputFile({ inSourcePath: source, inTargetPath: path.join(cssDir, name) }));
    [
        [path.join(bodyAssetsDir, 'js', 'body'), path.join(jsDir, 'body')],
        [path.join(bodyAssetsDir, 'js', 'monaco'), path.join(jsDir, 'monaco')],
        [path.join(footerAssetsDir, 'js'), path.join(jsDir, 'footer')],
        [path.join(assetsDir, 'js', 'events'), path.join(jsDir, 'events')],
        [path.join(assetsDir, 'js', 'render'), path.join(jsDir, 'render')]
    ].forEach(([source, target]) => copyOutputTree({ inSourceDir: source, inTargetDir: target }));
    copyOutputFile({ inSourcePath: path.join(assetsDir, 'js', 'index.js'), inTargetPath: path.join(jsDir, 'index.js') });
};

export function createSingleStudio(inFetchUrl = '', inFolderName = './monaco-json-studio-single-v12', inMode = 'single') {
    const mode = String(inMode || 'single').toLowerCase();
    if (!['single', 'split-render', 'new-tab'].includes(mode)) throw new TypeError('mode must be single, split-render, or new-tab');
    const fetchUrl = typeof inFetchUrl === 'string' ? inFetchUrl.trim() : '';
    const layout = mode === 'split-render' ? 'double' : 'single';
    const bodyConfig = normalizeBodyConfig({ layout, url: fetchUrl, panes: mode === 'split-render' ? [{ key: 'editor', fileName: 'editor.json' }, { key: 'preview', fileName: 'preview.json' }] : undefined });
    const headerHtml = renderHeader({ type: 'file-picker', label: 'Monaco JSON Studio', badge: 'Bootstrap 5', extraButtons: [{ text: 'Render', action: 'renderOutput', icon: 'bi-play-fill' }] });
    const bodyHtml = renderBody(bodyConfig);
    const footerHtml = renderFooter({ type: 'cursor' });
    const headHtml = [
        '<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">',
        '<link href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css" rel="stylesheet">',
        '<link href="https://cdnjs.cloudflare.com/ajax/libs/monaco-editor/0.52.2/min/vs/editor/editor.main.min.css" rel="stylesheet">',
        '<link href="./css/header.css" rel="stylesheet"><link href="./css/body.css" rel="stylesheet"><link href="./css/footer.css" rel="stylesheet"><link href="./css/bootstrap-layout.css" rel="stylesheet">'
    ].join('');
    const paneMarkup = mode === 'split-render'
        ? `<div class="container-fluid p-0 d-flex flex-column vh-100"><div class="studio-header">${headerHtml}</div><div class="row g-0 flex-grow-1 min-vh-0"><section class="col-12 col-lg-6 border-end editor-column">${bodyHtml}</section><section class="col-12 col-lg-6 preview-column"><div class="p-3 h-100 overflow-auto"><div class="d-flex align-items-center justify-content-between mb-3"><h5 class="mb-0">Live Output</h5><span class="badge text-bg-primary">Preview</span></div><div id="renderOutput" class="card card-body shadow-sm" aria-live="polite"><p class="text-secondary mb-0">Edit JSON and select Render to preview.</p></div></div></section></div><div class="studio-footer">${footerHtml}</div></div>`
        : `<div class="container-fluid p-0 d-flex flex-column vh-100"><div class="studio-header">${headerHtml}</div><main class="flex-grow-1 editor-column">${bodyHtml}</main><div class="studio-footer">${footerHtml}</div></div>`;
    const pageHtml = '<!doctype html>\n' + htmlDocument({ title: `Monaco JSON Studio · ${mode} (v13)`, headHtml, bodyHtml: `${paneMarkup}<script src="https://cdnjs.cloudflare.com/ajax/libs/monaco-editor/0.52.2/min/vs/loader.min.js"></script><script type="module" src="./js/index.js"></script>` });
    const outputBody = `<main class="container-fluid py-4"><h1 class="h3 mb-3">JSON Output</h1><div id="renderOutput" class="card card-body shadow-sm" aria-live="polite"><p class="text-secondary">Waiting for JSON...</p></div></main><script type="module" src="./js/render/output-page.js"></script>`;
    const outputHtml = '<!doctype html>\n' + htmlDocument({ title: 'JSON Output', headHtml: '<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">', bodyHtml: outputBody });
    const targetDir = createOutputFolder({ inFolderName });
    const { cssDir, dataDir, jsDir } = createOutputFolders({ inTargetDir: targetDir });
    writeOutputFile({ inFilePath: path.join(targetDir, 'index.html'), inContent: pageHtml });
    writeOutputFile({ inFilePath: path.join(targetDir, 'output.html'), inContent: outputHtml });
    copyAssets({ cssDir, jsDir });
    bodyConfig.panes.forEach((pane) => writeOutputFile({ inFilePath: path.join(dataDir, pane.fileName), inContent: `${pane.contentText}\n` }));
    writeOutputFile({ inFilePath: path.join(jsDir, 'state.js'), inContent: `export const paneConfigs = ${JSON.stringify(bodyConfig.panes, null, 2)};\nexport const state = { activePane: 0, editors: [], currentSource: {}, outputType: '${mode}' };\n` });
    writeOutputFile({ inFilePath: path.join(jsDir, 'mode.js'), inContent: `export const mode = '${mode}';\n` });
    const requiredOutputFiles = [
        path.join(jsDir, 'index.js'),
        path.join(jsDir, 'events', 'bindings.json'),
        path.join(jsDir, 'events', 'index.js'),
        path.join(jsDir, 'events', 'form-load', 'index.js'),
        path.join(jsDir, 'events', 'select-file', 'index.js'),
        path.join(jsDir, 'events', 'render', 'index.js'),
        path.join(jsDir, 'render', 'stage.js'),
        path.join(jsDir, 'render', 'new-window.js'),
        path.join(jsDir, 'render', 'output-page.js')
    ];
    const missingOutputFiles = requiredOutputFiles.filter((filePath) => !fs.existsSync(filePath));
    if (missingOutputFiles.length) throw new Error(`V13 output is incomplete. Missing: ${missingOutputFiles.join(', ')}`);
    return targetDir;
}
export default createSingleStudio;
