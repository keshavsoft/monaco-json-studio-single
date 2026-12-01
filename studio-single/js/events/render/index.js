import { getActiveEditor, getValue } from '../../monaco/index.js';
import { state } from '../../state.js';
import { renderOutput } from '../../render/new-window.js';

export function render() {
    const editor = getActiveEditor(state);
    if (!editor) return;

    renderOutput(getValue(editor), { source: 'monaco-editor' });
}
