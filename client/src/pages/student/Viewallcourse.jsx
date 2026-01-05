import React, { useState } from 'react'
import axios from 'axios'
import { publicRequest, verify } from '../../verifytoken'
import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router'
import './Viewallcourse.css'

function Viewallcourse() {

  const [allcourse, setAllcourse] = useState([])

  const navigate = useNavigate()

  const stdid = useSelector((state) => state.learn.info)


  const id = stdid?.userdetailes?.id

  async function getcourse() {
    try {
      const res = await publicRequest.get('/course/getcourse')
      setAllcourse(res.data)
    } catch (err) {
      console.log(err)
    }
  }

  async function enrollcourse(cid) {
    try {
      const res = await verify.post(`/enroll/enrollcourse/${id}/${cid}`)
      console.log(res.data)
    } catch (err) {
      console.log(err)
    }
  }

  return (
    <div className="viewallcourse-page">

    
      <div className="course-actions">
        <button onClick={getcourse}>
          Get All Available Courses
        </button>

        <button onClick={() => navigate('/viewmycourse')}>
          View My Courses
        </button>
      </div>

     
      <div className="course-grid">
        {allcourse.length === 0 ? (
          <p>No courses available</p>
        ) : (
          allcourse.map((li, index) => (
            <div className="course-card" key={li._id || index}>

              <h1 className="course-title">
                {li?.title}
              </h1>

              <p className="course-description">
                {li?.description}
              </p>

              <div className="course-meta">
                Price: ₹{li?.price}
              </div>

              <button
                className="enroll-btn"
                onClick={() => enrollcourse(li._id)}
              >
                Enroll Now
              </button>

            </div>
          ))
        )}
      </div>

    </div>
  )
}

export default Viewallcourse
