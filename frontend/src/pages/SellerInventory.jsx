import React from "react";
import { products } from "../data/uiData";
export default function SellerInventory(){return <section className="section"><div className="container"><h1>Inventory</h1><div className="card"><table><tbody>{products.slice(0,15).map(p=><tr key={p.id}><td>{p.name}</td><td>{p.stock}</td><td>{p.stock<8?'Low':'Available'}</td></tr>)}</tbody></table></div></div></section>}
