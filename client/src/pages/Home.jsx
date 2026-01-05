import React from 'react'
import { useSelector } from 'react-redux'
import { Link, Outlet } from 'react-router'
import './Home.css'

function Home() {
  const token = useSelector(t => t.learn.token)
  const role = useSelector(r => r.learn.role)

  if (!token) {
    return <h2 className="unauthorized">Unauthorized</h2>
  }

  return (
    <div className="home-container">

      {/* SIDEBAR */}
      <aside className="sidebar">
        <h3 className="sidebar-title">
          {role?.toUpperCase()} DASHBOARD
        </h3>

        {role === 'student' && (
          <>
            <Link to="/viewallcourse" className="sidebar-link">
              View All Courses
            </Link>
            <Link to="/viewmycourse" className="sidebar-link">
              My Courses
            </Link>
          </>
        )}

        {role === 'instructor' && (
          <>
            <Link to="/createcourse" className="sidebar-link">
              Create Course
            </Link>
            <Link to="/findcourse" className="sidebar-link">
              My Courses
            </Link>
          </>
        )}
      </aside>

      {/* CONTENT */}
      <main className="content">
        <Outlet />
      </main>

    </div>
  )
}

export default Home
