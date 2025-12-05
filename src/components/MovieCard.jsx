import React from 'react'
import { Link } from 'react-router-dom'


export default function MovieCard({ movie, isFavorite, onToggleFav }){
const poster = movie.Poster && movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/300x440?text=No+Image'
return (
<div className="bg-white rounded shadow p-3 flex flex-col">
<img src={poster} alt={`${movie.Title} poster`} className="w-full h-72 object-cover rounded" />
<div className="mt-2 flex-1">
<h3 className="font-semibold">{movie.Title}</h3>
<p className="text-sm text-gray-500">{movie.Year} • {movie.Type}</p>
</div>
<div className="mt-3 flex items-center justify-between">
<Link to={`/movie/${movie.imdbID}`} className="text-sm text-blue-600">Details</Link>
<button onClick={onToggleFav} className="text-sm px-2 py-1 border rounded">
{isFavorite ? 'Remove ★' : 'Favorite ☆'}
</button>
</div>
</div>
)
}