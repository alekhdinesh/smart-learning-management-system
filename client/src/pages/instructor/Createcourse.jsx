import React, { useState, useEffect } from 'react'
import { useSelector } from 'react-redux'
import { verify } from '../../verifytoken'
import './Createcourse.css'

function Createcourse() {
  const initialState = {
    title: '',
    description: '',
    price: '',
    lesson: [{ title: '', videoUrl: '' }]
  }

  const [course, setCourse] = useState(initialState)

  useEffect(() => {
    setCourse(initialState)
  }, [])

  function handleChange(e) {
    const { name, value } = e.target
    setCourse({ ...course, [name]: value })
  }

  function handlelessonChange(index, e) {
    const { name, value } = e.target
    const updatedLessons = [...course.lesson]
    updatedLessons[index][name] = value
    setCourse({ ...course, lesson: updatedLessons })
  }

  function addlesson() {
    setCourse({
      ...course,
      lesson: [...course.lesson, { title: '', videoUrl: '' }]
    })
  }

  const userd = useSelector(state => state.learn.info)
  const id = userd?.userdetailes?.id

  function createcourses() {
    verify.post(`/course/create/${id}`, course)
      .then(() => setCourse(initialState))
      .catch(err => console.log(err))
  }

  return (
    <div className="createcourse-page">
      <div className="createcourse-card">

        <h2>Create New Course</h2>

        <input
          value={course.title}
          name="title"
          onChange={handleChange}
          placeholder="Course title"
        />

        <input
          value={course.description}
          name="description"
          onChange={handleChange}
          placeholder="Course description"
        />

        <input
          value={course.price}
          name="price"
          type="number"
          onChange={handleChange}
          placeholder="Price"
        />

        {course.lesson.map((les, index) => (
          <div key={index} className="lesson-box">
            <input
              value={les.title}
              name="title"
              onChange={(e) => handlelessonChange(index, e)}
              placeholder={`Lesson ${index + 1} Title`}
            />
            <input
              value={les.videoUrl}
              name="videoUrl"
              onChange={(e) => handlelessonChange(index, e)}
              placeholder="Video URL"
            />
          </div>
        ))}

        <button onClick={addlesson}>Add Lesson</button>
        <button onClick={createcourses}>Create Course</button>

      </div>
    </div>
  )
}

export default Createcourse
