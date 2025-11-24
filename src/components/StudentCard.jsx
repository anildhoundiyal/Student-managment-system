import React from 'react'
import { Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { addFavorite } from '../redux/favoritesSlice'


export default function StudentCard({ student }) {
const dispatch = useDispatch()
const favorites = useSelector((s) => s.favorites.favorites)
const isFav = favorites.find((f) => f.id === student.id)


return (
<div className="card">
{student.image && <img src={student.image} alt={student.name} className="avatar" />}
<h3>{student.name}</h3>
<p>{student.email}</p>
<p className="muted">{student.country || student.role || ''}</p>


<div className="card-actions">
<Link to={`/students/${student.id}`} className="btn small">View Profile</Link>
<button
className="btn outline small"
onClick={() => dispatch(addFavorite(student))}
disabled={!!isFav}
>
{isFav ? 'Added' : 'Add to Favorites'}
</button>
</div>
</div>
)
}