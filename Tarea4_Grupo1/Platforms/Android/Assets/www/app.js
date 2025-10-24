const Model = {
  products: [
    { id: 1, name: "Coca Cola 600ml", price: 3.50, desc: "Refrescante bebida gaseosa clásica de 600ml.", img: "img/coca.jpg" },
    { id: 2, name: "Inka Kola 600ml", price: 3.20, desc: "Sabor único del Perú, gaseosa dorada de 600ml.", img: "img/inka.jpg" },
    { id: 3, name: "Fanta 500ml", price: 2.90, desc: "Bebida gaseosa sabor naranja, 500ml.", img: "img/fanta.jpg" },
    { id: 4, name: "Big Cola 350ml", price: 1.80, desc: "Gaseosa económica y refrescante, 350ml.", img: "img/bigcola.jpg" },
    { id: 5, name: "Sprite 500ml", price: 2.70, desc: "Gaseosa lima-limón sin colorantes, 500ml.", img: "img/sprite.jpg" },
    { id: 6, name: "Guaraná 500ml", price: 3.00, desc: "Energizante natural con sabor amazónico, 500ml.", img: "img/guarana.jpg" }

  ],
  cart: []
};

const View = {
  formatCurrency(v) {
    return "S/ " + v.toFixed(2);
  },
  renderProducts(list) {
    const container = document.getElementById("productsList");
    container.innerHTML = "";
    if (list.length === 0) {
      container.innerHTML = "<p>No hay productos que coincidan.</p>";
      return;
    }
    list.forEach(p => {
      const card = document.createElement("div");
      card.className = "card";
      card.innerHTML = `
        <img src="${p.img}" alt="${p.name}">
        <h3>${p.name}</h3>
        <p>${p.desc}</p>
        <div class="price">${View.formatCurrency(p.price)}</div>
        <button data-id="${p.id}">Agregar al carrito</button>
      `;
      container.appendChild(card);
    });
  },
  renderCart() {
    const list = document.getElementById("cartList");
    list.innerHTML = "";
    if (Model.cart.length === 0) {
      list.innerHTML = "<p>El carrito está vacío.</p>";
      document.getElementById("totalLabel").textContent = "Total: S/ 0.00";
      return;
    }
    Model.cart.forEach(item => {
      const div = document.createElement("div");
      div.className = "cart-item";
      div.innerHTML = `
        <img src="${item.img}" alt="${item.name}">
        <div class="meta">
          <h4>${item.name}</h4>
          <p>${View.formatCurrency(item.price)} c/u</p>
          <p>Cantidad: ${item.qty}</p>
        </div>
        <div>
          <button class="minus" data-id="${item.id}">-1</button>
          <button class="remove" data-id="${item.id}">🗑</button>
        </div>
      `;
      list.appendChild(div);
    });
    const total = Model.cart.reduce((s, i) => s + i.price * i.qty, 0);
    document.getElementById("totalLabel").textContent = "Total: " + View.formatCurrency(total);
  }
};

const Controller = {
  init() {
    View.renderProducts(Model.products);
    View.renderCart();
    this.bindEvents();
  },
  bindEvents() {
    document.getElementById("productsList").addEventListener("click", (e) => {
      if (e.target.tagName === "BUTTON") {
        const id = parseInt(e.target.getAttribute("data-id"));
        this.addToCart(id);
      }
    });

    document.getElementById("cartList").addEventListener("click", (e) => {
      const id = parseInt(e.target.getAttribute("data-id"));
      if (e.target.classList.contains("remove")) {
        this.removeFromCart(id);
      } else if (e.target.classList.contains("minus")) {
        this.removeOneFromCart(id);
      }
    });

    document.getElementById("clearCart").addEventListener("click", () => {
      if (confirm("¿Vaciar carrito completo?")) {
        Model.cart = [];
        View.renderCart();
      }
    });

    document.getElementById("buyCart").addEventListener("click", () => {
      if (Model.cart.length === 0) {
        alert("Tu carrito está vacío. Agrega productos antes de comprar.");
        return;
      }
      alert("✅ ¡Compra realizada con éxito! Gracias por su compra.");
      Model.cart = [];
      View.renderCart();
    });

    document.getElementById("searchBtn").addEventListener("click", () => {
      const q = document.getElementById("searchInput").value.trim().toLowerCase();
      this.search(q);
    });

    document.getElementById("searchInput").addEventListener("keyup", (e) => {
      if (e.key === "Enter") document.getElementById("searchBtn").click();
    });
  },
  addToCart(id) {
    const product = Model.products.find(p => p.id === id);
    if (!product) return;
    const inCart = Model.cart.find(i => i.id === id);
    if (inCart) {
      inCart.qty += 1;
    } else {
      Model.cart.push({ id: product.id, name: product.name, price: product.price, img: product.img, qty: 1 });
    }
    View.renderCart();
  },
  removeOneFromCart(id) {
    const item = Model.cart.find(i => i.id === id);
    if (!item) return;
    item.qty -= 1;
    if (item.qty <= 0) {
      Model.cart = Model.cart.filter(i => i.id !== id);
    }
    View.renderCart();
  },
  removeFromCart(id) {
    Model.cart = Model.cart.filter(i => i.id !== id);
    View.renderCart();
  },
  search(q) {
    if (!q) {
      View.renderProducts(Model.products);
      return;
    }
    const res = Model.products.filter(p => (p.name + " " + p.desc).toLowerCase().includes(q));
    View.renderProducts(res);
  }
};

document.addEventListener("DOMContentLoaded", () => Controller.init());