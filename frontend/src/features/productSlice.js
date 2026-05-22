import { createSlice } from "@reduxjs/toolkit";
import { products } from "../data/uiData";

function applyFilters(list, f = {}) {
  let out = [...list];
  if (f.category) out = out.filter(p => p.category.toLowerCase() === String(f.category).toLowerCase() || p.categorySlug === f.category);
  if (f.search) { const q = f.search.toLowerCase(); out = out.filter(p => [p.name,p.category,p.brand,p.keywords].join(" ").toLowerCase().includes(q)); }
  if (f.brand) out = out.filter(p => p.brand === f.brand);
  if (f.stock === "in") out = out.filter(p => p.stock > 0);
  if (f.stock === "out") out = out.filter(p => p.stock <= 0);
  if (f.minPrice) out = out.filter(p => (p.salePrice || p.price) >= Number(f.minPrice));
  if (f.maxPrice) out = out.filter(p => (p.salePrice || p.price) <= Number(f.maxPrice));
  if (f.rating) out = out.filter(p => p.rating >= Number(f.rating));
  if (f.sort === "price-low") out.sort((a,b)=>(a.salePrice||a.price)-(b.salePrice||b.price));
  else if (f.sort === "price-high") out.sort((a,b)=>(b.salePrice||b.price)-(a.salePrice||a.price));
  else if (f.sort === "rating") out.sort((a,b)=>b.rating-a.rating);
  else if (f.sort === "name") out.sort((a,b)=>a.name.localeCompare(b.name));
  else out.sort((a,b)=>b.id-a.id);
  return out;
}

const productSlice = createSlice({
  name: "products",
  initialState: { all: products, items: products.slice(0, 12), loading: false, total: products.length, page: 1, limit: 12 },
  reducers: {
    fetchProducts: (state, action) => {
      const f = action.payload || {}; const page = Number(f.page || 1); const limit = Number(f.limit || 12); const filtered = applyFilters(state.all, f);
      state.items = filtered.slice((page - 1) * limit, page * limit); state.total = filtered.length; state.page = page; state.limit = limit; state.loading = false;
    },
    addProduct: (state, action) => { state.all.unshift({ id: Date.now(), ...action.payload }); state.items = state.all.slice(0, state.limit); },
    updateProduct: (state, action) => { state.all = state.all.map(p => p.id === action.payload.id ? { ...p, ...action.payload } : p); state.items = state.items.map(p => p.id === action.payload.id ? { ...p, ...action.payload } : p); },
    deleteProduct: (state, action) => { state.all = state.all.filter(p => p.id !== action.payload); state.items = state.items.filter(p => p.id !== action.payload); }
  }
});
export const { fetchProducts, addProduct, updateProduct, deleteProduct } = productSlice.actions;
export default productSlice.reducer;
