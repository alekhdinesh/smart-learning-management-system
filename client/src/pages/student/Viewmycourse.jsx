import React, { useEffect, useState } from 'react'
import { verify } from '../../verifytoken'
import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router'
import './Viewmycourse.css'

function Viewmycourse() {

  const [mycourse, setMycourse] = useState([])
  const navigate = useNavigate()

  const userd = useSelector(state => state.learn.info)
  const id = userd?.userdetailes?.id

  const fetchcourse = async () => {
    if (!id) return

    try {
      const coursedata = await verify.get(`/course/getenrolledcourse/${id}`)
      setMycourse(coursedata.data)
    } catch (err) {
      console.log(err)
    }
  }

  useEffect(() => {
    fetchcourse()
  }, [id])

  return (
    <div className="viewmycourse-page">

      <h1 className="page-title">My Enrolled Courses</h1>

      <div className="mycourse-grid">
        {mycourse.length === 0 ? (
          <p>No enrolled courses found</p>
        ) : (
          mycourse.map((c, index) => (
            <div className="mycourse-card" key={index}>

              <h2 className="course-title">
                {c.courseId?.title}
              </h2>

              <p className="course-description">
                {c.courseId?.description}
              </p>

              <div className="course-price">
                Price: ₹{c.courseId?.price}
              </div>

              {/* ===== LESSON CONTAINER ===== */}
              <div className="lesson-container">
                {c.courseId?.lesson?.map((lessons, idx) => (
                  <div className="lesson-card" key={idx}>
                    <h4 className="lesson-title">
                      {lessons.title}
                    </h4>
                    <p className="lesson-video">
                      {lessons.videoUrl}
                    </p>
                  </div>
                ))}
              </div>

              {/* ===== ACTION BUTTONS ===== */}
              <div className="course-actions">
                <button
                  className="progress-btn"
                  onClick={() => navigate(`/progress/${c.courseId._id}`)}
                >
                  Mark Progress
                </button>

                <button
                  className="view-btn"
                  onClick={() => navigate(`/viewprogress/${c.courseId._id}`)}
                >
                  View Progress
                </button>
              </div>

            </div>
          ))
        )}
      </div>

    </div>
  )
}

export default Viewmycourse
