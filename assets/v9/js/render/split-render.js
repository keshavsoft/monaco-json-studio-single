import { buildPayload, renderStage } from './stage.js';

export function renderOutput(text, meta = {}) {
    const payload = buildPayload(text, meta);
    const stage = document.getElementById('renderOutput');
    renderStage(stage, payload);
    return payload;
}
