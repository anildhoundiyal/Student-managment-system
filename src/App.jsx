import React, { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Students from './pages/Students'
import StudentDetails from './pages/StudentDetails'
import Favorites from './pages/Favorites'
import About from './pages/About'


export default function App() {
const [theme, setTheme] = useState('light')
const toggleTheme = () => setTheme((t) => (t === 'light' ? 'dark' : 'light'))


return (
<div className={`app ${theme}`}>
<Navbar logoText="Smart Students" onToggleTheme={toggleTheme} theme={theme} />


<main className="container">
<Routes>
<Route path="/" element={<Home title="Welcome" subtitle="Manage students easily" />} />
<Route path="/students" element={<Students />} />
<Route path="/students/:id" element={<StudentDetails />} />
<Route path="/favorites" element={<Favorites />} />
<Route path="/about" element={<About />} />
</Routes>
</main>
</div>
)
}