import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import PlayerInput from '../components/PlayerInput'
import type { Game, Player } from '../types/game'
import { generateId } from '../utils/score'
import { saveGame, loadLastPlayers, saveLastPlayers } from '../utils/storage'

type Position = 'left' | 'center' | 'right'
const positions: Position[] = ['left', 'center', 'right']
const positionLabels: Record<Position, string> = { left: '左', center: '中', right: '右' }

export default function NewGamePage() {
  const navigate = useNavigate()
  const lastPlayers = loadLastPlayers()
  const [names, setNames] = useState<[string, string, string]>([
    lastPlayers[0] || '',
    lastPlayers[1] || '',
    lastPlayers[2] || '',
  ])
  const [error, setError] = useState('')

  const updateName = (index: number, value: string) => {
    const next = [...names] as [string, string, string]
    next[index] = value
    setNames(next)
    setError('')
  }

  const handleStart = () => {
    if (names.some(n => !n.trim())) {
      setError('请输入所有玩家名字')
      return
    }
    const now = new Date().toISOString()
    const players: [Player, Player, Player] = positions.map((pos, i) => ({
      name: names[i].trim(),
      position: pos,
    })) as [Player, Player, Player]

    const game: Game = {
      id: generateId(),
      status: 'playing',
      players,
      rounds: [],
      createdAt: now,
      updatedAt: now,
    }

    saveGame(game)
    saveLastPlayers(names as [string, string, string])
    navigate(`/game/${game.id}`)
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-5">
      <h1 className="text-3xl font-bold text-[#FFE8A0] mb-10">开始新游戏</h1>

      <div className="flex items-end justify-center gap-5 sm:gap-10 mb-4">
        {positions.map((pos, i) => (
          <PlayerInput
            key={pos}
            position={pos}
            label={positionLabels[pos]}
            value={names[i]}
            onChange={v => updateName(i, v)}
          />
        ))}
      </div>

      {error && <p className="text-[#FF8888] text-sm mb-4">{error}</p>}

      <button onClick={handleStart} className="mt-6 px-10 py-3.5 btn-gold text-lg rounded-xl">
        开始游戏
      </button>

      <button onClick={() => navigate('/')} className="mt-5 text-[#D5B090] text-sm">
        返回首页
      </button>
    </div>
  )
}
