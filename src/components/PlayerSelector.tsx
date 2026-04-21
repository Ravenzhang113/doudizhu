import type { Game } from '../types/game'

interface Props {
  game: Game
  selectedLandlord: number | null
  onSelect: (index: number) => void
}

const positionLabels = ['左', '中', '右']

export default function PlayerSelector({ game, selectedLandlord, onSelect }: Props) {
  return (
    <div className="flex justify-center gap-5 sm:gap-8 py-5">
      {game.players.map((player, i) => {
        const isSelected = selectedLandlord === i
        return (
          <button
            key={i}
            onClick={() => onSelect(i)}
            className={`flex flex-col items-center gap-2.5 rounded-2xl p-3 transition-all duration-200 ${
              isSelected
                ? 'landlord-active scale-105'
                : 'bg-[rgba(255,255,255,0.1)] border-2 border-transparent active:bg-[rgba(255,255,255,0.15)] active:scale-95'
            }`}
          >
            <div className={`w-16 h-16 rounded-full flex items-center justify-center text-xl font-bold ${
              isSelected ? 'text-[#5C3A10]' : 'text-[#D5B090] bg-[rgba(255,255,255,0.1)]'
            }`}>
              {positionLabels[i]}
            </div>
            <span className={`text-sm font-medium ${isSelected ? 'text-[#5C3A10]' : 'text-[#D5B090]'}`}>
              {player.name}
            </span>
          </button>
        )
      })}
    </div>
  )
}
