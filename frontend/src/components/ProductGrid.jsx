import React from "react";
import Loader from "./Loader";
import ProductCard from "./ProductCard";
export default function ProductGrid({products,loading}){if(loading)return <Loader/>;return <div className="product-grid">{products.map(p=><ProductCard product={p} key={p.id}/>)}</div>}
