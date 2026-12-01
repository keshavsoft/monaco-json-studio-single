export const paneConfigs = [
  {
    "paneNumber": 1,
    "key": "editor",
    "editorId": "editor1",
    "language": "json",
    "fileName": "editor.json",
    "url": "",
    "contentText": "{\n  \"pane\": 1\n}"
  },
  {
    "paneNumber": 2,
    "key": "preview",
    "editorId": "editor2",
    "language": "json",
    "fileName": "preview.json",
    "url": "",
    "contentText": "{\n  \"pane\": 2\n}"
  }
];
export const state = { activePane: 0, editors: [], currentSource: {}, outputType: 'split-render' };
