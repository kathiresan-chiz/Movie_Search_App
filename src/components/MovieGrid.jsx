import React from 'react'
import MovieCard from './MovieCard'


export default function MovieGrid({ movies, onToggleFav, favorites }) {
if (!movies || movies.length === 0) return null


return (
<div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
{movies.map((m) => (
<MovieCard
key={m.imdbID}
movie={m}
onToggleFav={onToggleFav}
isFav={Boolean(favorites[m.imdbID])}
/>
))}
</div>
)
}