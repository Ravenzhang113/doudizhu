import { useParams, useNavigate } from 'react-router-dom'
import { loadGameById } from '../utils/storage'
import { formatDate } from '../utils/score'
import RoundHistory from '../components/RoundHistory'
import GameStats from '../components/GameStats'

export default function GameDetailPage() {
  const { gameId } = useParams<{ gameId: string }>()
  const navigate = useNavigate()
  const game = gameId ? loadGameById(gameId) : undefined

  if (!game) {
    return <div className="p-4 text-center text-[#D5B090]">游戏不存在</div>
  }

  return (
    <div className="min-h-screen p-5 max-w-lg mx-auto">
      <div className="flex items-center justify-between mb-5">
        <button onClick={() => navigate('/')} className="text-[#FFE8A0] text-sm font-medium">
          &larr; 首页
        </button>
        <span className="text-xs text-[#A08060]">{formatDate(game.createdAt)}</span>
      </div>

      <GameStats game={game} />

      <div className="mt-4">
        <RoundHistory game={game} />
      </div>
    </div>
  )
}
