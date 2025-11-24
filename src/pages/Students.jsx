import React, { useEffect, useState } from 'react'
import StudentCard from '../components/StudentCard'


// We will use randomuser.me API to simulate students
const API = 'https://randomuser.me/api/?results=12&nat=us'


export default function Students() {
const [students, setStudents] = useState([])
const [loading, setLoading] = useState(false)
const [error, setError] = useState(null)


useEffect(() => {
let mounted = true
setLoading(true)
fetch(API)
.then((r) => r.json())
.then((data) => {
if (!mounted) return
const list = data.results.map((u) => ({
id: u.login.uuid,
name: `${u.name.first} ${u.name.last}`,
email: u.email,
country: u.location.country,
image: u.picture.medium,
}))
setStudents(list)
})
.catch((err) => setError(err.message || 'Failed to fetch'))
.finally(() => setLoading(false))


return () => { mounted = false }
}, [])


if (loading) return <p>Loading students...</p>
if (error) return <p className="error">Error: {error}</p>
if (!students || students.length === 0) return <p>No Students Found</p>


return (
<section className="students-grid">
{students.map((s) => (
<StudentCard key={s.id} student={s} />
))}
</section>
)
}