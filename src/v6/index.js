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
} from './outputFiles/index.js';

const assertsDir = "v5";

const moduleDir = path.dirname(fileURLToPath(import.meta.url));
const assetsDir = path.resolve(moduleDir, '..', '..', 'assets', assertsDir);
const documentTemplate = Handlebars.compile(fs.readFileSync(path.join(assetsDir, 'templates', 'document.hbs'), 'utf8'));

function validateFetchUrl(inFetchUrl) {
    if (typeof inFetchUrl !== 'string') {
        throw new TypeError('fetchUrl must be a string.');
    }

    return inFetchUrl.trim();
}

export function createSingleStudio(inFetchUrl = '', inFolderName = './monaco-json-studio-single') {
    const localFetchUrl = validateFetchUrl(inFetchUrl);
    const localFolderName = inFolderName;
    const localHeaderType = 'file-picker';
    const localFooterType = 'cursor';
    const localBodyConfig = normalizeBodyConfig({ layout: 'single', url: localFetchUrl });

    const localHeaderHtml = renderHeader({
        type: localHeaderType,
        label: 'Monaco Studio · Single',
        badge: 'single',
        extraButtons: [{ text: 'Render', action: 'renderOutput', icon: 'bi-play-fill' }]
    });
    const localBodyHtml = renderBody(localBodyConfig);
    const localFooterHtml = renderFooter({ type: localFooterType });

    const localPageHtml = documentTemplate({
        title: 'Monaco Studio · Single (v6)',
        headerHtml: new Handlebars.SafeString(localHeaderHtml),
        bodyHtml: new Handlebars.SafeString(localBodyHtml),
        footerHtml: new Handlebars.SafeString(localFooterHtml)
    });

    const localTargetDir = createOutputFolder({ inFolderName: localFolderName });
    const localOutputFolders = createOutputFolders({ inTargetDir: localTargetDir });
    const localCssDir = localOutputFolders.cssDir;
    const localDataDir = localOutputFolders.dataDir;
    const localJsDir = localOutputFolders.jsDir;

    writeOutputFile({ inFilePath: path.join(localTargetDir, 'index.html'), inContent: localPageHtml });
    copyOutputFile({
        inSourcePath: path.join(headerAssetsDir, 'css', 'header.css'),
        inTargetPath: path.join(localCssDir, 'header.css')
    });
    copyOutputFile({
        inSourcePath: path.join(bodyAssetsDir, 'css', 'body.css'),
        inTargetPath: path.join(localCssDir, 'body.css')
    });
    copyOutputFile({
        inSourcePath: path.join(footerAssetsDir, 'css', 'footer.css'),
        inTargetPath: path.join(localCssDir, 'footer.css')
    });
    copyOutputFile({
        inSourcePath: path.join(assetsDir, 'css', 'studio.css'),
        inTargetPath: path.join(localCssDir, 'studio.css')
    });

    copyOutputTree({ inSourceDir: path.join(headerAssetsDir, 'js'), inTargetDir: path.join(localJsDir, 'header') });
    copyOutputTree({ inSourceDir: path.join(bodyAssetsDir, 'js', 'body'), inTargetDir: path.join(localJsDir, 'body') });
    copyOutputTree({ inSourceDir: path.join(bodyAssetsDir, 'js', 'monaco'), inTargetDir: path.join(localJsDir, 'monaco') });
    copyOutputTree({ inSourceDir: path.join(footerAssetsDir, 'js'), inTargetDir: path.join(localJsDir, 'footer') });
    copyOutputTree({ inSourceDir: path.join(assetsDir, 'js', 'render'), inTargetDir: path.join(localJsDir, 'render') });
    copyOutputFile({
        inSourcePath: path.join(assetsDir, 'js', 'index.js'),
        inTargetPath: path.join(localJsDir, 'index.js')
    });

    localBodyConfig.panes.forEach((inPaneConfig) => {
        const localPaneConfig = inPaneConfig;
        writeOutputFile({
            inFilePath: path.join(localDataDir, localPaneConfig.fileName),
            inContent: `${localPaneConfig.contentText}\n`
        });
    });

    const localStateSource = [
        `export const paneConfigs = ${JSON.stringify(localBodyConfig.panes, null, 2)};`,
        'export const state = { activePane: 0, editors: [], currentSource: {} };',
        ''
    ].join('\n');
    writeOutputFile({ inFilePath: path.join(localJsDir, 'state.js'), inContent: localStateSource });

    return localTargetDir;
}
