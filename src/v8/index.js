import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import Handlebars from 'handlebars';
import { renderHeader, assetsDir as headerAssetsDir } from 'monaco-json-studio-base-header';
import { normalizeBodyConfig, renderBody, assetsDir as bodyAssetsDir } from 'monaco-json-studio-base-body';
import { renderFooter, assetsDir as footerAssetsDir } from 'monaco-json-studio-base-footer';
import {
    createOutputFolder,
    createOutputFolders,
    writeOutputFile,
    copyOutputFile,
    copyOutputTree
} from '../v6/outputFiles/index.js';

const moduleDir = path.dirname(fileURLToPath(import.meta.url));
const assetsDir = path.resolve(moduleDir, '..', '..', 'assets', 'v7');
const templatesDir = path.join(assetsDir, 'templates');

const documentTemplate = Handlebars.compile(fs.readFileSync(path.join(templatesDir, 'document.hbs'), 'utf8'));
const stageTemplate = Handlebars.compile(fs.readFileSync(path.join(templatesDir, 'stage.hbs'), 'utf8'));
const outputTemplate = Handlebars.compile(fs.readFileSync(path.join(templatesDir, 'output.hbs'), 'utf8'));

const OUTPUT_MODES = {
    json: {
        title: 'Monaco Studio · Single (v8)',
        extraButtons: [],
        isSplitRender: false,
        hasOutputPage: false,
        renderEntry: 'json.js'
    },
    'split-render': {
        title: 'Monaco Studio · Single (v8 · Split Render)',
        extraButtons: [{ text: 'Render', action: 'renderOutput', icon: 'bi-play-fill' }],
        isSplitRender: true,
        hasOutputPage: false,
        stageBadge: 'Split Render',
        placeholderText: 'Click Render on the header to display output here.',
        renderEntry: 'split-render.js'
    },
    'new-window': {
        title: 'Monaco Studio · Single (v8 · New Window)',
        extraButtons: [{ text: 'Render', action: 'renderOutput', icon: 'bi-play-fill' }],
        isSplitRender: false,
        hasOutputPage: true,
        stageBadge: 'Tab 2 Output',
        placeholderText: 'Waiting for Render from Tab 1.',
        renderEntry: 'new-window.js'
    }
};

export const OUTPUT_TYPES = Object.keys(OUTPUT_MODES);

function validateFetchUrl(inFetchUrl) {
    if (typeof inFetchUrl !== 'string') {
        throw new TypeError('fetchUrl must be a string.');
    }

    const fetchUrl = inFetchUrl.trim();
    if (fetchUrl === '') return '';

    let parsedUrl;
    try {
        parsedUrl = new URL(fetchUrl);
    } catch {
        throw new TypeError('The --url value must be a valid absolute HTTP(S) URL.');
    }

    if (!['http:', 'https:'].includes(parsedUrl.protocol)) {
        throw new TypeError('The --url value must use http:// or https://.');
    }

    return parsedUrl.href;
}

function validateOutputType(inOutputType) {
    if (typeof inOutputType !== 'string' || !Object.hasOwn(OUTPUT_MODES, inOutputType.trim())) {
        throw new TypeError(`outputType must be one of: ${OUTPUT_TYPES.join(', ')}.`);
    }

    return inOutputType.trim();
}

function copyStudioStyles({ inCssDir }) {
    [
        [path.join(headerAssetsDir, 'css', 'header.css'), 'header.css'],
        [path.join(bodyAssetsDir, 'css', 'body.css'), 'body.css'],
        [path.join(footerAssetsDir, 'css', 'footer.css'), 'footer.css'],
        [path.join(assetsDir, 'css', 'studio.css'), 'studio.css']
    ].forEach(([inSourcePath, fileName]) => {
        copyOutputFile({
            inSourcePath,
            inTargetPath: path.join(inCssDir, fileName)
        });
    });
}

