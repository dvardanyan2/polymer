import { PolymerElement, html } from '@polymer/polymer/polymer-element.js';

class XCustom extends PolymerElement {
    static get template() {
        return html`
            <button on-click="handleclick">
            Push me </button>
        `;
    }
      handleclick() {
        console.log("wow")
    }   
}

customElements.define('x-custom',XCustom);
