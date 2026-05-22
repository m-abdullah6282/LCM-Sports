import React from "react";
import DashboardCard from "../components/DashboardCard";
import DashboardTable from "../components/DashboardTable";
export default function AdminDashboard(){return <section className="section"><div className="container"><h1>Admin Dashboard</h1><div className="dash-grid"><DashboardCard title="Users" value="350" icon="👥"/><DashboardCard title="Orders" value="780" icon="📦"/><DashboardCard title="Revenue" value="$25k" icon="📈"/></div><DashboardTable title="Recent Orders" rows={[{id:301,name:'Cricket Pack',status:'delivered',total:190},{id:302,name:'Cycling Helmet',status:'pending',total:60}]}/></div></section>}
