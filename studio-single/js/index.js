import { bindEvents } from 'https://keshavsoft.github.io/dom-primitive-bindings/dist/v7/min.js';
import bindings from './events/bindings.json' with { type: 'json' };
import actions from './events/index.js';
import { formLoad } from './events/form-load/index.js';
import { paneConfigs, state } from './state.js';

const start = async () => {
    await formLoad({ paneConfigs, state });
    bindEvents(document.querySelector('.studio-app'), bindings, actions);
};

start();
