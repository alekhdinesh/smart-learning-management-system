import React, { useState } from 'react'
import { useParams } from 'react-router'
import { useSelector } from 'react-redux'
import { verify } from '../../verifytoken'
import './Progress.css'

function Progress() {

  const { courseId } = useParams()
  const userd = useSelector(state => state.learn.info)
  const studentId = userd?.userdetailes?.id

  const [lessonIndex, setLessonIndex] = useState('')
  const [result, setResult] = useState(null)
  const [error, setError] = useState(null)

  const submitProgress = async () => {
    setError(null)

    if (!studentId || !courseId) {
      setError('Missing student or course information')
      return
    }

    if (lessonIndex === '') {
      setError('Lesson index is required')
      return
    }

    try {
      const res = await verify.post(
        `/progress/complete/${studentId}/${courseId}`,
        { lessonIndex: Number(lessonIndex) }
      )
      setResult(res.data)
    } catch (err) {
      console.log(err)
      setError('Unable to update progress')
    }
  }

  return (
    <div className="progress-page">

      <div className="progress-card">

        <h2 className="progress-title">
          Complete Lesson
        </h2>

        <p className="progress-subtitle">
          Enter the lesson index you have completed
        </p>

        {/* INPUT BOX */}
        <input
          type="number"
          className="lesson-input"
          placeholder="Lesson index (e.g. 0, 1, 2)"
          value={lessonIndex}
          onChange={(e) => setLessonIndex(e.target.value)}
        />

        {/* BUTTON */}
        <button className="submit-btn" onClick={submitProgress}>
          Submit Progress
        </button>

        {/* ERROR */}
        {error && (
          <p className="error-text">
            {error}
          </p>
        )}

        {/* RESULT */}
        {result && (
          <div className="result-box">
            <p>
              <strong>Progress:</strong> {result.progressPercent}%
            </p>
            <p>
              <strong>Completed lessons:</strong>{' '}
              {result.completedLesson
                ?.map(l => l.lessonIndex)
                .join(', ')
              }
            </p>
          </div>
        )}

      </div>

    </div>
  )
}

export default Progress
