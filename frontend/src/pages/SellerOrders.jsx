import React from "react";
import DashboardTable from "../components/DashboardTable";
export default function SellerOrders(){return <section className="section"><div className="container"><h1>Seller Orders</h1><DashboardTable title="Recent Orders" rows={[{id:201,name:'Gym Bundle',status:'packed',total:240},{id:202,name:'Football Kit',status:'confirmed',total:120}]}/></div></section>}
