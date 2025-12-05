import React from 'react'


export default function Pagination({ total, page, onPageChange }){
const perPage = 10 // OMDB returns 10 per page
const totalPages = Math.ceil(total / perPage)


function goto(p){
if(p < 1 || p > totalPages) return
onPageChange(p)
}


// produce simple prev/next + pages with up to 5 visible pages
const pages = []
const start = Math.max(1, page - 2)
const end = Math.min(totalPages, start + 4)
for(let i=start;i<=end;i++) pages.push(i)


return (
<div className="mt-6 flex items-center justify-center gap-2">
<button onClick={()=>goto(page-1)} disabled={page===1} className="px-3 py-1 border rounded">Prev</button>
{start > 1 && <button onClick={()=>goto(1)} className="px-3 py-1 border rounded">1</button>}
{start > 2 && <span className="px-2">...</span>}
{pages.map(p=> (
<button key={p} onClick={()=>goto(p)} className={`px-3 py-1 border rounded ${p===page ? 'bg-gray-200' : ''}`}>{p}</button>
))}
{end < totalPages-1 && <span className="px-2">...</span>}
{end < totalPages && <button onClick={()=>goto(totalPages)} className="px-3 py-1 border rounded">{totalPages}</button>}
<button onClick={()=>goto(page+1)} disabled={page===totalPages} className="px-3 py-1 border rounded">Next</button>
</div>
)
}