// Micro Frontend 1: Product List Web Component
// This is a simple web component that can run standalone or in a container

class ProductList extends HTMLElement {
  constructor() {
    super();
    this.products = [
      { id: 1, name: "Laptop", price: 999, image: "💻" },
      { id: 2, name: "Phone", price: 699, image: "📱" },
      { id: 3, name: "Tablet", price: 499, image: "📱" },
      { id: 4, name: "Headphones", price: 199, image: "🎧" },
      { id: 5, name: "Keyboard", price: 99, image: "⌨️" },
      { id: 6, name: "Mouse", price: 49, image: "🖱️" },
    ];
    this.attachShadow({ mode: "open" });
  }

  connectedCallback() {
    this.render();
    this.attachEventListeners();
  }

  render() {
    this.shadowRoot.innerHTML = `
            <style>
                :host {
                    display: block;
                    width: 100%;
                }

                .product-list {
                    display: grid;
                    grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
                    gap: 15px;
                }

                .product-card {
                    background: white;
                    border: 2px solid #e0e0e0;
                    border-radius: 8px;
                    padding: 20px;
                    text-align: center;
                    cursor: pointer;
                    transition: all 0.3s ease;
                    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
                }

                .product-card:hover {
                    border-color: #667eea;
                    transform: translateY(-5px);
                    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
                }

                .product-image {
                    font-size: 3em;
                    margin-bottom: 10px;
                }

                .product-name {
                    font-size: 1.2em;
                    font-weight: 600;
                    color: #333;
                    margin-bottom: 8px;
                }

                .product-price {
                    font-size: 1.5em;
                    color: #667eea;
                    font-weight: 700;
                    margin-bottom: 12px;
                }

                .add-to-cart {
                    background: #667eea;
                    color: white;
                    border: none;
                    padding: 10px 20px;
                    border-radius: 6px;
                    cursor: pointer;
                    font-size: 1em;
                    font-weight: 600;
                    transition: background 0.3s ease;
                    width: 100%;
                }

                .add-to-cart:hover {
                    background: #5568d3;
                }

                .add-to-cart:active {
                    transform: scale(0.98);
                }
            </style>
            <div class="product-list">
                ${this.products
                  .map((product) => this.renderProduct(product))
                  .join("")}
            </div>
        `;
  }

  renderProduct(product) {
    return `
            <div class="product-card" data-product-id="${product.id}">
                <div class="product-image">${product.image}</div>
                <div class="product-name">${product.name}</div>
                <div class="product-price">$${product.price}</div>
                <button class="add-to-cart" data-product-id="${product.id}">
                    Add to Cart
                </button>
            </div>
        `;
  }

  attachEventListeners() {
    const buttons = this.shadowRoot.querySelectorAll(".add-to-cart");
    buttons.forEach((button) => {
      button.addEventListener("click", (e) => {
        const productId = parseInt(e.target.dataset.productId);
        const product = this.products.find((p) => p.id === productId);
        if (product) {
          this.addToCart(product);
        }
      });
    });
  }

  addToCart(product) {
    // Dispatch a custom event that other micro frontends can listen to
    const event = new CustomEvent("product-added", {
      detail: product,
      bubbles: true,
      composed: true, // Important: allows event to cross shadow DOM boundary
    });
    this.dispatchEvent(event);

    console.log("Product added to cart:", product);
  }
}

// Register the web component
customElements.define("product-list", ProductList);

