import React, { useState } from "react";
import Product from "./components/Product";

function App() {
  const [products, setProducts] = useState([
    { id: 1, name: "Laptop", price: 50000 },
    { id: 2, name: "Mobile", price: 20000 }
  ]);

  const addProduct = () => {
    const newProduct = {
      id: Date.now(),
      name: "New Product",
      price: 1000
    };
    setProducts([...products, newProduct]);
  };

  const removeProduct = (id) => {
    setProducts(products.filter((product) => product.id !== id));
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Product List</h1>

      <button onClick={addProduct}>Add Product</button>

      {products.length === 0 ? (
        <p>No products available</p>
      ) : (
        products.map((product) => (
          <Product
            key={product.id}
            product={product}
            onRemove={removeProduct}
          />
        ))
      )}
    </div>
  );
}

export default App;

