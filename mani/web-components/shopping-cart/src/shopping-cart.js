// Micro Frontend 2: Shopping Cart Web Component
// This web component listens to events from the Product List micro frontend

class ShoppingCart extends HTMLElement {
  constructor() {
    super();
    this.cart = [];
    this.attachShadow({ mode: "open" });
  }

  connectedCallback() {
    this.render();
    // Listen for 'product-added' events from the Product List micro frontend
    window.addEventListener("product-added", (e) => {
      this.addProduct(e.detail);
    });
  }

  addProduct(product) {
    // Check if product already exists in cart
    const existingItem = this.cart.find((item) => item.id === product.id);

    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      this.cart.push({ ...product, quantity: 1 });
    }

    this.render();
    console.log("Cart updated:", this.cart);
  }

  removeProduct(productId) {
    this.cart = this.cart.filter((item) => item.id !== productId);
    this.render();
  }

  updateQuantity(productId, change) {
    const item = this.cart.find((item) => item.id === productId);
    if (item) {
      item.quantity += change;
      if (item.quantity <= 0) {
        this.removeProduct(productId);
        return;
      }
      this.render();
    }
  }

  getTotal() {
    return this.cart.reduce(
      (total, item) => total + item.price * item.quantity,
      0
    );
  }

  render() {
    this.shadowRoot.innerHTML = `
            <style>
                :host {
                    display: block;
                    width: 100%;
                }

                .cart {
                    background: white;
                    border-radius: 8px;
                    padding: 20px;
                }

                .cart-header {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    margin-bottom: 20px;
                    padding-bottom: 15px;
                    border-bottom: 2px solid #e0e0e0;
                }

                .cart-title {
                    font-size: 1.5em;
                    font-weight: 700;
                    color: #333;
                }

                .cart-count {
                    background: #667eea;
                    color: white;
                    padding: 5px 12px;
                    border-radius: 20px;
                    font-size: 0.9em;
                    font-weight: 600;
                }

                .cart-items {
                    min-height: 200px;
                }

                .cart-item {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    padding: 15px;
                    margin-bottom: 10px;
                    background: #f9f9f9;
                    border-radius: 8px;
                    border: 1px solid #e0e0e0;
                }

                .item-info {
                    display: flex;
                    align-items: center;
                    gap: 15px;
                    flex: 1;
                }

                .item-image {
                    font-size: 2em;
                }

                .item-details {
                    flex: 1;
                }

                .item-name {
                    font-weight: 600;
                    color: #333;
                    margin-bottom: 5px;
                }

                .item-price {
                    color: #667eea;
                    font-weight: 600;
                }

                .item-quantity {
                    display: flex;
                    align-items: center;
                    gap: 10px;
                }

                .quantity-btn {
                    background: #667eea;
                    color: white;
                    border: none;
                    width: 30px;
                    height: 30px;
                    border-radius: 50%;
                    cursor: pointer;
                    font-size: 1.2em;
                    font-weight: 600;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    transition: background 0.3s ease;
                }

                .quantity-btn:hover {
                    background: #5568d3;
                }

                .quantity-value {
                    font-weight: 600;
                    min-width: 30px;
                    text-align: center;
                }

                .remove-btn {
                    background: #e74c3c;
                    color: white;
                    border: none;
                    padding: 8px 15px;
                    border-radius: 6px;
                    cursor: pointer;
                    font-size: 0.9em;
                    margin-left: 10px;
                    transition: background 0.3s ease;
                }

                .remove-btn:hover {
                    background: #c0392b;
                }

                .empty-cart {
                    text-align: center;
                    padding: 60px 20px;
                    color: #999;
                }

                .empty-cart-icon {
                    font-size: 4em;
                    margin-bottom: 20px;
                }

                .cart-footer {
                    margin-top: 20px;
                    padding-top: 20px;
                    border-top: 2px solid #e0e0e0;
                }

                .cart-total {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    margin-bottom: 20px;
                }

                .total-label {
                    font-size: 1.3em;
                    font-weight: 600;
                    color: #333;
                }

                .total-amount {
                    font-size: 2em;
                    font-weight: 700;
                    color: #667eea;
                }

                .checkout-btn {
                    background: #667eea;
                    color: white;
                    border: none;
                    padding: 15px 30px;
                    border-radius: 8px;
                    cursor: pointer;
                    font-size: 1.1em;
                    font-weight: 600;
                    width: 100%;
                    transition: background 0.3s ease;
                }

                .checkout-btn:hover {
                    background: #5568d3;
                }

                .checkout-btn:disabled {
                    background: #ccc;
                    cursor: not-allowed;
                }
            </style>
            <div class="cart">
                <div class="cart-header">
                    <div class="cart-title">Shopping Cart</div>
                    <div class="cart-count">${this.cart.length} item(s)</div>
                </div>

                <div class="cart-items">
                    ${
                      this.cart.length === 0
                        ? this.renderEmptyCart()
                        : this.renderCartItems()
                    }
                </div>

                ${this.cart.length > 0 ? this.renderCartFooter() : ""}
            </div>
        `;

    // Reattach event listeners after render
    if (this.cart.length > 0) {
      this.attachEventListeners();
    }
  }

  renderEmptyCart() {
    return `
            <div class="empty-cart">
                <div class="empty-cart-icon">🛒</div>
                <div style="font-size: 1.2em; margin-bottom: 10px;">Your cart is empty</div>
                <div style="font-size: 0.9em;">Add products from the product list</div>
            </div>
        `;
  }

  renderCartItems() {
    return this.cart
      .map(
        (item) => `
            <div class="cart-item">
                <div class="item-info">
                    <div class="item-image">${item.image}</div>
                    <div class="item-details">
                        <div class="item-name">${item.name}</div>
                        <div class="item-price">$${item.price}</div>
                    </div>
                </div>
                <div class="item-quantity">
                    <button class="quantity-btn" data-product-id="${item.id}" data-action="decrease">-</button>
                    <span class="quantity-value">${item.quantity}</span>
                    <button class="quantity-btn" data-product-id="${item.id}" data-action="increase">+</button>
                    <button class="remove-btn" data-product-id="${item.id}">Remove</button>
                </div>
            </div>
        `
      )
      .join("");
  }

  renderCartFooter() {
    return `
            <div class="cart-footer">
                <div class="cart-total">
                    <div class="total-label">Total:</div>
                    <div class="total-amount">$${this.getTotal().toFixed(
                      2
                    )}</div>
                </div>
                <button class="checkout-btn" onclick="alert('Checkout! Total: $${this.getTotal().toFixed(
                  2
                )}')">
                    Checkout
                </button>
            </div>
        `;
  }

  attachEventListeners() {
    // Quantity buttons
    const quantityBtns = this.shadowRoot.querySelectorAll(".quantity-btn");
    quantityBtns.forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const productId = parseInt(e.target.dataset.productId);
        const action = e.target.dataset.action;
        this.updateQuantity(productId, action === "increase" ? 1 : -1);
      });
    });

    // Remove buttons
    const removeBtns = this.shadowRoot.querySelectorAll(".remove-btn");
    removeBtns.forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const productId = parseInt(e.target.dataset.productId);
        this.removeProduct(productId);
      });
    });
  }
}

// Register the web component
customElements.define("shopping-cart", ShoppingCart);

