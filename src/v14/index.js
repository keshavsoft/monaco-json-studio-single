import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { renderHeader, assetsDir as headerAssetsDir } from 'monaco-json-studio-base-header';
import { normalizeBodyConfig, renderBody, assetsDir as bodyAssetsDir } from 'monaco-json-studio-base-body';
import { renderFooter, assetsDir as footerAssetsDir } from 'monaco-json-studio-base-footer';
import { returnString } from 'json-to-html-zero';

const VERSION = 'v14';
const MODES = ['single', 'split-render', 'new-tab'];
const moduleDir = path.dirname(fileURLToPath(import.meta.url));
const assetsDir = path.resolve(moduleDir, '..', '..', 'assets', VERSION);

const ensureDir = (dir) => fs.mkdirSync(dir, { recursive: true });
const write = (file, content) => { ensureDir(path.dirname(file)); fs.writeFileSync(file, content, 'utf8'); };
const copyFile = (source, target) => {
    if (!fs.existsSync(source)) throw new Error(`Required asset not found: ${source}`);
    ensureDir(path.dirname(target));
    fs.copyFileSync(source, target);
};
const copyTree = (source, target) => {
    if (!fs.existsSync(source)) throw new Error(`Required asset directory not found: ${source}`);
    fs.cpSync(source, target, { recursive: true });
};
const htmlDocument = ({ title, headHtml, bodyHtml }) => returnString({
    tagName: 'html', attributes: { lang: 'en' }, children: [
        { tagName: 'head', rawHtml: `<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${title}</title>${headHtml}` },
        { tagName: 'body', rawHtml: bodyHtml }
    ]
});

function copyAssets(cssDir, jsDir) {
    [
        [path.join(headerAssetsDir, 'css', 'header.css'), 'header.css'],
        [path.join(bodyAssetsDir, 'css', 'body.css'), 'body.css'],
        [path.join(footerAssetsDir, 'css', 'footer.css'), 'footer.css'],
        [path.join(assetsDir, 'css', 'bootstrap-layout.css'), 'bootstrap-layout.css']
    ].forEach(([source, name]) => copyFile(source, path.join(cssDir, name)));

    [
        [path.join(bodyAssetsDir, 'js', 'body'), path.join(jsDir, 'body')],
        [path.join(bodyAssetsDir, 'js', 'monaco'), path.join(jsDir, 'monaco')],
        [path.join(footerAssetsDir, 'js'), path.join(jsDir, 'footer')],
        [path.join(assetsDir, 'js', 'events'), path.join(jsDir, 'events')],
        [path.join(assetsDir, 'js', 'render'), path.join(jsDir, 'render')]
    ].forEach(([source, target]) => copyTree(source, target));
    copyFile(path.join(assetsDir, 'js', 'index.js'), path.join(jsDir, 'index.js'));
}

