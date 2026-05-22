import React, { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "../features/productSlice";
import ProductGrid from "../components/ProductGrid";
import { categories } from "../data/uiData";

export default function CategoryProducts() {
  const { slug } = useParams();
  const dispatch = useDispatch();
  const { items } = useSelector((state) => state.products);

  const category = categories.find((cat) => cat.slug === slug);

  useEffect(() => {
    dispatch(
      fetchProducts({
        category: slug,
        limit: 15,
        page: 1,
        sort: "name",
      })
    );
  }, [dispatch, slug]);

  if (!category) {
    return (
      <section className="section">
        <div className="container">
          <div className="card empty-state">
            <h2>Category not found</h2>
            <p className="muted">
              Only Cricket, Football, Basketball, and Tennis categories are
              available now.
            </p>
            <Link className="btn" to="/">
              Go Home
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="section">
      <div className="container">
        <div className="category-hero-card">
          <div>
            <p className="muted">LCM Sports Category</p>
            <h1>
              {category.icon} {category.name}
            </h1>
            <p>
              Explore {category.name.toLowerCase()} related products only. Every
              category has basic sports items with price, stock, rating,
              wishlist, compare, and cart buttons.
            </p>

            <div className="category-hero-actions">
              <Link className="btn" to="/products">
                All Products
              </Link>
              <Link className="btn light" to="/cart">
                Go to Cart
              </Link>
            </div>
          </div>

          <img src={category.image} alt={category.name} />
        </div>

        <div className="section-row">
          <h2>{category.name} Products</h2>
          <p className="muted">{items.length} products showing</p>
        </div>

        <ProductGrid products={items} />

        {items.length === 0 && (
          <div className="card empty-state">
            <h3>No products found</h3>
            <p className="muted">
              Check category slug or product category name in uiData.js.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}