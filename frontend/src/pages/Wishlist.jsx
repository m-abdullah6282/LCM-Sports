import React from "react";
import { useSelector } from "react-redux";
import ProductGrid from "../components/ProductGrid";
export default function Wishlist(){const items=useSelector(s=>s.wishlist.items);return <section className="section"><div className="container"><h1>Wishlist</h1><ProductGrid products={items}/></div></section>}
