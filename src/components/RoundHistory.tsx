import type { Game } from '../types/game'
import { formatScore } from '../utils/score'

interface Props {
  game: Game
}

export default function RoundHistory({ game }: Props) {
  if (game.rounds.length === 0) {
    return (
      <div className="py-10 text-center">
        <div className="text-5xl mb-3 opacity-30">🃏</div>
        <p className="text-[#A08060] text-sm">点击上方头像选择地主，开始第一局</p>
      </div>
    )
  }

  return (
    <div className="px-3">
      <div className="text-sm font-semibold text-[#FFE8A0] mb-3">局况记录</div>

      {/* 表格 */}
      <div className="panel overflow-hidden">
        {/* 表头 */}
        <div className="flex items-center bg-[#F5EDE0] px-3 py-2.5 text-xs font-semibold text-text-secondary border-b border-[#E8D8C0]">
          <span className="w-8 text-center">#</span>
          <span className="w-16 text-center">地主</span>
          <span className="w-14 text-center">结果</span>
          <span className="flex-1 flex">
            {game.players.map((p, i) => (
              <span key={i} className="flex-1 text-center">{p.name}</span>
            ))}
          </span>
        </div>

        {/* 数据行 */}
        <div className="divide-y divide-[#F0E5D5]">
          {[...game.rounds].reverse().map(round => {
            const landlord = game.players[round.landlordIndex]
            return (
              <div
                key={round.roundNumber}
                className="flex items-center px-3 py-3"
              >
                <span className="w-8 text-center text-text-secondary font-mono text-sm">{round.roundNumber}</span>
                <span className="w-16 text-center truncate font-semibold text-text">{landlord.name}</span>
                <span className="w-14 text-center">
                  <span className={`inline-block text-xs font-semibold px-2 py-0.5 rounded-full ${
                    round.landlordWon
                      ? 'bg-green-100 text-win'
                      : 'bg-red-100 text-lose'
                  }`}>
                    {round.landlordWon ? '地主赢' : '农民赢'}
                  </span>
                </span>
                <span className="flex-1 flex">
                  {round.scores.map((score, i) => (
                    <span
                      key={i}
                      className={`flex-1 text-center font-bold font-mono ${
                        score > 0 ? 'text-win' : score < 0 ? 'text-lose' : 'text-[#BBA880]'
                      }`}
                    >
                      {formatScore(score)}
                    </span>
                  ))}
                </span>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
