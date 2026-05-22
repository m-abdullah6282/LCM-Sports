
import React from "react";
import ReactDOM from "react-dom/client";
import { Provider } from "react-redux";
import { BrowserRouter } from "react-router-dom";
import { store } from "./app/store";
import App from "./App";
import "./styles/global.css";
import "./styles/layout.css";
import "./styles/home.css";
import "./styles/products.css";
import "./styles/auth.css";
import "./styles/cart.css";
import "./styles/dashboard.css";

ReactDOM.createRoot(document.getElementById("root")).render(<React.StrictMode><Provider store={store}><BrowserRouter><App /></BrowserRouter></Provider></React.StrictMode>);
