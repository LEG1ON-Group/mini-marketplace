const productsList = document.getElementById("products-list");

async function loadProducts() {
  const res = await fetch("https://fakestoreapi.com/products");
  const products = await res.json();

  products.forEach((product) => {
    const div = document.createElement("div");
    div.className = "product";

    div.innerHTML = `<div class="product-card">
        <img src="${product.image}" class="product-image" />
        <h4 class="product-title">${product.title}</h4>
        <p class="product-price">$${product.price}</p>
        <button class="add-to-cart">Add to cart</button>
        </div>
      `;

    const button = div.querySelector("button");

    button.onclick = () => {
      window.addToCart(product);
    };

    const cart = JSON.parse(localStorage.getItem("cart"));

    if (cart.some((p) => p.id === product.id)) {
      button.disabled = true;
      button.textContent = "Added";
      button.style.backgroundColor = "#6c757d";
      button.style.cursor = "not-allowed";
    }

    productsList.appendChild(div);
  });
}

loadProducts();
