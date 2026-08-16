/* =========================
   BARK PRODUCT DATA
========================= */

const products = [

  {
    id: 1,
    name: "Cloud Pup Bed",
    price: 2499,
    emoji: "☁️",
    bg: "#d9e5dc",
    tag: "BESTSELLER"
  },

  {
    id: 2,
    name: "Sunshine Rope Toy",
    price: 999,
    emoji: "☀️",
    bg: "#f5d66d",
    tag: "NEW"
  },

  {
    id: 3,
    name: "Good Dog Collar",
    price: 1499,
    emoji: "🐶",
    bg: "#f1b3a7",
    tag: "FAVOURITE"
  },

  {
    id: 4,
    name: "Walkies Bowl",
    price: 1899,
    emoji: "🥣",
    bg: "#b8c9e3",
    tag: "EVERYDAY"
  },

  {
    id: 5,
    name: "Cozy Paws Blanket",
    price: 2999,
    emoji: "🧶",
    bg: "#d5c3b5",
    tag: "COZY"
  },

  {
    id: 6,
    name: "Waggy Ball",
    price: 1199,
    emoji: "🎾",
    bg: "#c4d8ad",
    tag: "PLAY"
  },

  {
    id: 7,
    name: "Treat Time Pouch",
    price: 1299,
    emoji: "🍪",
    bg: "#f2c2a7",
    tag: "WALKIES"
  },

  {
    id: 8,
    name: "Snooze Cushion",
    price: 2799,
    emoji: "🛏️",
    bg: "#d7c6df",
    tag: "NEW"
  }

];


/* =========================
   CART
========================= */

let cart =
  JSON.parse(
    localStorage.getItem("barkCart")
  ) || [];


/* =========================
   CURRENCY
========================= */

function money(amount) {

  return "₹" +
    amount.toLocaleString("en-IN");

}


/* =========================
   RENDER PRODUCTS
========================= */

function renderProducts() {

  const productContainer =
    document.getElementById("products");

  productContainer.innerHTML =
    products.map(product => {

      return `

        <article class="product">

          <div
            class="product-image"
            style="background:${product.bg}"
          >

            <span class="tag">
              ${product.tag}
            </span>

            <span class="product-art">
              ${product.emoji}
            </span>

          </div>


          <div class="product-info">

            <button
              class="add"
              onclick="addToCart(${product.id})"
              aria-label="Add ${product.name} to cart"
            >
              +
            </button>

            <h3>
              ${product.name}
            </h3>

            <span class="price">
              ${money(product.price)}
            </span>

          </div>

        </article>

      `;

    }).join("");

}


/* =========================
   ADD TO CART
========================= */

function addToCart(id) {

  const existingItem =
    cart.find(item => item.id === id);


  if (existingItem) {

    existingItem.qty++;

  } else {

    cart.push({
      id: id,
      qty: 1
    });

  }


  saveCart();

  openCart();

}


/* =========================
   CHANGE QUANTITY
========================= */

function changeQuantity(id, amount) {

  const item =
    cart.find(item => item.id === id);


  if (!item) return;


  item.qty += amount;


  if (item.qty <= 0) {

    cart =
      cart.filter(item => item.id !== id);

  }


  saveCart();

}


/* =========================
   SAVE CART
========================= */

function saveCart() {

  localStorage.setItem(
    "barkCart",
    JSON.stringify(cart)
  );

  renderCart();

}


/* =========================
   RENDER CART
========================= */

function renderCart() {

  const cartContainer =
    document.getElementById("cartItems");

  const count =
    cart.reduce(
      (total, item) =>
        total + item.qty,
      0
    );


  document.getElementById(
    "cartCount"
  ).textContent = count;


  if (cart.length === 0) {

    cartContainer.innerHTML = `

      <div class="empty">

        Your bag is waiting for
        <br>

        some good stuff. 🐾

      </div>

    `;

    document.getElementById(
      "subtotal"
    ).textContent = "₹0";

    return;

  }


  let total = 0;


  cartContainer.innerHTML =

    cart.map(item => {

      const product =
        products.find(
          product =>
            product.id === item.id
        );


      total +=
        product.price * item.qty;


      return `

        <div class="cart-row">

          <div
            class="cart-thumb"
            style="background:${product.bg}"
          >
            ${product.emoji}
          </div>


          <div>

            <h4>
              ${product.name}
            </h4>

            <small>
              ${money(product.price)}
            </small>


            <div class="qty">

              <button
                onclick="changeQuantity(
                  ${product.id},
                  -1
                )"
              >
                −
              </button>

              <span>
                ${item.qty}
              </span>

              <button
                onclick="changeQuantity(
                  ${product.id},
                  1
                )"
              >
                +
              </button>

            </div>

          </div>


          <button
            class="remove"
            onclick="changeQuantity(
              ${product.id},
              -${item.qty}
            )"
          >
            Remove
          </button>

        </div>

      `;

    }).join("");


  document.getElementById(
    "subtotal"
  ).textContent = money(total);

}


/* =========================
   CART OPEN / CLOSE
========================= */

function openCart() {

  document
    .getElementById("cart")
    .classList.add("open");

  document
    .getElementById("overlay")
    .classList.add("show");

}


function closeCart() {

  document
    .getElementById("cart")
    .classList.remove("open");

  document
    .getElementById("overlay")
    .classList.remove("show");

}


/* =========================
   EVENTS
========================= */

document
  .getElementById("cartOpen")
  .addEventListener(
    "click",
    openCart
  );


document
  .getElementById("cartClose")
  .addEventListener(
    "click",
    closeCart
  );


document
  .getElementById("overlay")
  .addEventListener(
    "click",
    closeCart
  );


/* =========================
   CHECKOUT
========================= */

document
  .getElementById("checkout")
  .addEventListener(
    "click",
    function () {

      if (cart.length === 0) {

        alert(
          "Your BARK bag is empty 🐾"
        );

        return;

      }


      alert(
        "Demo checkout 🐾\n\n" +
        "Your BARK order is ready!\n\n" +
        "Connect this button to " +
        "Razorpay or another payment " +
        "gateway for real payments."
      );

    }
  );


/* =========================
   INITIALIZE
========================= */

renderProducts();

renderCart();