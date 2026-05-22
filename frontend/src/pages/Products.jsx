import React, { useEffect, useMemo, useState } from "react";
import { useLocation } from "react-router-dom";
import { products } from "../data/uiData";
import ProductGrid from "../components/ProductGrid";
import SidebarFilters from "../components/SidebarFilters";
import Pagination from "../components/Pagination";

export default function Products() {
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const searchFromUrl = queryParams.get("search") || "";

  const [filters, setFilters] = useState({
    search: searchFromUrl,
    category: "",
    minPrice: "",
    maxPrice: "",
    rating: "",
    stock: "",
    sort: "newest",
  });

  const [page, setPage] = useState(1);
  const perPage = 12;

  useEffect(() => {
    setFilters((previous) => ({
      ...previous,
      search: searchFromUrl,
    }));
    setPage(1);
  }, [searchFromUrl]);

  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (filters.search) {
      const searchText = filters.search.toLowerCase();

      result = result.filter((product) =>
        [
          product.name,
          product.category,
          product.categorySlug,
          product.brand,
          product.keywords,
          product.description,
        ]
          .join(" ")
          .toLowerCase()
          .includes(searchText)
      );
    }

    if (filters.category) {
      result = result.filter(
        (product) => product.categorySlug === filters.category
      );
    }

    if (filters.minPrice) {
      result = result.filter(
        (product) =>
          Number(product.salePrice || product.price) >= Number(filters.minPrice)
      );
    }

    if (filters.maxPrice) {
      result = result.filter(
        (product) =>
          Number(product.salePrice || product.price) <= Number(filters.maxPrice)
      );
    }

    if (filters.rating) {
      result = result.filter(
        (product) => Number(product.rating) >= Number(filters.rating)
      );
    }

    if (filters.stock === "in") {
      result = result.filter((product) => product.stock > 0);
    }

    if (filters.stock === "out") {
      result = result.filter((product) => product.stock <= 0);
    }

    if (filters.sort === "price-low") {
      result.sort(
        (a, b) => Number(a.salePrice || a.price) - Number(b.salePrice || b.price)
      );
    }

    if (filters.sort === "price-high") {
      result.sort(
        (a, b) => Number(b.salePrice || b.price) - Number(a.salePrice || a.price)
      );
    }

    if (filters.sort === "rating") {
      result.sort((a, b) => Number(b.rating) - Number(a.rating));
    }

    if (filters.sort === "name") {
      result.sort((a, b) => a.name.localeCompare(b.name));
    }

    if (filters.sort === "newest") {
      result.sort((a, b) => Number(b.id) - Number(a.id));
    }

    return result;
  }, [filters]);

  const totalPages = Math.ceil(filteredProducts.length / perPage);

  const paginatedProducts = filteredProducts.slice(
    (page - 1) * perPage,
    page * perPage
  );

  return (
    <section className="section">
      <div className="container products-layout">
        <SidebarFilters filters={filters} setFilters={setFilters} />

        <div>
          <div className="products-top">
            <div>
              <p className="muted">{filteredProducts.length} products found</p>
              <h1>All Sports Products</h1>
            </div>

            <select
              value={filters.sort}
              onChange={(event) => {
                setFilters({ ...filters, sort: event.target.value });
                setPage(1);
              }}
            >
              <option value="newest">Newest</option>
              <option value="price-low">Price Low to High</option>
              <option value="price-high">Price High to Low</option>
              <option value="rating">Rating</option>
              <option value="name">Name</option>
            </select>
          </div>

          <ProductGrid products={paginatedProducts} />

          <Pagination
            page={page}
            totalPages={totalPages}
            setPage={setPage}
          />
        </div>
      </div>
    </section>
  );
}