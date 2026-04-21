import type { Game } from '../types/game'
import { getTotalScore, formatScore } from '../utils/score'

interface Props {
  game: Game
}

export default function ScoreBoard({ game }: Props) {
  const scores = game.players.map((_, i) => getTotalScore(game, i))
  const maxScore = Math.max(...scores)

  return (
    <div className="flex justify-around py-4 px-3 bg-[rgba(0,0,0,0.2)]">
      {game.players.map((player, i) => {
        const score = scores[i]
        const isLeading = score === maxScore && score > 0
        return (
          <div key={i} className="text-center min-w-[90px]">
            <div className="text-xs text-[#D5B090] truncate max-w-[100px]">{player.name}</div>
            <div className={`text-3xl font-bold mt-0.5 ${
              isLeading ? 'text-[#FFE8A0]' : score < 0 ? 'text-[#FF9090]' : 'text-[#90E090]'
            }`}>
              {formatScore(score)}
            </div>
          </div>
        )
      })}
    </div>
  )
}
