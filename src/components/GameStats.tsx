import type { Game } from '../types/game'
import { getTotalScore, formatScore } from '../utils/score'

interface Props {
  game: Game
}

export default function GameStats({ game }: Props) {
  const scores = game.players.map((_, i) => getTotalScore(game, i))
  const maxScore = Math.max(...scores)
  const totalRounds = game.rounds.length
  const landlordRounds = game.rounds.filter(r => r.landlordWon).length
  const farmerRounds = totalRounds - landlordRounds

  const playerStats = game.players.map((player, i) => {
    const landlordCount = game.rounds.filter(r => r.landlordIndex === i).length
    const landlordWins = game.rounds.filter(r => r.landlordIndex === i && r.landlordWon).length
    return {
      name: player.name,
      totalScore: scores[i],
      landlordCount,
      landlordWins,
      landlordWinRate: landlordCount > 0 ? Math.round((landlordWins / landlordCount) * 100) : 0,
    }
  })

  return (
    <div className="space-y-3">
      {/* 总览 */}
      <div className="panel p-5">
        <h3 className="text-sm font-semibold text-text-secondary mb-3">总览</h3>
        <div className="flex justify-around">
          {playerStats.map((s, i) => (
            <div key={i} className="text-center">
              <div className="text-sm text-text-secondary mb-1">{s.name}</div>
              <div className={`text-2xl font-bold ${
                s.totalScore === maxScore && s.totalScore > 0 ? 'text-gold' :
                s.totalScore > 0 ? 'text-win' : s.totalScore < 0 ? 'text-lose' : 'text-[#BBA880]'
              }`}>
                {formatScore(s.totalScore)}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 统计 */}
      <div className="panel p-4">
        <h3 className="text-sm font-semibold text-text-secondary mb-3">统计</h3>
        <div className="text-sm space-y-2">
          <div className="flex justify-between">
            <span className="text-text-secondary">总局数</span>
            <span className="font-semibold text-text">{totalRounds} 局</span>
          </div>
          <div className="divider" />
          <div className="flex justify-between">
            <span className="text-text-secondary">地主赢 / 农民赢</span>
            <span className="font-semibold">
              <span className="text-win">{landlordRounds}</span>
              <span className="text-text-secondary mx-1">/</span>
              <span className="text-lose">{farmerRounds}</span>
            </span>
          </div>
        </div>
      </div>

      {/* 各人统计 */}
      <div className="panel p-4">
        <h3 className="text-sm font-semibold text-text-secondary mb-3">个人统计</h3>
        {playerStats.map((s, i) => (
          <div key={i} className="flex items-center justify-between py-2.5 border-b border-[#F0E5D5] last:border-0">
            <span className="font-semibold text-text">{s.name}</span>
            <div className="text-sm text-text-secondary">
              当地主 <span className="font-semibold text-gold">{s.landlordCount}</span> 次 · 胜率 <span className="font-semibold text-gold">{s.landlordWinRate}%</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
