import React, { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'
import { useParams } from 'react-router'
import { verify } from '../../verifytoken'
import './Viewprogress.css'

function Viewprogress() {

  const [progress, setProgress] = useState(null)

  const userd = useSelector(state => state.learn.info)
  const id = userd?.userdetailes?.id

  const { courseId } = useParams()

  const fetchdata = async () => {
    if (!id || !courseId) return

    try {
      const progressdata = await verify.get(
        `/progress/viewprogress/${id}/${courseId}`
      )
      setProgress(progressdata.data)
    } catch (err) {
      console.log(err)
    }
  }

  useEffect(() => {
    fetchdata()
  }, [id, courseId])

  return (
    <div className="viewprogress-page">

      <div className="viewprogress-card">

        <h2 className="viewprogress-title">
          Course Progress
        </h2>

        {progress ? (
          <>
            {/* ===== PROGRESS BAR ===== */}
            <div className="progress-bar-wrapper">
              <div
                className="progress-bar-fill"
                style={{ width: `${progress.progressPercent}%` }}
              />
            </div>

            <p className="progress-percent">
              {progress.progressPercent}% Completed
            </p>

            {/* ===== COMPLETED LESSONS ===== */}
            <div className="completed-lessons">
              <h4>Completed Lessons</h4>

              {progress.completedLesson?.length > 0 ? (
                progress.completedLesson.map((com, index) => (
                  <div className="lesson-chip" key={index}>
                    Lesson {com.lessonIndex}
                  </div>
                ))
              ) : (
                <p className="no-lessons">
                  No lessons completed yet
                </p>
              )}
            </div>
          </>
        ) : (
          <p>Loading progress...</p>
        )}

      </div>

    </div>
  )
}

export default Viewprogress
