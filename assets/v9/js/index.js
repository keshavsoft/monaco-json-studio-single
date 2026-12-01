import { bindEvents } from 'https://keshavsoft.github.io/dom-primitive-bindings/dist/v7/min.js';
import bindings from './header/bindings.json' with { type: 'json' };
import baseHeaderActions from './header/actions.js';
import { paneConfigs, state } from './state.js';
import { initMonacoPanes, getActiveEditor, setValue, formatEditor, loadInitialSource } from './monaco/index.js';
import { updateCursor, updateStats } from './footer/cursor.js';
import { renderOutput } from './render/index.js';

const actions = {
    ...baseHeaderActions,
    handleFileSelect: (event, element) => {
        baseHeaderActions.handleFileSelect(event, element);
        const file = element.files?.[0];
        const editor = getActiveEditor(state);
        if (!file || !editor) return;
        const reader = new FileReader();
        reader.onload = () => setValue(editor, reader.result);
        reader.readAsText(file);
    },
    handleSelectChange: async (event, element) => {
        baseHeaderActions.handleSelectChange(event, element);
        const editor = getActiveEditor(state);
        if (!editor) return;
        const result = await loadInitialSource(`${element.value}.json`);
        setValue(editor, result.value);
    },
    handleHeaderAction: (event, element) => {
        baseHeaderActions.handleHeaderAction(event, element);
        const editor = getActiveEditor(state);
        if (!editor) return;
        const action = element.dataset.headerAction;
        if (action === 'renderOutput') renderOutput(editor.getValue());
        if (action === 'format') formatEditor(editor);
        if (action === 'copy' && navigator.clipboard) navigator.clipboard.writeText(editor.getValue()).catch(() => {});
    }
};

async function start() {
    await initMonacoPanes(paneConfigs, state, {
        onPaneUpdate: (editor, pane) => {
            updateCursor(editor, { ...pane, label: `Pane ${pane.paneNumber}` });
            updateStats(editor.getValue());
        }
    });
    bindEvents(document.querySelector('.studio-app'), bindings, actions);
}

start();
