import { useState } from 'react'
import type { Game } from '../types/game'
import { calculateScores, formatScore } from '../utils/score'

interface Props {
  game: Game
  landlordIndex: number
  onConfirm: (landlordWon: boolean, landlordScore: number) => void
  onCancel: () => void
}

export default function RoundInput({ game, landlordIndex, onConfirm, onCancel }: Props) {
  const [landlordWon, setLandlordWon] = useState(true)
  const [scoreInput, setScoreInput] = useState('')
  const [error, setError] = useState('')

  const landlordName = game.players[landlordIndex].name
  const parsedScore = parseInt(scoreInput, 10)
  const isValid = scoreInput !== '' && !isNaN(parsedScore) && parsedScore !== 0 && parsedScore % 2 === 0

  const previewScores = isValid ? calculateScores(landlordIndex, landlordWon ? parsedScore : -parsedScore) : null

  const handleConfirm = () => {
    if (!isValid) {
      setError(parsedScore % 2 !== 0 ? '分数必须为偶数（农民需要平分）' : '请输入有效的非零分数')
      return
    }
    const finalScore = landlordWon ? parsedScore : -parsedScore
    onConfirm(landlordWon, finalScore)
  }

  return (
    <div className="fixed inset-0 overlay flex items-center justify-center z-50 p-4">
      <div className="modal p-6 w-full max-w-sm">
        <h3 className="text-xl font-bold text-center text-text mb-5">
          {landlordName} 当地主
        </h3>

        {/* 胜负 */}
        <div className="mb-5">
          <div className="text-sm text-text-secondary mb-2 font-medium">结果</div>
          <div className="flex gap-2">
            <button
              onClick={() => setLandlordWon(true)}
              className={`flex-1 py-3 rounded-xl text-base font-semibold transition-all ${
                landlordWon
                  ? 'bg-green-600 text-white shadow-md'
                  : 'bg-[#F5EDE0] text-text-secondary'
              }`}
            >
              地主赢
            </button>
            <button
              onClick={() => setLandlordWon(false)}
              className={`flex-1 py-3 rounded-xl text-base font-semibold transition-all ${
                !landlordWon
                  ? 'bg-red-500 text-white shadow-md'
                  : 'bg-[#F5EDE0] text-text-secondary'
              }`}
            >
              农民赢
            </button>
          </div>
        </div>

        {/* 分数 */}
        <div className="mb-5">
          <div className="text-sm text-text-secondary mb-2 font-medium">地主得分（绝对值，需为偶数）</div>
          <input
            type="number"
            value={scoreInput}
            onChange={e => { setScoreInput(e.target.value); setError('') }}
            placeholder="输入分数"
            className="w-full px-4 py-3.5 input-field text-center text-2xl font-bold"
            inputMode="numeric"
          />
          {error && <p className="text-lose text-sm mt-2">{error}</p>}
        </div>

        {/* 预览 */}
        {previewScores && (
          <div className="mb-5 p-3.5 bg-[#F5EDE0] rounded-xl">
            <div className="text-xs text-text-secondary mb-2 text-center font-medium">本局得分预览</div>
            <div className="flex justify-around">
              {game.players.map((p, i) => (
                <div key={i} className="text-center">
                  <div className="text-xs text-text-secondary mb-0.5">{p.name}</div>
                  <div className={`font-bold text-lg ${previewScores[i] > 0 ? 'text-win' : 'text-lose'}`}>
                    {formatScore(previewScores[i])}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 按钮 */}
        <div className="flex gap-3">
          <button onClick={onCancel} className="flex-1 py-3.5 bg-[#F5EDE0] text-text-secondary rounded-xl text-base font-medium">
            取消
          </button>
          <button onClick={handleConfirm} className="flex-1 py-3.5 btn-gold rounded-xl text-base">
            确认
          </button>
        </div>
      </div>
    </div>
  )
}
