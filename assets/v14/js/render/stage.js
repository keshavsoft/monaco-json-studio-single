export const CHANNEL_NAME = 'monaco-json-studio-v14-output';
export const STORAGE_KEY = 'monaco-json-studio-v14:payload';

export function buildPayload(text, meta = {}) {
    let json = null;
    let parseError = '';
    try { json = JSON.parse(text); }
    catch (error) { parseError = error.message; }
    return { text, json, parseError, source: meta.source ?? '', timestamp: Date.now() };
}

export function renderStage(container, payload) {
    if (!container || !payload) return;
    container.replaceChildren();
    if (payload.json === null) {
        const message = document.createElement('p');
        message.className = 'alert alert-danger mb-0';
        message.textContent = `Invalid JSON: ${payload.parseError || 'Unable to parse JSON.'}`;
        container.append(message);
        return;
    }
    if (typeof window.renderJsonToDom === 'function') {
        window.renderJsonToDom(payload.json, container);
        return;
    }
    const notice = document.createElement('p');
    notice.className = 'alert alert-info';
    notice.textContent = 'JSON received. The JSON-to-DOM renderer can be connected through window.renderJsonToDom(json, container).';
    const source = document.createElement('pre');
    source.className = 'bg-light border rounded p-3 overflow-auto';
    source.textContent = JSON.stringify(payload.json, null, 2);
    container.append(notice, source);
}
