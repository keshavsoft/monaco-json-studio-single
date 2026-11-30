import { buildPayload } from './stage.js';

export function renderOutput(text, meta = {}) {
    return buildPayload(text, meta);
}
