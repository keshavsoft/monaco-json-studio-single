import { CHANNEL_NAME, STORAGE_KEY, renderStage } from './stage.js';

const output = document.getElementById('renderOutput');
const show = (payload) => renderStage(output, payload);

try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) show(JSON.parse(saved));
} catch (error) {
    if (output) {
        output.textContent = `Unable to read the JSON payload: ${error.message}`;
    }
}

if (typeof BroadcastChannel === 'function') {
    const channel = new BroadcastChannel(CHANNEL_NAME);
    channel.addEventListener('message', (event) => show(event.data));
}
