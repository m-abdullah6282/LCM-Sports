import React from "react";
import DashboardCard from "../components/DashboardCard";
export default function CustomerDashboard(){return <section className="section"><div className="container"><h1>Customer Dashboard</h1><div className="dash-grid"><DashboardCard title="Orders" value="6" icon="📦"/><DashboardCard title="Wishlist" value="12" icon="♡"/><DashboardCard title="Reward Points" value="420" icon="🏆"/></div></div></section>}
