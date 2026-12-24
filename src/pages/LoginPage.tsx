import { useState, type FormEvent } from 'react'
import { Navigate } from 'react-router-dom'
import { usePageHeading } from '../hooks/usePageHeading.ts'
import { useExam } from '../exam/exam-context.ts'

interface FieldErrors {
  studentId?: string
  password?: string
}

export function LoginPage() {
  const { snapshot, signIn } = useExam()
  const headingRef = usePageHeading<HTMLHeadingElement>('Sign in')
  const [studentId, setStudentId] = useState('')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState<FieldErrors>({})

  if (snapshot?.submittedAt) return <Navigate to="/confirmation" replace />
  if (snapshot) return <Navigate to={snapshot.startedAt ? '/exam/1' : '/instructions'} replace />

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const id = studentId.trim()
    const nextErrors: FieldErrors = {}

    if (!id) nextErrors.studentId = 'Enter your student ID.'
    else if (id.length < 3) nextErrors.studentId = 'Enter a student ID of at least 3 characters.'
    else if (id.length > 32) nextErrors.studentId = 'Enter a student ID of 32 characters or fewer.'

    if (!password) nextErrors.password = 'Enter a practice password.'
    else if (password.length < 4) nextErrors.password = 'Use a practice password of at least 4 characters.'

    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) {
      const firstInvalid = nextErrors.studentId ? 'student-id' : 'password'
      document.getElementById(firstInvalid)?.focus()
      return
    }

    setPassword('')
    signIn(id)
  }

  const errorItems = [
    errors.studentId ? { id: 'student-id', message: errors.studentId } : null,
    errors.password ? { id: 'password', message: errors.password } : null,
  ].filter((item): item is { id: string; message: string } => item !== null)

  return (
    <div className="page">
      <h1 ref={headingRef} tabIndex={-1}>
        Sign in
      </h1>
      <p>Use a practice student ID and password. This prototype does not check a real account.</p>

      <form className="form" onSubmit={handleSubmit} noValidate>
        {errorItems.length > 0 ? (
          <div className="error-summary" role="alert" aria-labelledby="error-summary-title">
            <h2 id="error-summary-title">There is a problem</h2>
            <ul>
              {errorItems.map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`}>{item.message}</a>
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        <div className="field">
          <label htmlFor="student-id">Student ID</label>
          <input
            id="student-id"
            name="studentId"
            type="text"
            value={studentId}
            autoComplete="off"
            autoCapitalize="off"
            spellCheck={false}
            aria-invalid={errors.studentId ? true : undefined}
            aria-describedby={errors.studentId ? 'student-id-hint student-id-error' : 'student-id-hint'}
            onChange={(event) => setStudentId(event.target.value)}
          />
          <p id="student-id-hint" className="hint">
            For example, STU1024. Any ID of 3 to 32 characters is accepted here.
          </p>
          {errors.studentId ? (
            <p id="student-id-error" className="field-error">
              {errors.studentId}
            </p>
          ) : null}
        </div>

        <div className="field">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            name="password"
            type="password"
            value={password}
            autoComplete="off"
            aria-invalid={errors.password ? true : undefined}
            aria-describedby={errors.password ? 'password-hint password-error' : 'password-hint'}
            onChange={(event) => setPassword(event.target.value)}
          />
          <p id="password-hint" className="hint">
            Use a practice password. It stays in this browser and is not sent to a server.
          </p>
          {errors.password ? (
            <p id="password-error" className="field-error">
              {errors.password}
            </p>
          ) : null}
        </div>

        <button type="submit" className="button">
          Sign in
        </button>
      </form>
    </div>
  )
}
