const singleProduct = JSON.parse(localStorage.getItem("buyNowProduct"));
const cartProducts = JSON.parse(localStorage.getItem("buyNowCart"));

const orderDiv = document.getElementById("orderItems");
const totalDiv = document.getElementById("orderTotal");

let totalPrice = 0;

function renderItem(product, qty = 1) {
  const item = document.createElement("div");
  item.className = "order-item";

  const subTotal = product.price * qty;
  totalPrice += subTotal;

  item.innerHTML = `
    <img src="${product.image}">
    <div class="flex-grow-1">
      <div><strong>${product.name}</strong></div>
      <div>${product.description || ""}</div>
      <div>Qty: ${qty}</div>
    </div>
    <div><strong>Rs.${subTotal}</strong></div>
  `;

  orderDiv.appendChild(item);
}

// BUY NOW → One product
if (singleProduct) {
  renderItem(singleProduct, 1);
}

// CART CHECKOUT → Multiple grouped items
if (cartProducts) {
  cartProducts.forEach(item => {
    renderItem(item, item.quantity);
  });
}

// Show final total
totalDiv.innerHTML = `Total Amount: Rs.${totalPrice}`;

// Clear temporary values
localStorage.removeItem("buyNowProduct");
localStorage.removeItem("buyNowCart");
