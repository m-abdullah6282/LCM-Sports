import React from "react";
import { demoUsers } from "../data/uiData";
export default function AdminUsers(){return <section className="section"><div className="container"><h1>Admin Users</h1><div className="card"><table><tbody>{demoUsers.map(u=><tr key={u.id}><td>{u.name}</td><td>{u.email}</td><td>{u.role}</td></tr>)}</tbody></table></div></div></section>}
