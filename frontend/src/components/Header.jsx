import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { products } from "../data/uiData";
import { logout } from "../features/authSlice";

export default function Header() {
  const [q, setQ] = useState("");
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const cart = useSelector((state) => state.cart?.items || []);
  const wishlist = useSelector((state) => state.wishlist?.items || []);
  const user = useSelector((state) => state.auth?.user || null);

  const suggestions = q
    ? products
        .filter((product) =>
          [product.name, product.category, product.brand, product.keywords]
            .join(" ")
            .toLowerCase()
            .includes(q.toLowerCase())
        )
        .slice(0, 6)
    : [];

  const handleSubmit = (event) => {
    event.preventDefault();

    if (q.trim()) {
      navigate(`/products?search=${encodeURIComponent(q.trim())}`);
      setQ("");
    }
  };

  const handleOrdersClick = () => {
    if (!user) {
      navigate("/login");
      return;
    }

    navigate("/customer/orders");
  };

  const handleLogout = () => {
    dispatch(logout());
    navigate("/");
  };

  return (
    <>
      {/* Black Logo Area */}
      <header className="black-brand-header">
        <div className="container black-brand-inner">
          <Link to="/" className="text-logo logo-with-image">
            <span className="logo-image-box">
              <img src="/assets/lcm-logo.png" alt="LCM Sports Logo" />
            </span>

            <span className="logo-text-box">
              <span className="logo-small">LCM</span>
              <span className="logo-main">SPORTS</span>
              <span className="logo-industry">INDUSTRY</span>
            </span>
          </Link>

          <Link className="bag-icon" to="/cart">
            🛍️ <span>{cart.length}</span>
          </Link>
        </div>
      </header>

      {/* Search Header */}
      <div
  className="shop-header"
  style={{
    position: "sticky",
    top: 0,
    zIndex: 1000,
  }}
>
        <div className="container shop-header-inner">
          <Link className="mobile-logo" to="/">
            LCM Sports
          </Link>

          <form className="search" onSubmit={handleSubmit}>
            <input
              value={q}
              onChange={(event) => setQ(event.target.value)}
              placeholder="Search cricket bat, gloves, pads, kit bag..."
            />

            {suggestions.length > 0 && (
              <div className="suggestions">
                {suggestions.map((product) => (
                  <button
                    key={product.id}
                    type="button"
                    onClick={() => {
                      navigate(`/product/${product.slug}`);
                      setQ("");
                    }}
                  >
                    <span>{product.name}</span>
                    <small>
                      PKR {(product.salePrice || product.price).toLocaleString()}
                    </small>
                  </button>
                ))}
              </div>
            )}
          </form>

          <div className="shop-actions">
            <Link to="/wishlist" className="header-icon-btn">
              ♡ <span>Wishlist {wishlist.length}</span>
            </Link>

            {!user ? (
              <Link to="/login" className="header-icon-btn login-register-btn">
                👤 <span>Login/Register</span>
              </Link>
            ) : (
              <>
                

                <button
                  type="button"
                  className="header-icon-btn logout-header-btn"
                  onClick={handleLogout}
                >
                  ⎋ <span>Logout</span>
                </button>
              </>
            )}

            <button
              type="button"
              className="header-icon-btn order-icon-btn"
              onClick={handleOrdersClick}
            >
               <span>Orders</span>
            </button>

            <Link className="cart-pill" to="/cart">
              Cart 🛍️
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}