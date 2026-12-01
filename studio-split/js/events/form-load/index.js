import { initMonacoPanes } from '../../monaco/index.js';
import { updateCursor, updateStats } from '../../footer/cursor.js';

export async function formLoad({ paneConfigs, state }) {
    await initMonacoPanes(paneConfigs, state, {
        onPaneUpdate: (editor, pane) => {
            updateCursor(editor, { ...pane, label: `Pane ${pane.paneNumber}` });
            updateStats(editor.getValue());
        }
    });
}
