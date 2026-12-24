import { useState, type ReactNode } from 'react'
import { ExamTimer } from './ExamTimer.tsx'
import { ThemeToggle } from './ThemeToggle.tsx'
import { useExam } from '../exam/exam-context.ts'

export function Layout({ children }: { children: ReactNode }) {
  const { snapshot, remainingMs, announcement, signOut } = useExam()
  const [confirmSignOut, setConfirmSignOut] = useState(false)
  const inProgress = Boolean(snapshot?.startedAt && !snapshot.submittedAt)

  function requestSignOut() {
    if (inProgress) {
      setConfirmSignOut(true)
      return
    }
    signOut()
  }

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to main content
      </a>
      <header className="site-header">
        <div className="header-inner">
          <div className="brand">
            <p className="site-name">ACCESS EXAM</p>
            <p className="site-tagline">Accessible online examination</p>
          </div>
          <div className="header-tools">
            {inProgress ? <ExamTimer remainingMs={remainingMs} announcement={announcement} /> : null}
            <ThemeToggle />
            {snapshot ? (
              <p className="signed-in">
                Signed in as <strong>{snapshot.studentId}</strong>
              </p>
            ) : null}
            {snapshot && !snapshot.submittedAt ? (
              confirmSignOut ? (
                <div className="sign-out-confirm" role="group" aria-labelledby="sign-out-heading">
                  <p id="sign-out-heading">Sign out and discard this attempt on this device?</p>
                  <div className="actions">
                    <button type="button" className="button" onClick={signOut}>
                      Yes, sign out
                    </button>
                    <button type="button" className="button secondary" onClick={() => setConfirmSignOut(false)}>
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <button type="button" className="button secondary" onClick={requestSignOut}>
                  Sign out
                </button>
              )
            ) : null}
          </div>
        </div>
      </header>
      <main id="main" tabIndex={-1} className="site-main">
        {children}
      </main>
      <footer className="site-footer">
        <div className="footer-inner">
          <p>ACCESS EXAM prototype. Answers stay in this browser session and are not sent to a server.</p>
        </div>
      </footer>
    </>
  )
}
