import React, { useState, useEffect } from 'react'
import { NavLink } from 'react-router-dom'
import { FiMenu, FiX } from 'react-icons/fi'
import logo from '../assets/logo.png'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const toggleMenu = () => setMenuOpen(!menuOpen)
  const closeMenu = () => setMenuOpen(false)

  return (
    <nav className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`}>
      <div className="navbar-logo">
        <NavLink to="/" onClick={closeMenu}>
          <img src={logo} alt="Leo Club Logo" />
        </NavLink>
      </div>
      <ul className={`navbar-links ${menuOpen ? 'active' : ''}`}>
        <li><NavLink to="/" end onClick={closeMenu} className={({ isActive }) => isActive ? 'active' : ''}>Home</NavLink></li>
        <li><NavLink to="/about" onClick={closeMenu} className={({ isActive }) => isActive ? 'active' : ''}>About</NavLink></li>
        <li><NavLink to="/causes" onClick={closeMenu} className={({ isActive }) => isActive ? 'active' : ''}>Causes</NavLink></li>
        <li><NavLink to="/members" onClick={closeMenu} className={({ isActive }) => isActive ? 'active' : ''}>Members</NavLink></li>
        <li><NavLink to="/impact" onClick={closeMenu} className={({ isActive }) => isActive ? 'active' : ''}>Impact</NavLink></li>
        <li><NavLink to="/events" onClick={closeMenu} className={({ isActive }) => isActive ? 'active' : ''}>Events</NavLink></li>
        <li><NavLink to="/join" onClick={closeMenu} className={({ isActive }) => isActive ? 'active' : ''}>Join</NavLink></li>
        <li><NavLink to="/contact" onClick={closeMenu} className={({ isActive }) => isActive ? 'active' : ''}>Contact</NavLink></li>
      </ul>
      <div
        className="navbar-menu-icon"
        onClick={toggleMenu}
        aria-label="Toggle menu"
        role="button"
        tabIndex={0}
        onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && toggleMenu()}
      >
        {menuOpen ? <FiX size={28} color="#d4af37" /> : <FiMenu size={28} color="#d4af37" />}
      </div>
    </nav>
  )
}
