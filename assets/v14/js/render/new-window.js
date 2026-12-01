import { buildPayload, CHANNEL_NAME, STORAGE_KEY } from './stage.js';

let outputWindow;
let channel;

const openOutputWindow = () => {
    if (!outputWindow || outputWindow.closed) {
        // Keep window.open inside the direct Render-button interaction to avoid popup blocking.
        outputWindow = window.open('./output.html', 'monaco-json-studio-output-v14');
    }
    if (outputWindow) outputWindow.focus();
    return outputWindow;
};

export function renderOutput(text, meta = {}) {
    const target = openOutputWindow();
    if (!target) {
        throw new Error('The output tab was blocked. Allow pop-ups for this site and click Render again.');
    }

    const payload = buildPayload(text, meta);
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch (error) {
        throw new Error(`Could not transfer JSON to the output tab: ${error.message}`);
    }

    if (typeof BroadcastChannel === 'function') {
        channel ??= new BroadcastChannel(CHANNEL_NAME);
        channel.postMessage(payload);
    }
    return payload;
}
