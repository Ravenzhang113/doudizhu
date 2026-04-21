import { useNavigate } from 'react-router-dom'
import { loadGames } from '../utils/storage'
import ActiveGameCard from '../components/ActiveGameCard'

export default function HomePage() {
  const navigate = useNavigate()
  const games = loadGames()
  const activeGames = games.filter(g => g.status !== 'finished')
  const finishedGames = games.filter(g => g.status === 'finished')

  return (
    <div className="min-h-screen p-5 max-w-lg mx-auto">
      {/* 标题 */}
      <div className="text-center pt-10 pb-8">
        <h1 className="text-3xl font-bold text-[#FFE8A0] tracking-wide">斗地主积分</h1>
        <p className="text-sm text-[#D5B090] mt-1">家庭记分助手</p>
      </div>

      {/* 新游戏 */}
      <button
        onClick={() => navigate('/new-game')}
        className="w-full py-4 btn-gold text-lg rounded-xl mb-8"
      >
        开始新游戏
      </button>

      {/* 进行中 */}
      {activeGames.length > 0 && (
        <div className="mb-6">
          <h2 className="text-sm font-semibold text-[#FFE8A0] mb-3">进行中的游戏</h2>
          <div className="space-y-3">
            {activeGames.map(game => (
              <ActiveGameCard
                key={game.id}
                game={game}
                onContinue={id => navigate(`/game/${id}`)}
                onViewDetail={id => navigate(`/game/${id}/detail`)}
              />
            ))}
          </div>
        </div>
      )}

      {/* 历史 */}
      {finishedGames.length > 0 && (
        <div>
          <h2 className="text-sm font-semibold text-[#D5B090] mb-3">历史记录</h2>
          <div className="space-y-3">
            {[...finishedGames].reverse().map(game => (
              <ActiveGameCard
                key={game.id}
                game={game}
                onContinue={() => {}}
                onViewDetail={id => navigate(`/game/${id}/detail`)}
              />
            ))}
          </div>
        </div>
      )}

      {/* 空状态 */}
      {games.length === 0 && (
        <div className="text-center mt-10">
          <div className="text-5xl mb-3 opacity-40">🃏</div>
          <p className="text-[#D5B090]">还没有游戏记录</p>
          <p className="text-[#A08060] text-sm mt-1">点击上方按钮开始第一局</p>
        </div>
      )}
    </div>
  )
}
