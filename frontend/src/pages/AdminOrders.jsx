import React from "react";
import DashboardTable from "../components/DashboardTable";
export default function AdminOrders(){return <section className="section"><div className="container"><h1>Admin Orders</h1><DashboardTable title="All Orders" rows={[{id:401,name:'Boxing Gloves',status:'shipped',total:85},{id:402,name:'Tennis Kit',status:'cancelled',total:135}]}/></div></section>}
