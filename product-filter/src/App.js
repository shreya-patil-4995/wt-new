import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  filterCategory,
  filterPrice,
  resetFilter,
  addProduct
} from "./redux/actions";

function App() {

  const dispatch = useDispatch();
  const products = useSelector(state => state.filtered);

  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");

  const handleAddProduct = () => {
    if (!name || !category || !price) return;

    dispatch(addProduct({
      name,
      category,
      price: Number(price)
    }));

    setName("");
    setCategory("");
    setPrice("");
  };

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>

      <h2>Product Filter</h2>

      {/* ADD PRODUCT */}
      <h3>Add Product</h3>

      <input
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        placeholder="Category"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      />

      <input
        placeholder="Price"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
      />

      <button onClick={handleAddProduct}>Add Product</button>

      <hr />

      {/* FILTERS */}
      <button onClick={() => dispatch(filterCategory("Electronics"))}>
        Electronics
      </button>

      <button onClick={() => dispatch(filterCategory("Clothing"))}>
        Clothing
      </button>

      <button onClick={() => dispatch(filterPrice(2000))}>
        Price ≤ 2000
      </button>

      <button onClick={() => dispatch(resetFilter())}>
        Reset
      </button>

      {/* DISPLAY */}
      <ul style={{ listStyle: "none" }}>
        {products.map((p, index) => (
          <li key={index}>
            {p.name} - {p.category} - ₹{p.price}
          </li>
        ))}
      </ul>

    </div>
  );
}

export default App;