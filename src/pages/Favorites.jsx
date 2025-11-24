import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { removeFavorite, clearFavorites } from '../redux/favoritesSlice'
import { Link } from 'react-router-dom'


export default function Favorites() {
const favorites = useSelector((s) => s.favorites.favorites)
const dispatch = useDispatch()


if (!favorites || favorites.length === 0) return <p>No favorites yet.</p>


return (
<div>
<h2>Your Favorites</h2>
<button className="btn outline" onClick={() => dispatch(clearFavorites())}>Clear All</button>


<div className="favorites-list">
{favorites.map((f) => (
<div key={f.id} className="fav-card">
{f.image && <img src={f.image} alt={f.name} />}
<div>
<h3>{f.name}</h3>
<p>{f.email}</p>
<div className="fav-actions">
<Link to={`/students/${f.id}`} className="btn small">View</Link>
<button className="btn small outline" onClick={() => dispatch(removeFavorite(f.id))}>Remove</button>
</div>
</div>
</div>
))}
</div>
</div>
)
}