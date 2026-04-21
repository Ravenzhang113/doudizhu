import { Routes, Route, Navigate } from 'react-router-dom'
import HomePage from './pages/HomePage'
import NewGamePage from './pages/NewGamePage'
import GamePage from './pages/GamePage'
import GameDetailPage from './pages/GameDetailPage'

function App() {
  return (
    <div className="bg-table">
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/new-game" element={<NewGamePage />} />
        <Route path="/game/:gameId" element={<GamePage />} />
        <Route path="/game/:gameId/detail" element={<GameDetailPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  )
}

export default App
