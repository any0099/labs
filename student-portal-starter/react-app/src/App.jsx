import { Routes, Route } from 'react-router-dom'
import { Theme, presetGpnDefault } from '@consta/uikit/Theme'
import LoginPage from './pages/LoginPage.jsx'
import HomePage from './pages/HomePage.jsx'

function App() {
  return (
    <Theme preset={presetGpnDefault}>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
      </Routes>
    </Theme>
  )
}

export default App
