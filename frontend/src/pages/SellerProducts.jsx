import React from "react";
import { products } from "../data/uiData";
export default function SellerProducts(){return <section className="section"><div className="container"><h1>Seller Product Management</h1><div className="card"><table><tbody>{products.slice(0,12).map(p=><tr key={p.id}><td>{p.name}</td><td>{p.category}</td><td>${p.salePrice||p.price}</td><td><button className="btn light">Edit</button></td></tr>)}</tbody></table></div></div></section>}
