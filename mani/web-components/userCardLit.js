// Web Component - User Card - Lit Element - Basic Example
import { html, LitElement } from 'https://esm.sh/lit';

class UserCardLit extends LitElement {
  render() {
    return html`<div>lit</div>`;
  }
}

customElements.define("user-card-lit", UserCardLit);
