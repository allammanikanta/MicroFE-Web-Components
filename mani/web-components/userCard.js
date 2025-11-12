// Web Component - User Card - Basic HTML Template
const template = document.createElement("template");
template.innerHTML = `
   <style>
    .user-card {
      display: flex;
      align-items: center;
      border: 1px solid #ccc;
      border-radius: 8px;
      padding: 10px;
      margin: 10px 0;
      box-shadow: 2px 2px 8px rgba(0,0,0,0.1);
      width: 300px;
    }
    img {
      width: 80px;
      height: 80px;
      border-radius: 50%;
      margin-right: 10px;
    }
    h3 {
      color: coral;
      margin: 0;
    }
    .info p {
      margin: 2px 0;
      font-size: 0.9em;
      color: gray;
    }
  </style>
    <div class="user-card">
    <img>
    <div>
    <h3></h3>
    <div class="info">
    <p><slot name='email'></p>
    <p><slot name='phone'></p>
    <slot></slot>
    </div>
    <button id="toggle-info"></button>
    </div>
    </div>
`;

class UserCard extends HTMLElement {
  constructor() {
    super();

    this.attachShadow({ mode: "open" });

    this.shadowRoot.appendChild(template.content.cloneNode(true));
    this.shadowRoot.querySelector("h3").innerText = this.getAttribute("name");
    this.shadowRoot.querySelector("img").src = this.getAttribute("avatar");
    this.shadowRoot.querySelector("#toggle-info").textContent = "Hide Info";
    this.shadowRoot.querySelector(".info").style.display = "block";
  }

  toggleInfo() {
    const infoClass = this.shadowRoot.querySelector(".info");
    const buttonClass = this.shadowRoot.querySelector("#toggle-info");

    if (infoClass.style.display === "block") {
      infoClass.style.display = "none";
      buttonClass.textContent = "Show Info";
    } else {
      infoClass.style.display = "block";
      buttonClass.textContent = "Hide Info";
    }
  }
  connectedCallback() {
    this.shadowRoot
      .querySelector("#toggle-info")
      .addEventListener("click", () => this.toggleInfo());
  }
}

window.customElements.define("user-card", UserCard);
