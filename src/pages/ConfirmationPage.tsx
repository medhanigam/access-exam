import { Navigate } from 'react-router-dom'
import { answeredCount, formatAnswer, questions } from '../data/exam.ts'
import { formatTimestamp } from '../exam/format.ts'
import { useExam } from '../exam/exam-context.ts'
import { usePageHeading } from '../hooks/usePageHeading.ts'

export function ConfirmationPage() {
  const { snapshot, signOut } = useExam()
  const expired = Boolean(snapshot?.expired)
  const title = expired ? 'Time is up. Exam submitted' : 'Exam submitted'
  const headingRef = usePageHeading<HTMLHeadingElement>(title, snapshot?.submittedAt ?? 'confirmation')

  if (!snapshot) return <Navigate to="/" replace />
  if (!snapshot.submittedAt) {
    return <Navigate to={snapshot.startedAt ? '/review' : '/instructions'} replace />
  }

  const answered = answeredCount(snapshot.answers)

  return (
    <div className="page">
      <h1 ref={headingRef} tabIndex={-1}>
        {title}
      </h1>
      <p>
        {expired
          ? 'Time ran out, so your answers were submitted automatically.'
          : 'You submitted your answers.'}{' '}
        Nothing was sent to a server.
      </p>

      <dl className="summary">
        <div>
          <dt>Student ID</dt>
          <dd>{snapshot.studentId}</dd>
        </div>
        <div>
          <dt>Submitted</dt>
          <dd>{formatTimestamp(snapshot.submittedAt)}</dd>
        </div>
        <div>
          <dt>Questions answered</dt>
          <dd>
            {answered} of {questions.length}
          </dd>
        </div>
      </dl>

      <h2>Answers submitted</h2>
      <ol className="review-list">
        {questions.map((question, index) => {
          const answer = formatAnswer(question, snapshot.answers[question.id])
          return (
            <li key={question.id}>
              <h3>Question {index + 1}</h3>
              <p>{question.prompt}</p>
              <p>
                <span className="review-label">Your answer: </span>
                {answer ? answer : <strong className="review-missing">Not answered</strong>}
              </p>
            </li>
          )
        })}
      </ol>

      <button type="button" className="button" onClick={signOut}>
        Sign out
      </button>
    </div>
  )
}