function copyStudioScripts({ inJsDir, inMode }) {
    [
        [path.join(headerAssetsDir, 'js'), path.join(inJsDir, 'header')],
        [path.join(bodyAssetsDir, 'js', 'body'), path.join(inJsDir, 'body')],
        [path.join(bodyAssetsDir, 'js', 'monaco'), path.join(inJsDir, 'monaco')],
        [path.join(footerAssetsDir, 'js'), path.join(inJsDir, 'footer')]
    ].forEach(([inSourceDir, inTargetDir]) => {
        copyOutputTree({ inSourceDir, inTargetDir });
    });

    copyOutputFile({
        inSourcePath: path.join(assetsDir, 'js', 'index.js'),
        inTargetPath: path.join(inJsDir, 'index.js')
    });

    const renderSourceDir = path.join(assetsDir, 'js', 'render');
    const renderTargetDir = path.join(inJsDir, 'render');

    copyOutputFile({
        inSourcePath: path.join(renderSourceDir, 'stage.js'),
        inTargetPath: path.join(renderTargetDir, 'stage.js')
    });
    copyOutputFile({
        inSourcePath: path.join(renderSourceDir, inMode.renderEntry),
        inTargetPath: path.join(renderTargetDir, 'index.js')
    });

    if (inMode.hasOutputPage) {
        copyOutputFile({
            inSourcePath: path.join(renderSourceDir, 'output-page.js'),
            inTargetPath: path.join(renderTargetDir, 'output-page.js')
        });
    }
}

/**
 * Generate a single-pane Monaco Studio with configurable output mode:
 * 'json', 'split-render', or 'new-window'.
 */
export function createSingleStudio(
    inFetchUrl = '',
    inFolderName = './monaco-json-studio-single',
    inOutputType = 'json'
) {
    const localFetchUrl = validateFetchUrl(inFetchUrl);
    const localOutputType = validateOutputType(inOutputType);
    const localMode = OUTPUT_MODES[localOutputType];
    const localBodyConfig = normalizeBodyConfig({ layout: 'single', url: localFetchUrl });

    const localHeaderHtml = renderHeader({
        type: 'file-picker',
        label: 'Monaco Studio · Single',
        badge: 'single',
        extraButtons: localMode.extraButtons
    });
    const localBodyHtml = renderBody(localBodyConfig);
    const localFooterHtml = renderFooter({ type: 'cursor' });
    const localStageHtml = (localMode.isSplitRender || localMode.hasOutputPage)
        ? stageTemplate({
            stageBadge: localMode.stageBadge,
            placeholderText: localMode.placeholderText
        })
        : '';

    const localPageHtml = documentTemplate({
        title: localMode.title,
        isSplitRender: localMode.isSplitRender,
        headerHtml: new Handlebars.SafeString(localHeaderHtml),
        bodyHtml: new Handlebars.SafeString(localBodyHtml),
        stageHtml: new Handlebars.SafeString(localStageHtml),
        footerHtml: new Handlebars.SafeString(localFooterHtml)
    });

    const localTargetDir = createOutputFolder({ inFolderName });
    const { cssDir, dataDir, jsDir } = createOutputFolders({ inTargetDir: localTargetDir });

    writeOutputFile({ inFilePath: path.join(localTargetDir, 'index.html'), inContent: localPageHtml });

    if (localMode.hasOutputPage) {
        const localOutputPageHtml = outputTemplate({
            title: 'Monaco Studio · Output Stage (v8)',
            stageHtml: new Handlebars.SafeString(localStageHtml)
        });
        writeOutputFile({ inFilePath: path.join(localTargetDir, 'output.html'), inContent: localOutputPageHtml });
    }

    copyStudioStyles({ inCssDir: cssDir });
    copyStudioScripts({ inJsDir: jsDir, inMode: localMode });

    localBodyConfig.panes.forEach((inPaneConfig) => {
        writeOutputFile({
            inFilePath: path.join(dataDir, inPaneConfig.fileName),
            inContent: `${inPaneConfig.contentText}\n`
        });
    });

    const localStateSource = [
        `export const paneConfigs = ${JSON.stringify(localBodyConfig.panes, null, 2)};`,
        `export const state = { activePane: 0, editors: [], currentSource: {}, outputType: ${JSON.stringify(localOutputType)} };`,
        ''
    ].join('\n');
    writeOutputFile({ inFilePath: path.join(jsDir, 'state.js'), inContent: localStateSource });

    return localTargetDir;
}

export default createSingleStudio;
