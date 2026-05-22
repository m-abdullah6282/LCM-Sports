import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { login } from "../features/authSlice";

export default function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleLogin = (e) => {
    e.preventDefault();

    if (!form.email || !form.password) {
      alert("Please enter email and password.");
      return;
    }

    const savedUsers = JSON.parse(localStorage.getItem("lcmUsers")) || [];

    const foundUser = savedUsers.find(
      (user) =>
        user.email.toLowerCase() === form.email.toLowerCase() &&
        user.password === form.password
    );

    if (!foundUser) {
      alert("Invalid email or password. Please register first.");
      return;
    }

    const loginUser = {
      id: foundUser.id,
      name: foundUser.name,
      email: foundUser.email,
      phone: foundUser.phone,
      role: foundUser.role || "customer",
    };

    dispatch(login(loginUser));

    alert("Login successful!");

    navigate("/", { replace: true });
  };

  return (
    <section className="auth-page">
      <div className="auth-card">
        <h1>Login</h1>

        <div className="auth-note">
          Login with your registered account to place orders, view order history,
          and track your cricket gear orders.
        </div>

        <form onSubmit={handleLogin}>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Email address"
          />

          <input
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            placeholder="Password"
          />

          <button type="submit">Login</button>
        </form>

        <p>
          New user? <Link to="/register">Register</Link>
        </p>
      </div>
    </section>
  );
}