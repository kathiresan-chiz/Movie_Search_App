import React from 'react'
import MovieGrid from '../components/MovieGrid'


export default function FavoritesPage({ favorites, toggleFav }) {
// favorites is an object keyed by imdbID -> movie object
const favList = Object.values(favorites || {})


return (
<div className="p-4 max-w-5xl mx-auto">
<h1 className="text-2xl font-bold mb-4">Favorites</h1>
{favList.length === 0 ? (
<div>No favorites yet.</div>
) : (
<MovieGrid movies={favList} onToggleFav={toggleFav} favorites={favorites} />
)}
</div>
)
}