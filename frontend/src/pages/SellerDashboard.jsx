import React from "react";
import DashboardCard from "../components/DashboardCard";
export default function SellerDashboard(){return <section className="section"><div className="container"><h1>Seller Dashboard</h1><div className="dash-grid"><DashboardCard title="Products" value="120" icon="🏷️"/><DashboardCard title="Low Stock" value="8" icon="⚠️"/><DashboardCard title="Sales" value="$8.2k" icon="💰"/></div></div></section>}
