import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { answeredCount, formatAnswer, questions } from '../data/exam.ts'
import { useExam } from '../exam/exam-context.ts'
import { usePageHeading } from '../hooks/usePageHeading.ts'

export function ReviewPage() {
  const { snapshot, submitExam } = useExam()
  const headingRef = usePageHeading<HTMLHeadingElement>('Review your answers')
  const [confirmed, setConfirmed] = useState(false)
  const [showError, setShowError] = useState(false)

  if (!snapshot) return null

  const answered = answeredCount(snapshot.answers)
  const unanswered = questions.length - answered

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!confirmed) {
      setShowError(true)
      document.getElementById('confirm-submit')?.focus()
      return
    }
    submitExam(false)
  }

  return (
    <div className="page">
      <h1 ref={headingRef} tabIndex={-1}>
        Review your answers
      </h1>
      <p>
        {answered} of {questions.length} questions answered.
        {unanswered > 0
          ? ` ${unanswered} ${unanswered === 1 ? 'question is' : 'questions are'} not answered. You can still submit.`
          : ' Every question has an answer.'}
      </p>

      <ol className="review-list">
        {questions.map((question, index) => {
          const answer = formatAnswer(question, snapshot.answers[question.id])
          const number = index + 1
          return (
            <li key={question.id}>
              <h2>Question {number}</h2>
              <p>{question.prompt}</p>
              <p>
                <span className="review-label">Your answer: </span>
                {answer ? (
                  <span className="review-answer">{answer}</span>
                ) : (
                  <strong className="review-missing">Not answered</strong>
                )}
              </p>
              <Link className="button secondary" to={`/exam/${number}`}>
                Change answer for question {number}
              </Link>
            </li>
          )
        })}
      </ol>

      <form className="form" onSubmit={handleSubmit} noValidate>
        {showError ? (
          <div className="error-summary" role="alert">
            <h2>There is a problem</h2>
            <p>Confirm that you want to submit before continuing.</p>
          </div>
        ) : null}
        <div className="check-field">
          <input
            id="confirm-submit"
            type="checkbox"
            checked={confirmed}
            aria-invalid={showError && !confirmed ? true : undefined}
            aria-describedby={showError && !confirmed ? 'confirm-error' : undefined}
            onChange={(event) => {
              setConfirmed(event.target.checked)
              if (event.target.checked) setShowError(false)
            }}
          />
          <label htmlFor="confirm-submit">I have reviewed my answers and I want to submit this exam.</label>
        </div>
        {showError && !confirmed ? (
          <p id="confirm-error" className="field-error">
            Confirm that you want to submit before continuing.
          </p>
        ) : null}
        <button type="submit" className="button">
          Submit exam
        </button>
      </form>
    </div>
  )
}
