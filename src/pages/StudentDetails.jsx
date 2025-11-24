import React, { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { addFavorite } from '../redux/favoritesSlice'


export default function StudentDetails() {
const { id } = useParams()
const navigate = useNavigate()
const dispatch = useDispatch()


const [student, setStudent] = useState(null)
const [loading, setLoading] = useState(false)
const [error, setError] = useState(null)

useEffect(() => {
// randomuser.me doesn't support fetching by uuid directly, so fetch a batch and find by id
setLoading(true)
fetch('https://randomuser.me/api/?results=50&nat=us')
.then((r) => r.json())
.then((data) => {
const found = data.results.find((u) => u.login.uuid === id)
if (found) {
setStudent({
id: found.login.uuid,
name: `${found.name.first} ${found.name.last}`,
email: found.email,
age: found.dob.age,
city: found.location.city,
image: found.picture.large,
country: found.location.country,
})
} else {
setError('Student not found in API batch. Try going back and opening another profile.')
}
})
.catch((err) => setError(err.message || 'Fetch error'))
.finally(() => setLoading(false))
}, [id])


if (loading) return <p>Loading profile...</p>
if (error) return <p className="error">{error}</p>
if (!student) return null

return (
<div className="detail">
<img src={student.image} alt={student.name} className="detail-avatar" />
<h2>{student.name}</h2>
<p><strong>Email:</strong> {student.email}</p>
<p><strong>Age:</strong> {student.age}</p>
<p><strong>City:</strong> {student.city}</p>
<p><strong>Country:</strong> {student.country}</p>


<div className="detail-actions">
<button className="btn" onClick={() => dispatch(addFavorite(student))}>Add to Favorites</button>
<button className="btn outline" onClick={() => navigate('/students')}>Back to Students</button>
</div>
</div>
)
}