import React, { useState } from 'react'
import axios from 'axios'
import { Link } from 'react-router'
import './Registration.css'

function Registration() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    role: ''
  })

  function handleChange(e) {
    const { name, value } = e.target
    setForm({ ...form, [name]: value })
  }

  async function register(e) {
    e.preventDefault()
    axios.post('http://localhost:3000/reg/registering', form)
      .then((data) => console.log(data.data))
      .catch((err) => console.log(err))
  }

  return (
    <div className="register-container">
      <div className="register-card">
        <h2 className="register-title">Create Account</h2>
        <p className="register-subtitle">Join and start learning</p>

        <input
          type="text"
          name="name"
          placeholder="Full name"
          onChange={handleChange}
          className="register-input"
        />

        <input
          type="text"
          name="email"
          placeholder="Email address"
          onChange={handleChange}
          className="register-input"
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          onChange={handleChange}
          className="register-input"
        />

        <div className="role-group">
          <label className="role-option">
            <input
              type="radio"
              name="role"
              value="student"
              checked={form.role === 'student'}
              onChange={handleChange}
            />
            Student
          </label>

          <label className="role-option">
            <input
              type="radio"
              name="role"
              value="instructor"
              checked={form.role === 'instructor'}
              onChange={handleChange}
            />
            Instructor
          </label>

          <label className="role-option">
            <input
              type="radio"
              name="role"
              value="admin"
              checked={form.role === 'admin'}
              onChange={handleChange}
            />
            Admin
          </label>
        </div>

        <button onClick={register} className="register-btn">
          Sign Up
        </button>

        <p className="register-footer">
          Already have an account?
          <Link to="/"> Login</Link>
        </p>
      </div>
    </div>
  )
}

export default Registration
