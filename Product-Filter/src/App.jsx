import React, { useState } from "react";
import CategoryFilter from "./CategoryFilter";
import ProductList from "./ProductList";

const App = () => {
  const products = [
    { name: "Pen", price: 10, category: "Stationery" },
    { name: "Notebook", price: 50, category: "Stationery" },
    { name: "Backpack", price: 500, category: "Bags" },
    { name: "Headphones", price: 1500, category: "Electronics" },
    { name: "Charger", price: 800, category: "Electronics" },
  ];

  const categories = ["All", "Stationery", "Bags", "Electronics"];
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredProducts =
    selectedCategory === "All"
      ? products
      : products.filter((p) => p.category === selectedCategory);

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h2>Product List with Category Filter</h2>

      <CategoryFilter
        categories={categories}
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
      />

      <ProductList products={filteredProducts} />
    </div>
  );
};

export default App;
