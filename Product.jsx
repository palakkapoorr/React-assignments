import React from "react";

function Product({ product, onRemove }) {
  return (
    <div
      style={{
        border: "1px solid #ccc",
        margin: "10px 0",
        padding: "10px"
      }}
    >
      <h3>{product.name}</h3>
      <p>Price: ₹{product.price}</p>
      <button onClick={() => onRemove(product.id)}>Remove</button>
    </div>
  );
}

export default Product;