import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { EXAM_DURATION_MS, EXAM_TITLE, questions } from '../data/exam.ts'
import { formatDuration } from '../exam/format.ts'
import { useExam } from '../exam/exam-context.ts'
import { usePageHeading } from '../hooks/usePageHeading.ts'

export function InstructionsPage() {
  const { snapshot, beginExam } = useExam()
  const navigate = useNavigate()
  const headingRef = usePageHeading<HTMLHeadingElement>('Exam instructions')
  const [startRequested, setStartRequested] = useState(false)
  const inProgress = Boolean(snapshot?.startedAt)
  const actionLabel = inProgress ? 'Return to the exam' : 'Begin exam'

  useEffect(() => {
    if (startRequested && snapshot?.startedAt) navigate('/exam/1')
  }, [startRequested, snapshot?.startedAt, navigate])

  function startExam() {
    if (snapshot?.startedAt) {
      navigate('/exam/1')
      return
    }
    beginExam()
    setStartRequested(true)
  }

  return (
    <div className="page">
      <h1 ref={headingRef} tabIndex={-1}>
        Exam instructions
      </h1>
      <p className="lede">
        {EXAM_TITLE}. {questions.length} multiple-choice questions. {formatDuration(EXAM_DURATION_MS)}.
      </p>
      <button type="button" className="button" onClick={startExam}>
        {actionLabel}
      </button>

      <h2>Before you begin</h2>
      {inProgress ? (
        <p>Your exam is already in progress. The timer keeps running while you read this page.</p>
      ) : (
        <p>The timer starts when you select Begin exam. You then have {formatDuration(EXAM_DURATION_MS)}.</p>
      )}
      <ul>
        <li>Each question has four options. Select one option.</li>
        <li>Your choice is saved as soon as you select it. You can change it until you submit.</li>
        <li>Use Previous question and Next question, or choose a question number.</li>
        <li>You can open Review all answers at any time.</li>
        <li>Unanswered questions are allowed. The review page lists them.</li>
        <li>When the time runs out, the exam is submitted automatically.</li>
      </ul>

      <h2>Keyboard and screen reader</h2>
      <ul>
        <li>Tab moves between the question list, the options, and the buttons.</li>
        <li>Arrow keys move between the four options and select one.</li>
        <li>Space selects the option that has focus.</li>
        <li>Select Hear time remaining to check the clock. It does not speak every second.</li>
        <li>You will also hear a warning when less than 5 minutes remain, and again under 1 minute.</li>
        <li>Use dark background or light background if one is easier to see. The choice is saved on this device.</li>
      </ul>

      <h2>This prototype</h2>
      <p>
        There is no server. Answers are stored in this browser session only. Signing out, or closing the tab, clears
        the attempt.
      </p>

      <button type="button" className="button" onClick={startExam}>
        {actionLabel}
      </button>
    </div>
  )
}
