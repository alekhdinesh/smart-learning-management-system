import React, { useEffect, useState } from 'react'
import { verify } from '../../verifytoken'
import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router'
import './Findcreatedcourse.css'

function Findcreatedcourse() {
  const [findcourse, setFindcourse] = useState([])
  const [student, setStudent] = useState([])
  const navigate = useNavigate()
  const [studentsByCourse, setStudentsByCourse] = useState({})


  const userd = useSelector(state => state.learn.info)
  const id = userd?.userdetailes?.id

  if (!id) {
    return <div className="loading">Loading...</div>
  }

  async function getcreatedcourse() {
    try {
      const finddata = await verify.get(`/course/getcreated/${id}`)
      setFindcourse(finddata.data)
    } catch (err) {
      console.log(err)
    }
  }

  useEffect(() => {
    getcreatedcourse()
  }, [])

  function deletec(courseid) {
    verify.delete(`/course/delete/${id}/${courseid}`)
      .then(() => {
        setFindcourse(findcourse.filter(c => c._id !== courseid))
      })
      .catch(err => console.log(err))
  }

 function studentjoined(courseid) {
  verify
    .get(`/enroll/enrolledstudents/${courseid}/${id}`)
    .then(res => {
      setStudentsByCourse(prev => ({
        ...prev,
        [courseid]: res.data
      }))
    })
    .catch(err => console.log(err))
}


  return (
    <div className="findcourse-container">
      {findcourse.map((course, index) => (
        <div key={index} className="course-card">

          <h2 className="course-title">{course.title}</h2>
          <p className="course-desc">{course.description}</p>
          <p className="course-price">₹ {course.price}</p>

          <div className="course-actions">
            <button onClick={() => navigate(`/updatepage/${course._id}`)}>
              Update
            </button>
            <button className="danger" onClick={() => deletec(course._id)}>
              Delete
            </button>
            <button onClick={() => studentjoined(course._id)}>
              Students Joined
            </button>
          </div>

        {studentsByCourse[course._id]?.map((std, index) => (
  <div key={index} className="student-card">
    <h4>{std.studentId.name}</h4>
    <p>{std.studentId.email}</p>
  </div>
))}


        </div>
      ))}
    </div>
  )
}

export default Findcreatedcourse
