import React from "react";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";

export default function ProtectedRoute() {
  const location = useLocation();

  const reduxUser = useSelector((state) => state.auth?.user || null);

  const localUser = localStorage.getItem("lcmCurrentUser")
    ? JSON.parse(localStorage.getItem("lcmCurrentUser"))
    : null;

  const user = reduxUser || localUser;

  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return <Outlet />;
}