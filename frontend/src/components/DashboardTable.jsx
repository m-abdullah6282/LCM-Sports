import React from "react";
export default function DashboardTable({title,rows}){return <div className="dash-table card"><h3>{title}</h3><table><thead><tr><th>ID</th><th>Name</th><th>Status</th><th>Total</th></tr></thead><tbody>{rows.map(r=><tr key={r.id}><td>#{r.id}</td><td>{r.name}</td><td><span className="status">{r.status}</span></td><td>${r.total}</td></tr>)}</tbody></table></div>}
