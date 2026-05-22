import React from "react";
export default function DashboardCard({title,value,icon}){return <div className="dash-card"><span>{icon}</span><h3>{value}</h3><p>{title}</p></div>}
