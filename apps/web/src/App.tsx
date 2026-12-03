import { Navigate, Route, Routes } from 'react-router'
import { LoginPage, SignupPage } from './components/pages'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/cadastro" element={<SignupPage />} />
    </Routes>
  )
}

export default App
