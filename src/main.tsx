import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.tsx'
import { ExamProvider } from './exam/ExamProvider.tsx'
import { ThemeProvider } from './theme/ThemeProvider.tsx'
import './index.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider>
      <BrowserRouter>
        <ExamProvider>
          <App />
        </ExamProvider>
      </BrowserRouter>
    </ThemeProvider>
  </StrictMode>,
)
