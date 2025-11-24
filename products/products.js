// Fetch products from JSON file
    fetch("products.json")
      .then(function (response) {
        if (!response.ok) {
          throw new Error("Network response was not ok: " + response.statusText);
        }
        return response.json();
      })
      .then(function (products) {
        renderProducts(products);
      })
      .catch(function (error) {
        console.error("Error fetching products:", error);
        const row = document.getElementById("productsRow");
        row.innerHTML = '<div class="col-12 text-danger">Failed to load products.</div>';
      });

    // Render products to the frontend
    function renderProducts(products) {
      const row = document.getElementById("productsRow");
      row.innerHTML = ""; // clear first

      products.forEach(function (product, index) {
        // Alternate gradient direction (top light/bottom dark vs vice versa)
        const gradientClass =
          index % 2 === 0
            ? "background: linear-gradient(180deg, #ffd35a, #ff9117);"
            : "background: linear-gradient(180deg, #ff9117, #ffd35a);";

        const col = document.createElement("div");
        col.className = "col-12 col-sm-6 col-md-4 col-lg-3";

        col.innerHTML = `
          <div class="card product-card" style="${gradientClass}">
            <img src="${product.image}" alt="${product.name}">
            <div class="card-body d-flex flex-column">
              <h5 class="product-name">${product.name}</h5>
              <p class="product-description">${product.description}</p>
              <div class="d-flex justify-content-between align-items-center mt-auto">
                <span class="product-price">Rs.${product.price}</span>
                <button class="btn btn-light btn-sm btn-add-cart">Add to Cart</button>
              </div>
            </div>
          </div>
        `;

        row.appendChild(col);
      });

      // Attach click events to "Add to Cart" buttons
      const buttons = document.querySelectorAll(".btn-add-cart");
      buttons.forEach(function (btn, idx) {
        btn.addEventListener("click", function () {
          const product = products[idx];
          alert("Added to cart: " + product.name + " (Rs." + product.price + ")");
        });
      });
    }

    // Add to Cart buttons
const buttons = document.querySelectorAll(".btn-add-cart");
buttons.forEach(function (btn, idx) {
  btn.addEventListener("click", function () {
    let product = products[idx];

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    cart.push(product);

    localStorage.setItem("cart", JSON.stringify(cart));

    alert(product.name + " added to cart!");
  });
});

  let allProducts = []; // store original list for searching

  // Fetch products from JSON file
  fetch("products.json")
    .then(function (response) {
      if (!response.ok) {
        throw new Error("Network response was not ok: " + response.statusText);
      }
      return response.json();
    })
    .then(function (products) {
      allProducts = products;          // keep full list
      renderProducts(allProducts);     // initial render
      initSearch();                    // enable search
    })
    .catch(function (error) {
      console.error("Error fetching products:", error);
      const row = document.getElementById("productsRow");
      row.innerHTML = '<div class="col-12 text-danger">Failed to load products.</div>';
    });

  function renderProducts(products) {
    const row = document.getElementById("productsRow");
    row.innerHTML = "";

    if (products.length === 0) {
      row.innerHTML = '<div class="col-12 text-center text-muted">No products found.</div>';
      return;
    }

    products.forEach(function (product, index) {
      const gradientStyle =
        index % 2 === 0
          ? "background: linear-gradient(180deg, #ffd35a, #ff9117);"
          : "background: linear-gradient(180deg, #ff9117, #ffd35a);";

      const col = document.createElement("div");
      col.className = "col-12 col-sm-6 col-md-4 col-lg-3";

      col.innerHTML = `
        <div class="card product-card" style="${gradientStyle}">
          <img src="${product.image}" alt="${product.name}">
          <div class="card-body d-flex flex-column">
            <h5 class="product-name">${product.name}</h5>
            <p class="product-description">${product.description}</p>

            <div class="mt-auto">
              <div class="d-flex justify-content-between align-items-center mb-2">
                <span class="product-price">Rs.${product.price}</span>
              </div>

              <div class="d-flex justify-content-between">
                <a href="cart.html" class="btn btn-light btn-sm btn-add-cart">Add to Cart</a>
                <button class="btn btn-dark btn-sm btn-buy-now">Buy Now</button>
              </div>
            </div>
          </div>
        </div>
      `;

      row.appendChild(col);
    });

    // Attach Add to Cart handlers
    const cartButtons = document.querySelectorAll(".btn-add-cart");
    cartButtons.forEach(function (btn, idx) {
      btn.addEventListener("click", function () {
        const product = products[idx];
        let cart = JSON.parse(localStorage.getItem("cart")) || [];
        cart.push(product);
        localStorage.setItem("cart", JSON.stringify(cart));
        alert(product.name + " added to cart!");
      });
    });

    // Attach Buy Now handlers
    const buyButtons = document.querySelectorAll(".btn-buy-now");
    buyButtons.forEach(function (btn, idx) {
      btn.addEventListener("click", function () {
        const product = products[idx];
        localStorage.setItem("buyNowProduct", JSON.stringify(product));
        window.location.href = "order-confirmation.html";
      });
    });
  }

  // Initialize search functionality
  function initSearch() {
    const searchInput = document.getElementById("productSearch");

    searchInput.addEventListener("input", function (e) {
      const query = e.target.value.toLowerCase().trim();

      if (query === "") {
        renderProducts(allProducts); // show all when empty
        return;
      }

      const filtered = allProducts.filter(function (product) {
        return (
          product.name.toLowerCase().includes(query) ||
          product.description.toLowerCase().includes(query)
        );
      });

      renderProducts(filtered);
    });
  }
  // Sorting function
function sortProducts(products, type) {
  if (type === "high") {
    return products.sort((a, b) => b.price - a.price); // high → low
  }
  if (type === "low") {
    return products.sort((a, b) => a.price - b.price); // low → high
  }
  return products; // no sorting
}
// Sort dropdown
document.getElementById("sortPrice").addEventListener("change", function () {
  const sortType = this.value;
  const searchQuery = document.getElementById("productSearch").value.toLowerCase().trim();

  let filtered = [...allProducts];

  // Apply search filter if needed
  if (searchQuery !== "") {
    filtered = filtered.filter(function (product) {
      return (
        product.name.toLowerCase().includes(searchQuery) ||
        product.description.toLowerCase().includes(searchQuery)
      );
    });
  }

  // Apply sorting
  filtered = sortProducts(filtered, sortType);

  // Display result
  renderProducts(filtered);
});



