import React, { useState } from 'react'
import { verify } from '../../verifytoken'
import { useParams } from 'react-router'
import { useSelector } from 'react-redux'
import './Updatecourse.css'

function Updatecourse() {
  const [course, setCourse] = useState({
    title: '',
    description: '',
    price: '',
    lesson: [{ title: '', videoUrl: '' }]
  })

  const { courseid } = useParams()

  const userd = useSelector(state => state.learn.info)
  const id = userd?.userdetailes?.id

  function handleChange(e) {
    const { name, value } = e.target
    setCourse({ ...course, [name]: value })
  }

  function handlelessonChange(index, e) {
    const { name, value } = e.target
    const updatelesson = [...course.lesson]
    updatelesson[index][name] = value
    setCourse({ ...course, lesson: updatelesson })
  }

  function addlesson() {
    setCourse({
      ...course,
      lesson: [...course.lesson, { title: '', videoUrl: '' }]
    })
  }

  function update() {
    verify.put(`/course/update/${id}/${courseid}`, course)
      .then(res => console.log(res.data))
      .catch(err => console.log(err))
  }

  return (
    <div className="updatecourse-container">
      <div className="updatecourse-card">

        <h2 className="updatecourse-title">Update Course</h2>
        <p className="updatecourse-subtitle">Modify your course content</p>

        <input
          className="updatecourse-input"
          type="text"
          name="title"
          placeholder="Course title"
          onChange={handleChange}
        />

        <input
          className="updatecourse-input"
          type="text"
          name="description"
          placeholder="Course description"
          onChange={handleChange}
        />

        <input
          className="updatecourse-input"
          type="number"
          name="price"
          placeholder="Price"
          onChange={handleChange}
        />

        <h3 className="lesson-heading">Lessons</h3>

        {course.lesson.map((li, index) => (
          <div key={index} className="lesson-card">
            <input
              className="updatecourse-input"
              type="text"
              name="title"
              placeholder="Lesson title"
              onChange={(e) => handlelessonChange(index, e)}
            />
            <input
              className="updatecourse-input"
              type="text"
              name="videoUrl"
              placeholder="Video URL"
              onChange={(e) => handlelessonChange(index, e)}
            />
          </div>
        ))}

        <button className="add-lesson-btn" onClick={addlesson}>
          + Add Lesson
        </button>

        <button className="updatecourse-btn" onClick={update}>
          Update Course
        </button>

      </div>
    </div>
  )
}

export default Updatecourse