export function createSingleStudio(fetchUrl = '', folderName = './monaco-json-studio-single', mode = 'single') {
    mode = String(mode || 'single').toLowerCase();
    if (!MODES.includes(mode)) throw new TypeError(`type must be one of: ${MODES.join(', ')}`);
    fetchUrl = String(fetchUrl || '').trim();
    if (fetchUrl) {
        const parsed = new URL(fetchUrl);
        if (!['http:', 'https:'].includes(parsed.protocol)) throw new TypeError('url must use http or https');
    }

    const targetDir = path.resolve(folderName);
    if (fs.existsSync(targetDir)) throw new Error(`Output directory already exists: ${targetDir}`);
    ensureDir(targetDir);
    const cssDir = path.join(targetDir, 'css');
    const dataDir = path.join(targetDir, 'data');
    const jsDir = path.join(targetDir, 'js');
    [cssDir, dataDir, jsDir].forEach(ensureDir);

    const layout = mode === 'split-render' ? 'double' : 'single';
    const bodyConfig = normalizeBodyConfig({ layout, url: fetchUrl, panes: mode === 'split-render' ? [
        { key: 'editor', fileName: 'editor.json' }, { key: 'preview', fileName: 'preview.json' }
    ] : undefined });
    const headerHtml = renderHeader({ type: 'file-picker', label: 'Monaco JSON Studio', badge: 'Bootstrap 5', extraButtons: [{ text: 'Render', action: 'render', icon: 'bi-play-fill' }] });
    const bodyHtml = renderBody(bodyConfig);
    const footerHtml = renderFooter({ type: 'cursor' });
    const headHtml = [
        '<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">',
        '<link href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css" rel="stylesheet">',
        '<link href="https://cdnjs.cloudflare.com/ajax/libs/monaco-editor/0.52.2/min/vs/editor/editor.main.min.css" rel="stylesheet">',
        '<link href="./css/header.css" rel="stylesheet"><link href="./css/body.css" rel="stylesheet"><link href="./css/footer.css" rel="stylesheet"><link href="./css/bootstrap-layout.css" rel="stylesheet">'
    ].join('');
    const shell = mode === 'split-render'
        ? `<div class="container-fluid p-0 d-flex flex-column vh-100 studio-app"><div class="studio-header">${headerHtml}</div><div class="row g-0 flex-grow-1 min-vh-0"><section class="col-12 col-lg-6 border-end editor-column">${bodyHtml}</section><section class="col-12 col-lg-6 preview-column"><div class="p-3 h-100 overflow-auto"><h5 class="mb-3">Live Output</h5><div id="renderOutput" class="card card-body shadow-sm" aria-live="polite">Edit JSON and select Render to preview.</div></div></section></div><div class="studio-footer">${footerHtml}</div></div>`
        : `<div class="container-fluid p-0 d-flex flex-column vh-100 studio-app"><div class="studio-header">${headerHtml}</div><main class="flex-grow-1 editor-column">${bodyHtml}</main><div class="studio-footer">${footerHtml}</div></div>`;
    const pageHtml = '<!doctype html>\n' + htmlDocument({ title: `Monaco JSON Studio · ${mode} (v14)`, headHtml, bodyHtml: `${shell}<script src="https://cdnjs.cloudflare.com/ajax/libs/monaco-editor/0.52.2/min/vs/loader.min.js"></script><script type="module" src="./js/index.js"></script>` });
    const outputHtml = '<!doctype html>\n' + htmlDocument({ title: 'JSON Output', headHtml: '<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">', bodyHtml: '<main class="container-fluid py-4"><h1 class="h3 mb-3">JSON Output</h1><div id="renderOutput" class="card card-body shadow-sm" aria-live="polite"></div></main><script type="module" src="./js/render/output-page.js"></script>' });

    write(path.join(targetDir, 'index.html'), pageHtml);
    write(path.join(targetDir, 'output.html'), outputHtml);
    copyAssets(cssDir, jsDir);
    bodyConfig.panes.forEach((pane) => write(path.join(dataDir, pane.fileName), `${pane.contentText}\n`));
    write(path.join(jsDir, 'state.js'), `export const paneConfigs = ${JSON.stringify(bodyConfig.panes, null, 2)};\nexport const state = { activePane: 0, editors: [], currentSource: {}, outputType: '${mode}' };\n`);
    write(path.join(jsDir, 'mode.js'), `export const mode = '${mode}';\nexport const initialUrl = ${JSON.stringify(fetchUrl)};\n`);

    const required = ['index.js', 'events/bindings.json', 'events/index.js', 'events/form-load/index.js', 'events/select-file/index.js', 'events/render/index.js', 'render/stage.js', 'render/new-window.js', 'render/output-page.js'];
    const missing = required.filter((file) => !fs.existsSync(path.join(jsDir, file)));
    if (missing.length) throw new Error(`Generated studio is incomplete. Missing JavaScript: ${missing.join(', ')}`);
    return targetDir;
}

export const OUTPUT_TYPES = MODES;
export default createSingleStudio;
