import { getActiveEditor, getValue } from '../../monaco/index.js';
import { state } from '../../state.js';
import { renderStage } from '../../render/stage.js';
import { renderOutput } from '../../render/new-window.js';

export function render() {
    const editor = getActiveEditor(state);
    if (!editor) throw new Error('The Monaco editor is not ready yet.');

    const text = getValue(editor);
    if (state.outputType === 'split-render') {
        const preview = document.getElementById('renderOutput');
        let json;
        try { json = JSON.parse(text); }
        catch (error) {
            renderStage(preview, { json: null, parseError: error.message });
            return;
        }
        renderStage(preview, { json, text, source: 'monaco-editor', timestamp: Date.now() });
        return;
    }

    renderOutput(text, { source: 'monaco-editor' });
}
