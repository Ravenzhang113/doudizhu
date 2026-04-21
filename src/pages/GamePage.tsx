import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { loadGameById, saveGame } from '../utils/storage'
import { createRound } from '../utils/score'
import ScoreBoard from '../components/ScoreBoard'
import PlayerSelector from '../components/PlayerSelector'
import RoundInput from '../components/RoundInput'
import RoundHistory from '../components/RoundHistory'
import ActionBar from '../components/ActionBar'

export default function GamePage() {
  const { gameId } = useParams<{ gameId: string }>()
  const navigate = useNavigate()
  const [refreshKey, setRefreshKey] = useState(0)
  const [selectedLandlord, setSelectedLandlord] = useState<number | null>(null)
  const [confirmFinish, setConfirmFinish] = useState(false)
  const [confirmUndo, setConfirmUndo] = useState(false)

  const game = gameId ? loadGameById(gameId) : undefined
  if (!game) {
    return <div className="p-4 text-center text-[#D5B090]">游戏不存在</div>
  }

  if (game.status === 'paused') {
    game.status = 'playing'
    game.updatedAt = new Date().toISOString()
    saveGame(game)
  }

  if (game.status === 'finished') {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-4">
        <div className="text-5xl mb-4">🏆</div>
        <h2 className="text-2xl font-bold text-[#FFE8A0] mb-6">游戏已结束</h2>
        <button onClick={() => navigate(`/game/${game.id}/detail`)} className="px-8 py-3 btn-gold rounded-xl">
          查看详情
        </button>
        <button onClick={() => navigate('/')} className="mt-4 text-[#D5B090] text-sm">
          返回首页
        </button>
      </div>
    )
  }

  const handleConfirmRound = (landlordWon: boolean, landlordScore: number) => {
    const round = createRound(game.rounds.length + 1, selectedLandlord!, landlordWon, landlordScore)
    game.rounds.push(round)
    game.updatedAt = new Date().toISOString()
    saveGame(game)
    setSelectedLandlord(null)
    setRefreshKey(k => k + 1)
  }

  const handleUndo = () => {
    if (!confirmUndo) {
      setConfirmUndo(true)
      return
    }
    game.rounds.pop()
    game.updatedAt = new Date().toISOString()
    saveGame(game)
    setConfirmUndo(false)
    setRefreshKey(k => k + 1)
  }

  const handlePause = () => {
    game.status = 'paused'
    game.updatedAt = new Date().toISOString()
    saveGame(game)
    navigate('/')
  }

  const handleFinish = () => {
    if (!confirmFinish) {
      setConfirmFinish(true)
      return
    }
    game.status = 'finished'
    game.updatedAt = new Date().toISOString()
    game.finishedAt = new Date().toISOString()
    saveGame(game)
    navigate(`/game/${game.id}/detail`)
  }

  return (
    <div key={refreshKey} className="min-h-screen flex flex-col max-w-lg mx-auto">
      <ScoreBoard game={game} />

      <div className="text-center text-sm py-2 text-[#D5B090]">
        {selectedLandlord === null
          ? '点击头像选择地主'
          : <><span className="text-[#FFE8A0] font-semibold">{game.players[selectedLandlord].name}</span> 当地主（点击其他人可更换）</>
        }
      </div>

      <PlayerSelector game={game} selectedLandlord={selectedLandlord} onSelect={setSelectedLandlord} />

      <div className="flex-1 overflow-y-auto pb-2">
        <RoundHistory game={game} />
      </div>

      <ActionBar
        canUndo={game.rounds.length > 0}
        onUndo={handleUndo}
        onPause={handlePause}
        onFinish={confirmFinish ? handleFinish : () => setConfirmFinish(true)}
      />

      {selectedLandlord !== null && (
        <RoundInput
          game={game}
          landlordIndex={selectedLandlord}
          onConfirm={handleConfirmRound}
          onCancel={() => setSelectedLandlord(null)}
        />
      )}

      {confirmUndo && (
        <div className="fixed inset-0 overlay flex items-center justify-center z-50">
          <div className="modal p-6 mx-4 max-w-xs">
            <p className="text-center text-text mb-5">确定撤回上一局？</p>
            <div className="flex gap-3">
              <button onClick={() => setConfirmUndo(false)} className="flex-1 py-2.5 bg-[#F5EDE0] text-text-secondary rounded-xl font-medium">取消</button>
              <button onClick={handleUndo} className="flex-1 py-2.5 btn-warn rounded-xl">确定撤回</button>
            </div>
          </div>
        </div>
      )}

      {confirmFinish && (
        <div className="fixed inset-0 overlay flex items-center justify-center z-50">
          <div className="modal p-6 mx-4 max-w-xs">
            <p className="text-center text-text mb-5">确定结束游戏？</p>
            <div className="flex gap-3">
              <button onClick={() => setConfirmFinish(false)} className="flex-1 py-2.5 bg-[#F5EDE0] text-text-secondary rounded-xl font-medium">取消</button>
              <button onClick={handleFinish} className="flex-1 py-2.5 btn-danger rounded-xl">确定结束</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
