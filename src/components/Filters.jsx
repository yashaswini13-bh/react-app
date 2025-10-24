import React from "react";

export default function Filters({ filters, setFilters, categories }) {
  const handleChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  const handlePriceChange = (e) => {
    const [min, max] = e.target.value.split(",").map(Number);
    setFilters({ ...filters, minPrice: min, maxPrice: max });
  };

  return (
    <div className="filters">
      <input
        type="text"
        name="search"
        placeholder="Search by name"
        value={filters.search}
        onChange={handleChange}
      />

      <select name="category" value={filters.category} onChange={handleChange}>
        <option value="">All Categories</option>
        {categories.map((c) => (
          <option key={c}>{c}</option>
        ))}
      </select>

      <label>
        Price Range: {filters.minPrice} - {filters.maxPrice}
      </label>
      <input
        type="range"
        min="0"
        max="2000"
        step="10"
        value={`${filters.minPrice},${filters.maxPrice}`}
        onChange={handlePriceChange}
      />
    </div>
  );
}
