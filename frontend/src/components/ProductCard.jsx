import React from "react";
import { Link } from "react-router-dom";

export default function ProductCard({ product }) {
  return (
    <div className="pilano-product-card">
      <Link to={`/product/${product.slug}`} className="pilano-img-box">
        <img src={product.image} alt={product.name} />
        {product.isNew && <span className="vertical-new">NEW</span>}
      </Link>

      <Link to={`/product/${product.slug}`}>
        <h3>{product.name}</h3>
      </Link>

      <h4>PKR {(product.salePrice || product.price).toLocaleString()}</h4>

      <div className="color-dots">
        {product.colors?.map((color) => (
          <span key={color} style={{ background: color }} />
        ))}
      </div>
    </div>
  );
}