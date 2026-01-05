import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { useDispatch } from 'react-redux'
import { logingin } from '../redux/Userslice'
import { publicRequest } from '../verifytoken'
import './Login.css'

function Login() {
  const [from, setForm] = useState({
    email: '',
    password: ''
  })

  const dispatch = useDispatch()
  const navigate = useNavigate()

  function handleChange(e) {
    const { name, value } = e.target
    setForm({ ...from, [name]: value })
  }

  function submit() {
    publicRequest.post('/login/logdata', from)
      .then((logdata) => {
        dispatch(logingin(logdata.data))
        navigate('/home')
      })
      .catch((err) => console.log(err))
  }

  return (
    <div className="login-container">
      <div className="login-card">
        <h2 className="login-title">Welcome Back</h2>
        <p className="login-subtitle">Login to continue</p>

        <input
          type="text"
          name="email"
          placeholder="Email address"
          onChange={handleChange}
          className="login-input"
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          onChange={handleChange}
          className="login-input"
        />

        <button onClick={submit} className="login-btn">
          Login
        </button>

        <p className="login-footer">
          Don’t have an account?
          <Link to="/register"> Register</Link>
        </p>
      </div>
    </div>
  )
}

export default Login
