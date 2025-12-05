import React, { useState, useEffect } from 'react'
import { searchMovies } from '../api/omdb'
import MovieCard from '../components/MovieCard'
import Pagination from '../components/Pagination'


const TYPE_OPTIONS = [
{ value: 'all', label: 'All' },
{ value: 'movie', label: 'Movie' },
{ value: 'series', label: 'Series' },
{ value: 'episode', label: 'Episode' },
]

export default function SearchPage({ showFavoritesOnly=false }){
const [query, setQuery] = useState('')
const [type, setType] = useState('all')
const [page, setPage] = useState(1)
const [results, setResults] = useState([])
const [totalResults, setTotalResults] = useState(0)
const [loading, setLoading] = useState(false)
const [error, setError] = useState(null)


// Favorites come from localStorage
const [favorites, setFavorites] = useState(() => {
try{
const raw = localStorage.getItem('favorites')
return raw ? JSON.parse(raw) : {}
}catch(e){ return {} }
})


useEffect(()=>{
localStorage.setItem('favorites', JSON.stringify(favorites))
},[favorites])


useEffect(()=>{
// if user wants to view just favorites, load them into results
if(showFavoritesOnly){
const favArray = Object.values(favorites)
setResults(favArray)
setTotalResults(favArray.length)
setError(null)
setLoading(false)
}
},[showFavoritesOnly, favorites])
async function doSearch(q, pageNumber=1, typeVal=type){
setLoading(true)
setError(null)
setResults([])
try{
const data = await searchMovies({ q, page: pageNumber, type: typeVal })
if(data.Response === 'False'){
// API-level error (e.g., Movie not found!)
setError(data.Error || 'No results')
setResults([])
setTotalResults(0)
}else{
setResults(data.Search || [])
setTotalResults(Number(data.totalResults) || 0)
}
}catch(err){
setError(err.message)
}finally{
setLoading(false)
}
}
function onSubmit(e){
e.preventDefault()
if(!query.trim()){
setError('Please enter a movie name or keyword')
return
}
setPage(1)
doSearch(query.trim(), 1, type)
}
function toggleFavorite(item){
setFavorites(prev =>{
const copy = { ...prev }
if(copy[item.imdbID]) delete copy[item.imdbID]
else copy[item.imdbID] = item
return copy
})
}
return (
<div>
<form onSubmit={onSubmit} className="flex gap-2 mb-4">
<input value={query} onChange={(e)=>setQuery(e.target.value)} placeholder="Search movies or keywords" className="flex-1 p-2 border rounded" />
<select value={type} onChange={(e)=>setType(e.target.value)} className="p-2 border rounded">
{TYPE_OPTIONS.map(o=> <option key={o.value} value={o.value}>{o.label}</option>)}
</select>
<button className="px-4 py-2 bg-blue-600 text-white rounded">Search</button>
</form>


{loading && <div className="py-8 text-center">Loading...</div>}
{error && <div className="py-4 text-center text-red-600">{error}</div>}


{!loading && !error && results.length === 0 && !showFavoritesOnly && (
<div className="py-8 text-center text-gray-600">No results yet — try searching for "batman"</div>
)}


<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
{results.map(movie => (
<MovieCard key={movie.imdbID} movie={movie} isFavorite={!!favorites[movie.imdbID]} onToggleFav={()=>toggleFavorite(movie)} />
))}
</div>


{/* Pagination only when not showing favorites */}
{!showFavoritesOnly && totalResults > 0 && (
<Pagination total={totalResults} page={page} onPageChange={(p)=>{ setPage(p); doSearch(query, p, type); }} />
)}
</div>
)
}