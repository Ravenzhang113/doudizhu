import type { Game } from '../types/game'
import { getTotalScore, formatScore, formatDate } from '../utils/score'

interface Props {
  game: Game
  onContinue: (id: string) => void
  onViewDetail: (id: string) => void
}

export default function ActiveGameCard({ game, onContinue, onViewDetail }: Props) {
  const scores = game.players.map((_, i) => getTotalScore(game, i))
  const statusText = game.status === 'paused' ? '暂停中' : '进行中'
  const statusBg = game.status === 'paused' ? 'bg-amber-100 text-amber-700' : 'bg-green-100 text-green-700'

  return (
    <div className="panel p-4">
      <div className="flex items-center justify-between mb-3">
        <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${statusBg}`}>{statusText}</span>
        <span className="text-xs text-text-secondary">{formatDate(game.createdAt)}</span>
      </div>
      <div className="flex justify-around mb-3">
        {game.players.map((player, i) => (
          <div key={i} className="text-center">
            <div className="text-sm text-text-secondary mb-0.5">{player.name}</div>
            <div className={`font-bold text-lg ${scores[i] > 0 ? 'text-win' : scores[i] < 0 ? 'text-lose' : 'text-[#BBA880]'}`}>
              {formatScore(scores[i])}
            </div>
          </div>
        ))}
      </div>
      <div className="flex items-center justify-between">
        <span className="text-xs text-[#BBA880]">{game.rounds.length} 局</span>
        <div className="flex gap-2">
          {game.status !== 'finished' && (
            <button onClick={() => onContinue(game.id)} className="px-5 py-2 btn-gold rounded-lg text-sm">
              继续
            </button>
          )}
          <button onClick={() => onViewDetail(game.id)} className="px-5 py-2 btn-outline-light rounded-lg text-sm">
            详情
          </button>
        </div>
      </div>
    </div>
  )
}
