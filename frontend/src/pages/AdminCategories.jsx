import React from "react";
import { categories } from "../data/uiData";
export default function AdminCategories(){return <section className="section"><div className="container"><h1>Admin Categories</h1><div className="grid circle-cats">{categories.map(c=><div className="circle-cat card" key={c.slug}><img src={c.image}/><h3>{c.icon} {c.name}</h3></div>)}</div></div></section>}
