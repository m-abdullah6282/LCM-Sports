import React from "react";
import { categories } from "../data/uiData";

export default function SidebarFilters({ filters, setFilters }) {
  const updateFilter = (key, value) => {
    setFilters({
      ...filters,
      [key]: value,
    });
  };

  return (
    <aside className="filters card">
      <h2>Filters</h2>

      <input
        type="text"
        placeholder="Product name"
        value={filters.search || ""}
        onChange={(event) => updateFilter("search", event.target.value)}
      />

      <select
        value={filters.category || ""}
        onChange={(event) => updateFilter("category", event.target.value)}
      >
        <option value="">All Categories</option>
        {categories.map((category) => (
          <option value={category.slug} key={category.slug}>
            {category.name}
          </option>
        ))}
      </select>

      <div className="price-row">
        <input
          type="number"
          placeholder="Min"
          value={filters.minPrice || ""}
          onChange={(event) => updateFilter("minPrice", event.target.value)}
        />

        <input
          type="number"
          placeholder="Max"
          value={filters.maxPrice || ""}
          onChange={(event) => updateFilter("maxPrice", event.target.value)}
        />
      </div>

      <select
        value={filters.rating || ""}
        onChange={(event) => updateFilter("rating", event.target.value)}
      >
        <option value="">Rating</option>
        <option value="4">4 Stars & Up</option>
        <option value="4.5">4.5 Stars & Up</option>
        <option value="4.7">4.7 Stars & Up</option>
      </select>

      <select
        value={filters.stock || ""}
        onChange={(event) => updateFilter("stock", event.target.value)}
      >
        <option value="">Stock Status</option>
        <option value="in">In Stock</option>
        <option value="out">Out of Stock</option>
      </select>

      <button
        className="btn light reset-btn"
        type="button"
        onClick={() =>
          setFilters({
            search: "",
            category: "",
            minPrice: "",
            maxPrice: "",
            rating: "",
            stock: "",
            sort: filters.sort || "newest",
          })
        }
      >
        Reset Filters
      </button>
    </aside>
  );
}