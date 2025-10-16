import React from "react";

const ProductItem = ({ product }) => {
  return (
    <li
      style={{
        marginBottom: "10px",
        padding: "10px",
        border: "1px solid #ddd",
        borderRadius: "5px",
        backgroundColor: "#fafafa",
      }}
    >
      <strong>{product.name}</strong> — ₹{product.price} ({product.category})
    </li>
  );
};

export default ProductItem;
