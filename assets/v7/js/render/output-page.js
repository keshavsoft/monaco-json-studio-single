import { CHANNEL_NAME, STORAGE_KEY, renderStage } from './stage.js';

const stage = document.getElementById('renderOutput');

function hydrateFromStorage() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return;
        renderStage(stage, JSON.parse(raw));
    } catch {
        // Ignore invalid stored payload
    }
}

hydrateFromStorage();

if (typeof BroadcastChannel === 'function') {
    const channel = new BroadcastChannel(CHANNEL_NAME);
    channel.addEventListener('message', (event) => {
        renderStage(stage, event.data);
    });
}
