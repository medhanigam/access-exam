import { Navigate, useNavigate, useParams } from 'react-router-dom'
import { EXAM_TITLE, choiceLetter, questions } from '../data/exam.ts'
import { useExam } from '../exam/exam-context.ts'
import { usePageHeading } from '../hooks/usePageHeading.ts'

export function ExamPage() {
  const { questionNumber } = useParams()
  const navigate = useNavigate()
  const { snapshot, setAnswer } = useExam()
  const number = Number(questionNumber)
  const index = number - 1
  const valid = Number.isInteger(number) && index >= 0 && index < questions.length
  const question = valid ? questions[index] : null
  const heading = question ? `Question ${number} of ${questions.length}` : 'Question'
  const headingRef = usePageHeading<HTMLHeadingElement>(heading, question?.id ?? 'invalid')

  if (!snapshot) return null
  if (!valid || !question) return <Navigate to="/exam/1" replace />

  const selected = snapshot.answers[question.id]
  const onFirst = index === 0
  const onLast = index === questions.length - 1

  return (
    <div className="page">
      <p className="kicker">{EXAM_TITLE}</p>
      <p className="progress">{Object.keys(snapshot.answers).length} of {questions.length} questions answered.</p>

      <nav className="question-nav" aria-label="Questions">
        <p id="question-nav-help" className="hint">
          A thick bar on the left of a number means that question is answered.
        </p>
        <div className="question-nav-list">
          {questions.map((item, itemIndex) => {
            const itemNumber = itemIndex + 1
            const answered = Boolean(snapshot.answers[item.id])
            const current = item.id === question.id
            const state = answered ? 'answered' : 'not answered'
            return (
              <button
                key={item.id}
                type="button"
                className={answered ? 'question-jump answered' : 'question-jump'}
                aria-current={current ? 'step' : undefined}
                aria-label={`Question ${itemNumber}, ${state}${current ? ', current question' : ''}`}
                onClick={() => navigate(`/exam/${itemNumber}`)}
              >
                {itemNumber}
              </button>
            )
          })}
        </div>
      </nav>

      <fieldset className="question-fieldset">
          <legend>
            <h1 ref={headingRef} tabIndex={-1}>
              <span className="question-number">
                Question {number} of {questions.length}
              </span>
              <span className="question-prompt">{question.prompt}</span>
            </h1>
          </legend>
          <p className="hint">Select one option.</p>
          <div className="options">
            {question.choices.map((choice, choiceIndex) => {
              const letter = choiceLetter(choiceIndex)
              const inputId = `${question.id}-${choice.id}`
              return (
                <label key={choice.id} className="option" htmlFor={inputId}>
                  <input
                    id={inputId}
                    type="radio"
                    name={question.id}
                    value={choice.id}
                    checked={selected === choice.id}
                    onChange={() => setAnswer(question.id, choice.id)}
                  />
                  <span className="option-letter">{letter}.</span>
                  <span>{choice.text}</span>
                </label>
              )
            })}
          </div>
      </fieldset>

      <details className="help">
        <summary>Keyboard help</summary>
        <ul>
          <li>Tab moves between the question numbers, the options, and the buttons.</li>
          <li>Arrow keys move between the four options and select one.</li>
          <li>Your answer is saved when you select it.</li>
        </ul>
      </details>

      <nav className="actions" aria-label="Exam controls">
        <button
          type="button"
          className="button secondary"
          disabled={onFirst}
          onClick={() => navigate(`/exam/${number - 1}`)}
        >
          Previous question
        </button>
        <button
          type="button"
          className="button secondary"
          disabled={onLast}
          onClick={() => navigate(`/exam/${number + 1}`)}
        >
          Next question
        </button>
        <button type="button" className="button" onClick={() => navigate('/review')}>
          Review all answers
        </button>
      </nav>
    </div>
  )
}
