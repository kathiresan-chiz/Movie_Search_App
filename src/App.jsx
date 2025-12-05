import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import SearchPage from './pages/SearchPage'
import MovieDetails from './pages/MovieDetails'


export default function App(){
return (
<div className="min-h-screen bg-gray-50">
<header className="bg-white shadow-sm">
<div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
<Link to="/" className="text-2xl font-bold">🎬 MovieSearch</Link>
<nav>
<Link to="/" className="mr-4 text-sm">Search</Link>
<Link to="/favorites" className="text-sm">Favorites</Link>
</nav>
</div>
</header>


<main className="max-w-5xl mx-auto p-4">
<Routes>
<Route path="/" element={<SearchPage/>} />
<Route path="/movie/:id" element={<MovieDetails/>} />
<Route path="/favorites" element={<SearchPage showFavoritesOnly/>} />
</Routes>
</main>


{/* <footer className="text-center text-sm py-6 text-gray-500">
OMDB API
</footer> */}
</div>
)
}