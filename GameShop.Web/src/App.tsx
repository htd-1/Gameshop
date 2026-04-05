import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import GameDetail from './pages/GameDetail'
import GameForm from './pages/GameForm'
import './App.css'

function App() {
  return (
    <>
      <Navbar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/games/:id" element={<GameDetail />} />
          <Route path="/games/new" element={<GameForm />} />
          <Route path="/games/:id/edit" element={<GameForm />} />
        </Routes>
      </main>
    </>
  )
}

export default App
