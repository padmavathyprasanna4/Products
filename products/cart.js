let rawCart = JSON.parse(localStorage.getItem("cart")) || [];

function groupCart(cart) {
  const grouped = {};
  cart.forEach(item => {
    const key = item.name;
    if (!grouped[key]) grouped[key] = { ...item, quantity: 0 };
    grouped[key].quantity += 1;
  });
  return Object.values(grouped);
}

let groupedCart = groupCart(rawCart);
renderCart();

function renderCart() {
  const wrap = document.getElementById("cartItemsWrapper");
  wrap.innerHTML = "";

  if (!groupedCart.length) {
    wrap.innerHTML = "<h4>Your cart is empty</h4>";
    updateSummary();
    return;
  }

  groupedCart.forEach((item, index) => {
    wrap.innerHTML += `
      <div class="cart-item-row">
        <img src="${item.image}" width="80">
        <div class="ms-3 flex-grow-1">
          <div class="cart-item-name">${item.name}</div>
          <div class="cart-item-price">Rs.${item.price}</div>
        </div>

        <div class="qty-control" data-index="${index}">
          <button class="minus">-</button>
          <span class="qty">${item.quantity}</span>
          <button class="plus">+</button>
        </div>

        <button class="remove ms-3 btn btn-danger btn-sm" data-index="${index}">x</button>
      </div>
    `;
  });

  attachEvents();
  updateSummary();
}

function attachEvents() {
  document.querySelectorAll(".minus").forEach(btn => {
    btn.onclick = () => {
      const index = btn.parentElement.dataset.index;
      if (groupedCart[index].quantity > 1) groupedCart[index].quantity--;
      else groupedCart.splice(index, 1);
      saveAndRender();
    };
  });

  document.querySelectorAll(".plus").forEach(btn => {
    btn.onclick = () => {
      const index = btn.parentElement.dataset.index;
      groupedCart[index].quantity++;
      saveAndRender();
    };
  });

  document.querySelectorAll(".remove").forEach(btn => {
    btn.onclick = () => {
      const index = btn.dataset.index;
      groupedCart.splice(index, 1);
      saveAndRender();
    };
  });
}

function saveAndRender() {
  const expanded = [];
  groupedCart.forEach(item => {
    for (let i = 0; i < item.quantity; i++) expanded.push(item);
  });
  localStorage.setItem("cart", JSON.stringify(expanded));
  renderCart();
}

function updateSummary() {
  let totalQty = 0;
  let totalPrice = 0;

  groupedCart.forEach(item => {
    totalQty += item.quantity;
    totalPrice += item.price * item.quantity;
  });

  document.getElementById("summaryItems").innerText = totalQty;
  document.getElementById("summarySubtotal").innerText = "Rs." + totalPrice;
  document.getElementById("summaryTotal").innerText = "Rs." + totalPrice;
}

document.getElementById("btnCheckout").onclick = () => {
  localStorage.setItem("buyNowCart", JSON.stringify(groupedCart));
  window.location.href = "order_confirmation.html";
};
