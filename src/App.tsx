import { Navigate, Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout.tsx'
import { ConfirmationPage } from './pages/ConfirmationPage.tsx'
import { ExamPage } from './pages/ExamPage.tsx'
import { InstructionsPage } from './pages/InstructionsPage.tsx'
import { LoginPage } from './pages/LoginPage.tsx'
import { ReviewPage } from './pages/ReviewPage.tsx'
import { RequireActiveExam, RequireSession } from './routes/guards.tsx'

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route
          path="/instructions"
          element={
            <RequireSession>
              <InstructionsPage />
            </RequireSession>
          }
        />
        <Route
          path="/exam/:questionNumber"
          element={
            <RequireActiveExam>
              <ExamPage />
            </RequireActiveExam>
          }
        />
        <Route
          path="/review"
          element={
            <RequireActiveExam>
              <ReviewPage />
            </RequireActiveExam>
          }
        />
        <Route path="/confirmation" element={<ConfirmationPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Layout>
  )
}
