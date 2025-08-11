// App.jsx
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom'
import './App.css'
import Home from './components/Home'
import AdminPanel from './components/AdminPanel'
import LoginAdmin from './components/LoginAdmin'
import Show from './components/show.jsx'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<LoginAdmin />} />
        <Route path="/admin" element={<AdminPanel />} />
        <Route path="/property/:id" element={<Show/>} />
      </Routes>
    </Router>
  )
}

export default App