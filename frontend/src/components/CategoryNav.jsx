import React from "react";
import { NavLink } from "react-router-dom";

export default function CategoryNav() {
  return (
    <nav className="main-menu">
      <div className="container menu-inner">
        <NavLink
          to="/"
          end
          className={({ isActive }) => (isActive ? "active-menu" : "")}
        >
          HOME
        </NavLink>

        <NavLink
          to="/products"
          className={({ isActive }) => (isActive ? "active-menu" : "")}
        >
          PRODUCTS
        </NavLink>

        <NavLink
          to="/blogs"
          className={({ isActive }) => (isActive ? "active-menu" : "")}
        >
          BLOGS
        </NavLink>


        <NavLink
          to="/contact"
          className={({ isActive }) => (isActive ? "active-menu" : "")}
        >
          CONTACT US
        </NavLink>
      </div>
    </nav>
  );
}