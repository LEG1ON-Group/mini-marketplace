import React from 'react'

function CartItem({ product, removeProduct }) {
  return (
    <div className="cart-item" key={product.id}>
      <span className="cart-item-title">{product.title}</span>
      <button onClick={() => removeProduct(product.id)}>❌</button>
    </div>
  );
}

export default CartItem