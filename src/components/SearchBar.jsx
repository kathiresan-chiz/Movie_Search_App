import React from 'react'


export default function SearchBar({ query, setQuery, onSearch, type, setType }) {
return (
<form
className="flex gap-2 w-full md:w-3/4"
onSubmit={(e) => {
e.preventDefault()
onSearch()
}}
>
<input
className="flex-1 rounded-md p-2 border border-slate-300 focus:outline-none focus:ring-2"
placeholder="Search movies or keywords..."
value={query}
onChange={(e) => setQuery(e.target.value)}
/>


<select
value={type}
onChange={(e) => setType(e.target.value)}
className="rounded-md p-2 border border-slate-300"
aria-label="Filter by type"
>
<option value="">All</option>
<option value="movie">Movie</option>
<option value="series">Series</option>
<option value="episode">Episode</option>
</select>


<button
type="submit"
className="px-4 py-2 rounded-md bg-sky-600 text-white hover:bg-sky-700"
>
Search
</button>
</form>
)
}