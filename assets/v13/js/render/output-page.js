import { CHANNEL_NAME, STORAGE_KEY, renderStage } from './stage.js';

const output = document.getElementById('renderOutput');

try {
    const payload = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
    if (payload) renderStage(output, payload);
} catch {
    // Invalid saved payload: leave the output page empty.
}

if (typeof BroadcastChannel === 'function') {
    const channel = new BroadcastChannel(CHANNEL_NAME);
    channel.addEventListener('message', (event) => renderStage(output, event.data));
}
