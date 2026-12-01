export const CHANNEL_NAME = 'monaco-json-studio-v9';
export const STORAGE_KEY = 'monaco-json-studio-v9:payload';

export function buildPayload(text, meta = {}) {
    let json = null;
    try { json = JSON.parse(text); } catch { json = null; }
    return { text, json, source: meta.source ?? '', timestamp: Date.now() };
}

export function renderStage(container, payload) {
    if (!container || !payload) return;
    container.replaceChildren();
    if (payload.json === null) {
        const error = document.createElement('pre');
        error.textContent = 'The editor content is not valid JSON.';
        container.append(error);
        return;
    }

    // Integration contract: expose window.renderJsonToDom(json, container)
    // from the JSON-to-DOM renderer on the output page.
    if (typeof window.renderJsonToDom === 'function') {
        window.renderJsonToDom(payload.json, container);
        return;
    }

    const notice = document.createElement('p');
    notice.className = 'stage-placeholder';
    notice.textContent = 'JSON received. Connect the JSON-to-DOM renderer by exposing window.renderJsonToDom(json, container).';
    const source = document.createElement('pre');
    source.className = 'stage-json';
    source.textContent = JSON.stringify(payload.json, null, 2);
    container.append(notice, source);
}
