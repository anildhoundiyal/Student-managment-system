import React from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { useSelector } from 'react-redux'


export default function Navbar({ logoText = 'Logo', onToggleTheme, theme }) {
const count = useSelector((s) => s.favorites.favorites.length)
const loc = useLocation()


const activeClass = (path) => (loc.pathname === path ? 'nav-link active' : 'nav-link')


return (
<nav className="navbar">
<div className="logo">{logoText}</div>
<ul className="nav-list">
<li><NavLink to="/" className={({isActive}) => isActive ? 'nav-link active' : 'nav-link'}>Home</NavLink></li>
<li><NavLink to="/students" className={({isActive}) => isActive ? 'nav-link active' : 'nav-link'}>Students</NavLink></li>
<li><NavLink to="/favorites" className={({isActive}) => isActive ? 'nav-link active' : 'nav-link'}>Favorites <span className="fav-count">{count}</span></NavLink></li>
<li><NavLink to="/about" className={({isActive}) => isActive ? 'nav-link active' : 'nav-link'}>About</NavLink></li>
</ul>
<div className="nav-actions">
<button onClick={onToggleTheme} className="btn">{theme === 'light' ? 'Dark' : 'Light'} Mode</button>
</div>
</nav>
)
}