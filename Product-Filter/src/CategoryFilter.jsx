import React from "react";

const CategoryFilter = ({ categories, selectedCategory, onSelectCategory }) => {
  return (
    <div style={{ marginBottom: "15px" }}>
      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => onSelectCategory(cat)}
          style={{
            marginRight: "10px",
            padding: "8px 16px",
            backgroundColor: selectedCategory === cat ? "#007bff" : "#eee",
            color: selectedCategory === cat ? "#fff" : "#000",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          {cat}
        </button>
      ))}
    </div>
  );
};

export default CategoryFilter;
