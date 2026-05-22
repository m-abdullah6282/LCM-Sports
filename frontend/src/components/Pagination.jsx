import React from "react";
export default function Pagination({page,total,limit,onPage}){const pages=Math.max(1,Math.ceil(total/limit));return <div className="pagination">{Array.from({length:pages}).map((_,i)=><button key={i} className={page===i+1?"active":""} onClick={()=>onPage(i+1)}>{i+1}</button>)}</div>}
