import React from 'react'
import { Link, useNavigate } from 'react-router'
import { useDispatch } from 'react-redux'
import { logout } from '../../redux/Userslice'
import './navbar.css'

function Navbar() {
  const navigate = useNavigate()
  const dispatch = useDispatch()

  function loggingout() {
    dispatch(logout())
    navigate('/')
  }

  return (
    <nav className="navbar">
      <div className="navbar-left">
        <Link to="/home" className="navbar-logo">
          Home
        </Link>
      </div>

      <div className="navbar-right">
        <button className="logout-btn" onClick={loggingout}>
          Logout
        </button>
      </div>
    </nav>
  )
}

export default Navbar
