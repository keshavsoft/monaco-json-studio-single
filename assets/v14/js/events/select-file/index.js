import { getActiveEditor, setValue } from '../../monaco/index.js';
import { state } from '../../state.js';

export function openFilePicker(_event, button) {
    const header = button.closest('[data-region="header"]');
    const input = header?.querySelector('.header-file-input');
    if (!input) return;

    input.value = '';
    input.click();
}

export async function selectFile(_event, input) {
    const file = input.files?.[0];
    const editor = getActiveEditor(state);
    if (!file || !editor) return;

    setValue(editor, await file.text());

    const header = input.closest('[data-region="header"]');
    const fileName = header?.querySelector('.header-file-name');
    if (fileName) fileName.textContent = file.name;
}
