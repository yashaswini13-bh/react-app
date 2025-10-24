import React, { useEffect, useState } from "react";
import productsData from "../data/products";
import Filters from "./Filters";
import { useSearchParams } from "react-router-dom";

export default function ProductList() {
  const categories = [...new Set(productsData.map((p) => p.category))];
  const [searchParams, setSearchParams] = useSearchParams();

  const [filters, setFilters] = useState({
    search: searchParams.get("search") || "",
    category: searchParams.get("category") || "",
    minPrice: Number(searchParams.get("minPrice")) || 0,
    maxPrice: Number(searchParams.get("maxPrice")) || 2000,
  });

  useEffect(() => {
    setSearchParams(filters);
  }, [filters]);

  const filtered = productsData.filter((p) => {
    const matchesName = p.name.toLowerCase().includes(filters.search.toLowerCase());
    const matchesCat = filters.category ? p.category === filters.category : true;
    const matchesPrice = p.price >= filters.minPrice && p.price <= filters.maxPrice;
    return matchesName && matchesCat && matchesPrice;
  });

  return (
    <div>
      <h2>Product List</h2>
      <Filters filters={filters} setFilters={setFilters} categories={categories} />
      <div className="grid">
        {filtered.map((p) => (
          <div className="card" key={p.id}>
            <h3>{p.name}</h3>
            <p>{p.category}</p>
            <strong>${p.price}</strong>
          </div>
        ))}
      </div>
    </div>
  );
}
