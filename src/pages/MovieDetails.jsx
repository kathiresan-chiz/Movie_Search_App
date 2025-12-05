import React, { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { getMovieById } from '../api/omdb'


export default function MovieDetails(){
const { id } = useParams()
const [movie, setMovie] = useState(null)
const [loading, setLoading] = useState(true)
const [error, setError] = useState(null)


useEffect(()=>{
let mounted = true
setLoading(true)
setError(null)
getMovieById(id).then(data =>{
if(!mounted) return
if(data.Response === 'False') setError(data.Error || 'Movie not found')
else setMovie(data)
}).catch(err => setError(err.message)).finally(()=>mounted && setLoading(false))
return ()=> mounted = false
},[id])


if(loading) return <div className="py-8 text-center">Loading...</div>
if(error) return <div className="py-8 text-center text-red-600">{error}</div>
if(!movie) return null


const poster = movie.Poster && movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/400x600?text=No+Image'

return (
<div className="bg-white rounded shadow p-6">
<div className="flex flex-col md:flex-row gap-6">
<img src={poster} alt={movie.Title} className="w-full md:w-1/3 h-auto rounded" />
<div className="flex-1">
<h2 className="text-2xl font-bold">{movie.Title} <span className="text-gray-500">({movie.Year})</span></h2>
<p className="text-sm text-gray-600 mb-2">{movie.Rated} • {movie.Runtime} • {movie.Genre}</p>
<p className="mb-4">{movie.Plot}</p>


<div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
<div>
<h4 className="font-semibold">Director</h4>
<p className="text-sm">{movie.Director}</p>
</div>
<div>
<h4 className="font-semibold">Cast</h4>
<p className="text-sm">{movie.Actors}</p>
</div>
<div>
<h4 className="font-semibold">Language</h4>
<p className="text-sm">{movie.Language}</p>
</div>
<div>
<h4 className="font-semibold">Awards</h4>
<p className="text-sm">{movie.Awards}</p>
</div>
</div>


<div className="mt-4">
<h4 className="font-semibold">Ratings</h4>
<ul className="text-sm">
{movie.Ratings && movie.Ratings.length > 0 ? movie.Ratings.map(r => (
<li key={r.Source}>{r.Source}: {r.Value}</li>
)) : <li>N/A</li>}
</ul>
</div>


<div className="mt-6 flex gap-2">
<Link to="/" className="px-4 py-2 border rounded">Back</Link>
<a href={`https://www.imdb.com/title/${movie.imdbID}`} target="_blank" rel="noreferrer" className="px-4 py-2 bg-yellow-400 rounded">Open on IMDB</a>
</div>
</div>
</div>
</div>
)
}