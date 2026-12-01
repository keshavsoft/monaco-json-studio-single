import { buildPayload, CHANNEL_NAME, STORAGE_KEY } from './stage.js';

let outputWindow = null;

export function renderOutput(text, meta = {}) {
    const payload = buildPayload(text, meta);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));

    if (!outputWindow || outputWindow.closed) {
        outputWindow = window.open('./output.html', 'monaco-json-studio-output-v10');
    } else {
        outputWindow.focus();
    }

    if (typeof BroadcastChannel === 'function') {
        const channel = new BroadcastChannel(CHANNEL_NAME);
        channel.postMessage(payload);
        channel.close();
    }

    return payload;
}
