import React, { useEffect, useState } from "react";
import CartItem from "./CartItem";

function CartList() {
  const [cart, setCart] = useState([]);

  useEffect(() => {
    let cartProducts = JSON.parse(localStorage.getItem("cart"));
    if (!cartProducts) cartProducts = [];
    setCart(cartProducts);
  }, []);

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  window.addToCart = (product) => {
    setCart((prev) => [...prev, product]);
  };

  const removeProduct = (id) => {
    setCart((prev) => prev.filter((p) => p.id !== id));
  };

  let total = 0;
  for (let i = 0; i < cart.length; i++) {
    total += cart[i].price;
  }

  return (
    <div className="cart-container">
      <h2>Cart ({cart.length})</h2>
      <div className="cart-card">
        <div className="cart-items">
          {cart.map((product) => (
            <CartItem product={product} removeProduct={removeProduct} />
          ))}
        </div>
        <div className="cart-total">Total: ${total.toFixed(2)}</div>
      </div>
    </div>
  );
}

export default CartList;
