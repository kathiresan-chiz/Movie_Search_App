const API_KEY = 'cfb166c2'
const BASE = 'https://www.omdbapi.com/'


async function fetchJSON(url){
const res = await fetch(url)
if(!res.ok) throw new Error('Network response was not ok')
const data = await res.json()
return data
}


export async function searchMovies({q, type, page=1}){
if(!q) return { Error: 'No query provided' }
const params = new URLSearchParams({ apikey: API_KEY, s: q, page: page })
if(type && type !== 'all') params.set('type', type)
const url = `${BASE}?${params.toString()}`
const data = await fetchJSON(url)
return data
}


export async function getMovieById(id){
const params = new URLSearchParams({ apikey: API_KEY, i: id, plot: 'full' })
const url = `${BASE}?${params.toString()}`
const data = await fetchJSON(url)
return data
}